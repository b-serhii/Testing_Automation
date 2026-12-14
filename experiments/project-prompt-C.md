# Нове покриття: сума замовлення — техніка В

Запит до асистента: «Специфікація локального навчального модуля: ціна у цілих центах, кількість — додатне ціле, сума = ціна × кількість по рядках, податок 8% округлити до найближчого цента, total = subtotal + tax. Некоректні рядки — INVALID_LINE; subtotal > 1 000 000 000 — INVALID_TOTAL. Спочатку склади таблицю з незалежними очікуваннями, потім код. Не використовуй production-функцію для отримання expected».

Початковий кандидат: experiments/data/quote-initial.json (6 прикладів). Слабкість: 6 cents → 0 cents перевіряє лише округлення вниз. Мутація floor(subtotal*8/100) вижила. Додано 7 cents → 1 cent, дробову кількість та межу максимальної суми. Остаточний набір: quote-final.json (9 прикладів), tests/unit/quote.test.ts.

UI-кандидат для Swag Labs: 2 товари $29.99 і $9.99; очікування: subtotal $39.98, tax $3.20, total $43.18. Це зафіксована зовнішня навчальна вимога 8%, не офіційна специфікація; звірити зі стендом і погодити, якщо змінено правила. Джерело прикладу: https://github.com/mishautkin/moxymind/blob/main/docs/sausedemo.md . Новий UI-тест quote.spec.ts не використовує власний calcQuote() як оракул.

Відхилені кандидати: `expect(calcQuote(lines)).toEqual(calcQuote(lines))` (тавтологія); `expect(await checkoutPage.total.innerText()).toBe(await checkoutPage.total.innerText())` (самопорівняння); 10 дубльованих UI-тестів округлення (це unit); `waitForTimeout(1000)` і CSS у сценарії. Збережено один UI-кейс інтеграції та окремі unit/API для правил/контракту власного сервісу. Реальний UI прогін, typecheck і lint ще необхідні.
