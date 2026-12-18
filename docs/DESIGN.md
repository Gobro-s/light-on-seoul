---
name: Light On Seoul
description: 밤 골목의 셔터 작품과 문 연 가게를 잇는 역할별 화면. 한 화면을 한 가지가 통째로 차지합니다.
colors:
  void: "#0B0B0C"
  ink: "#FFFFFF"
  dim: "#A8A8AE"
  line: "#2C2C30"
  field: "#18181B"
  light: "#FFE14A"
  on-light: "#16140A"
typography:
  display-hero:
    fontFamily: "SeoulNamsan, Noto Sans KR, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "40px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  display:
    fontFamily: "SeoulNamsan, Noto Sans KR, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "SeoulNamsan, Noto Sans KR, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  button:
    fontFamily: "SeoulNamsan, Noto Sans KR, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1.5
  body-strong:
    fontFamily: "SeoulNamsan, Noto Sans KR, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: "SeoulNamsan, Noto Sans KR, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.5
  body-sm:
    fontFamily: "SeoulNamsan, Noto Sans KR, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "SeoulNamsan, Noto Sans KR, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.5
  small:
    fontFamily: "SeoulNamsan, Noto Sans KR, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  r: "16px"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "24px"
  s6: "32px"
  s7: "48px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.void}"
    typography: "{typography.button}"
    rounded: "{rounded.r}"
    padding: "0 24px"
    height: "60px"
    width: "100%"
  button-dark:
    backgroundColor: "{colors.on-light}"
    textColor: "{colors.light}"
    typography: "{typography.button}"
    rounded: "{rounded.r}"
    padding: "0 24px"
    height: "60px"
  button-text:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.r}"
    height: "48px"
  button-compact:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.void}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.r}"
    padding: "0 16px"
    height: "44px"
  icon-button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.void}"
    rounded: "{rounded.r}"
    size: "52px"
  input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.r}"
    padding: "0 16px"
    height: "52px"
  check-row:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r}"
    padding: "16px"
  coupon-pass:
    backgroundColor: "{colors.light}"
    textColor: "{colors.on-light}"
    rounded: "{rounded.r}"
    padding: "24px"
  sheet:
    backgroundColor: "{colors.void}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r}"
    padding: "24px 24px 32px"
    width: "min(100%, 520px)"
  row-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.void}"
    rounded: "{rounded.r}"
---

# Design System: Light On Seoul

> 12월 18일 기준: 화면 방향은 Figma v2(흰 바탕, 보라)로 작업 중이고 아직 확정 전입니다. 지금 코드의 값은 `shared/ui/tokens.css`와 `docs/컴포넌트_라이브러리.md`를 따릅니다. 아래에 나오는 `design/` 참고 구현은 이 저장소에 없습니다.

이 문서는 `design/` 폴더의 완성본(HTML, CSS, JS)에서 실제로 쓰인 값만 옮겨 적은 기록입니다. 본선(12월 18~19일)에 Next.js + TypeScript로 처음부터 다시 만들 때, 그리고 완성본에 없는 화면(골목 진단 지도, 가상 전시, 점등 제어, 점등 플레이어, 기록)을 새로 만들 때 이 문서를 기준으로 삼습니다. 토큰 값은 맨 위 머리말(frontmatter)이 기준이고, 본문은 어디에 왜 쓰는지를 설명합니다.

## Overview

**Creative North Star: "한 화면, 한 불빛"**

한 화면은 한 가지가 통째로 차지합니다. 방문객 화면은 작품 한 점이 100dvh를 덮고, 가게 화면은 지금 상태 하나가 화면 전체의 색이 됩니다. 작가 화면은 올린 그림이 화면을 차지한 채 한 단계씩 묻고, 관리자 화면은 표에서 고른 면 하나가 오른쪽을 세로로 통째로 차지합니다. 다음 것은 한 번 넘기면 나옵니다. 카드 여러 장을 쌓고 위에 메뉴 띠를 두는 배치는 쓰지 않습니다.

바탕은 밤의 검정이고 글자는 흰색입니다. 색은 작품 자체와 "켜짐"을 뜻하는 빛 노랑 둘뿐입니다. 서체는 서울남산체 한 벌이고 굵기 셋(500, 700, 800)으로만 위계를 만듭니다. 상자에 테두리를 두르지 않고 여백과 1px 선으로 나눕니다. 움직임은 상태가 바뀔 때만 나옵니다.

야외 밤에 서서 한 손으로 쓰는 화면이라 주 단추는 높이 60px에 폭을 다 쓰고, 상태는 색과 함께 반드시 글로 적습니다.

**Key Characteristics:**
- 한 화면 한 주제. 세로로 한 면씩 딱 멈추는 넘김(scroll-snap)
- 검정 바탕, 흰 글자, 노랑은 "켜짐"과 받은 할인권에만
- 서울남산체 한 벌, 굵기 800(표제) / 700(단추, 라벨) / 500(본문)
- 테두리 없음, 모서리 16px 하나, 구분은 여백과 1px 선
- 회색 면은 글을 적는 칸에만
- 상태는 글로 적고, 단추는 누르면 일어날 일을 적음
- 움직임은 상태 전환에만(220~420ms, 감속 곡선)

## Colors

검정과 흰색 위에 노랑 하나만 켜지는 팔레트입니다. 나머지 색은 전부 작품에서 나옵니다.

### Primary
- **빛 노랑** (`--light`): "켜짐"을 뜻하는 단 하나의 색입니다. 면으로 채우는 곳은 두 가지뿐입니다. 켜진 상태의 화면(가게 화면의 "지금 문을 열었습니다", "셔터를 빌려주고 있습니다")과 받은 할인권입니다. 글자색으로는 "켜짐"이라는 낱말, 관리자 화면의 켜진 면 수, 할인권의 "사용 완료" 표시에만 씁니다.
- **빛 위의 먹** (`--on-light`): 노랑 면 위의 글자색이자, 노랑 면 위에 놓이는 단추의 바탕색입니다(이때 단추 글자는 노랑).

### Neutral
- **밤의 검정** (`--void`): 모든 화면의 바탕, 아래에서 올라오는 판의 바탕, 흰 단추 위의 글자색입니다.
- **흰색** (`--ink`): 글자, 주 단추의 채움, 선택된 것(표의 고른 줄, 동의한 선택 줄의 체크), 초점 고리입니다.
- **흐린 글자** (`--dim`): 보조 설명, 예시, 꺼진 상태의 낱말, 고르지 않은 항목입니다.
- **선** (`--line`): 줄과 줄 사이 1px 선입니다. 면으로는 아직 차지 않은 막대의 빈 부분에만 씁니다.
- **적는 칸** (`--field`): 입력칸, 선택칸, 선택 줄의 바탕입니다. 이 회색 면은 사용자가 글을 적거나 고르는 칸에만 씁니다.

### Named Rules
**"노랑은 켜짐" 규칙.** 노랑 면은 켜진 상태와 받은 할인권 두 곳에만 씁니다. 강조, 장식, 링크, 선택 표시에 노랑을 쓰지 않습니다. 가게 화면에서 노랑은 그 화면이 다루는 스위치(지금 열어요, 셔터 빌려주기)가 켜졌다는 뜻입니다.

**"선택은 흰색" 규칙.** 고른 것은 흰 채움이나 흰 글자로, 고르지 않은 것은 흐린 글자로 보입니다. 선택과 켜짐을 같은 색으로 섞지 않습니다.

**"경고색 없음" 규칙.** 지금 빌드에는 경고색이 없습니다. 오류와 주의는 경고 아이콘(`.i-alert`)과 굵은 글자(700)로 적습니다(로그인 오류, "자동 확인을 하지 못함", "밝기 초과"). 경고색 하나를 추가할지는 아직 본인이 정하지 않은 열린 결정입니다. 정해지기 전에는 새 색을 넣지 않습니다.

## Typography

**Display Font:** SeoulNamsan EB 800 (대체: Noto Sans KR, Apple SD Gothic Neo, Malgun Gothic, sans-serif)
**Body Font:** SeoulNamsan M 500 (같은 대체 순서)
**Label Font:** SeoulNamsan B 700 (같은 대체 순서)

**Character:** 서울남산체 한 벌을 굵기만 바꿔 씁니다. 표제는 800에 행간 1.15, 자간 -0.02em으로 꽉 차게, 본문은 500에 행간 1.5로 느슨하게 둡니다. 한국어 줄바꿈은 `word-break:keep-all`로 낱말 단위를 지키고, 표제는 `text-wrap:balance`를 씁니다.

### Hierarchy
- **Display hero** (800, 40px, 1.15): 화면을 차지한 주제의 표제입니다. 방문객 화면의 작품 제목, 작품 확인 결과, 권한 없음 화면에 씁니다. 가게 화면의 상태 문장은 `clamp(40px,12vw,56px)`에 자간 -0.03em으로 더 키웁니다.
- **Display** (800, 34px, 1.15): 단계나 구역의 표제입니다. 작가 신청 단계, 관리자 "면 현황"에 씁니다(`.t-display`).
- **Title** (800, 22px, 1.15): 판과 작은 구역의 제목입니다. "지금 문 연 가게", "확인이 필요한 신청"에 씁니다(`.t-title`).
- **Button** (700, 19px): 주 단추 글자입니다.
- **Body strong** (700, 17px): 가게 이름처럼 본문에서 먼저 읽혀야 하는 줄입니다.
- **Body** (500, 16px, 1.5): 기본 본문입니다.
- **Body small** (500 또는 700, 15px): 작품 설명, 표의 칸, 위치와 상태 한 줄, 알림 문장입니다. 설명 문단은 폭을 24~32ch로 제한합니다.
- **Label** (700, 14px): 입력칸 이름, 작가 줄입니다(`.t-label`).
- **Small** (500, 13px): 예시, 조건, 표 머리글, 각주입니다(`.t-small`). 이보다 작게 쓰지 않습니다.

숫자는 `font-variant-numeric:tabular-nums`(`.num`)로 자릿수를 맞춥니다.

### Named Rules
**"굵기 셋" 규칙.** 800은 표제, 700은 단추와 라벨과 상태 낱말, 500은 본문입니다. 다른 굵기와 다른 서체를 섞지 않습니다.

**"제목 위 머리표 없음" 규칙.** 제목 위에 작은 대문자 라벨이나 분류 표시를 얹지 않습니다. 화면 맨 위의 한 줄은 "창동 골목 1 · 셔터 1 · 켜짐"처럼 지금 어디이고 어떤 상태인지를 적는 줄입니다.

## Layout

- **좁은 화면(600px 미만, 방문객·가게·작가·로그인의 기준):** 기준 390x844입니다. 한 구역이 `100dvh`를 차지하고, 세로로 `scroll-snap-type:y mandatory`와 `scroll-snap-stop:always`로 한 면씩 멈춥니다. 좌우 안쪽 여백은 24px(`--s5`)이고, 위아래는 `max(24px, env(safe-area-inset-*))`로 노치를 피합니다.
- **한 면의 구성:** 맨 위에 위치와 상태 한 줄(왼쪽), 순번이나 "나가기"(오른쪽). 내용은 아래쪽에 붙입니다(`align-content:end`). 표제, 보조 한 줄, 주 단추 순서이고 주 단추가 엄지 닿는 곳에 옵니다. 맨 아래에 "위로 넘기면 셔터 2"처럼 다음 것을 글로 알려 줍니다.
- **오른쪽 아이콘 단추 줄:** 방문객 화면은 아래 묶음의 오른쪽 위에 52px 아이콘 단추를 세로로 쌓고(언어, 가게, 다음 면) 각 단추 아래에 이름을 적습니다.
- **관리자 화면:** 900px부터 `200px / 1fr / 300px` 세 단(1280px부터 `220px / 1fr / 340px`), 높이 `100dvh`입니다. 왼쪽은 글자만 있는 메뉴, 가운데는 표(안쪽 여백 32px, 아래 48px), 오른쪽은 고른 면 하나가 세로로 통째로 차지하는 판입니다. 900px 아래에서는 한 단으로 흐릅니다. 메뉴는 위의 가로 줄(옆으로 넘김)이 되고, 고른 면은 그 아래에 붙어 있으며(`position:sticky`, 화면 높이 720px 이상일 때), 표가 그 밑으로 지나갑니다.
- **간격:** 4, 8, 12, 16, 24, 32, 48px 일곱 단계(`--s1`~`--s7`)만 씁니다. 묶음 안은 8~16px, 묶음 사이는 24px, 구역 사이는 32~48px입니다.
- **누르는 크기:** 주 단추 60px, 아이콘 단추와 입력칸 52px, 글자 단추와 선택 줄 48px, 표 안의 작은 단추 44px입니다.

**"한 화면 한 주제" 규칙.** 새 화면을 만들 때 먼저 "이 화면을 통째로 차지하는 한 가지가 무엇인가"를 정합니다. 그 한 가지가 화면 전체(또는 PC에서는 한 단 전체)를 차지하고, 나머지는 그 위의 글 몇 줄과 단추 하나입니다.

### 화면 크기별 배치 (모든 화면 공통)

모든 화면은 휴대폰과 PC에서 함께 씁니다. 좁은 화면을 기본으로 쓰고 `min-width`로 넓혀 갑니다. 화면 크기에 따라 기능을 빼지 않습니다.

| 조건 | 작품이 있는 화면 (방문객, 작가) | 관리자 | 그 밖 (가게, 로그인, 권한 없음) |
| --- | --- | --- | --- |
| 600px 미만 | 작품이 화면 전체, 글과 단추는 아래에 전폭 | 한 단. 메뉴 줄, 고른 면, 표 순서 | 한 단 |
| 600px 이상 | 작품이 화면 전체, 글과 단추는 왼쪽 아래 472px 단(`--col`). 아이콘 단추는 가로 한 줄 | 위와 같음 | 가운데 472px 단 |
| 900px 이상 | 왼쪽 절반은 글, 오른쪽 절반은 작품. 가림막 없음 | 세 단 | 위와 같음 |
| 높이 560px 이하 (눕힌 휴대폰) | 방문객은 글을 왼쪽, 단추를 오른쪽 두 단으로 | 고른 면을 붙이지 않고 흘려보냄 | 내용이 넘치면 세로로 넘김 |

- **표는 놓인 자리의 너비를 봅니다.** `.board`에 `container-type:inline-size`를 주고, 860px 아래에서 가게와 할인권 칸을, 640px 아래에서 자리와 밝기 칸을 뺍니다. 빠진 값은 고른 면에서 보입니다.
- **작가 화면의 작품은 900px부터 오른쪽 절반에 고정됩니다.** 두 단계 내내 보입니다.
- **할인권은 600px부터 왼쪽 단 안의 노란 면(네 모서리 16px)입니다.** 좁은 화면에서만 화면 아래 전폭입니다.
- **마우스가 있으면** 단추에 올렸을 때 불투명도 0.86으로 반응합니다(`@media (hover:hover)`). 기능을 올려놓기에만 걸지 않습니다.
- **확인한 크기:** 390x844, 844x390, 768x1024, 1440x900.

## Elevation & Depth

평평합니다. 깊이는 그림자가 아니라 작품 위에 얹는 어두운 띠(scrim)로 만듭니다.

- **위 띠** (`--scrim-top`, 높이 140px): 작품 위쪽의 위치와 상태 한 줄을 읽히게 합니다.
- **아래 띠** (`--scrim-bottom`, 높이 66~74%): 투명에서 시작해 46% 지점에서 검정 88%, 끝은 `--void`가 됩니다. 표제와 단추가 놓이는 자리입니다.
- **꺼진 면:** 작품 전체를 검정 62%로 덮고 "가게 영업 중이라 꺼짐"처럼 이유를 글로 적습니다.
- **결과 덮개:** 작품 확인 결과는 작품을 화면 전체에 둔 채 검정 50%에서 92%(62% 지점)로 덮습니다.

### Shadow Vocabulary
- **올라온 판** (`box-shadow: 0 -24px 60px #000c`, 뒤 가림 `#000a`): 아래에서 올라오는 판(dialog) 한 곳에만 씁니다.
- **작품 위 작은 글자** (`text-shadow: 0 1px 8px #000, 0 0 2px #000`): 띠 밖으로 나갈 수 있는 아이콘 단추 이름에만 씁니다.

### Named Rules
**"위아래 띠" 규칙.** 작품 위에 글을 올릴 때는 반드시 위 띠와 아래 띠를 둘 다 깝니다. 작품이 밝든 어둡든 글이 읽혀야 합니다. 글 뒤에 따로 상자나 반투명 판을 깔지 않습니다.

## Shapes

모서리는 16px(`--r`) 하나입니다. 단추, 입력칸, 할인권, 표의 고른 줄, 초점 고리가 모두 같은 값입니다. 높이 6~12px인 막대는 같은 16px를 받아 양끝이 둥근 막대가 됩니다.

예외 값은 없습니다. 화면 가장자리에 붙는 면은 붙은 쪽 모서리를 0으로 둡니다(아래에서 올라온 판과 받은 할인권은 위쪽만 16px).

상자 테두리는 없습니다. 단추, 카드, 입력칸에 `border`를 쓰지 않습니다. 구분은 여백과 1px 선(`box-shadow: inset 0 -1px 0 var(--line)`)으로 합니다. 초점은 흰 고리(`outline: 3px solid var(--ink); outline-offset: 3px`)로 보입니다.

아이콘은 24px 격자에 2px 둥근 선 한 벌이고(CSS mask, 글자색을 따름) 지금 있는 것은 위 화살표, 가게, 지구, 체크, 올리기, 닫기, 경고, 아래 꺾쇠입니다. 새 아이콘도 같은 굵기와 끝 모양으로 그립니다.

## Components

### Buttons
- **주 단추** (`.btn`): 흰 채움에 검정 글자, 높이 60px, 폭 100%, 700 19px. 한 화면에 하나입니다. 누르면 `scale(.97)`, 못 누를 때는 불투명도 0.32입니다.
- **노랑 면 위의 단추** (`.btn--dark`): `--on-light` 채움에 노랑 글자. 받은 할인권과 켜진 가게 화면에서 씁니다.
- **글자 단추** (`.btn--text`): 채움 없이 밑줄 글자, 높이 48px, 16px. 두 번째 선택지에 씁니다.
- **아이콘 단추** (`.iconbtn`): 52px 흰 채움에 검정 아이콘. 아래에 이름을 글로 적습니다. 누르면 `scale(.92)`.
- **표 안의 작은 단추:** 주 단추와 같은 모양에 높이 44px, 15px, 폭은 글자만큼(관리자 화면).
- **글:** 단추에는 누르면 일어날 일을 적습니다("할인권 받기", "지금 문 열기", "문 닫기", "빌려주기 멈추기", "이 면 끄기"). "확인", "켜기/끄기 스위치"처럼 상태만 보이는 표기는 쓰지 않습니다.

### Inputs / Fields
- **입력칸, 선택칸** (`.input`): `--field` 채움, 높이 52px, 좌우 16px, 테두리 없음. 선택칸은 오른쪽에 아래 꺾쇠 아이콘을 둡니다.
- **이름과 예시** (`.field`): 칸 위에 이름(700 14px), 칸 아래에 예시나 조건(13px, 흐린 글자)을 적습니다. 예시는 칸 안이 아니라 칸 아래에 "예: 홍길동"으로 적습니다.
- **선택 줄** (`.check`): 네모 상자를 두지 않고 줄 전체를 누릅니다. `--field` 채움, 모서리 16px, 안쪽 여백 16px. 체크 전에는 흐린 체크와 "눌러서 동의하기", 체크 후에는 흰 체크와 "동의했습니다"를 적습니다.
- **오류** (`.notice`): 경고 아이콘과 굵은 15px 문장을 단추 바로 위에 둡니다. 색은 바꾸지 않습니다.

### 줄 목록과 표
- **줄** (`.rows`): 상자 없이 위아래 16px 여백과 아래 1px 선으로 나눕니다. 왼쪽에 이름, 오른쪽에 보조 정보.
- **표** (관리자): 머리글 13px 700 흐린 글자, 칸 15px, 줄마다 아래 1px 선. 고른 줄은 흰 채움에 검정 글자이고 양끝 모서리 16px입니다. 첫 칸은 800.
- **상태 칸:** 상태를 낱말로 적습니다("켜짐", "가게 영업 중", "빈 면", "대여 중지", "관리자가 끔", "밝기 초과"). "켜짐"만 노랑 글자이고 "밝기 초과"는 경고 아이콘이 붙습니다.
- **밝기 막대:** 72px 폭 6px 높이 막대 옆에 "측정값 / 기준값" 숫자를 같이 적습니다.

### 아래에서 올라오는 판 (`dialog.sheet`)
폭 `min(100%, 520px)`, 최대 높이 86dvh, 검정 바탕, 위쪽 모서리만 16px. 420ms에 아래 40% 지점에서 올라옵니다. 600px부터는 화면 가운데에 뜨고 네 모서리가 모두 16px입니다. 안에는 제목, 줄 목록, 주 단추 하나("이 가게로 정하기")가 들어갑니다.

### 작품 면 (방문객 `.face`, 작가 `.step--art`, 관리자 `.pane`)
작품을 `background: center/cover`로 화면이나 단 전체에 깔고 위 띠와 아래 띠를 얹습니다. 위에는 위치와 상태 한 줄, 아래에는 표제와 보조 줄과 단추가 놓입니다. 작품이 없으면 내용을 가운데에 두고 "아직 걸린 작품이 없습니다"처럼 글로 적습니다.

### 할인권 (`.coupon`)
상태는 넷이고 전부 글로 적습니다.
1. 받기 전: 흰 주 단추 "할인권 받기".
2. 받음: 아래에서 노랑 면이 올라와(420ms, `clip-path`) 화면 아래 전체가 할인권이 됩니다. "국숫집 가 할인권", "가게에서 이 화면을 보여 주세요.", 단추 "가게에서 사용하기".
3. 사용함: 노랑 면이 꺼지고 노랑 글자로 체크 아이콘과 "사용 완료 21:04"가 남습니다.
4. 가게 영업 종료: 단추가 흐려지고(0.32) 글이 "가게가 문을 닫았습니다"로 바뀝니다.

### 켜고 끄는 화면 (가게 `.state`)
화면 전체가 상태입니다. 켜지면 노랑 면이 아래에서 위로 화면을 채우고(420ms) 글자가 `--on-light`로 바뀝니다. 꺼지면 검정입니다. 가운데에 상태 문장("지금 문을 열었습니다"), 그 결과("셔터 1, 셔터 4의 작품은 꺼져 있습니다."), 언제부터인지를 적고, 아래 단추에는 반대 동작을 적습니다. 단추에는 `aria-pressed`를 둡니다.

### 진행과 기간 막대
- **기간 막대:** 높이 12px 두 칸, 고른 회차만 흰색, 아래에 "1일 / 15일 / 말일"을 적습니다.
- **확인 중 막대:** 높이 6px, 끝을 알 수 없는 기다림 표시입니다. "작품을 확인하고 있습니다"와 예상 시간("20초 안에 끝납니다")을 같이 적습니다. 상태 전환이 아닌 유일한 반복 움직임이며 확인이 끝나면 사라집니다.

### Navigation
- **휴대폰:** 메뉴 띠가 없습니다. 넘김이 이동이고, 맨 위 오른쪽에 "나가기" 글자 링크만 둡니다.
- **관리자:** 왼쪽 220px에 글자만 있는 목록. 지금 화면은 흰색 800에 2px 밑줄, 나머지는 흐린 700입니다. 아이콘이나 채움 상자를 쓰지 않습니다.

### Motion
- 상태가 바뀔 때만 움직입니다. `--fast` 220ms(누름, 결과 나타남), `--slow` 420ms(노랑 면이 켜짐, 판이 올라옴, 사용 완료 표시), 곡선은 `--ease`(`cubic-bezier(.16,1,.3,1)`) 하나입니다.
- 켜짐은 항상 아래에서 위로 올라오는 `clip-path` 전환입니다. 새 화면의 "켜짐"도 같은 방향을 씁니다.
- `prefers-reduced-motion: reduce`이면 모든 전환과 애니메이션이 즉시 바뀝니다.
- 처음 열릴 때의 등장 애니메이션, 스크롤에 따라 나타나는 효과, 떠다니는 장식은 없습니다.

## Do's and Don'ts

### Do:
- **Do** 화면마다 통째로 차지할 한 가지를 먼저 정하고 그것을 `100dvh`(PC에서는 한 단 전체)에 둡니다.
- **Do** 노랑(`--light`) 면은 켜진 상태와 받은 할인권에만 씁니다.
- **Do** 상태를 글로 적습니다("켜짐", "가게 영업 중이라 꺼짐", "사용 완료 21:04"). 색만으로 알리지 않습니다.
- **Do** 단추에 누르면 일어날 일을 적습니다("지금 문 열기", "이 면 끄기").
- **Do** 오류와 주의는 경고 아이콘과 굵은 글자로 적습니다.
- **Do** 모서리는 `var(--r)` 16px, 간격은 `--s1`~`--s7`만 씁니다.
- **Do** 작품 위에 글을 올릴 때 위 띠와 아래 띠를 둘 다 깝니다.
- **Do** 움직임은 상태 전환에만, 220~420ms와 `--ease`로 넣고 줄임 설정을 따릅니다.
- **Do** 실제가 아닌 값에는 "시연용"을 화면에 적습니다("시연용 작품", "시연용 시각", "밝기와 방문 수는 시연용 값입니다").
- **Do** 설명은 -습니다체로, 인용은 큰따옴표로 적습니다.

### Don't:
- **Don't** 단추, 카드, 입력칸에 테두리(`border`)를 두르지 않습니다.
- **Don't** 16px가 아닌 모서리 값을 새로 만들지 않습니다.
- **Don't** 회색 면(`--field`)을 입력칸 밖의 카드나 구역 바탕에 쓰지 않습니다.
- **Don't** 본인 결정 없이 빨강이나 주황 같은 경고색을 넣지 않습니다. 남색과 주황을 함께 쓰지 않습니다.
- **Don't** 노랑을 강조, 링크, 선택 표시, 장식에 쓰지 않습니다.
- **Don't** 크기 같은 카드를 여러 장 쌓거나 3등분으로 늘어놓고 위에 메뉴 띠를 두지 않습니다.
- **Don't** 제목 위에 작은 머리표를 얹거나 문단 왼쪽에 색 세로줄을 두지 않습니다.
- **Don't** 페이지 바탕에 미색, 베이지, 옅은 청록을 타지 않습니다. 바탕은 `--void`입니다.
- **Don't** 처음 열릴 때의 등장 효과나 스크롤 연출을 넣지 않습니다.
- **Don't** 실제 가게 이름, 실제 작가 작품, 실측 조도를 만들어 내지 않습니다.

## 아직 만들지 않은 화면이 물려받는 규칙

완성본에 없는 화면은 위 규칙을 그대로 따릅니다. 아래는 화면별로 "통째로 차지하는 한 가지"와 주의할 점입니다. 구성 자체는 본선에서 정합니다.

1. **골목 진단 지도 (관리자, PC)**
   지도가 가운데 단 전체를 차지합니다. 고른 골목 하나가 오른쪽 340px 판을 차지합니다. 지도 바탕은 `--void`에 맞는 어두운 양식을 쓰고, 골목 점수는 숫자와 낱말로 적습니다. 노랑은 켜진 면에만 쓰고 점수의 높낮이는 흰색의 밝기나 굵기로 구분합니다.
2. **가상 전시 (작가, 관리자)**
   셔터에 걸린 작품 한 점이 화면을 차지하고 위 띠와 아래 띠를 얹습니다. 밝기 판정은 "측정값 / 기준값" 숫자와 낱말("통과", "밝기 초과")로 적고, 초과는 경고 아이콘과 굵은 글자로 알립니다.
3. **점등 제어 (관리자, PC)**
   면 현황 표와 같은 표, 같은 고른 줄 표시를 씁니다. 켜진 면은 "켜짐" 노랑 글자, 단추는 "이 면 끄기", "이 면 다시 켜기"처럼 동작을 적습니다.
4. **점등 플레이어 (시연 화면 3대)**
   작품이 화면 전체입니다. 차례로 밝아지는 것은 상태 전환이므로 움직임을 쓰되 `--slow`와 `--ease`를 기준으로 하고, 켜짐은 아래에서 위로 올라오는 방향을 씁니다. 글은 위 띠 위의 위치와 상태 한 줄만 둡니다.
5. **기록 (관리자, PC)**
   상자 없는 줄 목록이나 표로 적습니다. 숫자는 `.num`, 시각과 건수는 낱말과 단위를 붙입니다. 시연용 값이면 표 위에 그렇다고 적습니다.

## Next.js에서 쓰는 법

1. **서체**
   `design/shared/fonts/`의 `SeoulNamsanM.woff2`(500), `SeoulNamsanB.woff2`(700), `SeoulNamsanEB.woff2`(800)를 `public/fonts/`로 옮기고 `app/globals.css` 맨 위에 아래처럼 적습니다. 세 파일은 한글 2,350자(KS X 1001)와 ASCII, 일부 기호(·, ㎡, ~)만 담은 부분 글꼴입니다. 한자와 가나는 들어 있지 않아 일본어와 중국어 작품 설명은 대체 서체로 보입니다. "힣"처럼 2,350자 밖의 한글도 대체 서체로 보입니다.

   ```css
   @font-face{font-family:"SeoulNamsan";src:url(/fonts/SeoulNamsanM.woff2) format("woff2");font-weight:500;font-display:swap}
   @font-face{font-family:"SeoulNamsan";src:url(/fonts/SeoulNamsanB.woff2) format("woff2");font-weight:700;font-display:swap}
   @font-face{font-family:"SeoulNamsan";src:url(/fonts/SeoulNamsanEB.woff2) format("woff2");font-weight:800;font-display:swap}
   ```

2. **토큰**
   `design/shared/tokens.css`의 `:root` 블록을 `app/globals.css`에 그대로 옮깁니다. 이름을 바꾸지 않습니다.

   ```css
   :root{
     --void:#0B0B0C; --ink:#FFFFFF; --dim:#A8A8AE; --line:#2C2C30; --field:#18181B;
     --light:#FFE14A; --on-light:#16140A;
     --scrim-top:linear-gradient(rgb(0 0 0/.62),transparent);
     --scrim-bottom:linear-gradient(transparent,rgb(11 11 12/.88) 46%,var(--void));
     --r:16px;
     --s1:4px; --s2:8px; --s3:12px; --s4:16px; --s5:24px; --s6:32px; --s7:48px;
     --ease:cubic-bezier(.16,1,.3,1); --fast:220ms; --slow:420ms;
     --font:"SeoulNamsan","Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif;
     color-scheme:dark;
   }
   ```

   컴포넌트에서는 값을 직접 적지 않고 `var(--light)`, `var(--r)`, `var(--s5)`처럼 씁니다. Tailwind를 쓰더라도 기본 회색, 기본 모서리, `border` 유틸리티 대신 이 변수를 씁니다. `tokens.css`의 기본 부품(`.btn`, `.input`, `.rows`, `dialog.sheet`, `.i`)과 줄임 설정 블록도 같이 옮깁니다.

3. **폴더와 얇은 페이지**
   페이지(`app/**/page.tsx`)는 가져오기와 배치만 합니다. 규칙과 데이터 처리는 `features/<기능>/model`에 둡니다. 완성본이 이미 이 구조입니다.

   | 경로 | 페이지 | 기능 폴더 | model이 가진 규칙 |
   | --- | --- | --- | --- |
   | `/s/[면 번호]` | 방문객 | `features/coupon` | 할인권 상태 전환(`next`), 가장 가까운 문 연 가게(`nearest`) |
   | `/shop` | 가게 | `features/shop-open` | 면이 켜지는 조건(`facesLit`), 상태별 문장(`copy`) |
   | `/artist` | 작가 | `features/artwork-apply` | 작품 확인 판정(`verdict`), 상태별 문장(`copy`) |
   | `/admin` | 관리자 | `features/admin-board` | 면 상태 판정(`faceStatus`) |
   | `/login`, 권한 없음 | 들어가기 | `features/auth` | 역할별 첫 화면, 접근 허용(`allowed`) |

   화면에 보이는 상태 문장은 model의 `copy`가 돌려주고 ui는 그리기만 합니다. 새 화면도 `features/<기능>/{ui,model}`을 먼저 만들고 페이지에서 조립합니다. `data.js`의 시연용 값은 Supabase 조회로 바꿉니다.

## 미정과 규칙으로 삼지 않은 것

- **미정:** 경고색 하나를 추가할지(본인 결정 대기). 로고와 문구 AI 검사를 본선 범위에 넣을지.
- **완성본에 있지만 규칙으로 삼지 않은 것:** 12px 글자(아이콘 단추 이름, 메뉴의 "본선에서 만듦"), 26px, 28px, 44px 표제 크기, 글 선택 영역의 노랑 바탕, 로그인과 권한 없음 화면의 페이지 안 `<style>`. 다시 만들 때는 위 Typography 단계와 `features/auth`로 맞춥니다.
- **다시 만들 때 고칠 것:** 노랑 면 위에서는 흰 초점 고리가 보이지 않습니다. 줄임 설정에서 확인 중 막대가 0.01ms 간격으로 무한 반복됩니다(`animation-iteration-count:1`이 빠져 있음).
