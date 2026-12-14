# Згенерований кандидат (ChatGPT, не виконаний агентом generator)

```ts
await page.waitForTimeout(1000);
const count = await page.locator('.cart_item').count();
expect(count).toBe(count);
```

Відхилено: пауза не синхронізує стан; CSS у тесті; оракул тавтологічний. У cart.spec.ts після ручного перегляду — `await expect(cartPage.names).toHaveText([...])` з незалежно заданими назвами вибраних товарів і без пауз. Сценарій C5 перевіряє видимий заголовок Products і badge 1.
