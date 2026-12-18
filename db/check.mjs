// 표 구조와 권한 검사. 메모리 안 Postgres(PGlite)에서 돌고 실제 DB에는 닿지 않는다.
// 실행: npm run db:check
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const db = new PGlite(), sql = f => readFileSync(new URL(f, import.meta.url), "utf8");
const U = { admin: "00000000-0000-0000-0000-00000000000a", shop1: "00000000-0000-0000-0000-000000000001", shop4: "00000000-0000-0000-0000-000000000004", artist1: "00000000-0000-0000-0000-0000000000a1", artist2: "00000000-0000-0000-0000-0000000000a2" };
const D1 = "11111111-1111-4111-8111-111111111111", D2 = "22222222-2222-4222-8222-222222222222";

// Supabase가 미리 갖춰 주는 것 흉내. 새 표를 anon에 다 열어 주는 기본값도 똑같이 둔다.
await db.exec(`
  create role anon; create role authenticated; create role service_role bypassrls;
  create schema auth; create schema storage; create publication supabase_realtime;
  create table auth.users (id uuid primary key, email text, raw_app_meta_data jsonb default '{}');
  create table storage.buckets (id text, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
  create function auth.jwt() returns jsonb language sql stable as $$ select nullif(current_setting('request.jwt.claims', true), '')::jsonb $$;
  create function auth.uid() returns uuid language sql stable as $$ select (auth.jwt() ->> 'sub')::uuid $$;
  grant usage on schema auth, public to anon, authenticated, service_role;
  alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
  alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
`);
for (const [k, id] of Object.entries(U)) await db.query("insert into auth.users (id, email) values ($1, $2)", [id, k + "@lightonseoul.test"]);
await db.exec(sql("schema.sql")); await db.exec(sql("seed.sql"));

// 실제 요청처럼 역할을 바꿔 한 문장을 실행한다.
async function as(who, q, params = []) {
  const role = who === "anon" || who === "service_role" ? who : "authenticated";
  const { rows: [u] } = await db.query("select raw_app_meta_data m from auth.users where id = $1", [U[who] ?? null]);
  return db.transaction(async tx => {
    await tx.query("select set_config('request.jwt.claims', $1, true)", [u ? JSON.stringify({ sub: U[who], app_metadata: u.m }) : ""]);
    await tx.exec(`set local role ${role}`);
    const r = await tx.query(q, params);
    return r.rows.length ? r.rows : r.affectedRows ?? 0;
  });
}
const denied = (who, q, p) => assert.rejects(as(who, q, p), /permission denied|row-level security/, `${who}: ${q}`);
const fails = (who, q, msg, p) => assert.rejects(as(who, q, p), new RegExp(msg), `${who}: ${q}`);
let n = 0; const ok = async (name, f) => { await f(); n++; console.log("통과", name); };

await ok("감광 배율이 시제품 값과 같다", async () => {
  const r = await as("anon", "select dimming from surfaces where id <= 3 order by id");
  [0.772, 0.4304, 0.5826].forEach((v, i) => assert.ok(Math.abs(r[i].dimming - v) < 0.001, `${r[i].dimming} != ${v}`));
});
await ok("방문객은 면·가게·걸린 작품을 읽고 기록은 못 읽는다", async () => {
  assert.equal((await as("anon", "select * from surfaces")).length, 10);
  assert.equal((await as("anon", "select * from shops")).length, 6);
  assert.equal((await as("anon", "select * from artworks")).length, 3);
  for (const t of ["coupons", "visits", "applications", "shop_applications"]) await denied("anon", `select * from ${t}`);
  await denied("anon", "update shops set open = true where id = 1");
});
await ok("같은 기기의 방문은 한 건", async () => {
  for (const d of [D1, D1, D2]) await as("anon", "select record_visit(1, $1)", [d]);
  assert.equal((await as("admin", "select * from visits")).length, 2);
});
await ok("할인권: 받기, 다시 받기, 남의 기기, 쓰기, 두 번 쓰기", async () => {
  const [a] = await as("anon", "select * from claim_coupon(1, 4, $1)", [D1]);
  const [b] = await as("anon", "select * from claim_coupon(2, 4, $1)", [D1]);
  assert.equal(a.id, b.id);
  await fails("anon", "select redeem_coupon($1, $2)", "찾을 수 없습니다", [a.id, D2]);
  const [u] = await as("anon", "select * from redeem_coupon($1, $2)", [a.id, D1]);
  assert.ok(u.used_at);
  await fails("anon", "select redeem_coupon($1, $2)", "이미 사용한", [a.id, D1]);
  assert.equal((await as("anon", "select * from my_coupons($1)", [D1])).length, 1);
  assert.equal(await as("anon", "select * from my_coupons($1)", [D2]), 0);
});
await ok("가게는 자기 가게의 오늘 사용 수만 본다", async () => {
  assert.equal((await as("shop4", "select shop_used_today() n"))[0].n, 1);
  assert.equal((await as("shop1", "select shop_used_today() n"))[0].n, 0);
  assert.equal(await as("shop4", "select * from coupons"), 0);
  await denied("anon", "select shop_used_today()");
});
await ok("가게는 자기 가게의 켬·끔만 바꾼다", async () => {
  assert.equal(await as("shop4", "update shops set open = false where id = 4"), 1);
  assert.equal(await as("shop4", "update shops set open = true where id = 1"), 0);
  await denied("shop4", "update shops set name = 'x' where id = 4");
  await denied("shop4", "update shops set owner_id = null where id = 4");
  const [s] = await as("anon", "select open_at > offered_at as later from shops where id = 4");
  assert.ok(s.later, "open_at이 갱신되지 않음");
});
await ok("닫은 가게의 할인권은 받지도 쓰지도 못한다", async () => {
  await fails("anon", "select claim_coupon(1, 4, $1)", "문을 닫았습니다", [D2]);
  const [c] = await as("anon", "select * from claim_coupon(1, 5, $1)", [D2]);
  await as("admin", "update shops set open = false where id = 5");
  await fails("anon", "select redeem_coupon($1, $2)", "문을 닫았습니다", [c.id, D2]);
  await fails("anon", "select claim_coupon(1, 1, $1)", "문을 닫았습니다", [D2]);
});
await ok("가게 자리 신청은 자기 가게만, 동의 없이는 안 된다", async () => {
  const q = (id, c) => `insert into shop_applications (shop_id, kind, start_time, end_time, consent, power) values (${id}, '셔터', '19:30', '24:00', ${c}, true)`;
  assert.equal(await as("shop1", q(1, true)), 1);
  await denied("shop1", q(2, true));
  await fails("shop1", q(1, false), "consent");
});
const submit = (artist, verdict) => as("service_role", "select * from submit_application($1, '', '', 'https://x/a.jpg', null, $2, '창동 골목 1', '공공기획', 1)", [U[artist], verdict]);
const fit = "select * from confirm_fit($1, $2, '[{\"x\":0,\"y\":0},{\"x\":1,\"y\":0},{\"x\":1,\"y\":1},{\"x\":0,\"y\":1}]', 0.9)";
await ok("신청은 서버만 저장하고 추천 자리는 겹치지 않는다", async () => {
  await fails("artist1", "select submit_application(null,'','','',null,'pass','','',1)", "permission denied");
  await denied("artist1", "insert into artworks (title, artist_name, image_url, verdict) values ('a','a','a','pass')");
  const [a] = await submit("artist1", "pass"), [b] = await submit("artist2", "unchecked");
  assert.deepEqual([a.surface_id, a.status, b.surface_id, b.status], [4, "접수", 5, "확인 필요"]);
  assert.equal((await as("artist1", "select * from applications")).length, 1);
  assert.equal((await as("admin", "select * from applications")).length, 2);
  const [w] = await as("artist1", "select title, artist_name from artworks where id = $1", [a.artwork_id]);
  assert.deepEqual(w, { title: "작품 " + a.artwork_id, artist_name: "작가" });
  assert.equal((await as("anon", "select * from artworks")).length, 3, "걸리기 전 작품이 방문객에게 보임");
});
await ok("가상 전시 확정: 자기 작품, 확인된 작품, 빈 면만", async () => {
  const apps = await as("admin", "select * from applications order by id"), [a, b] = apps.map(x => x.artwork_id);
  await fails("artist2", fit, "걸 수 있는 작품이 아닙니다", [4, a]);
  await fails("artist2", fit, "걸 수 있는 작품이 아닙니다", [5, b]);
  await fails("artist1", fit, "이미 다른 작품", [1, a]);
  await denied("anon", fit, [4, a]);
  const [s] = await as("artist1", fit, [4, a]);
  assert.ok(Math.abs(4000 * 0.9 * 0.45 / (Math.PI * 4.8) * s.dimming - 25) < 0.01, "휘도가 상한과 다름");
  await as("artist1", fit, [7, a]);
  assert.equal((await as("anon", "select * from surfaces where artwork_id = $1", [a])).length, 1);
  assert.equal(await as("artist2", "update applications set status = '접수'"), 0);
  assert.equal(await as("admin", "update applications set status = '접수' where artwork_id = $1", [b]), 1);
  await as("artist2", fit, [5, b]);
});
await ok("면 끄기와 시계는 관리자만", async () => {
  assert.equal(await as("artist1", "update surfaces set stopped = true where id = 1"), 0);
  assert.equal(await as("admin", "update surfaces set stopped = true where id = 1"), 1);
  await denied("admin", "update surfaces set artwork_id = null where id = 1");
  assert.equal(await as("shop1", "update control set crowd = 5"), 0);
  assert.equal(await as("admin", "update control set crowd = 5"), 1);
});
await ok("골목과 빛길: 누구나 읽고, 배정과 신청 승인은 관리자만", async () => {
  const [a] = await as("anon", "select score from alleys where name = '창동 골목 1'");
  assert.equal(a.score, 70);
  await fails("service_role", "insert into shops (id, name, role, alley) values (99, 'x', '할인', '없는 골목')", "foreign key");
  const add = "insert into light_routes (alley, starts_on, ends_on, reason) values ('창동 골목 1', '2026-12-18', '2026-12-31', '인파 가깝고 어두움')";
  await denied("shop1", add);
  assert.equal(await as("admin", add), 1);
  assert.equal((await as("anon", "select * from light_routes")).length, 1);
  await as("shop1", "insert into shop_applications (shop_id, kind, start_time, end_time, consent, power) values (1, '바닥', '19:30', '24:00', true, true)");
  assert.equal(await as("shop1", "update shop_applications set status = '승인'"), 0);
  assert.ok(await as("admin", "update shop_applications set status = '승인'") >= 1);
});
await ok("초기화는 관리자만, seed 직후와 같아진다", async () => {
  await fails("shop1", "select reset_demo()", "관리자만");
  await as("admin", "select reset_demo()");
  const pick = "select id, artwork_id, apl, stopped from surfaces order by id", shops = "select id, open, offered from shops order by id";
  const after = [await as("admin", pick), await as("admin", shops)];
  assert.deepEqual(after[0].map(r => r.artwork_id), [1, 2, 3, null, null, null, null, null, null, null]);
  assert.ok(after[0].every(r => !r.stopped));
  assert.deepEqual(after[1].map(r => [r.open, r.offered]), [[false, true], [false, true], [false, true], [true, false], [true, false], [true, false]]);
  for (const t of ["visits", "coupons", "applications", "shop_applications", "light_routes"]) assert.equal(await as("admin", `select * from ${t}`), 0);
});
console.log(`${n}건 모두 통과`);
