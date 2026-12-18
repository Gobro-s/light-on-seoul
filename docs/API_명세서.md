# API 명세서

- 작성일: 12월 16일
- 대상: 본선에서 새로 만드는 버전(Supabase, 역할별 권한)
- 상태: 팀 합의 전 초안. 표의 열과 상태 이름은 `DB_표구조.md`에 있습니다.
- 확인한 것: DB 함수와 권한은 `db/check.mjs`로 검사했습니다. 4-2의 신청 주소는 아직 만들지 않았습니다.
- 시제품(lightonseoul.vercel.app)의 명세는 이 파일의 이전 커밋(c01e5f7)에 있습니다.

## 1. 구조

시제품은 주소 두 개(`/api/state`, `/api/action`)로 전부 처리했습니다. 본선은 세 가지로 나눕니다.

| 방식 | 언제 | 예 |
| --- | --- | --- |
| 표 조회·수정 | 권한 규칙만으로 충분할 때 | `supabase.from("shops").update(…)` |
| DB 함수 | 여러 규칙을 한 번에 확인할 때 | `supabase.rpc("claim_coupon", …)` |
| 서버 주소 | 비밀 키가 필요할 때 | `POST /api/applications` 하나뿐 |

로그인하면 Supabase 클라이언트가 자기 요청에 `Authorization: Bearer <토큰>`을 붙입니다. `POST /api/applications`는 `fetch`로 부르므로 토큰을 직접 넣어야 합니다.

### 실패 응답

- 표와 함수: `{ data, error }`로 옵니다. 함수가 낸 `error.message`는 화면에 그대로 보여 줄 수 있는 한국어 문장입니다.
- 권한 없는 수정은 오류 없이 **0건 수정**으로 끝나는 경우가 있습니다. 수정 뒤에 `.select().single()`을 붙여 바뀐 줄이 왔는지 확인합니다.

## 2. 목록

| 도메인 | 설명 | 방식 | 이름 | 권한 | 화면 | 담당자 |
| --- | --- | --- | --- | --- | --- | --- |
| AUTH | 로그인 | Auth | `signInWithPassword` | 누구나 | `/login` | 고세훈 |
| STATE | 면·가게·작품·시계 조회 | 표 | `surfaces`, `shops`, `artworks`, `control` | 누구나 | 전체 | 공통 |
| QR | 면 방문 기록 | 함수 | `record_visit` | 누구나 | `/s/[id]` | 고세훈 |
| QR | 내 할인권 조회 | 함수 | `my_coupons` | 누구나 | `/s/[id]` | 고세훈 |
| QR | 할인권 받기 | 함수 | `claim_coupon` | 누구나 | `/s/[id]` | 고세훈 |
| QR | 할인권 쓰기 | 함수 | `redeem_coupon` | 누구나 | `/s/[id]` | 고세훈 |
| SHOP | 지금 열어요·셔터 빌려주기 | 표 | `shops` 수정 | 자기 가게, 관리자 | `/shop` | 고세훈 |
| SHOP | 오늘 쓴 할인권 수 | 함수 | `shop_used_today` | 자기 가게 | `/shop` | 고세훈 |
| SHOP | 가게 자리 신청 | 표 | `shop_applications` 추가 | 자기 가게, 관리자 | `/shop/apply` | 고세훈 |
| APPLY | 작가 전시 신청 | 서버 주소 | `POST /api/applications` | 작가 | `/artist` | 고세훈 |
| APPLY | 내 신청 조회 | 표 | `applications` | 자기 것, 관리자 | `/artist` | 고세훈 |
| FIT | 가상 전시 확정 | 함수 | `confirm_fit` | 자기 작품, 관리자 | `/artist/fit` | 김민재 |
| ADMIN | 신청 검토 | 표 | `applications` 수정 | 관리자 | `/admin/applications` | 미정 |
| ADMIN | 면 끄기 | 표 | `surfaces` 수정 | 관리자 | `/admin` | 미정 |
| ADMIN | 시계·인파 바꾸기 | 표 | `control` 수정 | 관리자 | `/admin/control` | 이채현 |
| ADMIN | 방문·할인권 기록 조회 | 표 | `visits`, `coupons` | 관리자 | `/admin/records`, `/admin/map` | 이주원 |
| ADMIN | 시연 기록 초기화 | 함수 | `reset_demo` | 관리자 | `/admin/records` | 이주원 |

## 3. 상세: 방문객

### 3-1. 면 방문 기록

```ts
await supabase.rpc("record_visit", { p_surface: 1, p_device: deviceId });
```

같은 기기가 다시 열어도 한 건입니다. 화면을 열 때마다 불러도 됩니다.

### 3-2. 할인권 받기

```ts
const { data: coupon, error } = await supabase.rpc("claim_coupon", { p_surface: 1, p_shop: 4, p_device: deviceId });
```

- 성공: 할인권 한 장(`id`, `shop_id`, `claimed_at`, `used_at` 등)
- 이미 받은 가게면 새로 만들지 않고 받은 것을 그대로 돌려줍니다. 이미 쓴 것이면 `used_at`이 차 있습니다.
- 실패: "가게가 문을 닫았습니다"

### 3-3. 할인권 쓰기

```ts
const { data: coupon, error } = await supabase.rpc("redeem_coupon", { p_coupon: coupon.id, p_device: deviceId });
```

- 성공: `used_at`이 채워진 할인권. 화면의 "사용 완료 21:14"는 이 값을 씁니다.
- 실패: "할인권을 찾을 수 없습니다", "이미 사용한 할인권입니다", "가게가 문을 닫았습니다"

### 3-4. 내 할인권 조회

```ts
const { data: coupons } = await supabase.rpc("my_coupons", { p_device: deviceId });
```

화면을 새로 고쳐도 받은 할인권이 남아 있게 합니다.

## 4. 상세: 가게와 작가

### 4-1. 지금 열어요, 셔터 빌려주기

```ts
const { data: shop, error } = await supabase.from("shops").update({ open: true }).eq("id", shopId).select().single();
```

- `open`과 `offered`만 바꿀 수 있습니다. 다른 열을 보내면 거절됩니다.
- 오늘 쓴 할인권 수: `supabase.rpc("shop_used_today")`. 숫자 하나가 옵니다.
- 로그인한 가게 찾기: `.from("shops").select().eq("owner_id", user.id).single()`

### 4-2. 작가 전시 신청

`POST /api/applications`

- Header
  - **Authorization** : `Bearer <토큰>` `필수` 작가 계정
- Body : `multipart/form-data`
  - **image** : File `필수` JPEG, 긴 변 1600픽셀 이하. 화면에서 줄여 보냅니다
  - **alley** : String `필수`
  - **category** : String `필수` `공공기획`, `신진 작가 공모`, `자율 신청`
  - **period** : Number `필수` 1 또는 2
  - **title**, **artistName** : String `선택`

서버가 하는 일

1. 토큰으로 작가 계정인지 확인합니다.
2. 형식과 크기를 확인합니다.
3. Claude로 로고와 글자를 확인합니다(`Claude_API_설계.md`).
4. 걸리면 저장하지 않고 끝냅니다. 아니면 그림을 저장소에 올리고 `submit_application`으로 신청을 저장합니다.

| 상황 | 코드 | Body |
| --- | --- | --- |
| 접수 | 201 | `{ "verdict": "pass", "application": { "id", "artwork_id", "surface_id", "status": "접수" } }` |
| 확인 못 함 | 201 | `{ "verdict": "unchecked", "application": { …, "status": "확인 필요" } }` |
| 글자·로고 걸림 | 422 | `{ "verdict": "blocked", "foundText": ["OPEN", "SALE"], "hasLogo": false }` |
| 값이 잘못됨 | 400 | `{ "error": "전시할 그림 파일을 올려 주세요." }` |
| 로그인 안 됨 | 401 | `{ "error": "다시 로그인해 주세요." }` |
| 작가가 아님 | 403 | `{ "error": "작가 계정만 신청할 수 있습니다." }` |

`surface_id`가 비어 있으면 남은 면이 없다는 뜻입니다.

### 4-3. 가게 자리 신청

```ts
await supabase.from("shop_applications").insert({ shop_id, kind: "셔터", start_time: "19:30", end_time: "24:00", consent: true, power: true });
```

사진은 본선에서 시간이 남으면 붙입니다(`photo_url`).

## 5. 상세: 가상 전시와 관리자

### 5-1. 가상 전시 확정

```ts
const { data: surface, error } = await supabase.rpc("confirm_fit", { p_surface: 4, p_artwork: 101, p_points: points, p_apl: 0.42 });
```

- 성공: 바뀐 면. `dimming`은 DB가 계산해 돌려줍니다.
- 실패: "걸 수 있는 작품이 아닙니다", "없는 면입니다", "이미 다른 작품이 걸린 면입니다", "빌려주지 않는 면입니다"

### 5-2. 관리자

```ts
await supabase.from("applications").update({ status: "접수" }).eq("id", id);
await supabase.from("surfaces").update({ stopped: true }).eq("id", 3);
await supabase.from("control").update({ demo_time: "20:59", started_at: new Date().toISOString() }).eq("id", 1);
await supabase.rpc("reset_demo");
```

시계를 바꿀 때는 `started_at`을 꼭 함께 보냅니다. 빼면 예전에 맞춘 때부터 흐른 시간이 더해집니다.

초기화는 방문, 할인권, 신청, 새로 올린 작품을 지우고 면, 가게, 시계를 처음 값으로 돌립니다. 저장소의 그림 파일은 남습니다.
