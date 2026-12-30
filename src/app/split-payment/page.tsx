import type { Metadata } from 'next';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { PageHeader } from '@/components/PageHeader';
import { metaFerramenta } from '@/lib/seo';
import { TOOLS } from '@/lib/tools';
import { SplitView } from './SplitView';

const tool = TOOLS.find((t) => t.path === '/split-payment/')!;
export const metadata: Metadata = metaFerramenta(tool, 'Split payment da CBS e do IBS no Pix, na TED e no boleto: modelos, calculadora do valor segregado e validador da pacs.008 e da pain.013');

const PAGINA_CGIBS = 'https://www.cgibs.gov.br/split-payment';
const CGIBS = 'https://www.cgibs.gov.br/upload/arquivos';
// Aprovados pelo Ato Técnico Conjunto RFB/CGIBS nº 17/2026 (DOU de 21/12/2026), menos os dois de setembro. O CGIBS publica em .zip.
const DOCUMENTOS = [
  { titulo: 'Guia Introdutório', versao: '1.0.0', paraQue: 'Por onde começar: conceitos, papéis e escopo da fase 1.', url: `${CGIBS}/202612/21082230-split-payment-guia-introdutorio-v1-0-0.zip`, novo: true },
  { titulo: 'Manual de Operações', versao: '1.1.0', paraQue: 'Regras de negócio, cálculo, repasse, devoluções e mensagens por meio de pagamento.', url: `${CGIBS}/202612/21082232-split-payment-manual-de-operacoes-v1-1-0.zip`, novo: true },
  { titulo: 'Manual de Integração', versao: '1.2.0', paraQue: 'A API da Plataforma Pública, campo a campo.', url: `${CGIBS}/202612/21082231-split-payment-manual-de-integracao-v1-2-0.zip`, novo: true },
  { titulo: 'OpenAPI', versao: '1.2.0', paraQue: 'A especificação da API para importar na sua ferramenta.', url: `${CGIBS}/202612/21082226-split-payment-openapi-v1-2-0.zip`, novo: true },
  { titulo: 'Manual de Tempos', versao: '1.1.0', paraQue: 'Horários de corte, prazos e metas.', url: `${CGIBS}/202612/21082229-split-payment-manual-de-tempos-v1-1-0.zip`, novo: true },
  { titulo: 'Manual de Segurança', versao: '1.1.0', paraQue: 'Certificados, mTLS e assinatura.', url: `${CGIBS}/202612/21082227-split-payment-manual-de-seguranca-v1-1-0.zip`, novo: true },
  { titulo: 'Manual de Redes', versao: '1.0.1', paraQue: 'Conexão com a Plataforma Pública.', url: `${CGIBS}/202609/24145321-split-payment-manual-de-redes-v1-0-1.zip`, novo: false },
  { titulo: 'Manual de Habilitação de Participantes', versao: '1.0.0', paraQue: 'Como o PSP se habilita.', url: `${CGIBS}/202609/24145326-split-payment-manual-de-habilitacao-de-participantes-v1-0-0.zip`, novo: false },
];
// Manual de Tempos 1.1.0, seção 5.2 (dias úteis)
const CORTES = [
  ['Pix estático', '11:50', '14:50', '18:20', '21:20'],
  ['Pix dinâmico', '12:00', '15:00', '18:30', '21:30'],
  ['Pix Automático', '12:00', '15:00', '18:30', '21:30'],
  ['TED', '12:30', '15:30', '19:00', '22:00'],
  ['TEF', '12:10', '15:10', '18:40', '21:40'],
  ['Boleto', '08:20', '11:20', '16:10', '19:10'],
];
const CATALOGO_SPI = 'https://www.bcb.gov.br/content/estabilidadefinanceira/cedsfn/Catalogos/spi.5.13.2.zip';

const NAV = [
  ['como-funciona', 'Como funciona'],
  ['calculadora', 'Calculadora'],
  ['validador', 'Validador do XML'],
  ['mensagens', 'Onde fica nas mensagens'],
  ['repasse', 'Repasse e horários'],
  ['devolucoes', 'Devoluções'],
  ['datas', 'Datas'],
  ['documentos', 'Documentos oficiais'],
] as const;

const MODELOS = [
  { modelo: 'Inteligente', quem: 'Quem paga', meios: 'Pix estático (MANU, DICT, QRES, APES), TED e TEF', calcula: 'Ninguém: o segregado é o informado' },
  { modelo: 'Super Inteligente', quem: 'Quem cobra', meios: 'Pix dinâmico (QRDN, APDN), Pix Automático (AUTO) e boleto', calcula: 'No Pix, o PSP do recebedor (participante direto). No boleto, a Núclea' },
];

const CATEGORIAS = [
  ['Informado', 'O que quem pagou ou cobrou declarou ao iniciar a transação.'],
  ['Corrigido', 'O que a Plataforma Pública devolve quando o informado diverge do documento fiscal. Substitui o informado no cálculo (só no Super Inteligente).'],
  ['Em aberto', 'O saldo do tributo que ainda falta pagar naquele documento fiscal, segundo a Plataforma. É o teto do que pode ser segregado.'],
  ['Segregado', 'O que sai do pagamento e vai para o governo: a CBS para a Receita Federal (evento TES0038) e o IBS para o CGIBS (evento STR0053).'],
  ['Aplicado', 'O que a Plataforma reconhece como pago depois do repasse.'],
];

const MENSAGENS = [
  { msg: 'pacs.008 (Pix)', onde: '<Tax> em <CdtTrfTxInf>', regra: 'Quem paga informa. Só entre CNPJs e em MANU, DICT, QRES ou APES. Documento fiscal (<RefNb>) obrigatório e 2 registros: CBSSPLIT e IBSSPLIT, os dois INF. A soma não passa de <IntrBkSttlmAmt>.' },
  { msg: 'pain.013 (solicitação de pagamento)', onde: '<Tax> em <CdtTrfTx>', regra: 'Quem cobra informa. Devedor (ou, sem ele, pagador) com CNPJ. Documento fiscal opcional e de 2 a 4 registros: INF obrigatório e COR opcional para cada tributo. A soma usa o COR, se houver, e não passa de <InstdAmt>.' },
  { msg: 'camt.054 (aviso de lançamento)', onde: '<Tax> em <TxDtls>', regra: 'Repete o bloco da transação para o participante.' },
  { msg: 'STR0008 e PAG0108 (TED)', onde: 'Grupo Split', regra: 'VlrCBS, VlrIBS e CodDocFis. CBS + IBS não passa do valor do lançamento.', link: '/spb/mensagens/#STR0008' },
  { msg: 'API Pix (Manual de Padrões 2.11.0)', onde: 'tributo e valorLiquidoEstimado', regra: 'Nas cobranças cob, cobv e cobR, na pain.013 e nos webhooks. Prazo de implementação: 01/02/2027 (Anexo VIII do manual).' },
];

function Secao({ id, titulo, children }: { id: string; titulo: string; children: React.ReactNode }) {
  return (
    <Paper component="section" id={id} aria-labelledby={`${id}-titulo`} sx={{ p: 2, mb: 2, scrollMarginTop: 88 }}>
      <Typography id={`${id}-titulo`} variant="h2" sx={{ mb: 1 }}>{titulo}</Typography>
      {children}
    </Paper>
  );
}

export default function Page() {
  return (
    <>
      <PageHeader tool={tool} />
      <Alert severity="warning" sx={{ mb: 2 }} data-testid="split-sem-data">
        <strong>Ainda sem data de início.</strong> Os campos já estão nas mensagens do Pix e da TED, mas a Receita Federal e o CGIBS não publicaram o ato que diz quando o split começa a valer.
        As datas mês a mês que circulam na imprensa não estão em nenhuma norma.
      </Alert>

      <Alert severity="info" sx={{ mb: 2 }} data-testid="split-novidades">
        <strong>Manuais novos em 21/12/2026.</strong> A Receita Federal e o CGIBS aprovaram seis documentos (Ato Técnico Conjunto nº 17). O que mudou no Manual de Operações 1.1.0:
        <Box component="ul" sx={{ pl: 2.5, my: 0.5 }}>
          <li>Repasse ao governo em <Link href="#repasse">D+1, contado do envio do Informe de Segregação</Link>, pelos eventos TES0038 e STR0053.</li>
          <li>Regras para <Link href="#devolucoes">devolução antes e depois do informe</Link>, e para a transação com bloqueio cautelar.</li>
          <li>Apêndice sobre o Open Finance: o que fica fora da fase 1.</li>
        </Box>
        A fórmula do valor segregado não mudou.
      </Alert>

      <Box component="nav" aria-label="Nesta página" sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 2, rowGap: 0.5, mb: 2 }}>
        {NAV.map(([id, rotulo]) => <Link key={id} href={`#${id}`} variant="body2">{rotulo}</Link>)}
      </Box>

      <Secao id="como-funciona" titulo="Como funciona">
        <Typography sx={{ mb: 1.5, maxWidth: '75ch' }}>
          Num pagamento entre empresas, a CBS e o IBS da venda saem do valor no momento da liquidação e vão direto para o governo; o recebedor fica com o resto.
          A Lei Complementar 214/2025 (arts. 31 a 35) criou o mecanismo, e o Manual de Operações da Receita Federal e do CGIBS define como cada meio de pagamento funciona.
        </Typography>
        <Typography variant="h3" sx={{ fontSize: '1.05rem', fontWeight: 700, mb: 0.5 }}>Fase 1: “B2B Opcional”</Typography>
        <Box component="ul" sx={{ pl: 2.5, mt: 0, mb: 1.5, display: 'grid', gap: 0.25 }}>
          <Typography component="li" variant="body2">Só entre empresas: devedor e recebedor com CNPJ. Numa cobrança (Pix dinâmico, Pix Automático ou boleto), quem faz o pagamento de fato pode ser pessoa física.</Typography>
          <Typography component="li" variant="body2">Usar é opcional para quem paga ou cobra. Estar pronto é obrigatório para todo PSP desses meios de pagamento, mesmo que o cliente não use.</Typography>
          <Typography component="li" variant="body2">O Pix feito por iniciador de pagamento (Open Finance) fica fora: forma de iniciação INIC ou CNPJ do iniciador preenchido na pacs.008. A cobrança do Pix Automático fica dentro, mesmo se a autorização veio de um iniciador.</Typography>
        </Box>
        <Typography variant="h3" sx={{ fontSize: '1.05rem', fontWeight: 700, mb: 0.5 }}>Os dois modelos</Typography>
        <TableContainer tabIndex={0} role="region" aria-label="Modelos do split payment (role para os lados no celular)" sx={{ mb: 1.5 }}>
          <Table size="small" sx={{ minWidth: 560 }}>
            <TableHead>
              <TableRow>
                <TableCell component="th">Modelo</TableCell>
                <TableCell component="th">Quem informa os tributos</TableCell>
                <TableCell component="th">Meios de pagamento</TableCell>
                <TableCell component="th">Quem calcula o segregado</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {MODELOS.map((m) => (
                <TableRow key={m.modelo}>
                  <TableCell component="th" scope="row"><strong>{m.modelo}</strong></TableCell>
                  <TableCell>{m.quem}</TableCell>
                  <TableCell>{m.meios}</TableCell>
                  <TableCell>{m.calcula}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Typography variant="h3" sx={{ fontSize: '1.05rem', fontWeight: 700, mb: 0.5 }}>Os cinco valores de cada tributo</Typography>
        <Box component="dl" sx={{ m: 0, display: 'grid', gridTemplateColumns: { sm: 'max-content 1fr' }, columnGap: 2, rowGap: 0.5 }}>
          {CATEGORIAS.map(([nome, texto]) => (
            <Box key={nome} sx={{ display: 'contents' }}>
              <Typography component="dt" variant="body2" sx={{ fontWeight: 700 }}>{nome}</Typography>
              <Typography component="dd" variant="body2" sx={{ m: 0, mb: { xs: 0.75, sm: 0 } }}>{texto}</Typography>
            </Box>
          ))}
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5, maxWidth: '75ch' }}>
          Zero não é o mesmo que vazio: tributo zero quer dizer “não há tributo”; campo vazio quer dizer “não estou usando split”. O PSP não confere o tributo com a nota fiscal:
          só recusa valor negativo e CBS + IBS acima do valor original. Antecipar recebíveis não conta como liquidação.
        </Typography>
      </Secao>

      <SplitView />

      <Secao id="mensagens" titulo="Onde fica nas mensagens">
        <TableContainer tabIndex={0} role="region" aria-label="Campos do split nas mensagens (role para os lados no celular)">
          <Table size="small" sx={{ minWidth: 560 }}>
            <TableHead>
              <TableRow>
                <TableCell component="th">Mensagem</TableCell>
                <TableCell component="th">Onde</TableCell>
                <TableCell component="th">Regra</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {MENSAGENS.map((m) => (
                <TableRow key={m.msg}>
                  <TableCell component="th" scope="row" sx={{ whiteSpace: { sm: 'nowrap' } }}>
                    {m.link ? <Link href={m.link}>{m.msg}</Link> : <strong>{m.msg}</strong>}
                  </TableCell>
                  <TableCell><code>{m.onde}</code></TableCell>
                  <TableCell>{m.regra}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Os campos do Pix entraram no Catálogo de Mensagens do SPI 5.12.1, em produção desde 28/06/2026. Os da TED estão no Catálogo de Serviços do SFN 5.13.
        </Typography>
      </Secao>

      <Secao id="repasse" titulo="Repasse ao governo e horários">
        <Box component="ol" sx={{ pl: 2.5, mt: 0, mb: 2, display: 'grid', gap: 0.5 }}>
          <Typography component="li" variant="body2"><strong>Pagamento liquidado:</strong> o PSP do recebedor (participante direto) avisa a Plataforma Pública com o Informe Preliminar de Pagamento, que é só informativo.</Typography>
          <Typography component="li" variant="body2"><strong>Informe de Segregação:</strong> o definitivo, em lote, duas vezes por dia útil, entre 1 e 3 horas depois do corte. Se faltar valor, há um envio extra de contingência até 23:59:59 do mesmo dia.</Typography>
          <Typography component="li" variant="body2"><strong>Repasse:</strong> até as 12:00 do dia útil seguinte ao informe (meta: 09:00). Um repasse por meio de pagamento, a CBS pelo TES0038 e o IBS pelo STR0053.</Typography>
        </Box>
        <Typography variant="h3" sx={{ fontSize: '1.05rem', fontWeight: 700, mb: 0.5 }}>Horários do Informe de Segregação (dias úteis)</Typography>
        <TableContainer tabIndex={0} role="region" aria-label="Horários do Informe de Segregação (role para os lados no celular)">
          <Table size="small" sx={{ minWidth: 520, fontVariantNumeric: 'tabular-nums' }} data-testid="split-cortes">
            <TableHead>
              <TableRow>
                {['Meio de pagamento', '1º corte', 'Enviar até', '2º corte', 'Enviar até'].map((t, i) => <TableCell component="th" key={i}>{t}</TableCell>)}
              </TableRow>
            </TableHead>
            <TableBody>
              {CORTES.map(([meio, ...horas]) => (
                <TableRow key={meio}>
                  <TableCell component="th" scope="row"><strong>{meio}</strong></TableCell>
                  {horas.map((h, i) => <TableCell key={i}>{h}</TableCell>)}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1, maxWidth: '75ch' }}>
          Entra no informe o que foi creditado ao recebedor até o corte. A transação em análise de segurança (bloqueio cautelar, por exemplo) fica de fora até ser resolvida.
          Fontes: Manual de Operações 1.1.0 (seções 4.3 e 6.2) e Manual de Tempos 1.1.0 (seção 5.2).
        </Typography>
      </Secao>

      <Secao id="devolucoes" titulo="E se o pagamento for devolvido?">
        <Box component="ul" sx={{ pl: 2.5, mt: 0, mb: 1, display: 'grid', gap: 0.5 }}>
          <Typography component="li" variant="body2"><strong>Devolução total antes do Informe de Segregação:</strong> a transação não entra no informe e o tributo não é recolhido. Vale a devolução vinculada à transação original: pacs.004 no Pix (inclusive pelo MED), STR0010 ou PAG0111 na TED.</Typography>
          <Typography component="li" variant="body2"><strong>Devolução parcial:</strong> o split segue normalmente e o tributo é recolhido.</Typography>
          <Typography component="li" variant="body2"><strong>Devolução depois do informe:</strong> o repasse é feito do mesmo jeito, sem ajuste pelo PSP. Se sobrar tributo recolhido a mais, a Receita Federal e o CGIBS devolvem por Pix direto ao fornecedor (chave CNPJ), em até três dias úteis depois de identificar o excesso.</Typography>
          <Typography component="li" variant="body2"><strong>Pix novo para “devolver”:</strong> sem vínculo com o original, não conta como devolução.</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">Fonte: Manual de Operações 1.1.0, seções 9.3 e 9.4.</Typography>
      </Secao>

      <Secao id="datas" titulo="Datas">
        <Box component="ul" sx={{ pl: 2.5, mt: 0, display: 'grid', gap: 0.5 }}>
          <Typography component="li" variant="body2">
            <strong>Oficial:</strong> não há ato com data de início; o Ato Técnico Conjunto nº 17, de dezembro de 2026, aprovou os manuais e não marcou data. A lei manda implantar aos poucos, por ato conjunto da Receita Federal e do CGIBS (art. 35, § 2º).
            Os testes de integração com as instituições começaram em 15/10/2026.
          </Typography>
          <Typography component="li" variant="body2">
            <strong>Não oficial:</strong> imprensa e consultorias falam em TEF em março de 2027, TED e Pix estático em abril e boleto e Pix dinâmico em outubro. Nenhuma dessas datas está em norma.
          </Typography>
        </Box>
        <Typography variant="body2">
          Quando sair o ato, a data aparece em <Link href="/mudancas-pix/#split-tributario">O que muda no Pix em 2027</Link>.
        </Typography>
      </Secao>

      <Secao id="documentos" titulo="Documentos oficiais">
        <Typography variant="body2" sx={{ mb: 1, maxWidth: '75ch' }}>
          As regras do split são da Receita Federal e do CGIBS. O Banco Central define os campos nas mensagens do Pix e da TED. Conferido em 29/12/2026 na <Link href={PAGINA_CGIBS}>página de split payment do CGIBS</Link>; os arquivos são .zip.
        </Typography>
        <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 1 }} data-testid="split-documentos">
          {DOCUMENTOS.map((d) => (
            <Box component="li" key={d.titulo}>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
                <Link href={d.url} sx={{ fontWeight: 600 }}>{d.titulo} {d.versao}</Link>
                {d.novo && <Chip size="small" color="success" label="novo em 21/12/2026" />}
              </Box>
              <Typography variant="body2" color="text.secondary">{d.paraQue}</Typography>
            </Box>
          ))}
        </Box>
      </Secao>

      <Typography variant="body2" color="text.secondary">
        Fontes: <Link href="#documentos">manuais do split payment (Receita Federal e CGIBS)</Link> · <Link href={CATALOGO_SPI}>Catálogo de Mensagens do SPI 5.13.2 (BCB)</Link>, com os exemplos{' '}
        <code>pacs.008_SplitPayment.xml</code> e <code>pain.013_SplitPayment.xml</code>.
      </Typography>
    </>
  );
}
