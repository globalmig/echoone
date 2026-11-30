# 에코원 (ECHOONE)

칠보세라믹 기반 온열 제품을 소개하는 에코원 공식 홈페이지입니다. 회사 소개와 카테고리별 제품 정보를 제공하며, 제품 데이터는 Supabase에서 조회합니다.

## 기술 스택

| 구분 | 기술 |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| UI | React 19, Tailwind CSS 4 |
| Database / BaaS | Supabase |
| 캐러셀 | react-slick, slick-carousel |
| 유틸 | clsx, tailwind-merge |
| Lint | ESLint |

## 폴더 구조

```
echoone/
├─ app/                         # App Router 페이지 및 API
│  ├─ api/
│  │  └─ product/route.ts       # 제품 목록 조회 API
│  ├─ company/page.tsx          # 회사 소개 페이지
│  ├─ product/[category]/page.tsx  # 카테고리별 제품 목록 페이지
│  ├─ layout.tsx                # 공통 레이아웃 (Header/Footer, 메타데이터)
│  ├─ page.tsx                  # 메인 홈 페이지
│  └─ globals.css               # 전역 스타일
├─ components/
│  ├─ board/                    # 제품 리스트/아이템 컴포넌트
│  ├─ common/                   # Header, Footer, TabMenu, CategoryBanner, Skeleton
│  └─ slide/                    # 메인 배너 슬라이드
├─ datas/
│  ├─ category.ts               # 카테고리/배너 정적 데이터
│  └─ products.ts               # API 실패 시 사용하는 제품 fallback 데이터
├─ lib/
│  ├─ supabase/
│  │  ├─ client.ts              # 브라우저용 Supabase 클라이언트 (anon key)
│  │  └─ server.ts              # 서버용 Supabase 클라이언트 (service role key)
│  └─ utils.ts                  # 클래스네임 병합 등 공용 유틸
└─ public/                      # 이미지, 아이콘 등 정적 리소스
```

## 기능 명세표

| 기능명 | 설명 | API |
| --- | --- | --- |
| 메인 페이지 | 메인 슬라이드 배너와 제품 카테고리, 회사 소개 요약을 노출 | - |
| 회사 소개 | 에코원 및 칠보세라믹 소개 콘텐츠 제공 | - |
| 제품 카테고리 목록 | 전신 온열 케어 / 부분 집중 케어 / 생활 밀착형 케어 / 건강 제품 / 조절기 카테고리별 탭 메뉴 및 배너 제공 | - |
| 제품 목록 조회 | 선택한 카테고리에 해당하는 제품 목록을 조회, 로딩 중 스켈레톤 UI 노출, API 실패 시 로컬 데이터로 대체 | `GET /api/product` |

## 환경 변수

`.env` 파일에 아래 변수를 설정해야 합니다. (키 값은 절대 커밋/공유하지 않습니다.)

| 변수명 | 설명 |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase 프로젝트 URL. 클라이언트/서버 공통으로 사용 |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon(공개) 키. 브라우저에서 사용하는 공개 API 키 (`lib/supabase/client.ts`) |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role 키. 서버 전용 API 라우트에서 사용되는 관리자 권한 키 (`lib/supabase/server.ts`), 절대 클라이언트에 노출 금지 |

## 개발 시작 명령어

```bash
# 1. 의존성 설치
npm install

# 2. 개발 서버 실행 (http://localhost:3000)
npm run dev

# 3. 프로덕션 빌드
npm run build

# 4. 프로덕션 서버 실행
npm run start

# 5. 린트 검사
npm run lint
```
