import { describe, expect, it } from 'vitest';
import { ANOS, FONTES, TRATAMENTOS, calcularNota, porcento } from '@/lib/reforma';

describe('linha do tempo da Reforma Tributária', () => {
  it('vai de 2026 a 2033, com fonte em todos os anos', () => {
    expect(ANOS.map((a) => a.ano)).toEqual([2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033]);
    for (const a of ANOS) {
      expect(a.itens.length, String(a.ano)).toBeGreaterThan(0);
      expect(a.fontes.length, String(a.ano)).toBeGreaterThan(0);
    }
    for (const f of Object.values(FONTES)) expect(f.url).toMatch(/^https:\/\/([a-z0-9]+\.)*(gov\.br|leg\.br|jus\.br)\//);
  });
  it('ICMS e ISS: 9/10, 8/10, 7/10 e 6/10 de 2029 a 2032 e fim em 2033 (ADCT, arts. 128 e 129)', () => {
    expect(ANOS.map((a) => a.icmsIss)).toEqual([100, 100, 100, 90, 80, 70, 60, 0]);
  });
});

describe('conta da nota', () => {
  it('2027, padrão: 10,4% de CBS e 0,1% de IBS, por fora, menos o crédito', () => {
    const r = calcularNota(1_000_000, 400_000, 'padrao', 2027);
    expect(r).toMatchObject({ cbs: 104_000, ibs: 1_000, creditoCbs: 41_600, creditoIbs: 400, saldoCbs: 62_400, saldoIbs: 600, totalNota: 1_105_000 });
  });
  it.each([['reducao30', '7,28%', '0,07%'], ['reducao60', '4,16%', '0,04%'], ['zero', '0%', '0%']] as const)('%s reduz a CBS e o IBS na mesma proporção', (t, cbs, ibs) => {
    const r = calcularNota(1_000_000, 0, t, 2027);
    expect([porcento(r.aliquotaCbs), porcento(r.aliquotaIbs)]).toEqual([cbs, ibs]);
  });
  it('2026 usa as alíquotas de teste e compras acima das vendas deixam saldo a favor', () => {
    expect(calcularNota(1_000_000, 0, 'padrao', 2026)).toMatchObject({ cbs: 9_000, ibs: 1_000 });
    expect(calcularNota(100_000, 200_000, 'zero', 2027).saldoCbs).toBe(-20_800);
  });
  it('reduções da lei: pagam 70%, 40% e 0%', () => {
    expect(Object.values(TRATAMENTOS).map((t) => t.pagam)).toEqual([100, 70, 40, 0]);
  });
});
