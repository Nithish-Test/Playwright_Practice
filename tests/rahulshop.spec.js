const { test, expect } = require('@playwright/test');

test('signin, add iphone x to cart and verify checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'Learning@830$3mK2');
  await page.check('#terms');
  await page.click('#signInBtn');

  await page.waitForURL('**/angularpractice/shop', { timeout: 15000 });

  const productCard = page.locator('.card').filter({ hasText: 'iphone X' });
  await expect(productCard).toBeVisible({ timeout: 10000 });
  await productCard.locator('text=Add').click();

  await Promise.all([
    page.waitForURL('**/angularpractice/**', { timeout: 15000 }),
    page.locator('a', { hasText: /Checkout/i }).first().click()
  ]);

  const cartItem = page.locator('tr').filter({ hasText: 'iphone X' });
  await expect(cartItem).toBeVisible({ timeout: 10000 });
});
