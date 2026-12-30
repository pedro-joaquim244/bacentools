// Reforma Tributária do consumo: linha do tempo, tratamentos e conta da nota. Textos próprios, conferidos nas fontes oficiais abaixo.

export const REFORMA_CONFERIDA_EM = '2026-12-29';

export const FONTES = {
  ec132: { titulo: 'Emenda Constitucional nº 132/2023', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm' },
  lc214: { titulo: 'Lei Complementar nº 214/2025', url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm' },
  comunicado: { titulo: 'Comunicado conjunto do CGIBS e da Receita Federal, de 23/12/2026', url: 'https://cgibs.gov.br/comite-gestor-do-ibs-e-receita-federal-emitem-comunicado-conjunto-sobre-adiamento-da-reforma-tributaria' },
  stf: { titulo: 'STF: sessão sobre o acordo que adia a cobrança', url: 'https://noticias.stf.jus.br/postsnoticias/reforma-tributaria-stf-convoca-sessao-extraordinaria-para-analisar-acordo-que-adia-cobranca-de-novos-tributos/' },
  senado: { titulo: 'Agência Senado: alíquota de referência da CBS para 2027', url: 'https://www12.senado.leg.br/noticias/materias/2026/12/09/senado-fixa-em-10-5-a-aliquota-de-referencia-da-cbs-novo-tributo-para-2027' },
  seletivo: { titulo: 'Casa Civil: Medida Provisória nº 1.399/2026 (Imposto Seletivo)', url: 'https://www.gov.br/casacivil/pt-br/assuntos/noticias/2026/outubro/governo-federal-define-aliquotas-do-imposto-seletivo-para-2027-por-meio-de-medida-provisoria' },
  ato15: { titulo: 'Ato Conjunto RFB/CGIBS nº 15/2026 (prazos de pagamento)', url: 'https://cgibs.gov.br/upload/arquivos/202612/16081724-ato-conjunto-rfb-cgibs-15-14-12-dou.pdf' },
  cronograma: { titulo: 'Receita Federal: cronograma dos documentos fiscais eletrônicos', url: 'https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/orientacoes-da-reforma-tributaria/cronograma' },
  simples: { titulo: 'Receita Federal: Simples Nacional 2027', url: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/setembro/simples-nacional-2027-entenda-os-novos-prazos-e-faca-sua-escolha-com-consciencia-e-tranquilidade' },
} as const;
export type FonteId = keyof typeof FONTES;

export interface AnoReforma {
  ano: number;
  titulo: string;
  /** ICMS e ISS que ainda valem, em % das alíquotas de hoje (ADCT, arts. 128 e 129) */
  icmsIss: number;
  /** Situação de cada tributo no ano, em poucas palavras */
  quadro: { cbs: string; ibs: string; icmsIss: string; pisCofins: string };
  itens: string[];
  /** O que isso significa para quem faz ou testa sistema */
  sistemas: string;
  fontes: FonteId[];
}

export const ANOS: AnoReforma[] = [
  {
    ano: 2026, titulo: 'Ano de teste', icmsIss: 100,
    quadro: { cbs: '0,9%, só na nota', ibs: '0,1%, só na nota', icmsIss: 'Sem mudança', pisCofins: 'Sem mudança' },
    itens: [
      'A nota fiscal passa a mostrar a CBS e o IBS, com alíquotas simbólicas.',
      'Quem cumpre as obrigações acessórias não precisa pagar esses valores.',
      'Os documentos fiscais entram na obrigatoriedade por etapas, a partir de agosto.',
    ],
    sistemas: 'Campos de CBS e IBS nos documentos fiscais e testes nos ambientes da Receita Federal.',
    fontes: ['lc214', 'cronograma'],
  },
  {
    ano: 2027, titulo: 'A cobrança começa em 1º de março', icmsIss: 100,
    quadro: { cbs: '10,4%, a partir de março', ibs: '0,1%, a partir de março', icmsIss: 'Sem mudança', pisCofins: 'Acabam em 28/02' },
    itens: [
      'Janeiro e fevereiro continuam como teste: a nota já traz as alíquotas reais (CBS de 10,4% e IBS de 0,1%), mas ninguém paga.',
      'Em 1º de março, a CBS entra no lugar do PIS e da Cofins.',
      'O IPI cai para zero, menos nos produtos ligados à Zona Franca de Manaus, e o Imposto Seletivo começa.',
      'O split payment começa aos poucos e é opcional entre empresas. Ainda não há data oficial.',
    ],
    sistemas: 'Alíquotas reais na nota a partir de 1º/01. O ambiente beta da Receita Federal reabre em 04/01 e fecha em meados de fevereiro; o piloto continua aberto.',
    fontes: ['comunicado', 'senado', 'ec132'],
  },
  {
    ano: 2028, titulo: 'Último ano do ICMS e do ISS inteiros', icmsIss: 100,
    quadro: { cbs: 'Alíquota nova, a fixar', ibs: '0,1%', icmsIss: 'Sem mudança', pisCofins: 'Extintos' },
    itens: [
      'O Senado fixa de novo a alíquota de referência da CBS, como fará todo ano até 2033.',
      'O IBS continua em 0,1%.',
      'O Imposto Seletivo passa a seguir a lei que o governo deve propor até 31/05/2027.',
    ],
    sistemas: 'A alíquota muda de um ano para o outro: ela precisa ter data de vigência, e não ficar fixa no código.',
    fontes: ['lc214', 'senado', 'seletivo'],
  },
  {
    ano: 2029, titulo: 'O IBS começa a ocupar o lugar do ICMS e do ISS', icmsIss: 90,
    quadro: { cbs: 'Cobrada', ibs: 'Alíquota de referência', icmsIss: '90% da alíquota', pisCofins: 'Extintos' },
    itens: [
      'As alíquotas do ICMS e do ISS caem para 90% do que são hoje, e o IBS sobe para compensar.',
      'Os benefícios fiscais desses impostos encolhem na mesma proporção.',
      'Cada estado e cada município pode ter a própria alíquota de IBS.',
    ],
    sistemas: 'Dois cálculos na mesma venda, com a alíquota do IBS definida pelo destino: estado mais município.',
    fontes: ['ec132', 'lc214'],
  },
  {
    ano: 2030, titulo: 'O IBS cresce', icmsIss: 80,
    quadro: { cbs: 'Cobrada', ibs: 'Sobe', icmsIss: '80% da alíquota', pisCofins: 'Extintos' },
    itens: [
      'ICMS e ISS caem para 80% da alíquota.',
      'Os dados deste ano entram na primeira avaliação da reforma. Se a soma prevista de CBS e IBS para 2033 passar de 26,5%, o governo precisa propor medidas para baixá-la.',
    ],
    sistemas: 'O mesmo cálculo duplo de 2029, com novos percentuais.',
    fontes: ['ec132', 'lc214'],
  },
  {
    ano: 2031, titulo: 'A troca continua', icmsIss: 70,
    quadro: { cbs: 'Cobrada', ibs: 'Sobe', icmsIss: '70% da alíquota', pisCofins: 'Extintos' },
    itens: ['ICMS e ISS caem para 70% da alíquota.', 'Até março, o governo envia ao Congresso o projeto que vier da avaliação, se for preciso.'],
    sistemas: 'O mesmo cálculo duplo, com novos percentuais.',
    fontes: ['ec132', 'lc214'],
  },
  {
    ano: 2032, titulo: 'Último ano do ICMS e do ISS', icmsIss: 60,
    quadro: { cbs: 'Cobrada', ibs: 'Sobe', icmsIss: '60% da alíquota', pisCofins: 'Extintos' },
    itens: ['ICMS e ISS caem para 60% da alíquota.', 'Os benefícios fiscais de ICMS terminam em 31 de dezembro.'],
    sistemas: 'Preparar o desligamento do ICMS e do ISS, sem perder o histórico.',
    fontes: ['ec132'],
  },
  {
    ano: 2033, titulo: 'Sistema novo completo', icmsIss: 0,
    quadro: { cbs: 'Alíquota cheia', ibs: 'Alíquota cheia', icmsIss: 'Extintos', pisCofins: 'Extintos' },
    itens: ['O ICMS e o ISS deixam de existir.', 'Ficam a CBS, o IBS e o Imposto Seletivo.'],
    sistemas: 'Um cálculo só para o consumo. O antigo fica para consulta e correções.',
    fontes: ['ec132'],
  },
];

// ---------------------------------------------------------------------------------------------------------
// Conta da nota

export type Tratamento = 'padrao' | 'reducao30' | 'reducao60' | 'zero';
/** pagam: parte da alíquota que sobra depois da redução, em % (LC 214/2025, arts. 125, 127, 128 e 143) */
export const TRATAMENTOS: Record<Tratamento, { rotulo: string; pagam: number; exemplos: string }> = {
  padrao: { rotulo: 'Alíquota padrão', pagam: 100, exemplos: 'A regra geral, para o que não tem tratamento próprio.' },
  reducao30: { rotulo: 'Redução de 30%', pagam: 70, exemplos: 'Serviços de 18 profissões com conselho, como advogados, contadores, engenheiros, arquitetos e economistas.' },
  reducao60: { rotulo: 'Redução de 60%', pagam: 40, exemplos: 'Educação, saúde, medicamentos, alimentos, itens de higiene, produtos e insumos agropecuários, cultura e segurança cibernética, nas listas da lei.' },
  zero: { rotulo: 'Alíquota zero', pagam: 0, exemplos: 'Cesta básica nacional, frutas, ovos e hortícolas, e os medicamentos e dispositivos médicos listados na lei.' },
};

/** Alíquotas-padrão de cada período, em partes por milhão (10,4% = 104.000) */
export const PERIODOS = {
  2026: { cbs: 9_000, ibs: 1_000 },
  2027: { cbs: 104_000, ibs: 1_000 },
} as const;
export type Periodo = keyof typeof PERIODOS;

export interface ContaNota {
  aliquotaCbs: number; aliquotaIbs: number;
  cbs: number; ibs: number;
  creditoCbs: number; creditoIbs: number;
  /** débito menos crédito; negativo é saldo a favor da empresa */
  saldoCbs: number; saldoIbs: number;
  totalNota: number;
}

/** Valores em centavos. O tributo é por fora: soma ao preço. As compras entram com crédito à alíquota padrão. */
export function calcularNota(venda: number, compras: number, tratamento: Tratamento, periodo: Periodo): ContaNota {
  const base = PERIODOS[periodo];
  const { pagam } = TRATAMENTOS[tratamento];
  const aliquotaCbs = (base.cbs * pagam) / 100;
  const aliquotaIbs = (base.ibs * pagam) / 100;
  const tributo = (valor: number, ppm: number) => Math.round((valor * ppm) / 1_000_000);
  const cbs = tributo(venda, aliquotaCbs);
  const ibs = tributo(venda, aliquotaIbs);
  const creditoCbs = tributo(compras, base.cbs);
  const creditoIbs = tributo(compras, base.ibs);
  return { aliquotaCbs, aliquotaIbs, cbs, ibs, creditoCbs, creditoIbs, saldoCbs: cbs - creditoCbs, saldoIbs: ibs - creditoIbs, totalNota: venda + cbs + ibs };
}

/** 104000 → "10,4%" */
export const porcento = (ppm: number) => `${(ppm / 10_000).toLocaleString('pt-BR', { maximumFractionDigits: 4 })}%`;
