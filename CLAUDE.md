# 작업 규칙

## Git 워크플로우

- **작업 시작 전**: 항상 `git pull origin main`으로 최신 코드로 맞춘 뒤 시작한다.
- **작업 완료 후**: `main` 브랜치에 push한다. Vercel이 `main`에 연결돼 있어 push하면
  자동으로 운영 배포(production deploy)가 시작된다 — 별도로 `./deploy.sh`를
  실행할 필요가 없다.
- 커밋은 Korean 메시지 + 아래 footer를 붙인다(세션 시스템 안내에 현재 footer가
  명시돼 있으면 그쪽을 우선한다):
  ```
  Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>
  ```
