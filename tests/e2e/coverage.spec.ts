import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('剪贴板：Clipboard API、回退复制与异常分支', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  await expect(page.locator('#clipboard-demo')).toBeVisible();
  await captureStep(page, testInfo, '01-entry', {
    selector: '#clipboard-demo',
    kind: 'focus',
  });

  await page.locator('#clipboard-run').click();
  const log = page.locator('#clipboard-log');
  await expect(log).toHaveAttribute('data-done', 'true');
  await expect(log).toContainText('apiCopy=true');
  await expect(log).toContainText('apiRead=api-text');
  await expect(log).toContainText('fallbackCopy=true');
  await expect(log).toContainText('missingApiCopy=true');
  await expect(log).toContainText('readError=Clipboard read is not supported');
  await expect(log).toContainText('copyError=Failed to copy text');
  await expect(log).toContainText('execCalls=2');
  await expect(log).toContainText('textareas=0');
  await captureStep(page, testInfo, '02-result', { selector: '#clipboard-log', kind: 'after' });

  expect(errors).toEqual([]);
});
