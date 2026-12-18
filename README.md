# Light On Seoul

2026 서울 야간경제 활성화 해커톤, 팀 makenew.
밤 골목의 셔터 작품과 문 연 가게를 잇는 서비스입니다. 화면은 방문객, 가게(상인), 작가, 관리자로 나뉩니다.

- Figma: https://www.figma.com/design/ImaFpmdUcvxNfbLcGgdtdU (라이브러리 페이지에 공용 컴포넌트)
- ERD: https://www.erdcloud.com/d/kc2M2gNC3GrqRYAcf

## 시작

```bash
npm i
npm run dev          # http://localhost:3000/ui 에서 공용 컴포넌트 확인
npm run db:check     # 표 구조와 권한 검사 (실제 DB에는 닿지 않음)
```

Supabase 키는 `.env.local`에만 둡니다(커밋 금지). 목록은 `docs/DB_표구조.md` 7장.

## 폴더 (FSD)

```
app/          페이지. 가져와서 배치만
features/     기능 하나에 폴더 하나 (ui, model, api)
entities/     여러 기능이 함께 쓰는 타입
shared/ui/    공용 컴포넌트와 tokens.css (Figma 라이브러리와 같은 이름)
db/           schema.sql, seed.sql, check.mjs
docs/         문서
```

담당 폴더는 `docs/아키텍처.md` 4장. `shared`, `entities`를 고칠 때는 먼저 알립니다.

## 문서 읽는 순서

| 순서 | 문서 | 답하는 질문 |
| --- | --- | --- |
| 1 | `docs/요구사항_명세서.md` | 무엇을 만드나, 다 됐다는 기준은 |
| 2 | `docs/아키텍처.md` | 어떤 구조로, 누가 어느 폴더를 |
| 3 | `docs/역할별_화면과_권한.md` | 화면 주소와 역할별 권한 |
| 4 | `docs/DB_표구조.md` | 표와 열, 서로 넘겨주는 약속 |
| 5 | `docs/API_명세서.md` | 화면에서 부르는 요청 |
| 6 | `docs/컴포넌트_라이브러리.md` | 불러 쓰는 단추·칩·머리줄·하단 메뉴 |

회의에서 정한 것은 `docs/회의_1217_안건.md`의 결정 칸입니다.

## 함께 지킬 것

1. `main`에 바로 올리지 않고 브랜치(`feat/기능이름`)에서 작업해 PR로 합칩니다.
2. 단추·칩 같은 공용 모양은 `shared/ui`에서 불러 씁니다. 화면 코드에 색·높이를 직접 쓰지 않습니다.
3. DB를 고치면 `npm run db:check`를 돌립니다.
