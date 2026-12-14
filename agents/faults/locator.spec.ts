import {test,expect} from '@playwright/test';
test('locator fault',async({page})=>{await page.goto('/');await page.getByTestId('username_BROKEN').fill('standard_user');await page.getByTestId('password').fill('secret_sauce');await page.getByTestId('login-button').click();await expect(page).toHaveURL(/inventory\.html$/);});
