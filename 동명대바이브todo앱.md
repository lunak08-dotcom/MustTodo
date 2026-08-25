# 동명대 바이브코딩 — MustTodo 앱 만들기 & 배포 전체 과정

파스텔톤 심플 Todo 앱 "MustTodo"를 기획 → 구현 → GitHub 업로드 → Vercel 배포까지 진행한 전체 과정 기록입니다.

---

## 1. 기획

**요청 내용**: HTML/CSS로 가장 간단한 스타일의 Todo 앱. 일정(날짜), 할일 입력, 리스트, 수정 관리 기능. 앱 이름은 **MustTodo**, 색상은 **파스텔톤**.

### 파일 구성 계획
- `index.html` — 화면 구조
- `style.css` — 파스텔톤 디자인
- `script.js` — 바닐라 JS 로직 (localStorage 저장)

### 데이터 모델
```js
{ id: string, text: string, date: string, done: boolean }
```
`localStorage` key: `mustTodoItems`

### 기능 목록
1. 입력창(텍스트) + 날짜 입력 + 추가 버튼
2. 리스트에 항목 표시 (날짜 오름차순 정렬)
3. 체크박스로 완료 표시 (취소선 처리)
4. 항목별 "수정" 버튼 → 인라인 편집 모드 → "저장"으로 확정
5. 항목별 "삭제" 버튼
6. `localStorage` 연동으로 새로고침해도 데이터 유지

### 디자인 방향
- 배경: 라벤더 → 민트 → 핑크 파스텔 그라데이션
- 포인트 색상: 파스텔 퍼플(`#b8a9f0`)
- 수정 버튼: 파스텔 블루, 삭제 버튼: 파스텔 코랄, 저장 버튼: 파스텔 그린
- 완료 항목: 취소선 + 흐리게 처리

---

## 2. 구현

`index.html`, `style.css`, `script.js` 3개 파일을 작성. 주요 로직:
- `loadTodos()` / `saveTodos()` — localStorage 읽기/쓰기
- `render()` — 목록을 날짜순으로 정렬해 화면에 그리기
- `addTodo()`, `toggleDone()`, `startEdit()`, `saveEdit()`, `deleteTodo()` — CRUD 함수

## 3. 로컬 테스트

Node/Python 등 실행 환경이 없어, PowerShell의 `System.Net.HttpListener`로 임시 정적 파일 서버(`serve.ps1`)를 띄워 `localhost`에서 실제 브라우저 동작을 확인:

- ✅ 항목 추가 → 리스트 반영
- ✅ 체크박스 클릭 → 완료 스타일(취소선) 적용 확인
- ✅ 수정 버튼 → 인라인 편집 → 저장 → 변경사항 반영 확인
- ✅ 새로고침 후에도 데이터 유지 확인 (localStorage 정상 작동)
- ✅ 삭제 → 목록에서 제거, 빈 상태 메시지("아직 등록된 할 일이 없어요") 표시 확인

테스트 완료 후 임시 서버 스크립트(`serve.ps1`)는 삭제.

---

## 4. GitHub에 커밋 & 업로드

### 4-1. GitHub에서 저장소 생성 (웹에서 직접)
1. [github.com/new](https://github.com/new) 접속 (`lunak08-dotcom` 계정)
2. Repository name: `MustTodo`
3. Visibility: **Public**
4. "Add a README file"는 **꺼둠** (로컬 파일과 충돌 방지)
5. Create repository → 저장소 주소 확인: `https://github.com/lunak08-dotcom/MustTodo.git`

### 4-2. 로컬 git 초기화 & 커밋
```bash
git init
git add index.html style.css script.js
git config user.email "lunak08@gmail.com"
git config user.name "lunak08"
git commit -m "Add MustTodo app"
```

### 4-3. 원격 연결 & push
```bash
git branch -M main
git remote add origin https://github.com/lunak08-dotcom/MustTodo.git
git push -u origin main
```
→ push 시 Windows Git Credential Manager가 뜨면 `lunak08-dotcom` 계정으로 로그인 (비밀번호/토큰은 직접 입력, Claude가 대신 입력하지 않음)

---

## 5. Vercel 배포

### 5-1. Vercel 가입/로그인
- [vercel.com](https://vercel.com) 접속 → "Continue with GitHub" → `lunak08-dotcom` 계정으로 로그인
- 2FA(2단계 인증) 설정 화면이 나오면 필수 아님 → "Skip securing my account"로 넘어가거나, 원하면 인증 앱 설정

### 5-2. 프로젝트 Import (주의: v0 채팅 화면과 다름)
- 처음 접속 시 "What do you want to create?" 라는 **v0(AI 앱 생성 챗봇)** 화면이 나올 수 있는데, 이건 저장소를 가져오는 화면이 아님
- 주소창에 `vercel.com/new` 직접 입력해서 이동해야 "Import Git Repository" 화면이 나옴

### 5-3. GitHub 연동 & Import
1. "Import Git Repository" 섹션에서 **GitHub** 버튼 클릭
2. GitHub 권한 요청 화면에서 저장소 접근 승인 (전체 또는 `MustTodo`만 선택)
3. 저장소 목록에 `lunak08-dotcom/MustTodo`가 보이면 **Import**

### 5-4. 프로젝트 설정
- Vercel Team: `lunak08-dotcom's projects`
- Project Name: `must-todo`
- Application Preset: **Other** (정적 HTML/CSS/JS, 빌드 불필요)
- Root Directory: `./` (기본값)
- Build and Output Settings / Environment Variables: 건드릴 필요 없음

### 5-5. Deploy
- **Deploy** 버튼 클릭 → 약 1분 내 배포 완료
- "Congratulations!" 화면에서 배포 주소 확인

### 최종 배포 주소
```
https://must-todo-pink.vercel.app
```

---

## 6. 이후 작업 흐름 (자동 배포)

한 번 GitHub 저장소와 Vercel 프로젝트가 연결되면:

1. 코드 수정 → **GitHub `main` 브랜치에 커밋 & push**
2. Vercel이 자동으로 감지 → **별도 요청 없이 자동 재배포**
3. 배포 완료 후 동일한 주소(`must-todo-pink.vercel.app`)가 최신 버전으로 갱신됨

즉, 다음부터는 "커밋해줘" 라고만 요청하면 되고, Vercel 배포는 자동으로 따라옵니다.

## 7. 새로운 앱을 또 만들 경우 참고사항

- **GitHub 계정 연동(Vercel ↔ GitHub)**: 한 번 승인해두면 계속 유지 → 다시 로그인/승인 불필요
- **개별 프로젝트(저장소) 연결**: 새 앱(새 저장소)마다 **최초 한 번은 Vercel에서 Import** 필요
  1. 새 GitHub 저장소 생성 + 커밋 push
  2. `vercel.com/new` → Import Git Repository → 저장소 선택 (로그인/인증 단계는 스킵됨) → Deploy
- 이후엔 그 앱도 동일하게 push → 자동 배포 흐름을 따름
