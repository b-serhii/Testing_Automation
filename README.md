# Лабораторна №10 — ШІ в автоматизації та захист проєкту

Проєкт продовжує описану архітектуру ЛР №6, №8 (Swag Labs, варіант 1); **не є клоном ЛР №9**. Початковий репозиторій ЛР №9 не був наданий. Для трьох рівнів додано власний локальний сервіс розрахунку замовлення (src/quote.ts, src/server.ts), а не приписано Swag Labs неіснуючий публічний API. Усі файли підготовлено за допомогою ChatGPT; результати реальних перевірок окремо в evidence/. Ніяких приватних облікових даних у коді; `secret_sauce` — публічні дані навчального сайту, `.auth/` ігнорується.

## Обсяг та архітектура

20 unit (11 discount, 9 quote), 6 HTTP API (локальний сервіс), 32 UI (30 функціональних, 2 visual), загалом 58 сценаріїв без setup і навчальних faults. UI включає 15 межових прізвищ, два тести варіанта №1 ЛР8 та перевірку суми overview. Значення UI не підтверджені в цьому середовищі. Піраміда: грошова арифметика/межі — unit; HTTP статус і формат — API; критичні дії користувача та відображення — UI. UI-число збільшує обов’язкова параметризація 15 прізвищ. Не дублюємо всі арифметичні межі на UI.

- `src/` — discount, quote, HTTP server; `tests/unit`, `tests/api`, `tests/ui` — три рівні.
- `tests/pages/shop.ts` — POM, компоненти Header, ProductCard, ProductDetails; `tests/fixtures` — test.extend; `tests/data` — Faker і JSON.
- `experiments/` — відповіді A/B/C, незалежні оракули, кандидати; `scripts/experiments.mjs` — відтворення мутацій із поверненням коду.
- `agents/` — план, аудит, два навмисні падіння поза звичайним набором; `offline_fixture/` — допоміжна модель для візуального пояснення.
- `.github/workflows/qa.yml` — unit/typecheck/lint, 2 шардовані задачі UI/API, blob → merge HTML, артефакти; окремий visual job перевіряє наявність схвалених еталонів. CI не запускали.

## Запуск на Mac (Node.js 22 рекомендовано)

```bash
npm install
npx playwright install chromium
npm run typecheck
npm run lint
npm run test:oracle
npm run test:unit
npm run test:variant
npm run test:names
npm run test:playwright
npm run test:parallel
npm run report
```

`npm run test:parallel` виконує UI/API без visual (ще немає контейнерного еталона), 4 workers × 5 повторів, окремий setup. Після схвалення еталона — `npm run test:parallel:all` у контейнері. Звичайний прогін не включає навмисні помилки. Якщо npm/браузери недоступні, `npm run test:offline` використовує Node.js 22 із вбудованим runner для тих самих JSON-кейсів, фактичні HTTP-запити на loopback. Це не Vitest і не Playwright Test. Дані згенеровано один раз; під час тестів модель не викликається.

## Docker + visual (робити на Mac із Docker Desktop)

```bash
docker build -t qa-lab10:1.57 .
docker run --rm --ipc=host -v "$PWD/tests/snapshots:/app/tests/snapshots" -v "$PWD/playwright-report:/app/playwright-report" -v "$PWD/test-results:/app/test-results" qa-lab10:1.57 npm run visual:baseline
docker run --rm --ipc=host -v "$PWD/tests/snapshots:/app/tests/snapshots" -v "$PWD/playwright-report:/app/playwright-report" -v "$PWD/test-results:/app/test-results" qa-lab10:1.57 npm run test:visual
npm run test:visual
# expected negative demo: do not update approved snapshots
docker run --rm --ipc=host -v "$PWD/tests/snapshots:/app/tests/snapshots" -v "$PWD/playwright-report:/app/playwright-report" -v "$PWD/test-results:/app/test-results" qa-lab10:1.57 npm run visual:problem
npm run report
```

Перед командами `mkdir -p tests/snapshots playwright-report test-results`. Копіюй/перейменовуй результати після кожного прогону, бо report перезаписується. Поріг 0.01, fullPage, animations disabled. Шлях еталона спеціально однаковий між ОС для порівняння; контейнерний еталон не оновлювати локально. На Linux/macOS відмінність залежить від шрифтів, рендерингу і версії браузера. Для problem_user використовується той самий тест і еталон; візуальна різниця має бути оцінена за реальним diff. Форма checkout маскує лише поля згенерованих даних; інші дефекти залишаються видимими.

Після перегляду еталонів додай їх до Git, тоді для всього набору:

```bash
docker run --rm --ipc=host -v "$PWD/tests/snapshots:/app/tests/snapshots" -v "$PWD/playwright-report:/app/playwright-report" -v "$PWD/test-results:/app/test-results" qa-lab10:1.57 npm run test:parallel:all
```

## Агенти

`npm run agents:init`; далі `agents/README.md`. Потрібен VS Code із агентним циклом. Збережені план і кандидат є чернетками ChatGPT, не підробленими результатами planner/generator/healer.

## Публікація

`git status`; `git remote -v`; якщо немає origin — `git remote add origin https://github.com/b-serhii/Testing_Automation.git`; `git push -u origin lab10-variant1`. Історія окремої навчальної гілки не містить ЛР9; не використовуй force push. Після `npm install` зафіксуй package-lock.json, а CI/Docker переведи з npm install на npm ci. Lock-файл неможливо коректно отримати без мережі. В Actions завантаж combined-html-report, traces, unit-evidence, visual-report.

## Статус доказів

У evidence/: реальні нативні експерименти Node.js (A/B/C, 5 мутацій discount, 3 quote до і після, 6 API); локальна HTML-модель Chromium (15 прізвищ, 0% повтор/маска, 3.837% точного RGB diff після зміни умовного зображення). Це не зовнішній Swag Labs, не Docker, не Playwright screenshot matcher. Немає фактичних результатів Vitest, агентів, контейнера, GitHub Actions або повторного UI-набору. Причини: EAI_AGAIN, ERR_BLOCKED_BY_ADMINISTRATOR, Docker відсутній. Потрібні реальні запуски на Mac. Немає трьох окремих розмов: відповіді A/B/C підготовлено у цій розмові, тому їх треба повторити незалежно для методичної чистоти.


## Оновлений комплект звіту

Академічний Word-звіт із титулом за ЛР №9 і блок-схемою: `docs/ЛР_10_звіт_виправлений.docx`. Фактичні локальні протоколи та їхні зображення — у `evidence/`; деталі й розмежування незапущених етапів — `docs/ПРОЧИТАТИ_ПЕРЕД_ЗДАЧЕЮ.md`.
