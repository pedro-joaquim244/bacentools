'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { TRATAMENTOS, calcularNota, porcento, type Periodo, type Tratamento } from '@/lib/reforma';
import { paraCentavos, reais } from '@/lib/split';

const dinheiro = { inputMode: 'decimal' as const, spellCheck: false, style: { fontVariantNumeric: 'tabular-nums' } };
const saldo = (v: number) => (v < 0 ? `${reais(-v)} a favor` : reais(v));

/** CBS e IBS de uma venda, por fora do preço, menos o crédito das compras. */
export function CalculadoraNota() {
  const [venda, setVenda] = useState('10.000,00');
  const [compras, setCompras] = useState('4.000,00');
  const [tratamento, setTratamento] = useState<Tratamento>('padrao');
  const [periodo, setPeriodo] = useState<Periodo>(2027);
  const v = paraCentavos(venda);
  const c = compras.trim() ? paraCentavos(compras) : 0;
  const r = v === null || c === null ? null : calcularNota(v, c, tratamento, periodo);

  return (
    <>
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' }, mb: 2 }}>
        <TextField label="Preço da venda, sem tributo" value={venda} error={v === null} onChange={(e) => setVenda(e.target.value)} slotProps={{ htmlInput: { ...dinheiro, 'data-testid': 'reforma-venda' } }} />
        <TextField label="Compras que dão crédito" value={compras} error={c === null} onChange={(e) => setCompras(e.target.value)} slotProps={{ htmlInput: { ...dinheiro, 'data-testid': 'reforma-compras' } }} />
        <TextField select label="Tratamento" value={tratamento} onChange={(e) => setTratamento(e.target.value as Tratamento)}>
          {Object.entries(TRATAMENTOS).map(([k, t]) => <MenuItem key={k} value={k}>{t.rotulo}</MenuItem>)}
        </TextField>
        <TextField select label="Alíquotas de" value={periodo} onChange={(e) => setPeriodo(Number(e.target.value) as Periodo)}>
          <MenuItem value={2026}>2026 (teste)</MenuItem>
          <MenuItem value={2027}>2027</MenuItem>
        </TextField>
      </Box>
      <Box role="status" data-testid="reforma-resultado">
        {!r ? <Typography color="error">Confira os valores: use números como 1.234,56.</Typography> : (
          <>
            <TableContainer tabIndex={0} role="region" aria-label="CBS e IBS da venda (role para os lados no celular)">
              <Table size="small" sx={{ minWidth: 480, fontVariantNumeric: 'tabular-nums' }}>
                <TableHead>
                  <TableRow>{['Tributo', 'Alíquota', 'Na nota', 'Crédito das compras', 'A pagar'].map((t, k) => <TableCell component="th" key={t} align={k ? 'right' : 'left'}>{t}</TableCell>)}</TableRow>
                </TableHead>
                <TableBody>
                  {([['CBS', r.aliquotaCbs, r.cbs, r.creditoCbs, r.saldoCbs], ['IBS', r.aliquotaIbs, r.ibs, r.creditoIbs, r.saldoIbs]] as const).map(([nome, aliq, deb, cred, sal]) => (
                    <TableRow key={nome}>
                      <TableCell component="th" scope="row"><strong>{nome}</strong></TableCell>
                      <TableCell align="right">{porcento(aliq)}</TableCell>
                      <TableCell align="right">{reais(deb)}</TableCell>
                      <TableCell align="right">{reais(cred)}</TableCell>
                      <TableCell align="right"><strong>{saldo(sal)}</strong></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <Typography sx={{ mt: 1.5 }}>O cliente paga <strong>{reais(r.totalNota)}</strong>: o preço mais a CBS e o IBS.</Typography>
            {periodo === 2026 && <Typography variant="body2" sx={{ mt: 0.5 }}>Em 2026, os valores só aparecem na nota: quem cumpre as obrigações acessórias não paga.</Typography>}
          </>
        )}
      </Box>
    </>
  );
}
