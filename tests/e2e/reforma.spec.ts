import { test, expect } from './fixtures';

test.describe('Reforma Tributária', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/reforma-tributaria/');
    await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
  });

  test('avisa o adiamento e abre a linha do tempo em 2027', async ({ page }) => {
    await expect(page.getByTestId('reforma-adiamento')).toContainText('1º de março de 2027');
    await expect(page.getByRole('tab', { name: '2027' })).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tabpanel')).toContainText('A cobrança começa em 1º de março');
  });

  test('linha do tempo: clique, setas do teclado e controle deslizante mudam o ano', async ({ page }) => {
    const painel = page.getByRole('tabpanel');
    await page.getByRole('tab', { name: '2029' }).click();
    await expect(painel).toContainText('90% da alíquota');
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('tab', { name: '2030' })).toBeFocused();
    await expect(painel).toContainText('80% da alíquota');
    await page.keyboard.press('End');
    await expect(painel).toContainText('Sistema novo completo');
    const controle = page.getByRole('slider', { name: 'Ano da transição' });
    await controle.focus();
    await page.keyboard.press('ArrowLeft');
    await expect(painel).toContainText('60% da alíquota');
    await expect(painel).toHaveCount(1);
  });

  test('calculadora: padrão, redução e valor inválido', async ({ page }) => {
    const r = page.getByTestId('reforma-resultado');
    await expect(r).toContainText('O cliente paga R$ 11.050,00');
    await page.getByRole('combobox', { name: 'Tratamento' }).click();
    await page.getByRole('option', { name: 'Redução de 60%' }).click();
    await expect(r).toContainText('4,16%');
    await expect(r).toContainText('O cliente paga R$ 10.420,00');
    await page.getByTestId('reforma-venda').fill('abc');
    await expect(r).toContainText('Confira os valores');
  });
});
