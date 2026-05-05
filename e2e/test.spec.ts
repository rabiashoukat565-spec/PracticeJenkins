import { test, expect } from '@playwright/test';

test('Full UI Flow - visible execution', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/');

  await page.waitForTimeout(1500);

  await page.click('text=Checkboxes');

  const checkbox = page.locator('input[type="checkbox"]').first();
  await checkbox.check();
  await page.waitForTimeout(1500);

  await checkbox.uncheck();
  await page.waitForTimeout(1500);

  await page.goBack();
  await page.waitForTimeout(1500);

  await page.click('text=Inputs');

  const input = page.locator('input[type="number"]');
  await input.fill('123');
  await page.waitForTimeout(1500);

  await page.goBack();
  await page.waitForTimeout(1500);

  await page.click('text=Add/Remove Elements');

  await page.click('text=Add Element');
  await page.click('text=Add Element');

  await page.waitForTimeout(1500);

  const deleteButtons = page.locator('button:has-text("Delete")');
  await deleteButtons.first().click();

  await page.waitForTimeout(1500);

  await page.goBack();
  await page.waitForTimeout(1500);

  await page.click('text=Dropdown');

  const dropdown = page.locator('#dropdown');
  await dropdown.selectOption({ value: '1' });

  await page.waitForTimeout(1500);

  await dropdown.selectOption({ value: '2' });

  await page.waitForTimeout(1500);
});