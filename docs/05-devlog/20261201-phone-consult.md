# PC 전화상담 안내 수정

## 변경 파일
- client/src/components/hospital/StickyCTA.tsx: PC는 전화번호 안내 스크롤, 모바일은 기존 tel 링크 유지.
- client/src/components/hospital/PhoneConsult.tsx: 실제 번호 안내, PC 복사 및 성공/실패 안내.
- client/src/components/hospital/FaqSection.tsx: FAQ 제목/카드와 전화번호/폼을 공통 그리드 행에 배치.
- client/src/utils/phoneConsult.ts: 기존 tel:01055071460을 공통 상수로 추출, 기기 판별과 접근성 스크롤 처리.
- client/src/styles.css: 데스크톱 카드 상단 정렬, 1100px 이하 세로 배치, 포커스 및 터치 영역.

## 검증
- npm run verify:build 통과: 구조 검사 129개, Python 환경, 스킬 검사, 타입 검사, 프로덕션 빌드.
- 브라우저 PC 1440/1280/1101/1100/768/390/320px: 가로 넘침 없음. PC의 좁은 창에서도 tel 대신 스크롤 유지.
- 데스크톱 FAQ 첫 카드와 폼 상단 차이 0px. 전화 안내 위치 110px, 키보드 Enter 및 포커스 이동 통과.
- 실제 클립보드 값 010-5507-1460 확인. 권한 실패 모의 상황의 안내 확인.
- Chromium iPhone/Android/iPad 기기 에뮬레이션에서 두 전화 링크 tel:01055071460 유지, PC 복사 버튼 미노출 확인.
- 기존 폼 성공/오류 UI는 API 응답 모의 처리로 검증. 운영 DB 저장이나 알림은 실행하지 않음.
- 운영 HTML 및 /api/health HTTP 200. 운영 JS에도 기존 tel 번호 확인.

## 배포 상태와 이어서 할 일
- 실제 소스: C:/0_CT/CT_official
- Git 원격: https://github.com/createtree2017/createtree-Official.git
- 작업 기준 및 원격 HEAD: b84b8c4b958857ff574300dd7f60ecc3d86757bd
- Railway 프로젝트: b17e6ac0-a975-43b4-bd37-474ac6970621 (창조트리_오피셜랜딩)
- production 환경: 938fb133-2c93-4aa6-86e2-c7e657f2973a
- 서비스: 1bb8d21a-cde2-41c2-a974-7a334fc4aa11 (createtree-Official)
- 연결 도메인: hospital.createtree.co.kr
- Railway CLI Unauthorized. 로그인된 브라우저에서 프로젝트/서비스/도메인을 확인했으나 이후 브라우저 연결이 사라져 로그인 완료 불가.
- 후속 사용자 !!푸시!! 승인으로 main에 변경사항을 푸시하여 연결된 Railway 자동 배포를 진행하고 운영 UI를 확인한다.
- 이번 변경 파일 6개만 커밋/푸시 대상에 포함. 기존 미추적 창조트리소개.md 유지.
- 실물 기기의 전화 앱 실행 및 실제 통화, 운영 DB 저장/알림은 미검증.

## Skill Impact Check
기존 CTA/상담 폼 범위의 개선이며 API, DB, 의존성 및 운영 정책 변경 없음. 스킬 설명 변경 불필요.
