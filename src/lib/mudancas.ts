// Mudanças de regras do Pix e do SPB já publicadas pelo BCB, com a data em que passam a valer.
// Conferido em 29/12/2026 nos textos das normas (API de normativos do site do BCB) e nos PDFs dos manuais
// (versões vigentes e pasta "versoes_futuras"), nos comunicados e nos informes do SPI e do STR.
// Cada item cita só o que está escrito na fonte.

export const MUDANCAS_CONFERIDAS_EM = '2026-12-29';

export interface FonteMudanca { titulo: string; url: string }

export interface Mudanca {
  id: string;
  /** Data em que passa a valer (AAAA-MM-DD). Ausente = sem data definida. */
  vigencia?: string;
  /** programada: publicada e ainda sem vigência; consulta: versão candidata; vigente: já vale (mudança recente). */
  situacao: 'programada' | 'consulta' | 'vigente';
  area: 'Pix' | 'DICT' | 'SPB';
  titulo: string;
  resumo: string;
  itens: string[];
  /** Quem precisa se preparar. */
  paraQuem: string;
  /** O que ainda não está definido nas fontes. */
  emAberto?: string;
  fontes: FonteMudanca[];
  /** Página do BacenTools sobre o assunto, se houver. */
  ferramenta?: { titulo: string; href: string };
}

const BCB = 'https://www.bcb.gov.br';
const norma = (tipo: 'Resolução BCB' | 'Instrução Normativa BCB', numero: number) =>
  `${BCB}/estabilidadefinanceira/exibenormativo?tipo=${encodeURIComponent(tipo)}&numero=${numero}`;
const comunicado = (numero: number) => `${BCB}/estabilidadefinanceira/exibenormativo?tipo=Comunicado&numero=${numero}`;
const MANUAIS = `${BCB}/content/estabilidadefinanceira/pix/Regulamento_Pix`;
const FUTURAS = `${MANUAIS}/versoes_futuras`;

export const MUDANCAS: Mudanca[] = [
  {
    id: 'certificados-bcb-spi-dict',
    vigencia: '2027-01-08',
    situacao: 'programada',
    area: 'Pix',
    titulo: 'Certificados digitais novos do BCB no SPI/ICOM, no DICT e no ARQ',
    resumo: 'O Banco Central troca os certificados de canal e de assinatura usados no SPI, no DICT e no ARQ. Em produção, os participantes precisam ativar os novos até 08/01/2027, às 23h59.',
    itens: [
      'Produção: certificados P516 (canal) e P517 (assinatura), que afetam dict.pi.rsfn.net.br, icom.pi.rsfn.net.br, icom-sec.pi.rsfn.net.br e arq.pi.rsfn.net.br e a assinatura das mensagens e respostas do BCB na ICOM e no DICT.',
      'Na janela de troca, algumas mensagens podem vir assinadas com o P517 e outras com o P515, e alguns endpoints podem usar o P516 e outros o P514: aceite os certificados novos e os anteriores, que continuam válidos.',
      'Homologação: certificados T518 (canal) e T519 (assinatura), com ativação até 14/12/2026 às 9h e troca entre 14/12 e 15/12/2026.',
      'Os certificados estão em rsfn.net.br, com acesso só para instituições participantes da RSFN.',
    ],
    paraQuem: 'Participantes diretos do SPI e quem acessa o DICT pela RSFN: times de infraestrutura, mensageria e QA.',
    emAberto: 'O comunicado escreve a janela de troca em produção como "0:00 do dia 09/01/2026" a "23:59 do dia 10/01/26"; pela sequência do texto (ativação até 08/01/2027), são 09 e 10/01/2027.',
    fontes: [{ titulo: 'Comunicado nº 46.408, de 1º/12/2026', url: comunicado(46408) }],
  },
  {
    id: 'padroes-2-11-0',
    vigencia: '2027-02-01',
    situacao: 'programada',
    area: 'Pix',
    titulo: 'Manual de Padrões para Iniciação do Pix 2.11.0 (API Pix)',
    resumo: 'Versão final publicada em 18/12/2026: novos status e webhooks das cobranças, cobrança híbrida e split tributário na API Pix, com implementação obrigatória até 01/02/2027.',
    itens: [
      'Cobranças imediatas e com vencimento: estruturas "tributo" e "valor líquido estimado" no payload JSON (seções 2.7.1.1 e 2.7.1.2) e atributo "tributo" na cobR do Pix Automático (Anexo IV, seção 2.3.10).',
      'Novos estados finais da cobrança com vencimento e novos webhooks de cobranças (Anexo I, seções 5.1, 5.4, 6.5.7 e 6.5.8), com notificação por webhook quando a cobrança recebe o pagamento (Anexo I, seção 6.2.2).',
      'Situação da cobrança concluída pelo Pix ou por outro arranjo (seção 2.7.3).',
      'Split tributário: informações na pain.013 (Anexo V, seção 3.4) e novo Anexo VII, com o bloco "tributo" da pacs.008 e da pain.013 (na pacs.008, docFiscal obrigatório e dois registros, IBSSPLIT e CBSSPLIT, com categoria INF).',
      'Tabela de códigos de erro da pain.014 ajustada, com os impactos na cobR e na tentativa (Anexo IV, seção 3.3.5).',
      'Anexo VIII (prazos): 01/02/2027 para os novos status da cobrança com vencimento (cobrança híbrida) e para o split tributário.',
      'O BR Code (QR Code e Copia e Cola) não muda: os exemplos oficiais das seções 2.6.3 e 2.7.2 são os mesmos.',
    ],
    paraQuem: 'PSPs recebedores que expõem a API Pix, emissores de QR Code dinâmico e de cobranças do Pix Automático, e times de QA dessas integrações.',
    fontes: [
      { titulo: 'Instrução Normativa BCB nº 798/2026', url: norma('Instrução Normativa BCB', 798) },
      { titulo: 'Manual de Padrões para Iniciação do Pix 2.11.0', url: `${MANUAIS}/II_ManualdePadroesparaIniciacaodoPix.pdf` },
    ],
    ferramenta: { titulo: 'Split payment: calculadora e validador do XML', href: '/split-payment/' },
  },
  {
    id: 'cobranca-hibrida',
    vigencia: '2027-02-01',
    situacao: 'programada',
    area: 'Pix',
    titulo: 'Cobrança híbrida (Pix + boleto) e novas rejeições pelo PSP do recebedor',
    resumo: 'O Pix Cobrança com vencimento poderá ser apresentado junto com um boleto, e o PSP do recebedor ganha duas hipóteses novas para rejeitar um Pix.',
    itens: [
      'Cobrança híbrida (art. 11-AA): Pix Cobrança com vencimento que também pode ser paga pelo boleto comum ou pelo boleto de cobrança dinâmico não vinculado a ativo financeiro. É facultativa, e o PSP do recebedor precisa ser o emissor do boleto.',
      'Pago pelo boleto: o PSP do recebedor cancela o Pix Cobrança correspondente. Pago pelo Pix: o PSP do recebedor dá baixa do boleto na Base Centralizada (PCR) logo depois da confirmação da liquidação (Manual de Fluxos 2.2, seção 3).',
      'Art. 39, inciso IV (novo): o PSP do recebedor rejeita a ordem do Pix Automático que não bate com os parâmetros da cobrança, exceto quando iniciada por serviço de iniciação de pagamento.',
      'Art. 39, inciso V (novo): o PSP do recebedor rejeita o Pix quando a cobrança híbrida já foi paga pelo boleto ou o boleto dinâmico já foi vinculado a ativo financeiro.',
      'Art. 41-A, § 3º: se o Pix Cobrança for liquidado com a obrigação já paga pelo boleto, o PSP do recebedor devolve o valor inteiro ao pagador, com recursos próprios, em até 24 horas.',
      'Manual de Padrões 2.11.0 (Anexo VIII): novos status da cobrança com vencimento para a cobrança híbrida, com o mesmo prazo.',
      'Manual de Fluxos 2.2: sai do texto a referência ao Pix Agendado recorrente.',
    ],
    paraQuem: 'PSPs que emitem boleto e oferecem Pix Cobrança com vencimento; PSPs recebedores do Pix Automático; times de QA dos fluxos de rejeição e devolução.',
    emAberto: 'O Manual de Fluxos 2.2 não diz qual código de rejeição (pacs.002) o PSP do recebedor usa nas duas hipóteses novas do art. 39.',
    fontes: [
      { titulo: 'Resolução BCB nº 587/2026', url: norma('Resolução BCB', 587) },
      { titulo: 'Manual de Fluxos do Processo de Efetivação do Pix 2.2 (IN BCB nº 777/2026)', url: `${FUTURAS}/III_ManualdeFluxosdoProcessodeEfetivacaodoPix-versao2-2.pdf` },
      { titulo: 'Manual de Padrões para Iniciação do Pix 2.11.0 (IN BCB nº 798/2026)', url: norma('Instrução Normativa BCB', 798) },
    ],
  },
  {
    id: 'marcacao-fraude-comunicacao',
    vigencia: '2027-02-01',
    situacao: 'programada',
    area: 'DICT',
    titulo: 'Aviso ao usuário marcado por fundada suspeita de fraude',
    resumo: 'Quem cria a marcação de fundada suspeita de fraude no DICT passa a ter de avisar o usuário.',
    itens: [
      'Art. 78-HB, parágrafo único: o participante que criar a marcação comunica ao usuário, no mínimo, a data da marcação, a possibilidade de revisão e o canal para esclarecimentos e pedido de revisão.',
    ],
    paraQuem: 'PSPs que criam ou aceitam notificações de infração e marcações de fraude no DICT.',
    fontes: [{ titulo: 'Resolução BCB nº 587/2026', url: norma('Resolução BCB', 587) }],
  },
  {
    id: 'ux-7-4',
    vigencia: '2027-03-01',
    situacao: 'programada',
    area: 'Pix',
    titulo: 'Requisitos Mínimos para a Experiência do Usuário 7.4',
    resumo: 'Novas mensagens e telas obrigatórias nos aplicativos, e o capítulo do autoatendimento do MED reescrito.',
    itens: [
      'Mensagem obrigatória quando o Pix não puder ser feito por marcação de fundada suspeita de fraude transacional (cap. 2, item 10 novo).',
      'Contatos favoritos: guardar a chave Pix usada e alertar o pagador se a identificação do recebedor mudar (cap. 3, item 11 novo; cap. 17, item 11 novo).',
      'Comprovantes: mostrar o nome fantasia da pessoa jurídica recebedora, quando existir, e proibição de propaganda, ofertas e links.',
      'QR Code estático e dinâmico: proibido mostrar a chave Pix entre os dados vindos do DICT e salvar os dados da conta do recebedor.',
      'Pix Automático: campo "Objeto do pagamento" em destaque nas notificações, autorizações, histórico e comprovantes.',
      'Extrato: devoluções do MED identificadas pelo identificador da contestação, também para o usuário debitado.',
      'Capítulo 16 (autoatendimento MED) reformulado: triagem de elegibilidade antes de abrir a recuperação de valores, contestação do Pix Automático, consulta e cancelamento de contestações e comprovantes das devoluções.',
      'Itens renumerados nos capítulos 2, 3, 15 e 17: citações a "req. nº" da versão 7.3 mudam de número.',
    ],
    paraQuem: 'Times de produto, UX e QA dos aplicativos que oferecem Pix.',
    fontes: [{ titulo: 'Requisitos Mínimos para a Experiência do Usuário 7.4 (IN BCB nº 774/2026)', url: `${FUTURAS}/IV_RequisitosMinimosparaExperienciadoUsuario-versao7-4.pdf` }],
  },
  {
    id: 'limites-periodo-noturno',
    vigencia: '2027-03-01',
    situacao: 'programada',
    area: 'Pix',
    titulo: 'Limite para usar o dinheiro recebido à noite, no fim de semana e no feriado',
    resumo: 'Recursos recebidos nesses períodos só podem ser usados até o dia útil seguinte dentro de um limite: R$ 7.000 para pessoa natural e R$ 30.000 para pessoa jurídica. Vale para qualquer transação de pagamento, não só o Pix.',
    itens: [
      'Art. 2º-C da Res. BCB nº 142/2021: acima de R$ 7.000 (pessoas naturais, inclusive empresários individuais) ou de R$ 30.000 (pessoas jurídicas não autorizadas pelo BCB), o valor recebido no período só pode ser usado no dia útil seguinte.',
      'Períodos de referência: noturno das 20h às 6h, fim de semana do sábado 0h ao domingo 24h, e feriados o dia inteiro. Diligência reforçada nas duas horas antes e depois de cada período.',
      'Conta só o que foi creditado no período; o saldo anterior e o limite de crédito pré-aprovado (cheque especial, conta garantida) não entram. Pagamentos agendados executados no período também contam, e o valor é acumulado para impedir fracionamento.',
      'Limite maior só a pedido do cliente, depois de avaliar o risco, com consulta obrigatória ao DICT e ao sistema de compartilhamento de indícios de fraude (Res. Conjunta nº 6/2023), registro da decisão e revisão no mínimo anual.',
      'Entre 01/01/2027 e 28/02/2027, as instituições informam os limites aos clientes e permitem a adoção antecipada. A partir de 01/03/2027, os limites são obrigatórios.',
    ],
    paraQuem: 'Instituições financeiras e de pagamento: times de antifraude, de limites e de QA dos fluxos de Pix, TED e demais pagamentos.',
    fontes: [{ titulo: 'Resolução BCB nº 639/2026', url: norma('Resolução BCB', 639) }],
  },
  {
    id: 'credito-na-iniciacao',
    vigencia: '2027-07-01',
    situacao: 'programada',
    area: 'Pix',
    titulo: 'Oferta de crédito na hora de fazer o Pix',
    resumo: 'O PSP do pagador poderá oferecer crédito para pagar um Pix, em parcelas, com o recebedor recebendo o valor inteiro na hora.',
    itens: [
      'O recebedor recebe o Pix de forma imediata e integral, qualquer que seja o número de parcelas (art. 15-D).',
      'O crédito é contratado junto com o Pix e só vale se a transação for liquidada; cobre parte ou todo o valor, nunca mais que ele.',
      'Só com autorização prévia do pagador, que passa a valer 24 horas depois e pode ser retirada a qualquer momento (art. 15-F).',
      'Proibido em Pix agendado e em Pix Saque ou Pix Troco (art. 15-J). A oferta é facultativa e só pode ser feita por provedor de conta transacional; o crédito vem de instituição financeira autorizada.',
      'Devolução, inclusive pelo MED, de Pix com crédito: o valor devolvido vai inteiro para antecipar a quitação do crédito (art. 41-A, §§ 4º e 5º).',
      'Aplicativos de pessoa física precisam ter consulta das operações contratadas e um simulador (art. 15-N).',
      'O cheque especial continua podendo ser usado para fazer Pix (art. 7º-A).',
    ],
    paraQuem: 'PSPs do pagador que queiram oferecer crédito no Pix, iniciadores (pelas regras do Open Finance) e times de devolução e MED.',
    emAberto: 'A forma de identificar essas operações de crédito será definida em documento específico que o BCB ainda vai divulgar (art. 15-I).',
    fontes: [{ titulo: 'Resolução BCB nº 603/2026', url: norma('Resolução BCB', 603) }],
  },
  {
    id: 'participacao-e-pix-automatico-salario',
    vigencia: '2027-07-01',
    situacao: 'programada',
    area: 'Pix',
    titulo: 'Dispensa de participação obrigatória e jornadas do Pix Automático na conta-salário',
    resumo: 'Ajustes da Res. BCB nº 587/2026 com vigência em julho de 2027.',
    itens: [
      'Art. 3º, § 15: o BCB poderá dispensar a participação obrigatória no Pix considerando a natureza dos clientes e o modelo de negócios da instituição.',
      'Art. 11-S, § 3º: as jornadas de autorização do Pix Automático das alíneas "c" e "d" do art. 11-Q não se aplicam à conta-salário.',
    ],
    paraQuem: 'Instituições obrigadas a participar do Pix; PSPs que oferecem Pix Automático em conta-salário.',
    fontes: [{ titulo: 'Resolução BCB nº 587/2026', url: norma('Resolução BCB', 587) }],
  },
  {
    id: 'ux-8-0',
    vigencia: '2027-07-01',
    situacao: 'programada',
    area: 'Pix',
    titulo: 'Requisitos Mínimos para a Experiência do Usuário 8.0',
    resumo: 'Telas da oferta de crédito no Pix, regras para a conta-salário e avisos da cobrança híbrida. Substitui a versão 7.4 a partir de 01/07/2027.',
    itens: [
      'Novo capítulo 17: requisitos de experiência para oferecer e contratar crédito durante a iniciação do Pix.',
      'Conta-salário: quais obrigações gerais, de extrato, de devolução, de limites, do Pix Automático (sem as jornadas 3 e 4 e com leitura de QR Code só no menu específico), do autoatendimento do MED e de acessibilidade se aplicam.',
      'Pix com dados da conta digitados à mão: proibido oferecer campo para o pagador preencher o nome do recebedor (cap. 4, item 01).',
      'Cobrança híbrida: avisar quando o QR Code dinâmico não puder ser pago por Pix porque o boleto já foi pago ou vinculado a ativo financeiro (cap. 7, item 09 novo), explicar na notificação de devolução que o boleto já tinha sido pago (cap. 9, item 15) e notificar o Pix Agendado não efetivado pelo mesmo motivo (cap. 12).',
      'Itens renumerados nos capítulos afetados: citações a "req. nº" da versão 7.4 podem mudar.',
    ],
    paraQuem: 'Times de produto, UX e QA dos aplicativos que oferecem Pix, principalmente os que vão oferecer crédito no Pix ou atendem conta-salário.',
    fontes: [
      { titulo: 'Instrução Normativa BCB nº 801/2026', url: norma('Instrução Normativa BCB', 801) },
      { titulo: 'Requisitos Mínimos para a Experiência do Usuário 8.0', url: `${FUTURAS}/IV_RequisitosMinimosparaExperienciadoUsuario-versao8-0.pdf` },
    ],
  },
  {
    id: 'catalogo-sfn-5-14',
    vigencia: '2027-06-26',
    situacao: 'programada',
    area: 'SPB',
    titulo: 'Catálogo de Serviços do SFN 5.14: calendário',
    resumo: 'O BCB já marcou as datas da próxima versão do Catálogo (STR, TED, SPI e demais grupos). O conteúdo sai até 25/03/2027.',
    itens: [
      'Publicação dos documentos da versão 5.14 até 25/03/2027. Pedidos de mudança (DRN) dos serviços autorregulados até 05/02/2027.',
      'Mensageria SPB e MES (inclui o STR e a TED): homologação a partir de 14/06/2027 às 9h e produção em 26/06/2027 às 9h.',
      'Câmbio (grupos CAM e BMC): homologação a partir de 10/05/2027 e produção em 22/05/2027, às 9h.',
      'SPI, ciclo de liquidação (pacs.008, pacs.004 e pacs.002): em homologação, versões 5.13 e 5.14 juntas a partir de 14/06/2027 às 9h e só a 5.14 a partir de 15/06/2027 às 9h. Em produção, as duas juntas a partir de 27/06/2027 à 0h e só a 5.14 a partir das 12h do mesmo dia.',
      'SPI, demais mensagens: só a 5.14 a partir de 14/06/2027 às 9h em homologação e de 27/06/2027 à 0h em produção.',
      'Na convivência das versões, o participante precisa receber as duas e pode enviar em qualquer uma, conforme a sua estratégia.',
      'Dicionário de Domínios e Relação de Códigos de Erros seguem as datas de ativação e desativação de cada item.',
    ],
    paraQuem: 'Participantes do STR, do SPI e da RSFN: times de mensageria, integração e QA.',
    emAberto: 'O que muda nas mensagens só será conhecido com a publicação da versão 5.14 (até 25/03/2027).',
    fontes: [
      { titulo: 'Comunicado nº 46.472, de 10/12/2026', url: comunicado(46472) },
      { titulo: 'Informe SPI 020/2026', url: `${BCB}/content/estabilidadefinanceira/informesspi/InformeSPI-020-2026.pdf` },
    ],
  },
  {
    id: 'split-tributario',
    ferramenta: { titulo: 'Split payment: calculadora e validador do XML', href: '/split-payment/' },
    situacao: 'consulta',
    area: 'Pix',
    titulo: 'Split payment (Reforma Tributária) no Pix, na TED e no boleto',
    resumo: 'A CBS e o IBS separados automaticamente na liquidação, entre empresas e de forma facultativa. Os campos já estão nas mensagens do SPI e do STR, e a API Pix tem prazo (01/02/2027); a data de início da operação ainda não foi oficializada.',
    itens: [
      'Catálogo do SPI: o bloco "tributo" (documento fiscal e um registro para CBSSPLIT e outro para IBSSPLIT) entrou na pacs.008 e no camt.054 na versão 5.12.1 (produção em 28/06/2026) e está na pain.013 da versão 5.13.2.',
      'TED: grupo Split (VlrCBS, VlrIBS e CodDocFis) na STR0008 e na PAG0108 do Catálogo de Serviços do SFN 5.13.',
      'Manual de Operações do Split Payment 1.1.0 (Receita Federal e CGIBS, aprovado pelo Ato Técnico Conjunto nº 17/2026): fase 1 "B2B Opcional", com o modelo Inteligente (Pix estático, TED e TEF, o pagador informa) e o Super Inteligente (Pix dinâmico, Pix Automático e boleto, o recebedor informa e a Plataforma Pública pode corrigir).',
      'Novo na 1.1.0: repasse ao governo em D+1, contado do envio do Informe de Segregação, pelos eventos TES0038 (CBS) e STR0053 (IBS), e regras para devolução antes e depois desse informe.',
      'Adesão facultativa para quem paga ou cobra, mas adequação obrigatória para todo PSP dos arranjos da fase 1.',
      'API Pix (Manual de Padrões 2.11.0, IN BCB nº 798/2026): estruturas "tributo" e "valor líquido estimado" nas cobranças e o novo Anexo VII sobre o split tributário, com prazo de implementação em 01/02/2027 (Anexo VIII).',
    ],
    paraQuem: 'PSPs pagadores e recebedores do Pix e da TED, emissores de QR Code dinâmico, boleto e Pix Automático, e times de QA desses fluxos.',
    emAberto: 'Não encontramos ato conjunto da Receita Federal e do CGIBS com a data de início da operação. Datas mês a mês que circulam na imprensa são de planejamento, não de norma.',
    fontes: [
      { titulo: 'Split Payment: manuais (página do CGIBS)', url: 'https://www.cgibs.gov.br/split-payment' },
      { titulo: 'Catálogo de Mensagens do SPI 5.13.2', url: `${BCB}/content/estabilidadefinanceira/cedsfn/Catalogos/spi.5.13.2.zip` },
      { titulo: 'Manual de Padrões para Iniciação do Pix 2.11.0, Anexos VII e VIII', url: `${MANUAIS}/II_ManualdePadroesparaIniciacaodoPix.pdf` },
    ],
  },
  {
    id: 'seguranca-sfn-6-01',
    vigencia: '2026-11-09',
    situacao: 'vigente',
    area: 'SPB',
    titulo: 'Manual de Segurança do SFN 6.01',
    resumo: 'Volumes I (aspectos gerais) e II (segurança do Pix) atualizados; a versão 6.00 saiu do ar.',
    itens: ['Publicado com o Documento de Requisitos Técnicos aprovado em 09/11/2026.'],
    paraQuem: 'Participantes da RSFN, do STR e do SPI.',
    fontes: [{ titulo: 'Comunicação eletrônica de dados no SFN', url: `${BCB}/estabilidadefinanceira/comunicacaodados` }],
  },
  {
    id: 'dict-2-13-0',
    vigencia: '2026-10-26',
    situacao: 'vigente',
    area: 'DICT',
    titulo: 'API do DICT 2.13.0',
    resumo: 'Erro novo para conta-salário, nova razão de reivindicação e regras de contagem mais claras.',
    itens: [
      'Erro AccountTypeInvalid (400): não se cria vínculo nem reivindicação para conta do tipo SLRY (conta-salário).',
      'Razão COURT_ORDER (ordem judicial) no cancelamento de reivindicação; nesse caso, só o doador cancela a de posse.',
      'Regex alfanuméricos: ISPB (^[A-Z0-9]{8}$), CNPJ (^[A-Z0-9]{12}[0-9]{2}$) e número da conta (^[A-Z0-9]{1,20}$).',
      'Contagem de fichas: resposta 400 tira o mesmo que a 200; 5XX não tira nada.',
      'Valor padrão de MonitorAccount no reembolso passou a ser false.',
    ],
    paraQuem: 'PSPs com acesso ao DICT.',
    fontes: [{ titulo: 'Changelog da API do DICT', url: `${BCB}/content/estabilidadefinanceira/pix/changelog.html` }],
  },
  {
    id: 'apostas-quota-fixa',
    vigencia: '2026-09-30',
    situacao: 'vigente',
    area: 'Pix',
    titulo: 'Proibição de Pix para apostas de quota fixa',
    resumo: 'Participantes devem impedir transações destinadas a loterias de aposta de quota fixa.',
    itens: [
      'Art. 32, inciso XI: impedir o processamento, a liquidação e a viabilização dessas transações, exceto as necessárias para encerrar as operações e devolver valores aos apostadores (MP nº 1.394/2026, art. 14).',
    ],
    paraQuem: 'Todos os participantes do Pix.',
    fontes: [{ titulo: 'Resolução BCB nº 597/2026', url: norma('Resolução BCB', 597) }],
  },
];

/** Programadas em ordem de data, depois as sem data (em consulta). */
export const PROGRAMADAS = MUDANCAS.filter((m) => m.situacao !== 'vigente').sort((a, b) => (a.vigencia ?? '9999').localeCompare(b.vigencia ?? '9999'));
/** Já valendo, da mais recente para a mais antiga. */
export const RECENTES = MUDANCAS.filter((m) => m.situacao === 'vigente').sort((a, b) => (b.vigencia ?? '').localeCompare(a.vigencia ?? ''));

/** Dias inteiros de `hoje` até `vigencia` (AAAA-MM-DD), no calendário de Brasília. Negativo = já passou. */
export function diasAte(vigencia: string, hoje: Date): number {
  const brasilia = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(hoje); // AAAA-MM-DD
  return Math.round((Date.parse(`${vigencia}T00:00:00Z`) - Date.parse(`${brasilia}T00:00:00Z`)) / 86_400_000);
}

export const dataBR = (iso: string) => iso.split('-').reverse().join('/');

/** As próximas `n` datas com mudança programada e o que entra em cada uma (destaque da página inicial). */
export function proximasDatas(n: number): { vigencia: string; mudancas: Mudanca[] }[] {
  const porData = new Map<string, Mudanca[]>();
  for (const m of PROGRAMADAS) if (m.vigencia) porData.set(m.vigencia, [...(porData.get(m.vigencia) ?? []), m]);
  return [...porData.entries()].slice(0, n).map(([vigencia, mudancas]) => ({ vigencia, mudancas }));
}
