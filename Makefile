init:
	npx create-next-app@latest . --typescript
up:
	docker compose up -d

build:
	docker compose build

down:
	docker compose down

restart:
	docker compose restart

logs:
	docker compose logs -f

app:
	docker compose exec app sh

npm-install:
	docker compose exec app npm install

dev:
	docker compose exec app npm run dev

lint:
	docker compose exec app npm run lint