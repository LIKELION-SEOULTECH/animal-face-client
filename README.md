# 동물상 테스트 🦊

AI가 얼굴 사진을 분석해 어떤 동물상인지 알려주는 웹 애플리케이션입니다.

## 기술 스택

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4**
- **React Router v7**

## 주요 기능

- 카메라 촬영 또는 갤러리에서 이미지 업로드
- 성별 선택 후 AI 얼굴 분석
- 동물상 결과 및 일치도 표시
- 대표 연예인 매칭
- 결과 공유

## 시작하기

```bash
# pnpm
pnpm install
pnpm dev

# npm
npm install
npm run dev
```

## 프로젝트 구조

```
src/
├── App.tsx                   # 레이아웃 (Header + Outlet)
├── main.tsx                  # 라우트 정의 (createBrowserRouter)
├── index.css                 # Tailwind 설정 + 커스텀 폰트/테마
│
├── pages/
│   ├── HomePage.tsx          # 홈 화면 (업로드 + 로딩 모달)
│   └── ResultPage.tsx        # 결과 화면
│
├── components/
│   ├── Header.tsx            # 상단 헤더 (로고 + 언어 선택)
│   ├── Button.tsx            # 공용 버튼 (<button> / <label+input> 통합)
│   ├── AnimalSpinner.tsx     # SVG 원형 스피너
│   ├── LoadingModal.tsx      # 분석 중 로딩 모달
│   ├── Home/
│   │   ├── AnimalSlider.tsx  # 동물 이미지 무한 슬라이더
│   │   ├── GenderToggle.tsx  # 성별 선택 토글
│   │   └── UploadButtons.tsx # 카메라/갤러리 업로드 버튼
│   └── Result/
│       ├── ResultCard.tsx    # 결과 카드 조합 컴포넌트
│       ├── AnimalResultCard.tsx  # 이미지 + 동물명 + 일치도 + 프로그레스바
│       └── CelebrityCard.tsx    # 대표 연예인 섹션
│
├── data/
│   └── mockResults.ts        # 목업 분석 결과 데이터
│
└── types/
    └── index.ts              # 공용 타입 (AnalysisResult, Gender 등)
```

## 폰트

`public/fonts/`에 아래 폰트 파일이 필요합니다.

- `LaundryGothicBold.woff`
- `LaundryGothicRegular.woff`

## 정적 자산

```
public/
├── fonts/        # 커스텀 폰트
├── slider/       # 슬라이더용 동물 이미지
└── spinner/      # 스피너용 동물 아이콘 (SVG)
```
