# ЛР №9 — Контейнеризація та CI/CD, варіант 1

Проєкт Бойога Сергія Степановича. Відтворено 33 сценарії ЛР №8 за наданим Word-звітом і попереднім описом: 16 Swag Labs, 17 The Internet, плюс setup. Оригінального ZIP/репозиторію ЛР №8 у цьому запиті немає; історія цього архіву самостійна. Не підмінює оригінальний Git-граф.

## 1. Mac: встановлення та перевірка

Потрібні Node.js 20/22, Docker Desktop, Java 17 (для локального Allure) та GitHub. Розпакуй архів; відкрий Terminal у папці `qa-automation-lab9`. 

```bash
npm ci
npx playwright --version
npx playwright install chromium firefox webkit
npm run lint
npm run typecheck
npm run test:smoke
npm test
npm run report
```

Очікувано 33 сценарії + setup в одному браузері, 3 smoke + setup. Setup може повторюватися в шардах. `npm ci` використовує точні версії з lock-файлу. Він складений на основі метаданих пакетів; `npm ci --offline --dry-run --ignore-scripts` пройшов статичну перевірку дерева, але повне завантаження не виконувалось. Якщо на твоєму Mac npm повідомить про невідповідність lock, виконай `npm install --package-lock-only`, перевір diff, після цього `npm ci` і закоміть оновлений lock. Не змінюй точну версію Playwright 1.56.0 без синхронізації Dockerfile і YAML.

## 2. Docker та вимірювання

Запусти Docker Desktop, перевір `docker info`. Вимірювання одним скриптом (однаковий Chromium, 2 workers, 1 retry у CI, три окремі інтервали):

```bash
npm run benchmark
cat measurements/local-docker.json
```

Або вручну:

```bash
docker build -t shop-tests .
docker run --rm --ipc=host \
  -v "$(pwd)/playwright-report:/app/playwright-report" \
  -v "$(pwd)/test-results:/app/test-results" \
  -v "$(pwd)/allure-results:/app/allure-results" shop-tests
```

За потреби `PW_BROWSER=firefox npm test` або `PW_BROWSER=webkit npm test`. Для Firefox на macOS, якщо повернеться помилка профілю, використовуй Docker: `docker run --rm --ipc=host -e PW_BROWSER=firefox shop-tests`.

## 3. GitHub

Найбезпечніше створити окремий порожній GitHub-репозиторій (наприклад, `qa-automation-lab9`) з основною гілкою main, щоб не перезаписати попередні роботи. У ZIP вже є .git з основною гілкою main. Підстав фактичну адресу, перевір `git remote -v` і виконай `git remote add origin URL` (лише якщо origin відсутній), `git push -u origin main`. Для наявного репозиторію Testing_Automation не роби force push: перенеси файли в гілку на основі його main, узгодь кореневі package.json і workflow; за потреби використовуй окремий репозиторій. Workflow повинен бути у `.github/workflows/tests.yml` на default branch для schedule та workflow_dispatch.

Після публікації main: створити гілку `lab9-ci-check`, змінити README (наприклад, додати примітку), закомітити й запушити, відкрити pull request до main. Actions: quick → smoke → regression (4 Chromium-шарди) → report. Не використовуй `continue-on-error` для тестів. На вкладці Actions завантаж `full-report`, `allure-report`, `evidence-chromium-N`.

## 4. Варіант 1

Actions → Tests → Run workflow. Звичайний ручний прогін: diagnostic=false, benchmark=true (для вимірювання). Запускаються три браузери × чотири шарди; додатково `unsharded` для порівняння. `schedule` з cron `17 0 * * *` — 00:17 UTC щодня, 02:17 за Києвом взимку, 03:17 влітку. GitHub може затримати запуск; потрібен workflow на основній гілці. У ручному прогоні матриця та сама. Нічний прогін не запускає benchmark. Порівнюй unsharded тільки з чотирма Chromium-шардами: max часу тестових кроків є наближенням часу паралельної фази; фактичний wall-clock бери з Actions від старту першого до кінця останнього Chromium-шарду. Не змішуй час збірки та час тестів.

## 5. Діагностика без локального перезапуску

1. `git switch -c lab9-diagnostic` після публікації main. У `tests/swag/inventory.spec.ts` заміни `?7:6` на `?7:7` (або `const expected=7;`), коміт `test: inject intentional regression failure`, `git push -u origin lab9-diagnostic`, відкрий PR. Альтернатива без зміни коду — ручний Run workflow з цієї гілки, diagnostic=true (тільки Chromium). Основний main зберігає 6. 
2. Відкрий невдалий Actions run; увімкни секундомір. Smoke має пройти, а один регресійний тест має впасти, якщо стенд працює штатно. Решта шардів не скасовуються.
3. Завантаж `full-report`, розпакуй, відкрий `npx playwright show-report /шлях/до/папки/зі/index.html --port 9331`. Не запускай `playwright test` локально. У звіті знайди тест `рівно шість товарів`, annotation `shard`, очікувано 7, фактично 6 (підтвердити). Переглянь screenshot. 
4. Завантаж `evidence-chromium-N` відповідного шарду, розпакуй і знайди trace: `find /шлях/до/артефакту -name trace.zip`; `npx playwright show-trace '/точний/шлях/trace.zip'`. В Actions / Call знайди `Перевірити кількість товарів: 7`, зафіксуй фактичні значення та час діагностики. 
5. Завантаж Allure report цього ж запуску. Розпакуй і відкрий `npx allure open /шлях/до/allure-report`; Java 17 має бути встановлена. Порівняй той самий невдалий тест у двох звітах. Локально можна згенерувати `npm run allure:generate` та `npm run allure:open` з локальних результатів, але це не замінює діагностику Actions. 
6. Не зливай зламану гілку. Повернися до main: `git switch main`.

## 6. Захист main

Settings → Branches → Add classic branch protection rule (або Rulesets). Branch name pattern: main. Require a pull request before merging; Require status checks to pass before merging; вибрати реальні контексти `quick` і `smoke` після успішного запуску. Regression не робити обов’язковим. Збережи правило, зроби скриншот. Доступність залежить від прав, тарифу та видимості репозиторію.

## 7. Докази для звіту

- Terminal: `npm run benchmark` і `cat measurements/local-docker.json`.
- Actions: успішний PR/main і ручна матриця 3×4; тривалість unsharded і Chromium-фази.
- Actions: невдалий діагностичний прогін, full-report, Allure з тим самим тестом, Trace Viewer і скриншот при падінні.
- Settings: правило main з quick і smoke; точні URL репозиторію та обох запусків.
- Внеси фактичний номер шарду, очікуване/фактичне число і час діагностики до звіту.

## Межі перевірки

У середовищі підготовки відсутній Docker, npm registry недоступний (EAI_AGAIN). Статичний lint, YAML-аналіз та dry-run lock пройшли, але браузерні тести, Docker, GitHub Actions, Allure, захист гілки та фактичні вимірювання не підтверджено. Не видавай прогнозовані результати за фактичні. `evidence/` містить лише справжні статичні журнали. Після першого реального `npm ci` перевір `npm run typecheck`.
