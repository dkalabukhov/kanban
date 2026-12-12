frontend:
	npm run dev:frontend

backend:
	npm run dev:backend

backend-test:
	npm run test -w backend

.PHONY: frontend backend backend-test