export type CaseLocale = "pt" | "en";

export type FlowOutcome = { label: string; kind: "ok" | "wait" | "review" };

export type FlowStep = {
  title: string;
  text: string;
  branch?: string;
  outcomes?: FlowOutcome[];
};

export type FlowContent = {
  title: string;
  steps: FlowStep[];
  reconcileTitle: string;
  reconcileText: string;
  note: string;
};

const ptFlow: FlowContent = {
  title: "Como o fluxo funciona",
  steps: [
    {
      title: "Pagamento aprovado",
      text: "A equipe aprova o pagamento no sistema de gestão. Uma vez por dia, o fluxo busca os pagamentos aprovados.",
    },
    {
      title: "Validações",
      text: "Confere a empresa, os campos obrigatórios e o limite de valor para pagamento automático. No PIX, o fornecedor precisa estar cadastrado; no boleto, o fluxo confere se aquele código já foi pago pela automação.",
      branch: "Se alguma validação falhar, o pagamento vai para revisão com o motivo registrado.",
    },
    {
      title: "Envio ao banco",
      text: "O pagamento sai pela conta da empresa correspondente, com uma chave que ajuda a evitar pagamentos em duplicidade quando a mesma solicitação é reenviada.",
    },
    {
      title: "Retorno do banco",
      text: "Cada resposta tem um destino definido:",
      outcomes: [
        { label: "Confirmado → comprovante", kind: "ok" },
        { label: "Agendado ou aguardando aprovação → conferência", kind: "wait" },
        { label: "Recusado → revisão", kind: "review" },
      ],
    },
    {
      title: "Comprovante",
      text: "Gera o comprovante com os dados do banco, arquiva na pasta da empresa e deixa o link no registro do pagamento.",
    },
  ],
  reconcileTitle: "Conferência de hora em hora",
  reconcileText:
    "Pagamentos agendados ou aguardando aprovação são consultados no banco a cada hora. Só são marcados como pagos quando o banco confirma e o valor confere.",
  note: "A aprovação humana continua no processo: no sistema de gestão e, quando exigido, no banco.",
};

const enFlow: FlowContent = {
  title: "How the workflow runs",
  steps: [
    {
      title: "Payment approved",
      text: "The team approves the payment in the management system. Once a day, the workflow picks up approved payments.",
    },
    {
      title: "Checks",
      text: "Validates the company, required fields and the limit for automatic payments. For instant transfers, the supplier must be registered; for bank slips, the workflow checks whether that code was already paid through the automation.",
      branch: "If any check fails, the payment goes to review with the reason recorded.",
    },
    {
      title: "Sent to the bank",
      text: "The payment leaves from the matching company's account, with a key that helps prevent duplicate payments when the same request is resent.",
    },
    {
      title: "Bank response",
      text: "Every response has a defined next step:",
      outcomes: [
        { label: "Confirmed → receipt", kind: "ok" },
        { label: "Scheduled or awaiting approval → follow-up", kind: "wait" },
        { label: "Rejected → review", kind: "review" },
      ],
    },
    {
      title: "Receipt",
      text: "Builds the receipt from the bank's data, files it in the company's folder and links it on the payment record.",
    },
  ],
  reconcileTitle: "Hourly follow-up",
  reconcileText:
    "Scheduled payments and payments awaiting approval are checked with the bank every hour. They are only marked as paid once the bank confirms and the amount matches.",
  note: "Human approval stays in the process: in the management system and, when required, at the bank.",
};

export type FaqItem = { q: string; a: string };

const ptFaq: FaqItem[] = [
  {
    q: "Preciso trocar meu sistema de gestão?",
    a: "Não necessariamente. O fluxo se conecta ao sistema que a operação já usa, desde que ele ofereça uma API ou outra forma de integração. Isso é avaliado antes do piloto.",
  },
  {
    q: "Funciona com outros bancos?",
    a: "Funciona com bancos que oferecem API de pagamentos para empresas. Cada banco tem regras próprias, então a API do banco escolhido é avaliada antes de começar.",
  },
  {
    q: "Os pagamentos saem sem aprovação humana?",
    a: "Não. A aprovação continua no sistema de gestão e, quando o banco exige, no próprio banco. Valores acima de um limite definido vão para revisão manual. A automação cuida do envio, da conferência e dos comprovantes.",
  },
  {
    q: "Como funciona um piloto?",
    a: "Escolhemos um banco, um sistema de gestão e uma rotina financeira, por exemplo o pagamento de fornecedores. O fluxo roda nesse recorte antes de ser ampliado para outras empresas ou rotinas.",
  },
  {
    q: "Como funciona a parceria white-label com agências?",
    a: "A agência mantém a relação com o cliente e entrega a integração com a própria marca. Eu cuido do desenvolvimento técnico da integração.",
  },
];

const enFaq: FaqItem[] = [
  {
    q: "Do I need to replace my management system?",
    a: "Not necessarily. The workflow connects to the system the operation already uses, as long as it offers an API or another way to integrate. This is assessed before the pilot.",
  },
  {
    q: "Does it work with other banks?",
    a: "It works with banks that offer a business payments API. Each bank has its own rules, so the chosen bank's API is assessed before starting.",
  },
  {
    q: "Do payments go out without human approval?",
    a: "No. Approval stays in the management system and, when the bank requires it, at the bank. Amounts above a set limit go to manual review. The automation handles sending, follow-up and receipts.",
  },
  {
    q: "How does a pilot work?",
    a: "We pick one bank, one management system and one financial routine, such as supplier payments. The workflow runs on that scope before being extended to other companies or routines.",
  },
  {
    q: "How does the white-label partnership with agencies work?",
    a: "The agency keeps the client relationship and delivers the integration under its own brand. I handle the technical development of the integration.",
  },
];

export const SITE_URL = "https://www.adrianaito.com";

export const paymentAutomationPaths: Record<CaseLocale, string> = {
  pt: "/case/automacao-de-pagamentos",
  en: "/case/payment-automation",
};

export const paymentAutomationCase = {
  pt: {
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
    languageLabel: "Idioma",
    eyebrow: "Case · Automação financeira",
    title: "Automação de pagamentos para operações com várias empresas",
    description:
      "Integro sistemas financeiros para acompanhar pagamentos, evitar duplicidades e manter comprovantes rastreáveis.",
    deliveredTitle: "O que entreguei",
    deliveredIntro:
      "Para uma operação que reúne várias empresas, implementei um fluxo de pagamentos que:",
    deliverables: [
      "direciona cada pagamento para a conta da empresa correspondente;",
      "acompanha a confirmação do banco;",
      "arquiva o comprovante de cada pagamento;",
      "tem controles para evitar pagamentos em duplicidade;",
      "trata as falhas separadamente, empresa por empresa.",
    ],
    startTitle: "Como podemos começar",
    startParagraphs: [
      "Com um piloto enxuto: um banco, um sistema de gestão e uma rotina financeira.",
      "Também atuo como parceira técnica de agências que precisam entregar uma integração financeira sob a própria marca, em regime white-label.",
    ],
    cta: "Conversar sobre um projeto",
    emailSubject: "Projeto de automação de pagamentos",
    emailPrefix: "Ou escreva para",
    anonymizedNote:
      "Case anonimizado: nomes, instituições e dados da operação foram omitidos.",
    flow: ptFlow,
    faqTitle: "Perguntas frequentes",
    faq: ptFaq,
  },
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    languageLabel: "Language",
    eyebrow: "Case study · Financial automation",
    title: "Payment automation for multi-company operations",
    description:
      "I integrate financial systems to track payments, prevent duplicates and keep receipts traceable.",
    deliveredTitle: "What I delivered",
    deliveredIntro:
      "For an operation spanning several companies, I built a payment workflow that:",
    deliverables: [
      "routes each payment to the matching company's account;",
      "tracks the bank's confirmation;",
      "files the receipt for each payment;",
      "has controls to prevent duplicate payments;",
      "handles failures separately for each company.",
    ],
    startTitle: "How we can start",
    startParagraphs: [
      "With a lean pilot: one bank, one management system and one financial routine.",
      "I also work as a white-label technical partner for agencies that need to deliver a financial integration under their own brand.",
    ],
    cta: "Talk about a project",
    emailSubject: "Payment automation project",
    emailPrefix: "Or write to",
    anonymizedNote:
      "Anonymized case: names, institutions and operational data have been omitted.",
    flow: enFlow,
    faqTitle: "Frequently asked questions",
    faq: enFaq,
  },
} as const;

export function paymentAutomationMetadata(locale: CaseLocale) {
  const c = paymentAutomationCase[locale];
  return {
    title: `${c.title} | Adriana Ito`,
    description: c.description,
    alternates: {
      canonical: `${SITE_URL}${paymentAutomationPaths[locale]}`,
      languages: {
        "pt-BR": `${SITE_URL}${paymentAutomationPaths.pt}`,
        en: `${SITE_URL}${paymentAutomationPaths.en}`,
      },
    },
    openGraph: {
      title: c.title,
      description: c.description,
      url: `${SITE_URL}${paymentAutomationPaths[locale]}`,
      locale: c.ogLocale,
      type: "article" as const,
      images: [{ url: "/opengraph-image.jpg" }],
    },
  };
}
