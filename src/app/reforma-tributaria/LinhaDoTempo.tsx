'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Link from '@mui/material/Link';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';
import { ANOS, FONTES } from '@/lib/reforma';

const ALTURA = 132;
const ANTIGO = '#64748b';
const ROTULOS = [['cbs', 'CBS'], ['ibs', 'IBS'], ['pisCofins', 'PIS e Cofins'], ['icmsIss', 'ICMS e ISS']] as const;

/** 2026 a 2033: escolhe o ano pela barra, pelo controle deslizante ou pelas setas do teclado. */
export function LinhaDoTempo() {
  const [i, setI] = useState(1);
  const abas = useRef<(HTMLButtonElement | null)[]>([]);

  const teclado = (e: KeyboardEvent) => {
    const alvo = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: ANOS.length - 1 }[e.key];
    if (alvo === undefined) return;
    e.preventDefault();
    const n = Math.min(ANOS.length - 1, Math.max(0, alvo));
    setI(n);
    abas.current[n]?.focus();
  };

  return (
    <Box data-testid="linha-do-tempo">
      <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 2.5, rowGap: 0.5, mb: 1.5 }}>
        {[[ANTIGO, 'ICMS e ISS que ainda valem'], ['primary.main', 'Espaço que passa para o IBS']].map(([cor, texto]) => (
          <Typography key={texto} variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <Box component="span" aria-hidden sx={{ width: 14, height: 14, borderRadius: 0.5, bgcolor: cor }} />{texto}
          </Typography>
        ))}
      </Box>

      <Box role="tablist" aria-label="Anos da transição" onKeyDown={teclado} sx={{ display: 'grid', gridTemplateColumns: `repeat(${ANOS.length}, 1fr)` }}>
        {ANOS.map((a, n) => {
          const ativo = n === i;
          return (
            <ButtonBase
              key={a.ano}
              ref={(el: HTMLButtonElement | null) => { abas.current[n] = el; }}
              role="tab"
              id={`aba-${a.ano}`}
              aria-controls={`ano-${a.ano}`}
              aria-selected={ativo}
              tabIndex={ativo ? 0 : -1}
              onClick={() => setI(n)}
              sx={{ flexDirection: 'column', gap: 0.75, py: 1, borderRadius: 2, bgcolor: ativo ? 'rgba(var(--mui-palette-primary-mainChannel) / 0.08)' : 'transparent', '&:hover': { bgcolor: 'rgba(var(--mui-palette-primary-mainChannel) / 0.05)' }, '&.Mui-focusVisible': { outline: '3px solid', outlineColor: 'primary.main' } }}
            >
              <Box aria-hidden sx={{ width: { xs: 22, sm: 40 }, height: ALTURA, borderRadius: 1.5, overflow: 'hidden', bgcolor: 'primary.main', display: 'flex', alignItems: 'flex-end' }}>
                <Box sx={{ width: '100%', height: `${a.icmsIss}%`, bgcolor: ANTIGO, transition: 'height .3s', '@media (prefers-reduced-motion: reduce)': { transition: 'none' } }} />
              </Box>
              <Typography component="span" sx={{ fontWeight: ativo ? 800 : 500, fontSize: { xs: '0.8rem', sm: '1rem' }, color: ativo ? 'primary.main' : 'text.primary', fontVariantNumeric: 'tabular-nums' }}>{a.ano}</Typography>
            </ButtonBase>
          );
        })}
      </Box>

      <Box sx={{ px: `${100 / ANOS.length / 2}%` }}>
        <Slider
          aria-label="Ano da transição"
          value={i}
          min={0}
          max={ANOS.length - 1}
          step={1}
          marks
          track={false}
          getAriaValueText={(v) => String(ANOS[v].ano)}
          onChange={(_, v) => setI(v as number)}
        />
      </Box>

      {ANOS.map((a, n) => (
        <Box key={a.ano} role="tabpanel" id={`ano-${a.ano}`} aria-labelledby={`aba-${a.ano}`} hidden={n !== i} tabIndex={0} sx={{ mt: 1.5 }}>
          <Typography variant="h3" sx={{ fontSize: '1.35rem', fontWeight: 800 }}>
            <Box component="span" sx={{ color: 'primary.main' }}>{a.ano}:</Box> {a.titulo}
          </Typography>
          <Box component="dl" sx={{ m: 0, my: 1.5, display: 'grid', gap: 1, gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' } }}>
            {ROTULOS.map(([k, rotulo]) => (
              <Box key={k} sx={{ border: 1, borderColor: 'divider', borderRadius: 2, px: 1.5, py: 1 }}>
                <Typography component="dt" variant="body2" color="text.secondary">{rotulo}</Typography>
                <Typography component="dd" sx={{ m: 0, fontWeight: 700 }}>{a.quadro[k]}</Typography>
              </Box>
            ))}
          </Box>
          <Box component="ul" sx={{ pl: 2.5, my: 0, display: 'grid', gap: 0.5, maxWidth: '75ch' }}>
            {a.itens.map((t) => <li key={t}>{t}</li>)}
          </Box>
          <Typography sx={{ mt: 1.5, maxWidth: '75ch' }}><strong>Para quem faz sistema:</strong> {a.sistemas}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Fontes: {a.fontes.map((f, k) => <span key={f}>{k > 0 && '; '}<Link href={FONTES[f].url}>{FONTES[f].titulo}</Link></span>)}.
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
