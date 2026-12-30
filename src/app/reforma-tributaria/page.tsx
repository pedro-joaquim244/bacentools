import type { Metadata } from 'next';
import type { ReactNode } from 'react';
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
import { dataBR } from '@/lib/mudancas';
import { FONTES, REFORMA_CONFERIDA_EM, TRATAMENTOS } from '@/lib/reforma';
import { metaFerramenta } from '@/lib/seo';
import { TOOLS } from '@/lib/tools';
import { CalculadoraNota } from './CalculadoraNota';
import { LinhaDoTempo } from './LinhaDoTempo';

const tool = TOOLS.find((t) => t.path === '/reforma-tributaria/')!;
export const metadata: Metadata = metaFerramenta(tool, 'Reforma Tributária explicada: linha do tempo de 2026 a 2033, CBS, IBS e Imposto Seletivo');

const NAV = [
  ['em-um-minuto', 'Em um minuto'],
  ['linha-do-tempo', 'Linha do tempo'],
  ['tributos', 'Cinco tributos viram três'],
  ['aliquotas', 'Quanto vai custar'],
  ['creditos', 'Créditos'],
  ['pagamentos', 'Pix, TED e boleto'],
  ['documentos', 'Notas fiscais'],
  ['radar', 'O que falta definir'],
  ['glossario', 'Glossário'],
  ['fontes', 'Fontes'],
] as const;

const MINUTO: [string, ReactNode][] = [
  ['O que é?', 'A troca de cinco tributos sobre o consumo (PIS, Cofins, IPI, ICMS e ISS) por dois: a CBS, federal, e o IBS, dos estados e municípios. Entra também o Imposto Seletivo, para produtos que fazem mal à saúde ou ao meio ambiente.'],
  ['Quando começa?', <>A cobrança começa em 1º de março de 2027 pela CBS. O IBS troca de lugar com o ICMS e o ISS de 2029 a 2032, e em 2033 o sistema novo fica completo. <Link href="#linha-do-tempo">Ver ano a ano</Link></>],
  ['Quanto custa?', <>Em 2027, a alíquota padrão é de 10,5%: 10,4% de CBS e 0,1% de IBS. A do IBS a partir de 2029 ainda não foi definida. <Link href="#aliquotas">Fazer a conta</Link></>],
  ['O que muda no preço?', 'O tributo passa a ser somado por fora: o preço é um, e a CBS e o IBS aparecem separados na nota.'],
  ['E no pagamento?', <>O tributo poderá ser separado na hora em que o cliente paga, no Pix, na TED ou no boleto. É o <Link href="/split-payment/">split payment</Link>, ainda sem data de início.</>],
];

const TROCAS = [
  ['PIS e Cofins', 'Federal', 'CBS', '1º/03/2027'],
  ['IPI', 'Federal', 'Zerado, menos nos produtos ligados à Zona Franca de Manaus. Parte dos produtos passa a pagar o Imposto Seletivo', '1º/03/2027'],
  ['ICMS', 'Estados', 'IBS', 'Aos poucos, de 2029 a 2032'],
  ['ISS', 'Municípios', 'IBS', 'Aos poucos, de 2029 a 2032'],
];

const LOGICA = [
  ['Quem fica com o imposto', 'Boa parte fica onde está quem vende', 'Fica onde está quem compra (destino)'],
  ['Cálculo', 'Por dentro: o ICMS entra na própria base', 'Por fora: a CBS e o IBS são somados ao preço'],
  ['Crédito', 'Limitado e diferente em cada tributo', 'Amplo: quase tudo o que a empresa compra para trabalhar'],
  ['Regras', 'Uma lei de ICMS por estado e uma de ISS por município', 'Uma lei nacional para a CBS e o IBS'],
];

const CADEIA = [
  ['Fornecedor', 1000, 0], ['Indústria', 3000, 1000], ['Distribuidor', 4000, 3000], ['Loja', 6000, 4000],
] as const;
const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const FINANCEIRAS = [['2027 e 2028', '10,85%'], ['2029', '11,00%'], ['2030', '11,15%'], ['2031', '11,30%'], ['2032', '11,50%'], ['2033', '12,50%']];

const DOCUMENTOS = [
  ['03/08/2026', 'NF-e, NFC-e, CT-e, CT-e OS, MDF-e, BP-e, NF3e, GTV-e, DC-e e NFS-e Via'],
  ['1º/10/2026', 'NFS-e dos serviços em geral, NFCom, DIR e a 1ª fase da DeRE'],
  ['1º/12/2026', 'NF-e de quem não é contribuinte do ICMS'],
  ['1º/01/2027', 'Demais NFS-e, NFGas, NFAg, Duimp, NF-e de importação e de combustíveis, e os eventos transacionais da DeRE'],
  ['1º/03/2027', 'NFS-e de locações, bens imateriais e condomínios, entre outros. É também quando começam os prazos do Simples Nacional'],
];

const RADAR: { titulo: string; situacao: 'Definido' | 'Pode mudar' | 'Falta definir'; texto: ReactNode }[] = [
  { situacao: 'Pode mudar', titulo: 'Início da cobrança em 1º/03/2027', texto: 'A decisão do relator no STF já vale, mas o Plenário ainda precisa votá-la. Um pedido de destaque levou o caso para a sessão presencial, sem data marcada até a nossa conferência.' },
  { situacao: 'Definido', titulo: 'Alíquota da CBS em 2027', texto: 'Referência de 10,5%, fixada pelo Senado em 09/12/2026. Em 2027 e 2028 ela cai 0,1 ponto, para compensar o IBS: a cobrada é de 10,4%.' },
  { situacao: 'Pode mudar', titulo: 'Prazos de pagamento de 2027', texto: 'O Ato Conjunto nº 15 deu mais prazo até a apuração de outubro: paga-se uma estimativa no mês seguinte e o acerto vem no segundo mês. Ele é anterior ao adiamento, e a Receita Federal e o CGIBS avisaram que vão ajustar os atos.' },
  { situacao: 'Pode mudar', titulo: 'Alíquotas do Imposto Seletivo em 2027', texto: 'Estão na Medida Provisória nº 1.399/2026, que depende do Congresso. Em regra, equivalem às do IPI atual.' },
  { situacao: 'Falta definir', titulo: 'Data do split payment', texto: <>Vai começar aos poucos e de forma opcional entre empresas, mas nenhum ato diz quando. <Link href="/split-payment/">Veja como funciona</Link>.</> },
  { situacao: 'Falta definir', titulo: 'Alíquota do IBS a partir de 2029', texto: 'O Senado fixa a referência. Cada estado e município pode adotar outra.' },
];
const COR = { Definido: 'success', 'Pode mudar': 'warning', 'Falta definir': 'default' } as const;

const GLOSSARIO = [
  ['Alíquota de referência', 'O percentual que o Senado fixa. Vale para quem não tiver definido a própria alíquota.'],
  ['Apuração assistida', 'A Receita Federal e o CGIBS calculam débitos e créditos a partir das notas, e a empresa confere.'],
  ['Cashback', 'Devolução de parte da CBS e do IBS a famílias de baixa renda inscritas no CadÚnico. Vale para compras a partir de março de 2027.'],
  ['CBS', 'Contribuição sobre Bens e Serviços. É federal e entra no lugar do PIS e da Cofins.'],
  ['CGIBS', 'Comitê Gestor do IBS. Reúne estados e municípios e administra o imposto.'],
  ['DeRE', 'Declaração de Regimes Específicos. Usada por setores com regra própria, como o financeiro.'],
  ['IBS', 'Imposto sobre Bens e Serviços. É dos estados e municípios e entra no lugar do ICMS e do ISS.'],
  ['Imposto Seletivo', 'Tributo federal a mais sobre veículos, embarcações, aeronaves, cigarros, bebidas alcoólicas e açucaradas, minerais e apostas.'],
  ['IVA dual', 'Imposto sobre valor agregado dividido em dois: um federal (CBS) e outro de estados e municípios (IBS).'],
  ['RAD', 'Recolhimento pelo adquirente. Quem compra paga o tributo da operação direto ao governo e garante o crédito.'],
  ['Split payment', 'O banco ou a instituição de pagamento separa a CBS e o IBS na hora do pagamento.'],
];

function Secao({ id, titulo, children }: { id: string; titulo: string; children: ReactNode }) {
  return (
    <Paper component="section" id={id} aria-labelledby={`${id}-titulo`} sx={{ p: { xs: 2, md: 3 }, mb: 2, scrollMarginTop: 88 }}>
      <Typography id={`${id}-titulo`} variant="h2" sx={{ mb: 1.5 }}>{titulo}</Typography>
      {children}
    </Paper>
  );
}

function Tabela({ rotulo, colunas, linhas, largura = 520 }: { rotulo: string; colunas: string[]; linhas: readonly (readonly ReactNode[])[]; largura?: number }) {
  return (
    <TableContainer tabIndex={0} role="region" aria-label={`${rotulo} (role para os lados no celular)`}>
      <Table size="small" sx={{ minWidth: largura, fontVariantNumeric: 'tabular-nums' }}>
        <TableHead><TableRow>{colunas.map((c) => <TableCell component="th" key={c}>{c}</TableCell>)}</TableRow></TableHead>
        <TableBody>
          {linhas.map(([primeira, ...resto], i) => (
            <TableRow key={i}>
              <TableCell component="th" scope="row"><strong>{primeira}</strong></TableCell>
              {resto.map((c, k) => <TableCell key={k}>{c}</TableCell>)}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

const Subtitulo = ({ children }: { children: ReactNode }) => <Typography variant="h3" sx={{ fontSize: '1.05rem', fontWeight: 700, mt: 2.5, mb: 0.75 }}>{children}</Typography>;
const Texto = ({ children }: { children: ReactNode }) => <Typography sx={{ mb: 1.5, maxWidth: '75ch' }}>{children}</Typography>;
const Nota = ({ children }: { children: ReactNode }) => <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5, maxWidth: '75ch' }}>{children}</Typography>;

export default function Page() {
  return (
    <>
      <PageHeader tool={tool} />
      <Alert severity="warning" sx={{ mb: 2 }} data-testid="reforma-adiamento">
        <strong>A cobrança passou de 1º de janeiro para 1º de março de 2027.</strong> A decisão do STF, de 21/12/2026, já vale, mas ainda será votada pelo Plenário.
        Até 28/02, a nota mostra a CBS e o IBS como teste, e continuam o PIS, a Cofins e o IPI.{' '}
        <Link href={FONTES.comunicado.url}>Ler o comunicado da Receita Federal e do CGIBS</Link>
      </Alert>

      <Box component="nav" aria-label="Nesta página" sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 2, rowGap: 0.5, mb: 2 }}>
        {NAV.map(([id, rotulo]) => <Link key={id} href={`#${id}`} variant="body2">{rotulo}</Link>)}
      </Box>

      <Secao id="em-um-minuto" titulo="A reforma em um minuto">
        <Box component="dl" sx={{ m: 0, display: 'grid', gap: 1.5, maxWidth: '80ch' }}>
          {MINUTO.map(([p, r]) => (
            <Box key={p}>
              <Typography component="dt" sx={{ fontWeight: 700 }}>{p}</Typography>
              <Typography component="dd" sx={{ m: 0 }}>{r}</Typography>
            </Box>
          ))}
        </Box>
      </Secao>

      <Secao id="linha-do-tempo" titulo="Linha do tempo: 2026 a 2033">
        <Texto>Primeiro mudam os tributos federais. Depois, o ICMS e o ISS dão lugar ao IBS. Escolha um ano na barra, arraste o controle ou use as setas do teclado.</Texto>
        <LinhaDoTempo />
      </Secao>

      <Secao id="tributos" titulo="Cinco tributos viram três">
        <Tabela rotulo="O que acontece com cada tributo" colunas={['Hoje', 'De quem é', 'O que acontece', 'Quando']} linhas={TROCAS} largura={620} />
        <Subtitulo>O que muda na lógica</Subtitulo>
        <Tabela rotulo="Comparação entre hoje e depois da reforma" colunas={['Tema', 'Hoje', 'Com a reforma']} linhas={LOGICA} largura={620} />
      </Secao>

      <Secao id="aliquotas" titulo="Quanto vai custar">
        <Texto>
          Em 2027, a conta padrão é CBS de <strong>10,4%</strong> mais IBS de <strong>0,1%</strong>. Não é a carga final: até 2028, o ICMS e o ISS continuam inteiros, e a alíquota do IBS
          que vai substituí-los ainda não existe. A lei usa <strong>26,5%</strong> como sinal de alerta: se a soma prevista para 2033 passar disso, o governo precisa propor medidas para baixá-la.
        </Texto>
        <Subtitulo>Calcule a CBS e o IBS de uma venda</Subtitulo>
        <Box sx={{ mt: 2 }}><CalculadoraNota /></Box>
        <Nota>
          Conta simplificada, com crédito das compras à alíquota padrão e arredondamento no centavo. Não inclui Imposto Seletivo, ICMS, ISS nem regimes específicos. Para emitir nota, siga o leiaute oficial.
        </Nota>
        <Subtitulo>Nem todo mundo paga a alíquota inteira</Subtitulo>
        <Tabela rotulo="Tratamentos e exemplos" colunas={['Tratamento', 'Paga', 'Exemplos']} linhas={Object.values(TRATAMENTOS).map((t) => [t.rotulo, `${t.pagam}%`, t.exemplos])} />
        <Nota>Cada item depende da lista e do código (NCM ou NBS) nos anexos da LC 214/2025. Combustíveis, serviços financeiros, imóveis, bares, hotéis e outros setores têm regras próprias.</Nota>
      </Secao>

      <Secao id="creditos" titulo="Créditos: o imposto da compra abate o da venda">
        <Texto>Cada empresa paga só sobre o que acrescentou ao preço. Veja um produto que passa por quatro empresas, com uma alíquota de 10,5%:</Texto>
        <Tabela
          rotulo="Crédito ao longo da cadeia"
          colunas={['Empresa', 'Vende por', 'Tributo da venda', 'Crédito da compra', 'Paga']}
          linhas={CADEIA.map(([nome, venda, compra]) => [nome, brl(venda), brl(venda * 0.105), brl(compra * 0.105), brl((venda - compra) * 0.105)])}
        />
        <Nota>
          A soma do que as quatro pagaram ({brl(6000 * 0.105)}) é igual a 10,5% do preço final ({brl(6000)}): o imposto não se acumula no caminho. Itens de uso pessoal não dão crédito.
        </Nota>
        <Subtitulo>E o Simples Nacional?</Subtitulo>
        <Texto>
          O Simples continua. A empresa pode deixar a CBS e o IBS dentro da guia única (DAS) ou recolher os dois por fora, pelo regime regular. Dentro do DAS, o cliente que é empresa
          recebe um crédito menor, igual ao que foi pago na guia. Para o primeiro semestre de 2027, o prazo da escolha terminou em 30/10/2026.
        </Texto>
      </Secao>

      <Secao id="pagamentos" titulo="O que muda para quem trabalha com Pix, TED e boleto">
        <Box component="ul" sx={{ pl: 2.5, mt: 0, mb: 1.5, display: 'grid', gap: 0.75, maxWidth: '75ch' }}>
          <li><strong>O Pix não tem imposto novo.</strong> A CBS e o IBS são cobrados sobre a venda, e não sobre a transferência. O que muda é que o tributo da venda pode ser separado no pagamento.</li>
          <li><strong>As mensagens já têm os campos:</strong> bloco de tributo na pacs.008 e na pain.013, e grupo Split na STR0008 e na PAG0108. Veja a <Link href="/split-payment/">calculadora e o validador do split payment</Link>.</li>
          <li><strong>A API Pix tem prazo:</strong> as estruturas de tributo das cobranças precisam estar prontas em <Link href="/mudancas-pix/#padroes-2-11-0">01/02/2027</Link>.</li>
          <li><strong>Enquanto o split não chega,</strong> a Receita Federal e o CGIBS recomendam o RAD a quem quer o crédito: a empresa que compra paga o tributo direto ao governo.</li>
        </Box>
        <Subtitulo>Serviços financeiros têm alíquota própria</Subtitulo>
        <Texto>Empréstimos, câmbio, investimentos e outros serviços do regime financeiro seguem esta soma de CBS e IBS, igual no país inteiro, salvo quando a lei traz outra regra:</Texto>
        <Tabela rotulo="Alíquota dos serviços financeiros" colunas={['Ano', 'CBS + IBS']} linhas={FINANCEIRAS} largura={240} />
        <Nota>Fonte: <Link href={FONTES.lc214.url}>LC 214/2025</Link>, arts. 182, 189 e 233 (redação da LC 227/2026).</Nota>
      </Secao>

      <Secao id="documentos" titulo="Notas fiscais: quando cada documento entra">
        <Tabela rotulo="Cronograma dos documentos fiscais" colunas={['Desde', 'Documentos com CBS e IBS']} linhas={DOCUMENTOS} largura={420} />
        <Nota>
          O adiamento da cobrança não mudou este calendário. A partir de 1º/01/2027, a nota traz as alíquotas reais. Até 28/02, erros não geram penalidade para quem cumpre o programa de conformidade.
          Resumo do <Link href={FONTES.cronograma.url}>cronograma da Receita Federal</Link>, que tem a lista completa e as exceções.
        </Nota>
      </Secao>

      <Secao id="radar" titulo="O que já foi decidido e o que falta">
        <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 2, maxWidth: '80ch' }} data-testid="reforma-radar">
          {RADAR.map((r) => (
            <li key={r.titulo}>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 1, rowGap: 0.5 }}>
                <Typography variant="h3" sx={{ fontSize: '1.05rem', fontWeight: 700 }}>{r.titulo}</Typography>
                <Chip size="small" color={COR[r.situacao]} label={r.situacao} />
              </Box>
              <Typography sx={{ mt: 0.25 }}>{r.texto}</Typography>
            </li>
          ))}
        </Box>
        <Nota>Situação conferida em {dataBR(REFORMA_CONFERIDA_EM)}.</Nota>
      </Secao>

      <Secao id="glossario" titulo="Glossário">
        <Box component="dl" sx={{ m: 0, display: 'grid', gridTemplateColumns: { sm: 'max-content 1fr' }, columnGap: 3, rowGap: 0.75 }}>
          {GLOSSARIO.map(([termo, texto]) => (
            <Box key={termo} sx={{ display: 'contents' }}>
              <Typography component="dt" sx={{ fontWeight: 700 }}>{termo}</Typography>
              <Typography component="dd" sx={{ m: 0, mb: { xs: 1, sm: 0 }, maxWidth: '70ch' }}>{texto}</Typography>
            </Box>
          ))}
        </Box>
      </Secao>

      <Secao id="fontes" titulo="Fontes">
        <Box component="ul" sx={{ pl: 2.5, mt: 0, mb: 0, display: 'grid', gap: 0.5 }} data-testid="reforma-fontes">
          {Object.values(FONTES).map((f) => <li key={f.url}><Link href={f.url}>{f.titulo}</Link></li>)}
        </Box>
        <Nota>
          Conteúdo informativo, conferido em {dataBR(REFORMA_CONFERIDA_EM)}. Não substitui a orientação de um contador ou advogado. Para ler mais sobre preços, caixa e setores,
          veja o <Link href="https://www.taxgroup.com.br/especial-reforma-tributaria/">especial do Tax Group</Link>, que inspirou esta página.
        </Nota>
      </Secao>
    </>
  );
}
