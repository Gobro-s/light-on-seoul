# DB 표 구조와 넘겨주는 약속

- 작성일: 12월 16일
- 상태: **팀 합의 전 초안**. 17일까지 확정해야 18일 오후에 바로 시작할 수 있습니다.
- 실행 파일: `db/schema.sql`(표와 권한), `db/seed.sql`(시연용 값), `db/check.mjs`(검사)
- 확인한 것: 메모리 안 Postgres에서 검사 12건이 통과했습니다. 실제 Supabase 프로젝트에서는 아직 실행하지 않았습니다.

## 1. 담당별로 볼 곳

| 담당 | 볼 곳 |
| --- | --- |
| 김민재 (가상 전시) | 3-1, 그리고 표 `surfaces`, `artworks` |
| 이채현 (점등 플레이어) | 3-2, 그리고 표 `surfaces`, `shops`, `control` |
| 이주원 (진단 지도, 기록) | 3-3, 그리고 표 `coupons`, `visits` |
| 유나경 (문구) | 4장 상태 이름 |

## 2. 표

| 표 | 한 줄의 뜻 | 쓰는 쪽 |
| --- | --- | --- |
| `alleys` | 골목 하나. 진단 지도의 점수 재료와 선 좌표 | 진단 지도 |
| `light_routes` | 빛길. 골목에 운영 기간을 배정한 한 건 | 관리자 |
| `shops` | 가게 한 곳. 지금 열어요와 셔터 빌려주기 상태 포함 | 가게 |
| `surfaces` | 면 한 자리(셔터 또는 바닥). 걸린 작품, 네 점, 밝기 포함 | 가상 전시, 관리자 |
| `artworks` | 작품 한 점 | 작가 신청 |
| `applications` | 작가 전시 신청 한 건 | 작가 신청, 관리자 |
| `shop_applications` | 가게 자리 신청 한 건 | 가게 |
| `visits` | 기기 하나가 면 하나를 방문한 기록 | 방문객 |
| `coupons` | 할인권 한 장. `used_at`이 차 있으면 사용한 것 | 방문객 |
| `control` | 시연용 시계와 인파. 한 줄뿐 | 관리자 |

12월 17일 ERDCloud(https://www.erdcloud.com/d/kc2M2gNC3GrqRYAcf)에서 `alleys`, `light_routes` 표와 아래 "새 열"을 더했고, 12월 18일 `schema.sql`에 옮겼습니다.

### alleys (새 표)

| 열 | 형식 | 뜻 |
| --- | --- | --- |
| name | text | 골목 이름. 기본 키이고 `shops`, `surfaces`, `applications`, `light_routes`의 `alley`가 이 값을 가리킵니다 |
| district | text | 자치구 |
| path | jsonb | 지도에 그릴 선 좌표 `[[lng, lat], …]` |
| lamps | int | 등 개수 |
| crowd, quiet, dark | real | 가까운 인파, 적은 밤손님, 어두움. 0~1 |
| score | real | 0~100. DB가 계산합니다. 지금은 세 값을 같은 비중으로 임시 계산하며, 가중치는 이주원 님이 정합니다 |
| source | text | 자료 이름과 기준일 |

### light_routes (새 표)

| 열 | 형식 | 뜻 |
| --- | --- | --- |
| id | int | |
| alley | text | 골목 |
| status | text | `계획`, `운영`, `종료` |
| starts_on, ends_on | date | 운영 기간 |
| reason | text | 배정 이유 |
| assigned_by | uuid | 배정한 관리자 |

누구나 읽고, 넣고 고치는 것은 관리자만 합니다. 초기화하면 지워집니다.

### shops

| 열 | 형식 | 뜻 |
| --- | --- | --- |
| id | int | 1~6 |
| name | text | |
| role | text | `대여` 또는 `할인` |
| alley, lat, lng | text, real | 골목과 위치 (새 열) |
| discount | text | 할인 내용. 예: 만두 10% 할인 (새 열) |
| owner_id | uuid | 로그인 계정 |
| minutes | int | 골목에서 걸어서 걸리는 분 |
| stay | int | 머무는 분 |
| voucher | boolean | 달빛상품권을 받는지 |
| open | boolean | 지금 열어요 |
| offered | boolean | 셔터 빌려주기 |
| open_at, offered_at | timestamptz | 마지막으로 바뀐 때. 자동으로 적힙니다 |

### surfaces

| 열 | 형식 | 뜻 |
| --- | --- | --- |
| id | int | 1~10. QR 주소 `/s/{id}`의 번호이고 큰길에서 가까운 순서입니다 |
| kind | text | `셔터` 또는 `바닥` |
| alley | text | 골목 이름. `alleys`를 가리킵니다 |
| lat, lng | real | 위치 (새 열) |
| residential | boolean | 주거지 옆인지 |
| shop_id | int | 자리를 빌려준 가게 |
| artwork_id | int | 걸린 작품. 비어 있으면 빈 면 |
| stopped | boolean | 관리자가 껐는지 |
| points | jsonb | 네 점 `[{"x":150,"y":90}, …]` |
| lumens, width, height, reflectance | real | 투사기 밝기, 면 크기(m), 반사율 |
| limit_cd | real | 휘도 상한(cd/㎡) |
| apl | real | 작품 평균 밝기 0~1 |
| dimming | real | 밝기를 줄이는 배율 0~1. **DB가 계산하므로 보내지 않습니다** |

`dimming`은 휘도 `lumens × apl × reflectance ÷ (π × width × height)`가 상한을 넘으면 딱 상한이 되도록 줄이는 값입니다. 시제품의 1~3번 면 값과 맞는 것을 확인했습니다.

### artworks

| 열 | 형식 | 뜻 |
| --- | --- | --- |
| id | int | 1~3은 시연용, 새로 올린 것은 101번부터 |
| artist_id | uuid | 올린 작가 계정 |
| title, artist_name | text | 비워 보내면 "작품 101", "작가"가 들어갑니다 |
| image_url | text | 그림 주소 |
| description | jsonb | `{"ko","en","ja","zh"}`. AI 확인에 실패하면 `{}` |
| verdict | text | `pass` 또는 `unchecked`. 글자나 로고가 걸린 그림은 저장하지 않습니다 |

### applications

| 열 | 형식 | 뜻 |
| --- | --- | --- |
| artist_id, artwork_id | | 신청한 작가와 작품 |
| alley | text | 원하는 골목 |
| category | text | `공공기획`, `신진 작가 공모`, `자율 신청` |
| period | int | 1은 1일~14일, 2는 15일~말일 |
| status | text | 4장 참고 |
| surface_id | int | 추천 자리. 남은 면이 없으면 비어 있습니다 |

### shop_applications

`shop_id`, `kind`(셔터/바닥), `start_time`, `end_time`(자정은 `24:00`), `consent`(건물주 동의), `power`(밤 전원 유지), `photo_url`(선택)

두 동의가 모두 참이 아니면 DB가 받지 않습니다.

### visits, coupons

| 표 | 열 |
| --- | --- |
| visits | `surface_id`, `device_id`, `created_at`. 같은 기기가 같은 면을 다시 열어도 한 건 |
| coupons | `id`, `surface_id`(QR을 찍은 면), `shop_id`, `device_id`, `claimed_at`, `used_at` |

`device_id`는 브라우저가 처음 열 때 `crypto.randomUUID()`로 만들어 `localStorage`에 둡니다.

### control

`demo_time`(시연용 시각), `started_at`(그 시각을 맞춘 실제 때), `crowd`(작품 앞 인원)

지금의 시연용 시각 = `demo_time + (현재 - started_at)`

## 3. 넘겨주는 지점 세 곳

### 3-1. 작품 파일 → 가상 전시 (김민재)

| 항목 | 약속 |
| --- | --- |
| 파일 | JPEG, 긴 변 1600픽셀 이하, 4MB 이하. 브라우저에서 줄여 보냅니다 |
| 위치 | Supabase 저장소 `artworks` 버킷(공개) |
| 읽는 법 | `artworks.image_url`을 그대로 씁니다 |
| 확정 | `confirm_fit(면, 작품, 네 점, 평균 밝기)`를 부르면 면에 걸리고 신청이 `전시`로 바뀝니다 |

1. 영상은 받지 않습니다.
2. WebGL에서 그림을 쓰려면 `img.crossOrigin = "anonymous"`가 필요합니다.
3. 네 점의 좌표 기준(시제품은 약 800×500 화면의 픽셀)은 가상 전시와 점등 플레이어가 함께 쓰므로 김민재, 이채현 님이 정해 주세요. 0~1 비율로 두면 화면 크기가 달라져도 그대로 쓸 수 있습니다.

### 3-2. 지금 열어요 → 점등 플레이어 (이채현)

플레이어는 `shops`, `surfaces`, `control` 세 표의 변경을 구독합니다. 따로 정한 신호 형식은 없고 바뀐 줄이 그대로 옵니다.

```ts
supabase.channel("player")
  .on("postgres_changes", { event: "UPDATE", schema: "public", table: "shops" }, refresh)
  .on("postgres_changes", { event: "UPDATE", schema: "public", table: "surfaces" }, refresh)
  .on("postgres_changes", { event: "UPDATE", schema: "public", table: "control" }, refresh)
  .subscribe();
```

면이 꺼지는 조건은 아래 순서로 봅니다. 먼저 걸린 것이 화면에 적을 이유입니다.

| 순서 | 조건 | 적을 글 |
| --- | --- | --- |
| 1 | `surfaces.stopped` | 관리자가 끔 |
| 2 | 가게의 `offered`가 거짓 | 대여 중지 |
| 3 | `artwork_id`가 비어 있음 | 빈 면 |
| 4 | 가게의 `open`이 참 | 가게 영업 중 |
| 5 | 시연용 시각이 19:30~24:00 밖 | 상영 시간 아님 |
| | 모두 아님 | 켜짐 |

이 판정은 방문객, 관리자, 플레이어가 모두 쓰므로 함수 하나(`faceStatus`)로 두고 나눠 씁니다. 켜진 뒤 21시부터 몇 초 간격으로 밝아질지는 플레이어가 정합니다.

### 3-3. 할인권 사용 → 진단 지도 (이주원)

따로 만든 기록 표는 없습니다. `coupons`에서 `used_at`이 찬 줄이 사용 기록입니다.

```ts
supabase.channel("records")
  .on("postgres_changes", { event: "UPDATE", schema: "public", table: "coupons" },
      ({ new: c }) => c.used_at && markOnMap(c.surface_id, c.shop_id, c.used_at))
  .subscribe();
```

1. 지도에 찍히는 때는 방문객이 "쓰기"를 누른 순간입니다.
2. `coupons`와 `visits`는 관리자로 로그인해야 보입니다. 로그인하지 않으면 조회는 오류가 나고 실시간 신호는 오지 않습니다.
3. QR을 연 기기 수는 `visits`의 `device_id`를 중복 없이 셉니다.

## 4. 상태 이름

| 대상 | 값 | 뜻 |
| --- | --- | --- |
| 신청 | `확인 필요` | AI 확인에 실패해 관리자가 봐야 함 |
| | `접수` | 가상 전시에서 걸 수 있음 |
| | `전시` | 면에 걸림 |
| | `반려` | 관리자가 돌려보냄 |
| 가게 자리 신청 | `접수` → `승인` 또는 `반려` | 관리자가 바꿉니다 (새 열) |
| 빛길 | `계획` → `운영` → `종료` | 관리자가 바꿉니다 |
| 할인권 | 줄 없음 → `used_at` 비어 있음 → `used_at` 있음 | 받기 전 → 받음 → 사용함 |

## 5. 제가 정해 둔 것

반대가 없으면 이대로 갑니다.

1. **할인권은 기기 하나가 가게마다 한 장입니다.** 전체에서 한 장으로 하면 심사위원이 다른 가게를 시험할 수 없습니다.
2. **작품 하나는 면 하나에만 걸립니다.** 다른 면에 다시 걸면 앞의 면은 비워집니다.
3. **AI 확인에 실패한 작품은 관리자가 "접수"로 바꿔야 걸 수 있습니다.** Claude 키 없이 시연하면 모든 작품이 여기에 걸립니다.
4. **방문객 기능은 서버 주소 대신 DB 함수로 만듭니다.** 로그인이 없어도 자기 기기의 할인권만 다룰 수 있습니다.

## 6. 팀이 정할 것

1. 네 점의 좌표 기준(3-1의 3번)
2. 시연용 면 10개가 모두 "창동 골목 1"에 있습니다. 신청 화면은 빈 면이 있는 골목만 보여 주므로 고를 골목이 하나뿐입니다. 골목 2, 3에도 면을 나눌지
3. 빈 면은 7개입니다. 심사위원이 여러 명 올리면 자리가 모자랍니다. 심사 사이에 초기화할지, 면을 늘릴지
4. 관리자 표의 "밝기 초과" 상태를 둘지. 상한을 넘으면 자동으로 줄이므로 지금 계산으로는 나올 일이 없습니다

## 7. Supabase에 올리는 순서

1. 프로젝트를 만들고 SQL Editor에서 `db/schema.sql`을 실행합니다.
2. Authentication에서 계정을 만듭니다. 목록은 `역할별_화면과_권한.md` 4장에 있습니다.
3. `db/seed.sql`을 실행합니다. 계정의 역할과 가게 연결도 여기서 됩니다. 계정보다 먼저 실행했다면 계정을 만든 뒤 파일 맨 아래 두 문장만 다시 실행합니다.
4. `/s/1` 화면에서 할인권을 받아 쓰고, 관리자 화면에 기록이 뜨는지 봅니다.

환경변수

| 이름 | 쓰는 곳 |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 화면 |
| `SUPABASE_SERVICE_ROLE_KEY` | 서버의 신청 주소 하나에서만. `NEXT_PUBLIC_`을 붙이면 안 됩니다 |
| `ANTHROPIC_API_KEY` | 서버의 신청 주소 |
