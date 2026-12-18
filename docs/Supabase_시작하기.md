# Supabase 시작하기

- 작성일: 12월 16일
- 읽을 사람: Supabase를 처음 쓰는 화면 개발자
- 목표: 연습용 프로젝트에 우리 표를 올리고 가게 6곳이 보이는 것까지

## 1. Supabase가 하는 일

백엔드를 직접 만들지 않고 빌려 쓰는 서비스입니다.

```
보통:      화면 → 백엔드 서버 → DB
Supabase:  화면 → Supabase(DB + 로그인 + 파일 + 실시간)
```

| 기능 | 하는 일 | 우리 서비스에서 |
| --- | --- | --- |
| DB (Postgres) | 표에 데이터 저장 | 가게, 면, 작품, 할인권 |
| Auth | 로그인, 토큰 발급 | 가게·작가·관리자 계정 |
| Storage | 파일 저장 | 작가가 올린 그림 |
| Realtime | DB가 바뀌면 화면에 바로 알림 | 가게가 "지금 열어요"를 누르면 셔터가 꺼짐 |

## 2. 화면에서 쓰는 코드

```ts
// 조회: 문 연 가게만
const { data, error } = await supabase.from("shops").select().eq("open", true);

// 수정: 4번 가게 문 열기
await supabase.from("shops").update({ open: true }).eq("id", 4).select().single();

// DB 함수 부르기: 할인권 받기
await supabase.rpc("claim_coupon", { p_surface: 1, p_shop: 4, p_device: deviceId });

// 로그인: 이후 supabase 요청에는 토큰이 자동으로 붙음
await supabase.auth.signInWithPassword({ email, password });
```

1. 오류가 나도 예외를 던지지 않습니다. `error`가 있는지 매번 확인합니다.
2. `rpc`는 DB 안에 만들어 둔 함수를 부르는 것입니다. 가게가 열려 있는지, 이미 받았는지를 백엔드 대신 이 함수가 확인합니다.
3. 우리가 쓰는 요청 전체는 `API_명세서.md`에 있습니다.

## 3. 꼭 알아야 할 것

### RLS: 줄 단위 접근 규칙

화면이 DB에 바로 요청하므로 누군가 개발자 도구로 남의 가게를 바꾸려 할 수 있습니다. 표마다 "누가 어떤 줄을 보고 바꿀 수 있는지" 적어 두고 이것을 막습니다.

예: 가게 계정은 `owner_id`가 자기인 줄만 바꿀 수 있습니다.

### 키 두 종류

| 키 | 쓰는 곳 | 규칙(RLS) |
| --- | --- | --- |
| 공개 키 (anon, 새 이름 publishable) | 화면 | 적용받음 |
| 서버 키 (service_role, 새 이름 secret) | 서버에서만 | **무시함** |

서버 키는 화면 코드, GitHub, 대화창에 올리지 않습니다.

## 4. 따라 하기

- [ ] 1. https://supabase.com 에서 GitHub 계정으로 가입합니다.
- [ ] 2. New project를 누르고 지역은 Seoul로 고릅니다. DB 비밀번호는 따로 적어 둡니다.
- [ ] 3. 왼쪽 메뉴 SQL Editor에 `db/schema.sql`을 통째로 붙여 넣고 Run을 누릅니다.
- [ ] 4. Authentication의 Users에서 Add user로 계정 네 개를 만듭니다. 이메일은 `역할별_화면과_권한.md` 4장에 있습니다. 이메일을 확인된 것으로 처리하는 항목(Auto Confirm)을 켭니다.
- [ ] 5. SQL Editor에서 `db/seed.sql`을 실행합니다.
- [ ] 6. Table Editor에서 `shops`를 엽니다. 가게 6곳이 보이면 성공입니다.

메뉴 이름은 조금 다를 수 있습니다. 4번은 건너뛰어도 6번까지 됩니다. 나중에 계정을 만들면 `seed.sql` 맨 아래 두 문장만 다시 실행합니다.

## 5. 막혔을 때

| 증상 | 먼저 볼 것 |
| --- | --- |
| 오류 없이 빈 결과가 옴 | 로그인했는지, 그 역할이 볼 수 있는 표인지(RLS) |
| 수정했는데 그대로임 | 0건 수정일 수 있음. `.select().single()`을 붙여 확인 |
| `permission denied` | 그 역할에 열어 주지 않은 표나 열. `API_명세서.md`의 권한 칸 |
| `relation "shops" already exists` | `schema.sql`을 두 번 실행함. 연습용이면 프로젝트를 새로 만드는 것이 빠름 |
| 역할을 바꿨는데 그대로임 | 역할은 토큰에 들어 있음. 로그아웃했다가 다시 로그인 |
| 실시간 신호가 안 옴 | 관리자만 보는 표(`coupons`, `visits`)인지, 관리자로 로그인했는지 |
