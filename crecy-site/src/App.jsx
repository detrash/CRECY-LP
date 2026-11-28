import { OfficialContractBadge } from './components/OfficialContractBadge';
import React, { useState, useEffect } from 'react';

// ============================================================================
// ÍCONES SVG INLINE (Sem dependências externas)
// ============================================================================
const ArrowRightIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12h18M3 6h18M3 18h18" />
  </svg>
);

const XIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

const CopyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const MaximizeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 3 21 3 21 9" />
    <polyline points="9 21 3 21 3 15" />
    <line x1="21" y1="3" x2="14" y2="10" />
    <line x1="3" y1="21" x2="10" y2="14" />
  </svg>
);

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

// URL unificada da plataforma Recy App
const RECY_APP_URL = "https://app.recy.life/";

// ============================================================================
// DICIONÁRIO DE TRADUÇÕES (EN / PT-BR)
// ============================================================================
const translations = {
  en: {
    navThesis: "The Thesis",
    navAsset: "The Asset",
    navApp: "Recy App",
    navInsights: "Solutions",
    login: "Login",
    contactDesk: "Contact Desk",

    heroTag: "Impact Investment Asset",
    heroTitle1: "The next Institutional-Grade",
    heroTitle2: "Impact Asset",
    heroSubtitle: "cRECY is a digital asset minted through cryptographically registered and verified sustainable waste treatment data. Built on audited real-world data with a hard-capped supply to become a hedge for climate risk.",
    btnProspectus: "Request Prospectus",
    btnWhitepaper: "Read the complete Whitepaper",

    thesisTitle: "The Strategic Allocation Thesis",
    thesisP1: "In an era of increasing climate-related risks and shifting global regulations, an optimized portfolio benefits from exposure to assets with verifiable environmental impact.",
    thesisP2: "cRECY is designed to be a strategic allocation within a diversified portfolio for investors seeking long-term alignment with environmental outcomes alongside traditional portfolio construction. This approach aims to provide:",

    arg1Title: "Sector Exposure",
    arg1Desc: "Exposure to the growing tokenized impact sector.",
    arg2Title: "Verified Activity",
    arg2Desc: "Participation in a system where token issuance is linked to verified sustainable activity.",
    arg3Title: "Programmable Scarcity",
    arg3Desc: "Potential for scarcity as adoption increases.",

    asset1Tag: "ASSET ARCHITECTURE",
    asset1Title: "The Asset",
    asset1Subtitle: "cRECY is the native digital asset of the Recy Network. It is issued after sustainable waste treatment is verified through the protocol.",
    a1Point1: "Maximum Supply",
    a1Desc1: "22 million cRECY",
    a1Point2: "Issuance",
    a1Desc2: "Tied exclusively to audited and verified sustainable waste treatment reports",
    a1Point3: "Scarcity Mechanism",
    a1Desc3: "Minting difficulty increases as cumulative verified volume grows",
    a1Point4: "Transparency",
    a1Desc4: "All reports and verifications are recorded on the Ethereum ecosystem",
    asset1Footer: "cRECY combines real-world environmental activity with programmable scarcity features.",

    asset2Title: "Origination Flow",
    asset2Subtitle: "The creation of cRECY follows a clear process:",
    step1Title: "Physical Action",
    step1Desc: "Partners within the Recy Network perform sustainable waste treatment.",
    step2Title: "Audited Verification",
    step2Desc: "Independent auditors review and validate the treatment reports.",
    step3Title: "Asset Minting",
    step3Desc: "Upon successful verification and review, cRECY is minted and distributed according to the protocol’s allocation rules.",
    asset2Footer: "This flow ensures that new supply enters circulation only in connection with verified environmental outcomes.",

    impactTitle: "Verifiable Impact",
    impactP1: "cRECY is backed by cryptographically recorded and audited data from the Recy Network. The system is built to provide transparency regarding the origin of each token through on-chain reporting and the possibility of third-party verification.",
    impactP2: "The protocol includes a dedicated review period after auditor validation, allowing for additional oversight before rewards are distributed.",

    // Seção Recy App
    appTag: "ECOSYSTEM PLATFORM",
    appTitle: "Recy App",
    appSubtitle: "The unified Web3 operating system powering the Recy Network. Track real-time impact metrics, submit and audit waste treatment reports, issue ESG traceability certificates, stake cRECY, and manage institutional crypto treasuries in a single interface.",
    appCta: "Launch Recy App",
    appOpenModule: "Open Module in Recy App",
    appExpand: "Expand Screen",
    appRolesLabel: "Supported Ecosystem Roles",
    appRoles: ["Waste Generator", "Treatment Agent", "Independent Auditor", "Institutional Treasury"],
    appTreasuryView1: "Overview & Auto On-Ramp",
    appTreasuryView2: "Analytics & Multi-Chain Wallets",
    appModules: [
      {
        id: "dashboard",
        code: "01",
        tab: "Dashboard",
        title: "Unified Portfolio & Network Dashboard",
        badge: "Real-Time On-Chain Telemetry",
        description: "A real-time command center combining personal performance with global Recy Network metrics. Monitor available cRECY balances in local fiat, audited waste mass, active staking yields, Uniswap market pricing, circularity clusters, and network-wide verified impact.",
        highlights: [
          "Personal balance in cRECY and fiat (BRL / USD) with audited volume tracking",
          "Live network metrics: cRECY price, emitted supply, total waste saved, and active clusters",
          "Built-in self-custody wallet creation and recovery (WDK) with PT-BR / EN & theme toggles"
        ],
        screens: [{ file: "Dashboard Top.png", label: "Dashboard — Balance & Network Performance" }]
      },
      {
        id: "new-report",
        code: "02",
        tab: "New Report",
        title: "New Recy Report Origination",
        badge: "On-Chain Attributes",
        description: "Enables Waste Treatment Agents to register verified sustainable waste processing directly on-chain. Submit weighing tickets, waste transport manifests (MTR), and invoices alongside structured material metadata to initiate the audit pipeline.",
        highlights: [
          "Structured capture of Generator wallet, post-treatment weight (kg), material, and processing method",
          "Tracks resulting output product (e.g., pellets) and disposal of any excess fraction",
          "Encrypted attachment of physical evidence (PNG, JPG, PDF) dispatched directly to auditors"
        ],
        screens: [{ file: "New Report Module.png", label: "New Recy Report — Evidence & On-Chain Submission" }]
      },
      {
        id: "reports",
        code: "03",
        tab: "Reports",
        title: "Reports Ledger & cRECY Claiming",
        badge: "Audit Trail & Escrow",
        description: "Centralized ledger displaying all waste treatment batches where the connected account acts as a Waste Generator or Treatment Agent. Filter by material or audit status, review submitted proofs, and claim minted cRECY directly from smart contract vaults.",
        highlights: [
          "Filter batches by material type, audit status, report ID, or counterparty wallet",
          "Switch seamlessly between structured Table View and visual Card View",
          "One-click access to audit evidence and direct on-chain cRECY reward claiming"
        ],
        screens: [{ file: "Reports Module.png", label: "Reports Module — Batch Status & Reward Claims" }]
      },
      {
        id: "validation",
        code: "04",
        tab: "Validation",
        title: "Independent Auditor Validation Dashboard",
        badge: "Cryptographic Attestation",
        description: "Dedicated compliance environment for independent auditors to verify equivalence between reported treatment metrics and physical documentary evidence. Also provides direct on-chain verification for Traceability Certificates by ID.",
        highlights: [
          "Cross-check submitted reports against invoices, weighing tickets, and MTR evidence",
          "Approve or reject batches on-chain before protocol minting and escrow release",
          "Validate and query Traceability Certificate smart contracts directly by ID"
        ],
        screens: [{ file: "Validation Dashboard.png", label: "Validation Dashboard — Evidence Audit & Certificate Verification" }]
      },
      {
        id: "traceability",
        code: "05",
        tab: "Traceability",
        title: "Waste Traceability Certificates",
        badge: "B2B ESG Compliance",
        description: "Allows organizations to issue verifiable on-chain Waste Traceability Certificates covering Quarterly (3-month), Semiannual (6-month), or Annual (12-month) periods based on consolidated, audited waste treatment reports.",
        highlights: [
          "Select Quarterly (90d), Semiannual (6m), or Annual (12m) certification windows",
          "Transparent per-kg reference pricing payable in USDC or supported tokens",
          "Automatically consolidates validated reports in the period; revenue feeds cRECY staking yield"
        ],
        screens: [{ file: "Traceability Module Top.png", label: "Traceability Module — Period Selection & Certificate Minting" }]
      },
      {
        id: "staking",
        code: "06",
        tab: "cRECY Staking",
        title: "Milestone-Based cRECY Staking",
        badge: "Up to 22.0% Total APY",
        description: "Non-custodial yield engine combining liquidity with long-term retention incentives. Earn 15.0% liquid base APY accrued every second plus a +7.0% annualized quarterly milestone bonus (22.0% total APY) backed by real certificate revenue.",
        highlights: [
          "15.0% liquid base APY with zero slashing and instant penalty-free unstaking at any time",
          "+7.0% annualized bonus (+1.75% per 90-day milestone) rewarding committed holders",
          "Real-time Pending Yield counter with one-click staking, unstaking, and reward claiming"
        ],
        screens: [{ file: "Staking Module.png", label: "Staking Module — 22% APY Non-Custodial Yield Engine" }]
      },
      {
        id: "impact-cert",
        code: "07",
        tab: "Impact Investment",
        title: "Impact Investment Certificate (NFT)",
        badge: "24-Month Lock • Clean World Partner",
        description: "Long-term institutional positioning tool that pairs a 24-month cRECY impact lock with an on-chain, non-transferable Impact Investment Certificate NFT issued in the beneficiary organization's name.",
        highlights: [
          "Customizable corporate/beneficiary naming recorded directly on the ESG Certificate NFT",
          "24-month commitment lock reducing circulating supply and unlocking top-tier ecosystem status",
          "Transparent dashboard tracking active NFT certificates, locked cRECY, and maturity dates"
        ],
        screens: [{ file: "Impact Investment Module.png", label: "Impact Investment Module — 24-Month Lock & NFT Certificate" }]
      },
      {
        id: "treasury",
        code: "08",
        tab: "Treasury & On-Ramp",
        title: "Institutional Treasury & Auto On-Ramp",
        badge: "Multi-Chain • Fiat → cRECY",
        description: "Full corporate crypto treasury console consolidating multi-chain balances (Celo, Ethereum, Arbitrum, Base, Polygon, and Bitcoin) in native units, BTC, and fiat—paired with an automated Fiat-to-cRECY On-Ramp via card, PIX, or transfer.",
        highlights: [
          "Automated On-Ramp (Fiat → USDC → cRECY) with direct self-custodial auto-swap",
          "Consolidated portfolio analytics: 3M/6M/12M variation, asset allocation charts, and yield claims",
          "Register and track additional institutional wallets across 6 major blockchain networks"
        ],
        screens: [
          { file: "Treasury Module Top.png", label: "Treasury Dashboard — Consolidated Balance & Auto On-Ramp" },
          { file: "Treasury Module Bottom.png", label: "Treasury Analytics — Asset Allocation & Multi-Chain Wallets" }
        ]
      }
    ],

    solTitle: "Solutions for Smart Capital",
    tabRetail: "Retail & HNWI",
    tabInst: "Institutional Investors",
    tabCorp: "Corporate Treasuries",

    retTitle: "Rarity and Impact.",
    retDesc: "A straightforward way to gain exposure to a capped digital asset linked to real environmental activity.",
    retLi1: "Web3 Wallet Native",
    retLi2: "Deflationary Tokenomics",
    retLink: "Acquire on Open Market",
    retStat1: "Minted cRECY",
    retStat2: "Current Price Range",

    instTitle: "Fulfill Mandates. Preserve Wealth.",
    instDesc: "Satisfy stringent ESG mandates with absolute cryptographic proof. cRECY offers a verifiable audit trail of environmental impact, eliminating the reputational risks of traditional \"greenwashing\" assets.",
    instLi1: "Transparent On-Chain Auditing",
    instLi2: "Regulatory Compliant Architecture",
    instLi3: "OTC Desk",
    instLink: "Contact Institutional Desk",
    instQuote: "\"cRECY represents the maturation of Impact Investment—transforming ecological impact from a philanthropic cost into a secure, verifiable asset class on the balance sheet.\"",

    corpTitle: "Transform Idle Capital.",
    corpDesc: "Align treasury strategy with verifiable sustainability metrics.",
    corpLi1: "Enterprise ESG Reporting API",
    corpLink: "Explore Corporate Solutions",
    corpCardTitle: "Circularity Protocol",
    corpCardDesc: "Seamlessly integrating treasury management with global sustainability directives.",

    ctaTitle: "Ready to Allocate?",
    ctaDesc: "cRECY is available for acquisition on exchanges, directly with Recy Network users or our OTC Desk.",
    ctaExtra: "For those interested in longer-term positioning, the Impact Investment Certificate (2-year lock) is available. Join other participants building exposure to verifiable circular economy activity.",
    ctaBtn1: "Acquire cRECY",
    ctaBtnApp: "Access Recy App",

    footNotice: "cRECY is a digital asset associated with environmental activity. Digital assets involve significant risk, including the potential for loss of capital. This website is for informational purposes only and does not constitute financial, investment, or legal advice. Please conduct your own due diligence.",
    footLoc: "Lauro de Freitas, BA, Brazil",

    footCol2: "Compliance",
    footCol2Li1: "Terms of Service",
    footCol2Li2: "Privacy Policy",
    footCol2Li3: "Risk Considerations",
    footCol3: "Contact",
    footCol3Li1: "phil@detrash.io",
    footCol3Li2: "Media Inquiries",
    footCopyright: "© 2026 Detrash",

    // Conteúdo dos Modais
    riskTitle: "Risk Considerations",
    riskLi1: "The protocol and asset is still in an early stage of development and adoption.",
    riskLi2: "Liquidity is currently limited.",
    riskLi3: "Performance depends on continued growth in verified waste treatment volume and network participation.",
    riskLi4: "As with all digital assets, cRECY may be subject to price volatility and regulatory risks.",
    riskFooter: "Investors should conduct their own due diligence and consider their risk tolerance before accumulating.",

    privacyTitle: "Privacy Policy",
    privacyText: [
      "This Privacy Policy outlines how Detrash (\"we\", \"our\", or \"us\") handles information in connection with the cRECY platform. We are strongly committed to protecting your privacy and operate in strict accordance with the Brazilian General Data Protection Law (LGPD).",
      "Data Collection & Usage: We do not actively collect, store, or commercialize any personally identifiable information (PII) from our website visitors. Any data generated through on-chain blockchain interactions is public by its cryptographic nature and governed by the respective network protocols rather than this website.",
      "Cookies & Tracking: We prioritize your privacy. This website may use only strictly necessary technical cookies required for basic functionality. We do not use third-party tracking cookies, analytics pixels, or marketing trackers.",
      "Third-Party Sharing: Because we do not collect personal data, we do not share, sell, or rent any personal information to third parties.",
      "Your Rights (LGPD): Under the LGPD, you possess rights including access, correction, anonymization, and deletion of your data. Should you have any concerns regarding how these rights apply to your interaction with our protocol, you may exercise them by contacting our data protection officer.",
      "Contact: For any privacy-related inquiries or to exercise your rights under the LGPD, please contact us at phil@detrash.io."
    ]
  },
  pt: {
    navThesis: "A Tese",
    navAsset: "O Ativo",
    navApp: "Recy App",
    navInsights: "Soluções",
    login: "Entrar",
    contactDesk: "Falar com Mesa",

    heroTag: "Ativo de Investimento de Impacto",
    heroTitle1: "O próximo Ativo de Impacto",
    heroTitle2: "de Nível Institucional",
    heroSubtitle: "cRECY é um ativo digital emitido através de dados de tratamento sustentável de resíduos registados e verificados criptograficamente. Construído sobre dados do mundo real auditados e com limite máximo fixo para se tornar uma proteção contra o risco climático.",
    btnProspectus: "Solicitar Prospecto",
    btnWhitepaper: "Ler o Whitepaper completo",

    thesisTitle: "A Tese de Alocação Estratégica",
    thesisP1: "Numa era de crescentes riscos climáticos e mudanças regulatórias globais, um portfólio otimizado beneficia da exposição a ativos com impacto ambiental verificável.",
    thesisP2: "O cRECY foi desenhado como uma alocação estratégica num portfólio diversificado para investidores que procuram alinhamento de longo prazo com resultados ambientais, paralelamente à construção tradicional de portfólios. Esta abordagem visa fornecer:",

    arg1Title: "Exposição ao Setor",
    arg1Desc: "Exposição ao crescente setor de impacto tokenizado.",
    arg2Title: "Atividade Verificada",
    arg2Desc: "Participação num sistema onde a emissão de tokens está ligada à atividade sustentável verificada.",
    arg3Title: "Escassez Programável",
    arg3Desc: "Potencial de escassez à medida que a adoção aumenta.",

    asset1Tag: "ARQUITETURA DO ATIVO",
    asset1Title: "O Ativo",
    asset1Subtitle: "cRECY é o ativo digital nativo da Rede Recy. É emitido após a verificação do tratamento sustentável de resíduos através do protocolo.",
    a1Point1: "Fornecimento Máximo",
    a1Desc1: "22 milhões de cRECY",
    a1Point2: "Emissão",
    a1Desc2: "Atrelada exclusivamente a relatórios de tratamento sustentável de resíduos auditados e verificados",
    a1Point3: "Mecanismo de Escassez",
    a1Desc3: "A dificuldade de emissão aumenta à medida que o volume verificado cumulativo cresce",
    a1Point4: "Transparência",
    a1Desc4: "Todos os relatórios e verificações são registados no ecossistema Ethereum",
    asset1Footer: "O cRECY combina atividade ambiental no mundo real com características de escassez programável.",

    asset2Title: "Fluxo de Originação",
    asset2Subtitle: "A criação do cRECY segue um processo claro:",
    step1Title: "Ação Física",
    step1Desc: "Parceiros dentro da Rede Recy realizam o tratamento sustentável de resíduos.",
    step2Title: "Verificação Auditada",
    step2Desc: "Auditores independentes analisam e validam os relatórios de tratamento.",
    step3Title: "Originação do Ativo",
    step3Desc: "Após verificação e revisão bem-sucedidas, o cRECY é emitido e distribuído de acordo com as regras de alocação do protocolo.",
    asset2Footer: "Este fluxo garante que o novo fornecimento entra em circulação apenas em ligação com resultados ambientais verificados.",

    impactTitle: "Impacto Verificável",
    impactP1: "O cRECY é lastreado por dados registados criptograficamente e auditados da Rede Recy. O sistema foi construído para fornecer transparência sobre a origem de cada token através de relatórios on-chain e da possibilidade de verificação por terceiros.",
    impactP2: "O protocolo inclui um período de revisão dedicado após a validação do auditor, permitindo supervisão adicional antes da distribuição das recompensas.",

    // Seção Recy App
    appTag: "PLATAFORMA DO ECOSSISTEMA",
    appTitle: "Recy App",
    appSubtitle: "O sistema operacional Web3 unificado da Rede Recy. Acompanhe métricas de impacto em tempo real, envie e audite relatórios de tratamento de resíduos, emita certificados de rastreabilidade ESG, faça staking de cRECY e gerencie tesourarias cripto institucionais em um só lugar.",
    appCta: "Acessar Recy App",
    appOpenModule: "Abrir Módulo no Recy App",
    appExpand: "Ampliar Tela",
    appRolesLabel: "Perfis Suportados no Ecossistema",
    appRoles: ["Gerador de Resíduos", "Agente de Tratamento", "Auditor Independente", "Tesouraria Institucional"],
    appTreasuryView1: "Visão Geral e On-Ramp",
    appTreasuryView2: "Gráficos e Carteiras Multi-Chain",
    appModules: [
      {
        id: "dashboard",
        code: "01",
        tab: "Dashboard",
        title: "Dashboard de Saldo e Performance da Rede",
        badge: "Telemetria On-Chain em Tempo Real",
        description: "Central de comando unificada que combina sua performance pessoal com os indicadores globais da Rede Recy. Acompanhe saldo disponível em cRECY e BRL/USD, volume auditado em kg, ativos em staking, cotação no Uniswap (Celo), clusters de circularidade e resíduos salvos.",
        highlights: [
          "Saldo pessoal em cRECY e moeda fiduciária (BRL / USD) com volume auditado",
          "Performance da rede ao vivo: preço do cRECY, ativos emitidos, kg salvos e clusters ativos",
          "Criação e recuperação de carteira autocustodial (WDK) com troca de idioma e tema"
        ],
        screens: [{ file: "Dashboard Top.png", label: "Dashboard — Saldo e Performance da Rede" }]
      },
      {
        id: "new-report",
        code: "02",
        tab: "Novo Relatório",
        title: "Emissão de Novo Relatório Recy",
        badge: "Atributos On-Chain",
        description: "Permite que Agentes de Tratamento de Resíduos registrem o processamento sustentável diretamente na blockchain. Envie ticket de pesagem, MTR e nota fiscal junto aos metadados técnicos do lote para iniciar a auditoria independente.",
        highlights: [
          "Registro estruturado da carteira do gerador, peso pós-tratamento (kg), material e método",
          "Classificação do produto gerado (ex.: pellets) e destino do resíduo excedente",
          "Anexo de evidências documentais (PNG, JPG ou PDF) enviado diretamente para auditoria"
        ],
        screens: [{ file: "New Report Module.png", label: "Novo Relatório Recy — Evidências e Envio On-Chain" }]
      },
      {
        id: "reports",
        code: "03",
        tab: "Relatórios",
        title: "Gestão de Relatórios e Resgate de cRECY",
        badge: "Trilha de Auditoria e Escrow",
        description: "Painel consolidado exibindo todos os lotes em que a conta conectada atua como Gerador ou Agente de Tratamento de Resíduos. Filtre por material ou status, consulte detalhes e evidências e resgate os cRECYs liberados após a auditoria.",
        highlights: [
          "Filtros avançados por material, status da auditoria, número do relatório ou carteira",
          "Alternância instantânea entre Visão Tabela e Visão Cards",
          "Acesso direto às evidências documentais e botão de resgate de cRECY on-chain"
        ],
        screens: [{ file: "Reports Module.png", label: "Módulo de Relatórios — Status de Lotes e Resgate" }]
      },
      {
        id: "validation",
        code: "04",
        tab: "Validação",
        title: "Dashboard de Validação para Auditores",
        badge: "Atestação Criptográfica",
        description: "Ambiente dedicado a auditores independentes para conferir a equivalência entre os dados do relatório e as evidências físicas antes de validar ou invalidar um lote. Também permite validar e consultar Certificados de Rastreabilidade on-chain por ID.",
        highlights: [
          "Conferência documental de tickets de pesagem, MTRs e notas fiscais por lote",
          "Aprovação ou contestação on-chain antes da distribuição de recompensas",
          "Ferramenta integrada para validar e consultar contratos de Certificados de Rastreabilidade"
        ],
        screens: [{ file: "Validation Dashboard.png", label: "Dashboard de Validação — Auditoria e Consulta On-Chain" }]
      },
      {
        id: "traceability",
        code: "05",
        tab: "Rastreabilidade",
        title: "Certificados de Rastreabilidade de Resíduos",
        badge: "Conformidade ESG Corporativa",
        description: "Permite que empresas adquiram Certificados de Rastreabilidade de Resíduos Trimestrais (3 meses), Semestrais (6 meses) ou Anuais (12 meses), lastreados nos relatórios validados no período selecionado.",
        highlights: [
          "Planos Trimestral (90 dias), Semestral (6 meses) e Anual (12 meses)",
          "Preço de referência transparente por kg com pagamento em USDC ou tokens suportados",
          "Consolidação automática de relatórios validados; receita alimenta o staking do cRECY"
        ],
        screens: [{ file: "Traceability Module Top.png", label: "Módulo de Rastreabilidade — Emissão de Certificados" }]
      },
      {
        id: "staking",
        code: "06",
        tab: "Staking cRECY",
        title: "Staking de cRECY com Bônus por Marcos",
        badge: "Até 22,0% APY Total",
        description: "Motor de rendimento não-custodial que combina liquidez total com incentivos de retenção. Receba 15,0% de APY base líquido acumulado a cada segundo mais 7,0% de bônus trimestral (22,0% APY total) sustentado por receitas reais de certificados.",
        highlights: [
          "15,0% APY base líquido, sem slashing e com retirada (unstake) livre a qualquer momento",
          "+7,0% de bônus anualizado (+1,75% a cada marco de 90 dias) para detentores de longo prazo",
          "Acompanhamento de Pending Yield em tempo real com resgate imediato de rendimentos"
        ],
        screens: [{ file: "Staking Module.png", label: "Módulo de Staking — Rendimento Não-Custodial de 22% APY" }]
      },
      {
        id: "impact-cert",
        code: "07",
        tab: "Investimento de Impacto",
        title: "Certificado de Investimento de Impacto (NFT)",
        badge: "Bloqueio de 24 Meses • Parceiro do Mundo Limpo",
        description: "Módulo de posicionamento de longo prazo que vincula o congelamento de cRECY por 24 meses à emissão de um Certificado de Investimento de Impacto em NFT personalizado em nome da empresa ou beneficiário.",
        highlights: [
          "Nome da empresa ou beneficiário gravado diretamente no Certificado NFT",
          "Congelamento de 24 meses com selo Parceiro do Mundo Limpo e controle de vencimento",
          "Desbloqueio automatizado de cRECY vencido diretamente pelo contrato inteligente"
        ],
        screens: [{ file: "Impact Investment Module.png", label: "Investimento de Impacto — Congelamento 24 Meses e NFT" }]
      },
      {
        id: "treasury",
        code: "08",
        tab: "Tesouraria e On-Ramp",
        title: "Dashboard de Tesouraria e On-Ramp Automático",
        badge: "Multi-Chain • Fiat → cRECY",
        description: "Painel completo de tesouraria corporativa consolidando saldos multi-chain (Celo, Ethereum, Arbitrum, Base, Polygon e Bitcoin) em moeda nativa, BTC e BRL/USD — integrado a um On-Ramp automático (Cartão, PIX ou transferência) que converte USDC direto para cRECY.",
        highlights: [
          "On-Ramp Automático (Fiat → USDC → cRECY) com auto-swap direto na carteira autocustodial",
          "Gráficos de distribuição de portfólio, variação acumulada (3M / 6M / 12M) e resgate de yield",
          "Cadastro de múltiplas carteiras corporativas em 6 redes blockchain para visão consolidada"
        ],
        screens: [
          { file: "Treasury Module Top.png", label: "Dashboard de Tesouraria — Saldos e On-Ramp Automático" },
          { file: "Treasury Module Bottom.png", label: "Tesouraria — Distribuição de Ativos e Carteiras Multi-Chain" }
        ]
      }
    ],

    solTitle: "Soluções para Capital Inteligente",
    tabRetail: "Varejo e HNWI",
    tabInst: "Investidores Institucionais",
    tabCorp: "Tesourarias Corporativas",

    retTitle: "Raridade e Impacto.",
    retDesc: "Uma forma direta de obter exposição a um ativo digital com fornecimento limitado ligado à atividade ambiental real.",
    retLi1: "Nativo para Carteiras Web3",
    retLi2: "Tokenomics Deflacionários",
    retLink: "Adquirir no Mercado Aberto",
    retStat1: "cRECY Cunhados",
    retStat2: "Faixa de Preço Atual",

    instTitle: "Cumpra Mandatos. Preserve Patrimônio.",
    instDesc: "Satisfaça rigorosos mandatos ESG com prova criptográfica absoluta. O cRECY oferece uma trilha de auditoria verificável do impacto ambiental, eliminando os riscos reputacionais dos ativos tradicionais de \"greenwashing\".",
    instLi1: "Auditoria On-Chain Transparente",
    instLi2: "Arquitetura em Conformidade Regulatória",
    instLi3: "Mesa OTC",
    instLink: "Falar com Mesa Institucional",
    instQuote: "\"O cRECY representa o amadurecimento dos Investimentos de Impacto—transformando o impacto ecológico de um custo filantrópico em uma classe de ativos segura e verificável no balanço patrimonial.\"",

    corpTitle: "Transforme Capital Ocioso.",
    corpDesc: "Alinhe a estratégia de tesouraria a métricas de sustentabilidade verificáveis.",
    corpLi1: "API Corporativa de Relatórios ESG",
    corpLink: "Explorar Soluções Corporativas",
    corpCardTitle: "Protocolo de Circularidade",
    corpCardDesc: "Integrando perfeitamente a gestão de tesouraria às diretrizes globais de sustentabilidade.",

    ctaTitle: "Pronto para Alocar?",
    ctaDesc: "O cRECY está disponível para aquisição em exchanges, diretamente com utilizadores da Rede Recy ou na nossa Mesa OTC.",
    ctaExtra: "Para interessados em posicionamento de longo prazo, o Certificado de Investimento de Impacto (bloqueio de 2 anos) está disponível. Junte-se a outros participantes que constroem exposição à atividade verificável da economia circular.",
    ctaBtn1: "Adquirir cRECY",
    ctaBtnApp: "Acessar Recy App",

    footNotice: "cRECY é um ativo digital associado à atividade ambiental. Ativos digitais envolvem riscos significativos, incluindo o potencial de perda de capital. Este site é apenas para fins informativos e não constitui aconselhamento financeiro, de investimento ou legal. Por favor, conduza a sua própria devida diligência.",
    footLoc: "Lauro de Freitas, BA, Brasil",

    footCol2: "Conformidade",
    footCol2Li1: "Termos de Serviço",
    footCol2Li2: "Política de Privacidade",
    footCol2Li3: "Considerações de Risco",
    footCol3: "Contato",
    footCol3Li1: "phil@detrash.io",
    footCol3Li2: "Imprensa",
    footCopyright: "© 2026 Detrash",

    // Modais
    riskTitle: "Considerações de Risco",
    riskLi1: "O protocolo e o ativo ainda estão num estágio inicial de desenvolvimento e adoção.",
    riskLi2: "A liquidez é atualmente limitada.",
    riskLi3: "O desempenho depende do crescimento contínuo do volume de tratamento de resíduos verificado e da participação na rede.",
    riskLi4: "Como todos os ativos digitais, o cRECY pode estar sujeito a volatilidade de preços e riscos regulatórios.",
    riskFooter: "Os investidores devem conduzir a sua própria devida diligência e considerar a sua tolerância ao risco antes de acumular.",

    privacyTitle: "Política de Privacidade",
    privacyText: [
      "Esta Política de Privacidade descreve como a Detrash (\"nós\" ou \"nosso\") lida com as informações em relação à plataforma cRECY. Estamos fortemente comprometidos em proteger a sua privacidade e operamos em estrita conformidade com a Lei Geral de Proteção de Dados (LGPD) do Brasil.",
      "Coleta e Uso de Dados: Não coletamos, armazenamos ou comercializamos ativamente nenhuma informação de identificação pessoal (PII) dos visitantes do nosso site. Quaisquer dados gerados através de interações on-chain em blockchain são públicos pela sua natureza criptográfica e regidos pelos respectivos protocolos de rede e não por este site.",
      "Cookies e Rastreamento: Priorizamos a sua privacidade. Este site pode utilizar apenas cookies técnicos estritamente necessários para o funcionamento básico. Não utilizamos cookies de rastreamento de terceiros, pixels de análise ou rastreadores de marketing.",
      "Compartilhamento com Terceiros: Como não coletamos dados pessoais, não compartilhamos, vendemos ou alugamos nenhuma informação pessoal a terceiros.",
      "Os Seus Direitos (LGPD): Nos termos da LGPD, o utilizador possui direitos que incluem o acesso, correção, anonimização e exclusão dos seus dados. Caso tenha alguma dúvida sobre como estes direitos se aplicam à sua interação com o nosso protocolo, poderá exercê-los contatando a nossa equipa.",
      "Contato: Para quaisquer questões relacionadas com a privacidade ou para exercer os seus direitos ao abrigo da LGPD, por favor contate-nos através de phil@detrash.io."
    ]
  }
};

// ============================================================================
// LOGO COMPONENT
// ============================================================================
const CrecyLogo = ({ className = "h-8" }) => {
  const [imgError, setImgError] = useState(false);
  if (imgError) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-2xl font-bold text-white tracking-tight font-heading">
          cRECY<span className="text-[#00A950]">.</span>
        </span>
      </div>
    );
  }
  return (
    <img
      src="https://i.postimg.cc/zXMJsdT2/2.png"
      alt="cRECY Logo"
      className={`object-contain ${className}`}
      onError={() => setImgError(true)}
    />
  );
};

// ============================================================================
// MOCKUPS INTERATIVOS FIÉIS ÀS TELAS DO RECY APP (Fallback automático caso
// os arquivos de imagem ainda não tenham sido copiados para public/app-screens/)
// ============================================================================
const AppMockupHeader = ({ activeNav }) => {
  const navItems = [
    { key: "dashboard", label: "Dashboard" },
    { key: "reports", label: "Relatórios (1)" },
    { key: "new-report", label: "Novo Relatório Recy" },
    { key: "validation", label: "Dashboard de Validação (1)" },
    { key: "traceability", label: "Rastreabilidade" },
    { key: "staking", label: "Staking cRECY" },
    { key: "impact-cert", label: "Investimento de Impacto (1)" },
    { key: "treasury", label: "Dashboard de Tesouraria" }
  ];

  return (
    <div className="mb-3">
      {/* Barra superior do Recy App */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800/80 mb-2.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold tracking-wider text-white font-heading">
            RECY<span className="text-[#00A950]">.</span>
          </span>
          <span className="text-[11px] font-semibold text-slate-300">App</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px]">
          <span className="px-2 py-0.5 rounded bg-[#07182E] border border-[#00A950]/40 text-[#00A950] font-mono">R$ BRL</span>
          <span className="px-2 py-0.5 rounded bg-[#07182E] border border-slate-700 text-slate-300">PT-BR</span>
          <span className="px-2 py-0.5 rounded bg-[#00A950] text-black font-bold font-mono">0x656C...307c</span>
        </div>
      </div>

      {/* Menu interno de módulos */}
      <div className="flex flex-wrap gap-1.5 p-2 rounded-lg bg-[#071529] border border-slate-800/80 mb-2">
        {navItems.map((item) => (
          <span
            key={item.key}
            className={`px-2 py-1 rounded text-[9px] sm:text-[10px] font-medium transition-colors ${
              activeNav === item.key
                ? "bg-[#00A950] text-black font-bold"
                : "text-slate-400"
            }`}
          >
            {item.label}
          </span>
        ))}
      </div>

      {/* Selos de perfis ativos */}
      <div className="flex flex-wrap gap-1.5">
        {["Gerador ✓", "Agente de Tratamento ✓", "Auditor ✓", "Admin ✓"].map((role) => (
          <span key={role} className="px-2 py-0.5 rounded-full text-[9px] border border-[#00A950]/50 bg-[#00A950]/10 text-[#4ade80] font-medium">
            {role}
          </span>
        ))}
      </div>
    </div>
  );
};

const FallbackAppScreen = ({ moduleId, screenIndex = 0 }) => {
  // Cada caso reproduz fielmente a estrutura visual dos screenshots enviados
  return (
    <div className="w-full bg-[#040D1A] text-slate-200 p-4 sm:p-5 select-none text-left">
      <AppMockupHeader activeNav={moduleId} />

      {moduleId === "dashboard" && (
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-[#071324] border border-slate-800">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[11px] font-bold text-white">Saldo e Performance</span>
              <span className="text-[9px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">Membro Ativo</span>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
              <div className="p-2.5 rounded bg-[#051B18] border border-[#00A950]/40">
                <div className="text-[9px] text-slate-400">Meu Saldo Disponível</div>
                <div className="text-xs sm:text-sm font-bold text-[#00D26A] font-mono mt-0.5">1,872,005.79 cRECY</div>
                <div className="text-[9px] text-emerald-300/80">Valor em BRL: R$ 9.257.068,65</div>
              </div>
              <div className="p-2.5 rounded bg-[#08172B] border border-slate-800">
                <div className="text-[9px] text-slate-400">Meu Volume Auditado</div>
                <div className="text-xs sm:text-sm font-bold text-white mt-0.5">1,250 kg</div>
                <div className="text-[9px] text-slate-500">1 relatório auditado por você</div>
              </div>
              <div className="p-2.5 rounded bg-[#08172B] border border-slate-800">
                <div className="text-[9px] text-slate-400">Meus Ativos em Staking</div>
                <div className="text-xs sm:text-sm font-bold text-white mt-0.5">0 cRECY</div>
                <div className="text-[9px] text-[#00A950]">APY: 22.0%</div>
              </div>
              <div className="p-2.5 rounded bg-[#051B18] border border-[#00A950]/30">
                <div className="text-[9px] text-slate-400">Relatórios Auditados</div>
                <div className="text-xs sm:text-sm font-bold text-[#00D26A] mt-0.5">1</div>
                <div className="text-[9px] text-slate-500">Verificados e aprovados</div>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#071324] border border-slate-800">
            <div className="text-[11px] font-bold text-white mb-2">Performance da Rede</div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              <div className="p-2 rounded bg-[#08172B] border border-slate-800">
                <div className="text-[9px] text-slate-400">Valor Atual cRECY</div>
                <div className="text-xs font-bold text-white mt-0.5">R$ 4,95</div>
                <div className="text-[8px] text-slate-500">Uniswap (Celo)</div>
              </div>
              <div className="p-2 rounded bg-[#08172B] border border-slate-800">
                <div className="text-[9px] text-slate-400">Ativos Emitidos</div>
                <div className="text-xs font-bold text-white mt-0.5">2,138,428 <span className="text-[#00A950] text-[9px]">cRECY</span></div>
              </div>
              <div className="p-2 rounded bg-[#051B18] border border-[#00A950]/40">
                <div className="text-[9px] text-slate-400">Resíduos Salvos</div>
                <div className="text-xs font-bold text-[#00D26A] mt-0.5">12,795.1 kg</div>
              </div>
              <div className="p-2 rounded bg-[#08172B] border border-slate-800">
                <div className="text-[9px] text-slate-400">cRECYs em Staking</div>
                <div className="text-xs font-bold text-white mt-0.5">0 cRECY</div>
                <div className="text-[8px] text-[#00A950]">APY: 22.0%</div>
              </div>
              <div className="p-2 rounded bg-[#08172B] border border-slate-800">
                <div className="text-[9px] text-slate-400">Clusters Ativos</div>
                <div className="text-xs font-bold text-white mt-0.5">2</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {moduleId === "new-report" && (
        <div className="p-3.5 rounded-lg bg-[#071324] border border-slate-800 space-y-3">
          <div className="flex justify-between items-start gap-2">
            <div>
              <div className="text-xs font-bold text-white">Novo Relatório Recy</div>
              <div className="text-[10px] text-slate-400">Envie o ticket de pesagem, MTR e nota fiscal (PNG, JPG ou PDF) para emitir um relatório.</div>
            </div>
            <span className="text-[9px] px-2 py-0.5 rounded border border-[#00A950]/40 text-[#00D26A] font-mono whitespace-nowrap">Atributos On-Chain: 0x610A...d96B</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px]">
            <div className="p-2 rounded bg-[#051B18] border border-[#00A950]/50">
              <div className="text-[8px] text-slate-400 mb-0.5">Número do Relatório</div>
              <div className="font-mono text-white font-bold">#5</div>
            </div>
            <div className="p-2 rounded bg-[#0A192F] border border-slate-700">
              <div className="text-[8px] text-slate-400 mb-0.5">Carteira do Gerador</div>
              <div className="font-mono text-slate-200 truncate">0x656CaB5127F4067...</div>
            </div>
            <div className="p-2 rounded bg-[#0A192F] border border-slate-700">
              <div className="text-[8px] text-slate-400 mb-0.5">Peso Pós Tratamento (kg)</div>
              <div className="font-mono text-white">1250</div>
            </div>
            <div className="p-2 rounded bg-[#0A192F] border border-slate-700">
              <div className="text-[8px] text-slate-400 mb-0.5">Material</div>
              <div className="text-white">Plastic ▾</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[10px]">
            <div className="p-2 rounded bg-[#0A192F] border border-slate-700">
              <div className="text-[8px] text-slate-400">Método de Tratamento</div>
              <div className="text-white">Composting ▾</div>
            </div>
            <div className="p-2 rounded bg-[#0A192F] border border-slate-700">
              <div className="text-[8px] text-slate-400">Produto</div>
              <div className="text-white">Pellets ▾</div>
            </div>
            <div className="p-2 rounded bg-[#0A192F] border border-slate-700">
              <div className="text-[8px] text-slate-400">Descarte Excedente</div>
              <div className="text-white">Landfill ▾</div>
            </div>
          </div>
          <div className="p-2 rounded bg-[#0A192F] border border-dashed border-slate-700 text-[10px] text-slate-400">
            Evidências (PNG, JPG, PDF): <span className="px-2 py-0.5 bg-slate-800 text-slate-200 rounded ml-1">Choose File</span>
          </div>
          <div>
            <span className="inline-block px-3.5 py-1.5 rounded bg-[#00A950] text-black text-[10px] font-bold">Enviar para Auditoria</span>
          </div>
        </div>
      )}

      {moduleId === "reports" && (
        <div className="space-y-2.5">
          <div className="p-2.5 rounded-lg bg-[#071324] border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[10px]">
            <div className="flex gap-2">
              <span className="px-2.5 py-1 rounded bg-[#0A192F] border border-slate-700 text-slate-300">Material: Todos ▾</span>
              <span className="px-2.5 py-1 rounded bg-[#0A192F] border border-slate-700 text-slate-300">Status: Todos ▾</span>
            </div>
            <div className="flex gap-1.5">
              <span className="px-2.5 py-1 rounded bg-[#00A950] text-black font-bold">Visão Tabela</span>
              <span className="px-2.5 py-1 rounded bg-[#0A192F] text-slate-400 border border-slate-700">Visão Cards</span>
            </div>
          </div>
          <div className="p-3.5 rounded-lg bg-[#071324] border border-slate-800">
            <div className="text-xs font-bold text-white mb-0.5">Relatórios</div>
            <div className="text-[10px] text-slate-400 mb-3">Exibindo os lotes em que você atua como Gerador ou Agente de Tratamento de Resíduos.</div>
            <div className="rounded border border-slate-800 overflow-hidden text-[10px]">
              <div className="grid grid-cols-5 bg-[#0A1C34] px-3 py-2 font-bold text-slate-300">
                <span>ID</span>
                <span>Material</span>
                <span>Peso / cRECY</span>
                <span>Status</span>
                <span>Ações</span>
              </div>
              <div className="grid grid-cols-5 items-center px-3 py-2.5 bg-[#061120]">
                <span className="font-mono text-white font-bold">#0</span>
                <span className="text-[#00D26A]">Plastic</span>
                <span><span className="px-1.5 py-0.5 rounded bg-[#00A950]/20 text-[#00D26A] font-mono">1,250 kg</span></span>
                <span><span className="px-2 py-0.5 rounded-full border border-[#00A950]/50 text-[#00D26A] text-[9px]">AUDITADO ✓</span></span>
                <span className="flex flex-wrap gap-1">
                  <span className="px-1.5 py-0.5 rounded bg-[#00A950]/20 border border-[#00A950]/40 text-[#4ade80] text-[9px]">Evidências</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#00A950] text-black font-bold text-[9px]">Resgatar cRECY</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {moduleId === "validation" && (
        <div className="space-y-2.5">
          <div className="p-3.5 rounded-lg bg-[#071324] border border-slate-800">
            <div className="flex justify-between items-center mb-2">
              <div>
                <div className="text-xs font-bold text-white">Dashboard de Validação</div>
                <div className="text-[10px] text-slate-400">Confira a validade das evidências para validar ou invalidar um relatório.</div>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#00A950]/15 border border-[#00A950]/40 text-[#00D26A] text-[9px]">Auditados: 1</span>
            </div>
            <div className="rounded border border-slate-800 overflow-hidden text-[10px]">
              <div className="grid grid-cols-5 bg-[#0A1C34] px-3 py-1.5 font-bold text-slate-300">
                <span>ID / Tipo</span>
                <span>Material</span>
                <span>Peso</span>
                <span>Status</span>
                <span>Ações</span>
              </div>
              <div className="grid grid-cols-5 items-center px-3 py-2 bg-[#061120]">
                <span className="text-white font-mono">#0 Relatório</span>
                <span className="text-[#00D26A]">Plastic</span>
                <span className="font-mono text-white">1,250 kg</span>
                <span><span className="px-2 py-0.5 rounded-full border border-[#00A950]/50 text-[#00D26A] text-[9px]">AUDITADO ✓</span></span>
                <span className="px-2 py-0.5 rounded bg-[#00A950] text-black font-bold text-[9px] text-center">Acessar Evidências</span>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-[#071324] border border-slate-800">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-white">Validar Certificado de Rastreabilidade por ID On-Chain</span>
              <span className="text-[9px] font-mono text-[#00D26A]">Contrato: 0x8495...7678</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[10px]">
              <div className="p-2.5 rounded bg-[#0A192F] border border-slate-800 flex items-center justify-between gap-2">
                <span className="text-slate-400 font-mono">ID: 0</span>
                <span className="px-2.5 py-1 rounded bg-[#00A950] text-black font-bold">Validar Certificado</span>
              </div>
              <div className="p-2.5 rounded bg-[#0A192F] border border-slate-800 flex items-center justify-between gap-2">
                <span className="text-slate-400 font-mono">ID: 0</span>
                <span className="px-2.5 py-1 rounded bg-[#00A950] text-black font-bold">Consultar Contrato</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {moduleId === "traceability" && (
        <div className="p-3.5 rounded-lg bg-[#071324] border border-slate-800 space-y-3">
          <div>
            <div className="text-xs font-bold text-white">Certificado de Rastreabilidade de Resíduos</div>
            <div className="text-[10px] text-slate-400">Certifica o caminho sustentável do seu resíduo on-chain.</div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[10px]">
            <div className="p-2.5 rounded bg-[#051B18] border border-[#00A950]/60">
              <div className="font-bold text-white">Certificado Trimestral</div>
              <div className="text-[9px] text-slate-400">Últimos 3 meses</div>
            </div>
            <div className="p-2.5 rounded bg-[#0A192F] border border-slate-800">
              <div className="font-bold text-slate-300">Certificado Semestral</div>
              <div className="text-[9px] text-slate-500">Últimos 6 meses</div>
            </div>
            <div className="p-2.5 rounded bg-[#0A192F] border border-slate-800">
              <div className="font-bold text-slate-300">Certificado Anual</div>
              <div className="text-[9px] text-slate-500">Últimos 12 meses</div>
            </div>
          </div>
          <div className="p-3 rounded bg-[#061529] border border-[#00A950]/30 space-y-2 text-[10px]">
            <div className="flex justify-between items-center">
              <span className="text-[#00D26A] font-bold">Emitir Certificado (Trimestral • 90 dias)</span>
              <span className="px-2 py-0.5 rounded-full bg-[#00A950]/15 text-[#00D26A] text-[9px] font-mono">Ref.: $0.01 USD / kg</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-1.5 rounded bg-[#0A192F] border border-slate-700 font-mono text-slate-200">Início: 10/01/2026</div>
              <div className="p-1.5 rounded bg-[#0A192F] border border-slate-700 font-mono text-slate-200">Fim: 11/26/2026</div>
            </div>
            <div className="p-1.5 rounded bg-[#051B18] border border-[#00A950]/40 text-slate-200">
              Token de Pagamento: <strong className="text-[#00D26A]">USDC — USD Coin</strong>
            </div>
          </div>
        </div>
      )}

      {moduleId === "staking" && (
        <div className="p-3.5 rounded-lg bg-[#071324] border border-slate-800 space-y-3">
          <div className="flex justify-between items-start gap-2">
            <div>
              <div className="text-xs font-bold text-white">Staking de cRECY</div>
              <div className="text-[10px] text-slate-400">Receba 15% de APY base líquido + 7% de bônus trimestral (22% APY Total).</div>
            </div>
            <span className="text-[9px] px-2 py-0.5 rounded border border-[#00A950]/40 text-[#00D26A] font-mono">0x431D...a2DD</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="p-2.5 rounded bg-[#051B18] border border-[#00A950]/40">
              <div className="text-[9px] text-slate-400">Saldo Disponível</div>
              <div className="text-xs font-bold text-[#00D26A] font-mono">1,872,005.79</div>
            </div>
            <div className="p-2.5 rounded bg-[#0A192F] border border-slate-800">
              <div className="text-[9px] text-slate-400">Ativos em Staking</div>
              <div className="text-xs font-bold text-white font-mono">0 cRECY</div>
            </div>
            <div className="p-2.5 rounded bg-[#051B18] border border-[#00A950]/40">
              <div className="text-[9px] text-slate-400">Pending Yield</div>
              <div className="text-xs font-bold text-[#00D26A] font-mono">+0 cRECY</div>
              <div className="text-[8px] text-slate-400">15% + 7% (90d) = 22%</div>
            </div>
            <div className="p-2.5 rounded bg-[#0A192F] border border-slate-800">
              <div className="text-[9px] text-slate-400">Total em Staking</div>
              <div className="text-xs font-bold text-white font-mono">0 cRECY</div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[10px]">
            <div className="p-2.5 rounded bg-[#0A192F] border border-slate-800 space-y-2">
              <div className="text-slate-400 text-[9px]">Quantidade para Staking</div>
              <div className="p-1.5 rounded bg-[#061120] border border-slate-700 font-mono text-white">500</div>
              <div className="px-3 py-1.5 rounded bg-[#00A950] text-black font-bold text-center">Aprovar e Fazer Staking</div>
            </div>
            <div className="p-2.5 rounded bg-[#0A192F] border border-slate-800 space-y-2">
              <div className="text-slate-400 text-[9px]">Quantidade para Retirar (Unstake)</div>
              <div className="p-1.5 rounded bg-[#061120] border border-slate-700 font-mono text-white">250</div>
              <div className="grid grid-cols-2 gap-1.5">
                <div className="px-2 py-1.5 rounded bg-[#00A950] text-black font-bold text-center">Retirar cRECY</div>
                <div className="px-2 py-1.5 rounded bg-[#00A950] text-black font-bold text-center">Resgatar Yield</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {moduleId === "impact-cert" && (
        <div className="space-y-2.5">
          <div className="p-3.5 rounded-lg bg-[#071324] border border-slate-800 space-y-2.5">
            <div>
              <div className="text-xs font-bold text-white">Emitir Certificado de Investimento de Impacto</div>
              <div className="text-[10px] text-slate-400">Coloque cRECY em staking de impacto de 24 meses e receba seu Certificado NFT.</div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-[10px]">
              <div className="p-2 rounded bg-[#0A192F] border border-slate-700">
                <div className="text-[8px] text-slate-400">Beneficiário</div>
                <div className="text-white truncate">Polo Eco Industrial Bahia</div>
              </div>
              <div className="p-2 rounded bg-[#0A192F] border border-slate-700">
                <div className="text-[8px] text-slate-400">Quantidade</div>
                <div className="font-mono text-white">1000 cRECY</div>
              </div>
              <div className="p-2 rounded bg-[#0A192F] border border-slate-700">
                <div className="text-[8px] text-slate-400">Congelamento</div>
                <div className="text-white">24 Meses ▾</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 text-[10px]">
              <span className="px-3 py-1.5 rounded bg-[#00A950] text-black font-bold">Confirmar Staking e Emitir Certificado NFT</span>
              <span className="px-3 py-1.5 rounded bg-[#00A950]/20 border border-[#00A950]/40 text-[#4ade80] font-bold">Desbloquear Vencido</span>
            </div>
          </div>
          <div className="p-3 rounded-lg bg-[#071324] border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[10px]">
            <div>
              <div className="font-bold text-white">Certificado NFT #1 — Polo Eco Industrial Bahia</div>
              <div className="text-slate-400 font-mono text-[9px]">1,000 cRECY • Congelamento: 24 Meses • Vencimento: 11/18/2028</div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#00A950]/15 border border-[#00A950]/50 text-[#00D26A] font-bold text-[9px]">Parceiro do Mundo Limpo ✓</span>
          </div>
        </div>
      )}

      {moduleId === "treasury" && screenIndex === 0 && (
        <div className="space-y-2.5">
          <div className="p-3 rounded-lg bg-[#071324] border border-slate-800 space-y-2.5">
            <div className="flex flex-wrap justify-between items-center gap-2">
              <div className="text-xs font-bold text-white">Dashboard de Tesouraria</div>
              <div className="flex gap-1 text-[9px]">
                <span className="px-2 py-0.5 rounded bg-[#00A950] text-black font-bold">3M</span>
                <span className="px-2 py-0.5 rounded bg-[#0A192F] text-slate-400">6M</span>
                <span className="px-2 py-0.5 rounded bg-[#0A192F] text-slate-400">12M</span>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div className="p-2 rounded bg-[#051B18] border border-[#00A950]/40">
                <div className="text-[8px] text-slate-400">Patrimônio Cripto Total</div>
                <div className="text-xs font-bold text-[#00D26A] font-mono">R$ 9.257.071,66</div>
                <div className="text-[8px] text-emerald-300">₿ 17.4046 BTC (+18.4%)</div>
              </div>
              <div className="p-2 rounded bg-[#051B18] border border-[#00A950]/40">
                <div className="text-[8px] text-slate-400">Saldo Total cRECY</div>
                <div className="text-xs font-bold text-[#00D26A] font-mono">1,872,005.79</div>
              </div>
              <div className="p-2 rounded bg-[#0A192F] border border-slate-800">
                <div className="text-[8px] text-slate-400">Staking & Lock</div>
                <div className="text-xs font-bold text-white font-mono">R$ 0,00</div>
              </div>
              <div className="p-2 rounded bg-[#051B18] border border-[#00A950]/30">
                <div className="text-[8px] text-slate-400">Rendimento (Yield)</div>
                <div className="text-xs font-bold text-[#00D26A] font-mono">+0 cRECY</div>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#071324] border border-slate-800 space-y-2 text-[10px]">
            <div className="font-bold text-white">cRECY On-Ramp Automático (Fiat → USDC → cRECY)</div>
            <div className="text-[9px] text-slate-400">Compre USDC via cartão, PIX ou transferência; o protocolo converte automaticamente para cRECY.</div>
            <div className="grid grid-cols-3 gap-2">
              <div className="p-2 rounded bg-[#0A192F] border border-slate-700">
                <div className="text-[8px] text-slate-400">Valor (USD / USDC)</div>
                <div className="font-mono text-white font-bold">50</div>
              </div>
              <div className="p-2 rounded bg-[#0A192F] border border-slate-700">
                <div className="text-[8px] text-slate-400">Provedor On-Ramp</div>
                <div className="text-white truncate">Reown AppKit ▾</div>
              </div>
              <div className="p-2 rounded bg-[#051B18] border border-[#00A950]/40">
                <div className="text-[8px] text-slate-400">Estimativa</div>
                <div className="font-mono text-[#00D26A] font-bold">200 cRECY</div>
              </div>
            </div>
            <div>
              <span className="inline-block px-3 py-1.5 rounded bg-[#00A950] text-black font-bold text-[9px]">Comprar USDC e Auto-Converter para cRECY</span>
            </div>
          </div>
        </div>
      )}

      {moduleId === "treasury" && screenIndex === 1 && (
        <div className="space-y-2.5 text-[10px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="p-3 rounded-lg bg-[#071324] border border-slate-800 flex items-center gap-4">
              <div className="w-16 h-16 rounded-full border-[7px] border-[#00A950] flex items-center justify-center flex-shrink-0">
                <span className="text-[9px] font-bold text-white">100%</span>
              </div>
              <div className="space-y-1 text-[9px]">
                <div className="font-bold text-white">Distribuição em Criptoativos</div>
                <div className="text-[#00D26A]">● cRECY 100.0% (R$ 9.257.068,65)</div>
                <div className="text-slate-400">● Staking & Lock 0.0%</div>
                <div className="text-slate-400">● CELO 0.0% (R$ 3,01)</div>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-[#071324] border border-slate-800 space-y-2">
              <div className="font-bold text-white">Distribuição & Variação (3M)</div>
              <div>
                <div className="flex justify-between text-[9px]"><span className="text-white">cRECY (Celo)</span><span className="text-[#00D26A]">+18.4%</span></div>
                <div className="w-full h-1.5 bg-slate-800 rounded mt-1"><div className="w-full h-1.5 bg-[#00A950] rounded" /></div>
              </div>
              <div>
                <div className="flex justify-between text-[9px]"><span className="text-slate-300">cRECY Staking</span><span className="text-[#00D26A]">22.0% APY</span></div>
                <div className="w-full h-1.5 bg-slate-800 rounded mt-1"><div className="w-1/4 h-1.5 bg-[#00A950]/50 rounded" /></div>
              </div>
            </div>
          </div>
          <div className="p-3 rounded-lg bg-[#071324] border border-slate-800">
            <div className="font-bold text-white mb-1.5">Cadastrar Carteiras de Tesouraria Multi-Chain</div>
            <div className="text-[9px] text-slate-400 mb-2">Consolide saldos em Celo, Ethereum, Arbitrum, Base, Polygon ou Bitcoin.</div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-1.5 rounded bg-[#0A192F] border border-slate-700 text-slate-300">Celo (EVM — Live RPC Sync) ▾</div>
              <div className="p-1.5 rounded bg-[#0A192F] border border-slate-700 text-slate-500 font-mono">0x... ou bc1...</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// VISOR DE TELA DO RECY APP (Carrega imagem real de /app-screens/ ou exibe
// o mockup fiel automaticamente sem ícones quebrados)
// ============================================================================
const AppScreenViewer = ({ moduleId, screen, screenIndex, onExpand, expandLabel }) => {
  const [imgFailed, setImgFailed] = useState(false);

  // Reseta o estado de erro sempre que o módulo ou tela muda
  useEffect(() => {
    setImgFailed(false);
  }, [screen.file]);

  const imgSrc = encodeURI(`/app-screens/${screen.file}`);

  return (
    <div className="bg-[#040D1A] border border-slate-800 overflow-hidden shadow-2xl">
      {/* Barra superior estilo navegador institucional */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#071222] border-b border-slate-800">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#00A950]" />
          </div>
          <span className="text-[11px] font-mono text-slate-400 truncate">
            https://app.recy.life — {screen.label}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onExpand({ moduleId, screen, screenIndex, imgFailed })}
          className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors flex-shrink-0 ml-3"
          title={expandLabel}
        >
          <MaximizeIcon />
          <span className="hidden sm:inline">{expandLabel}</span>
        </button>
      </div>

      {/* Área da Tela (Screenshot real ou Mockup interativo fiel) */}
      <div
        className="relative cursor-pointer group"
        onClick={() => onExpand({ moduleId, screen, screenIndex, imgFailed })}
      >
        {!imgFailed ? (
          <img
            src={imgSrc}
            alt={screen.label}
            className="w-full h-auto block object-cover"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <FallbackAppScreen moduleId={moduleId} screenIndex={screenIndex} />
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors flex items-end justify-end p-4 pointer-events-none">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 border border-slate-700 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 flex items-center gap-2">
            <MaximizeIcon />
            {expandLabel}
          </span>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// COMPONENTE PRINCIPAL DA LANDING PAGE
// ============================================================================
const App = () => {
  const [lang, setLang] = useState('en');
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('retail');
  const [activeAppModule, setActiveAppModule] = useState('dashboard');
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeModal, setActiveModal] = useState(null); // null | 'risk' | 'privacy'
  const [lightboxScreen, setLightboxScreen] = useState(null);

  const langKey = lang === 'pt' ? 'pt' : 'en';
  const t = translations[langKey];
  const contractAddress = "0x34c11a932853ae24e845ad4b633e3cef91afe583";

  // Módulo atualmente selecionado na seção Recy App
  const currentModule =
    t.appModules.find((m) => m.id === activeAppModule) || t.appModules[0];
  const currentScreen =
    currentModule.screens[activeScreenIndex] || currentModule.screens[0];

  // Controla estilo da barra de navegação ao rolar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Trava o scroll da página quando algum modal ou lightbox está aberto
  useEffect(() => {
    if (activeModal || lightboxScreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [activeModal, lightboxScreen]);

  // Fecha modais ao pressionar a tecla Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
        setLightboxScreen(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleLang = () => {
    setLang(lang === 'en' ? 'pt' : 'en');
  };

  const handleSelectModule = (moduleId) => {
    setActiveAppModule(moduleId);
    setActiveScreenIndex(0);
  };

  const copyToClipboard = () => {
    try {
      navigator.clipboard.writeText(contractAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencioso caso o navegador bloqueie clipboard API
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-200 font-body selection:bg-[#002766] selection:text-white">
      <style dangerouslySetInnerHTML={{
        __html: `
          @import url('https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400;1,700&family=Red+Hat+Display:ital,wght@0,300..900;1,300..900&display=swap');
          .font-heading { font-family: 'Atkinson Hyperlegible', sans-serif; }
          .font-body { font-family: 'Red Hat Display', sans-serif; }
          html { scroll-behavior: smooth; }
        `
      }} />

      {/* ====================================================================
          MODAIS DE COMPLIANCE (Risk Considerations & Privacy Policy)
         ==================================================================== */}
      {activeModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity duration-300"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-[#0a0a0a] border border-slate-800 p-8 md:p-12 max-w-2xl w-full text-left relative shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <XIcon />
            </button>

            {activeModal === 'risk' && (
              <>
                <h3 className="text-3xl text-white font-bold mb-8 font-heading tracking-tight">{t.riskTitle}</h3>
                <ul className="space-y-4 mb-8 text-slate-300 font-body font-light text-lg">
                  <li className="flex items-start"><span className="text-[#00A950] mr-4 font-bold">-</span><span>{t.riskLi1}</span></li>
                  <li className="flex items-start"><span className="text-[#00A950] mr-4 font-bold">-</span><span>{t.riskLi2}</span></li>
                  <li className="flex items-start"><span className="text-[#00A950] mr-4 font-bold">-</span><span>{t.riskLi3}</span></li>
                  <li className="flex items-start"><span className="text-[#00A950] mr-4 font-bold">-</span><span>{t.riskLi4}</span></li>
                </ul>
                <p className="text-slate-400 font-body font-light pt-6 border-t border-slate-800">{t.riskFooter}</p>
              </>
            )}

            {activeModal === 'privacy' && (
              <>
                <h3 className="text-3xl text-white font-bold mb-8 font-heading tracking-tight">{t.privacyTitle}</h3>
                <div className="space-y-4">
                  {t.privacyText.map((paragraph, index) => (
                    <p key={index} className="text-slate-300 font-body font-light text-lg leading-relaxed">
                      {paragraph.includes(':') ? (
                        <>
                          <strong className="text-white font-bold">{paragraph.split(':')[0]}:</strong>
                          {paragraph.slice(paragraph.indexOf(':') + 1)}
                        </>
                      ) : (
                        paragraph
                      )}
                    </p>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ====================================================================
          LIGHTBOX PARA VISUALIZAÇÃO AMPLIADA DAS TELAS DO RECY APP
         ==================================================================== */}
      {lightboxScreen && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-md"
          onClick={() => setLightboxScreen(null)}
        >
          <div
            className="bg-[#040D1A] border border-slate-700 max-w-6xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#071222] border-b border-slate-800 sticky top-0 z-10">
              <span className="text-xs sm:text-sm font-mono text-slate-300 truncate pr-4">
                {lightboxScreen.screen.label}
              </span>
              <div className="flex items-center gap-4">
                <a
                  href={RECY_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-2 bg-[#00A950] hover:bg-[#008f43] text-black text-xs font-bold uppercase tracking-wider px-4 py-2 transition-colors"
                >
                  <span>{t.appCta}</span>
                  <ExternalLinkIcon />
                </a>
                <button
                  onClick={() => setLightboxScreen(null)}
                  className="text-slate-400 hover:text-white transition-colors"
                  aria-label="Close screen preview"
                >
                  <XIcon />
                </button>
              </div>
            </div>
            <div className="p-2 sm:p-4">
              {!lightboxScreen.imgFailed ? (
                <img
                  src={encodeURI(`/app-screens/${lightboxScreen.screen.file}`)}
                  alt={lightboxScreen.screen.label}
                  className="w-full h-auto block"
                />
              ) : (
                <FallbackAppScreen
                  moduleId={lightboxScreen.moduleId}
                  screenIndex={lightboxScreen.screenIndex}
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          NAVEGAÇÃO SUPERIOR (Sem botão de Staking; Login -> app.recy.life)
         ==================================================================== */}
      <nav className={`fixed w-full z-50 transition-all duration-300 border-b ${isScrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-slate-800 py-4' : 'bg-transparent border-slate-800/50 py-6'}`}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#" className="flex items-center">
            <CrecyLogo className="h-16 md:h-20" />
          </a>

          {/* Links Centrais Desktop */}
          <div className="hidden md:flex items-center gap-10 text-[13px] font-semibold tracking-wide uppercase text-slate-300 font-body">
            <a href="#thesis" className="hover:text-white transition-colors">{t.navThesis}</a>
            <a href="#asset" className="hover:text-white transition-colors">{t.navAsset}</a>
            <a href="#recy-app" className="hover:text-white transition-colors">{t.navApp}</a>
            <a href="#investors" className="hover:text-white transition-colors">{t.navInsights}</a>
          </div>

          {/* Ações à Direita Desktop */}
          <div className="hidden md:flex items-center gap-6 font-body">
            <button
              onClick={toggleLang}
              className="flex items-center gap-2 text-[12px] font-bold tracking-wide uppercase text-slate-500 hover:text-white transition-colors"
            >
              {lang === 'en' ? 'PT-BR' : 'EN'}
            </button>
            <a
              href={RECY_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] font-semibold tracking-wide uppercase hover:text-white transition-colors"
            >
              {t.login}
            </a>
            <a
              href="mailto:phil@detrash.io"
              className="bg-white text-black text-[13px] font-bold uppercase tracking-wide py-3 px-8 hover:bg-slate-200 transition-all duration-300 inline-block"
            >
              {t.contactDesk}
            </a>
          </div>

          {/* Botão Menu Mobile */}
          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle Menu">
            {mobileMenuOpen ? <XIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Menu Dropdown Mobile (Sem botão de Staking; Login -> app.recy.life) */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#0a0a0a] border-b border-slate-800 p-6 flex flex-col gap-6 shadow-2xl">
            <a href="#thesis" onClick={() => setMobileMenuOpen(false)} className="text-xl font-heading font-bold text-white">{t.navThesis}</a>
            <a href="#asset" onClick={() => setMobileMenuOpen(false)} className="text-xl font-heading font-bold text-white">{t.navAsset}</a>
            <a href="#recy-app" onClick={() => setMobileMenuOpen(false)} className="text-xl font-heading font-bold text-white">{t.navApp}</a>
            <a href="#investors" onClick={() => setMobileMenuOpen(false)} className="text-xl font-heading font-bold text-white">{t.navInsights}</a>
            <div className="h-[1px] w-full bg-slate-800 my-2" />
            <button
              onClick={() => { toggleLang(); setMobileMenuOpen(false); }}
              className="text-lg font-heading font-bold text-slate-400 hover:text-white text-left"
            >
              {lang === 'en' ? 'Mudar para Português' : 'Switch to English'}
            </button>
            <a
              href={RECY_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-800 hover:bg-slate-700 transition-colors text-white text-center text-sm font-bold uppercase py-4 px-6 mt-2 w-full block"
            >
              {t.login}
            </a>
            <a
              href="mailto:phil@detrash.io"
              className="bg-white text-black text-center text-sm font-bold uppercase py-4 px-6 w-full block"
            >
              {t.contactDesk}
            </a>
          </div>
        )}
      </nav>

      {/* ====================================================================
          SEÇÃO 1: HERO
         ==================================================================== */}
      <section className="relative pt-48 pb-32 md:pt-64 md:pb-48 overflow-hidden bg-[#0a0a0a]">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
            backgroundSize: '4rem 4rem'
          }}
        />
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          <div className="border-l-4 border-[#00A950] pl-6 mb-12">
            <span className="text-[#00A950] text-sm font-bold uppercase tracking-widest font-body">{t.heroTag}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-10 font-heading max-w-5xl">
            {t.heroTitle1} <br /> {t.heroTitle2}
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 max-w-3xl mb-16 leading-relaxed font-body font-light">
            {t.heroSubtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-6 font-body">
            <a
              href="mailto:phil@detrash.io"
              className="w-full sm:w-auto flex items-center justify-between gap-6 bg-white hover:bg-slate-200 text-black font-bold uppercase tracking-wide py-4 px-8 transition-all duration-300 text-sm"
            >
              <span>{t.btnProspectus}</span> <ArrowRightIcon />
            </a>
            <a
              href="https://wpp.recy.life/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-between gap-6 bg-transparent hover:bg-slate-900 text-white border border-slate-700 font-bold uppercase tracking-wide py-4 px-8 transition-all duration-300 text-sm"
            >
              <span>{t.btnWhitepaper}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SEÇÃO 2: THE STRATEGIC ALLOCATION THESIS
         ==================================================================== */}
      <section id="thesis" className="py-32 bg-[#0a0a0a] text-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5">
              <h2 className="text-4xl md:text-6xl text-white font-bold mb-8 font-heading tracking-tight leading-tight">
                {t.thesisTitle}
              </h2>
              <p className="text-xl text-slate-200 leading-relaxed mb-12 font-body font-light">{t.thesisP1}</p>
              <p className="text-xl text-[#00A950] leading-relaxed font-body font-bold">{t.thesisP2}</p>
            </div>
            <div className="lg:col-span-7 lg:pl-12">
              <div className="space-y-12">
                {[
                  { title: t.arg1Title, desc: t.arg1Desc },
                  { title: t.arg2Title, desc: t.arg2Desc },
                  { title: t.arg3Title, desc: t.arg3Desc }
                ].map((item, i) => (
                  <div key={i} className="group cursor-default">
                    <div className="flex items-baseline gap-6 mb-3">
                      <span className="text-[#00A950] font-mono text-sm font-bold">0{i + 1}</span>
                      <h3 className="text-2xl font-bold font-heading text-white group-hover:text-[#00A950] transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-slate-50 ml-11 text-lg font-body font-light leading-relaxed">{item.desc}</p>
                    <div className="h-[1px] w-full bg-slate-100 mt-8 ml-11 transition-colors group-hover:bg-slate-300" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SEÇÃO 3: THE ASSET (4 colunas)
         ==================================================================== */}
      <section id="asset" className="py-32 bg-[#040D1A] border-t border-slate-800 relative">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 lg:gap-32 mb-20">
            <div className="md:w-1/2">
              <span className="text-[#00A950] text-sm font-bold uppercase tracking-widest font-body block mb-4">
                {t.asset1Tag}
              </span>
              <h2 className="text-4xl md:text-6xl font-bold text-white font-heading tracking-tight">
                {t.asset1Title}
              </h2>
            </div>
            <div className="md:w-1/2 flex md:justify-end">
              <p className="text-slate-200 max-w-lg text-xl font-body font-light mt-6 md:mt-0">
                {t.asset1Subtitle}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-800 mb-12">
            {[
              { step: "1", title: t.a1Point1, desc: t.a1Desc1 },
              { step: "2", title: t.a1Point2, desc: t.a1Desc2 },
              { step: "3", title: t.a1Point3, desc: t.a1Desc3 },
              { step: "4", title: t.a1Point4, desc: t.a1Desc4 }
            ].map((item, i) => (
              <div key={i} className="bg-[#040D1A] p-10 hover:bg-[#081525] transition-colors duration-300">
                <div className="text-[#00A950] font-mono text-sm font-bold mb-6">0{item.step}</div>
                <h3 className="text-xl text-white font-bold mb-4 font-heading">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed font-body font-light text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-lg text-slate-300 font-body font-light max-w-3xl border-l-2 border-[#00A950] pl-6">
            {t.asset1Footer}
          </p>
        </div>
      </section>

      {/* ====================================================================
          SEÇÃO 4: ORIGINATION FLOW (3 colunas)
         ==================================================================== */}
      <section className="py-32 bg-[#0a0a0a] border-t border-slate-800 relative">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white font-heading tracking-tight">
                {t.asset2Title}
              </h2>
            </div>
            <p className="text-slate-200 max-w-lg text-xl font-body font-light mt-6 md:mt-0">
              {t.asset2Subtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-slate-800 mb-12">
            {[
              { step: "1", title: t.step1Title, desc: t.step1Desc },
              { step: "2", title: t.step2Title, desc: t.step2Desc },
              { step: "3", title: t.step3Title, desc: t.step3Desc }
            ].map((item, i) => (
              <div key={i} className="bg-[#0a0a0a] p-12 hover:bg-[#111111] transition-colors duration-300">
                <div className="text-[#00A950] font-mono text-sm font-bold mb-6">0{item.step}</div>
                <h3 className="text-2xl text-white font-bold mb-6 font-heading">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed font-body font-light">{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-lg text-slate-300 font-body font-light max-w-3xl border-l-2 border-[#00A950] pl-6">
            {t.asset2Footer}
          </p>
        </div>
      </section>

      {/* ====================================================================
          SEÇÃO 5: VERIFIABLE IMPACT
         ==================================================================== */}
      <section className="py-32 bg-[#040D1A] text-white border-t border-slate-800">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5">
              <h2 className="text-4xl md:text-5xl text-white font-bold mb-8 font-heading tracking-tight leading-tight">
                {t.impactTitle}
              </h2>
            </div>
            <div className="lg:col-span-7 lg:pl-12">
              <div className="space-y-12">
                <p className="text-xl text-slate-200 font-body font-light leading-relaxed">{t.impactP1}</p>
                <p className="text-xl text-[#00A950] font-body font-bold leading-relaxed">{t.impactP2}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SEÇÃO 6 (NOVA): RECY APP — EXPLORADOR INTERATIVO DE MÓDULOS E TELAS
          Substitui a antiga seção de Staking e apresenta todas as telas do app
         ==================================================================== */}
      <section id="recy-app" className="py-32 bg-[#0a0a0a] border-t border-slate-800 relative">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          {/* Cabeçalho da Seção Recy App */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 mb-14">
            <div className="max-w-3xl">
              <span className="text-[#00A950] text-sm font-bold uppercase tracking-widest font-body block mb-4">
                {t.appTag}
              </span>
              <h2 className="text-4xl md:text-6xl font-bold text-white font-heading tracking-tight mb-6">
                {t.appTitle}
              </h2>
              <p className="text-lg md:text-xl text-slate-300 font-body font-light leading-relaxed">
                {t.appSubtitle}
              </p>
            </div>
            <div className="flex-shrink-0">
              <a
                href={RECY_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 bg-[#00A950] hover:bg-[#008f43] text-black font-bold uppercase tracking-wide py-4 px-8 transition-all duration-300 text-sm font-body"
              >
                <span>{t.appCta}</span>
                <ExternalLinkIcon />
              </a>
            </div>
          </div>

          {/* Barra de Perfis Suportados */}
          <div className="flex flex-wrap items-center gap-3 pb-10 mb-10 border-b border-slate-800">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 mr-2 font-body">
              {t.appRolesLabel}:
            </span>
            {t.appRoles.map((role, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#040D1A] border border-slate-800 text-xs font-semibold text-slate-200 font-body"
              >
                <span className="text-[#00A950]"><CheckIcon /></span>
                {role}
              </span>
            ))}
          </div>

          {/* Navegação Horizontal pelos 8 Módulos do App */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-px bg-slate-800 border border-slate-800 mb-12">
            {t.appModules.map((mod) => {
              const isActive = mod.id === currentModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleSelectModule(mod.id)}
                  className={`p-4 text-left transition-all duration-200 flex flex-col justify-between min-h-[82px] ${
                    isActive
                      ? 'bg-[#040D1A] border-b-2 border-b-[#00A950] text-white'
                      : 'bg-[#0a0a0a] hover:bg-[#111111] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className={`font-mono text-[11px] font-bold mb-2 ${isActive ? 'text-[#00A950]' : 'text-slate-600'}`}>
                    {mod.code}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider font-body leading-snug">
                    {mod.tab}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Área Principal: Explicação do Módulo + Tela do Aplicativo */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Coluna Esquerda: Detalhes da Funcionalidade */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="inline-block px-3 py-1 bg-[#040D1A] border border-[#00A950]/40 text-[#00A950] text-xs font-mono font-bold uppercase tracking-wider mb-6">
                  {currentModule.badge}
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white font-heading tracking-tight mb-6 leading-tight">
                  {currentModule.title}
                </h3>
                <p className="text-slate-300 text-lg font-body font-light leading-relaxed mb-8">
                  {currentModule.description}
                </p>

                {/* Destaques técnicos do módulo */}
                <ul className="space-y-4 border-t border-slate-800 pt-8 mb-10">
                  {currentModule.highlights.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-4 text-slate-300 font-body font-light text-base">
                      <span className="text-[#00A950] font-mono text-xs font-bold mt-1.5 flex-shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <a
                  href={RECY_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-white font-bold uppercase tracking-wider text-sm font-body hover:text-[#00A950] transition-colors"
                >
                  <span>{t.appOpenModule}</span>
                  <ArrowRightIcon />
                </a>
              </div>
            </div>

            {/* Coluna Direita: Tela do Módulo (com alternador para módulos multi-tela como Tesouraria) */}
            <div className="lg:col-span-7">
              {currentModule.screens.length > 1 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {currentModule.screens.map((scr, idx) => (
                    <button
                      key={scr.file}
                      type="button"
                      onClick={() => setActiveScreenIndex(idx)}
                      className={`px-4 py-2 text-xs font-bold uppercase tracking-wider font-body border transition-colors ${
                        activeScreenIndex === idx
                          ? 'bg-[#040D1A] text-white border-[#00A950]'
                          : 'bg-transparent text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      {idx === 0 ? t.appTreasuryView1 : t.appTreasuryView2}
                    </button>
                  ))}
                </div>
              )}

              <AppScreenViewer
                moduleId={currentModule.id}
                screen={currentScreen}
                screenIndex={activeScreenIndex}
                onExpand={setLightboxScreen}
                expandLabel={t.appExpand}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SEÇÃO 7: SOLUTIONS FOR SMART CAPITAL
         ==================================================================== */}
      <section id="investors" className="py-32 bg-[#040D1A] border-t border-slate-800">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 font-heading tracking-tight text-center md:text-left">
            {t.solTitle}
          </h2>
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="flex flex-row lg:flex-col gap-4 lg:w-1/4 overflow-x-auto pb-4 lg:pb-0 font-body border-b lg:border-b-0 lg:border-r border-slate-800">
              {[
                { id: 'retail', label: t.tabRetail },
                { id: 'institutional', label: t.tabInst },
                { id: 'corporate', label: t.tabCorp }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-left px-6 py-4 text-xs font-bold uppercase tracking-wider transition-all duration-300 border-b-2 lg:border-b-0 lg:border-r-2 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'text-white border-white bg-slate-900/50'
                      : 'text-slate-500 border-transparent hover:text-slate-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="lg:w-3/4 min-h-[200px]">
              {activeTab === 'retail' && (
                <div>
                  <div className="grid md:grid-cols-2 gap-16">
                    <div>
                      <h3 className="text-3xl text-white font-bold mb-6 font-heading">{t.retTitle}</h3>
                      <p className="text-slate-200 mb-8 leading-relaxed font-body font-light text-lg">{t.retDesc}</p>
                      <ul className="space-y-4 mb-10 font-body border-t border-slate-800 pt-8">
                        <li className="flex items-center justify-between text-slate-300"><span>{t.retLi1}</span></li>
                        <li className="flex items-center justify-between text-slate-300 border-t border-slate-800/50 pt-4"><span>{t.retLi2}</span></li>
                      </ul>
                      <a
                        href="https://app.uniswap.org/explore/tokens/celo/0x34c11a932853ae24e845ad4b633e3cef91afe583"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 text-white font-bold uppercase tracking-wider text-sm font-body hover:text-[#00A950] transition-colors"
                      >
                        {t.retLink} <ArrowRightIcon />
                      </a>
                    </div>
                    <div className="bg-[#0a0a0a]/60 border border-slate-800 p-10 flex flex-col justify-center">
                      <div className="space-y-6 font-body">
                        <div className="border-b border-slate-800 pb-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-white font-bold">{t.retStat1}</span>
                            <span className="text-[#00A950] font-mono">2%</span>
                          </div>
                          <div className="w-full bg-slate-800 h-1">
                            <div className="bg-[#00A950] w-[2%] h-1" />
                          </div>
                        </div>
                        <div className="pt-2">
                          <div className="text-sm text-slate-500 mb-2 font-bold uppercase tracking-wider font-body">
                            {t.retStat2}
                          </div>
                          <div className="text-3xl text-white font-heading font-bold tracking-tighter mt-1">
                            $0.86 - $1.15
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'institutional' && (
                <div>
                  <div className="grid md:grid-cols-2 gap-16">
                    <div>
                      <h3 className="text-3xl text-white font-bold mb-6 font-heading">{t.instTitle}</h3>
                      <p className="text-slate-200 mb-8 leading-relaxed font-body font-light text-lg">{t.instDesc}</p>
                      <ul className="space-y-4 mb-10 font-body border-t border-slate-800 pt-8">
                        <li className="flex items-center justify-between text-slate-300"><span>{t.instLi1}</span></li>
                        <li className="flex items-center justify-between text-slate-300 border-t border-slate-800/50 pt-4"><span>{t.instLi2}</span></li>
                        <li className="flex items-center justify-between text-slate-300 border-t border-slate-800/50 pt-4"><span>{t.instLi3}</span></li>
                      </ul>
                      <a
                        href="mailto:phil@detrash.io"
                        className="inline-flex items-center gap-3 text-white font-bold uppercase tracking-wider text-sm font-body hover:text-[#00A950] transition-colors"
                      >
                        {t.instLink} <ArrowRightIcon />
                      </a>
                    </div>
                    <div className="bg-[#0a0a0a]/60 border border-slate-800 p-10 flex flex-col justify-center">
                      <div>
                        <div className="text-sm text-slate-500 mb-0 font-bold uppercase tracking-wider font-body">
                          {t.retStat2}
                        </div>
                        <div className="text-5xl text-white font-heading font-bold tracking-tighter">
                          $0.86 - $1.15
                        </div>
                      </div>
                      <div className="mt-2 border-t border-slate-800 pt-8">
                        <p className="text-slate-400 font-body font-light leading-relaxed">{t.instQuote}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'corporate' && (
                <div>
                  <div className="grid md:grid-cols-2 gap-16">
                    <div>
                      <h3 className="text-3xl text-white font-bold mb-6 font-heading">{t.corpTitle}</h3>
                      <p className="text-slate-200 mb-8 leading-relaxed font-body font-light text-lg">{t.corpDesc}</p>
                      <ul className="space-y-4 mb-10 font-body border-t border-slate-800 pt-8">
                        <li className="flex items-center justify-between text-slate-300"><span>{t.corpLi1}</span></li>
                      </ul>
                      <a
                        href="mailto:adriano@detrash.io"
                        className="inline-flex items-center gap-3 text-white font-bold uppercase tracking-wider text-sm font-body hover:text-[#00A950] transition-colors"
                      >
                        {t.corpLink} <ArrowRightIcon />
                      </a>
                    </div>
                    <div className="bg-[#0a0a0a]/60 border border-slate-800 p-10 flex flex-col justify-center text-center">
                      <div className="w-16 h-16 border border-[#00A950]/30 rounded-full flex items-center justify-center mx-auto mb-6">
                        <div className="w-2 h-2 bg-[#00A950] rounded-full" />
                      </div>
                      <div className="text-2xl text-white font-heading font-bold mb-4">{t.corpCardTitle}</div>
                      <p className="text-slate-400 font-body font-light">{t.corpCardDesc}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SEÇÃO 8: READY TO ALLOCATE? (CTA FINAL)
         ==================================================================== */}
      <section className="py-32 bg-white text-[#040D1A] border-t border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-8 font-heading tracking-tight text-black">
            {t.ctaTitle}
          </h2>
          <p className="text-xl text-[#040D1A] mb-6 font-body font-light max-w-2xl mx-auto">{t.ctaDesc}</p>
          <p className="text-lg text-[#040D1A] mb-12 font-body font-light max-w-3xl mx-auto">{t.ctaExtra}</p>

          <div className="flex flex-col items-center mb-12">
            <span className="text-sm font-bold uppercase tracking-widest text-[#040D1A]/60 mb-3 font-body">
              Token Contract
            </span>
            <button
              onClick={copyToClipboard}
              className="flex items-center gap-3 bg-slate-100 hover:bg-slate-200 text-[#040D1A] font-mono text-xs sm:text-sm py-3 px-6 rounded-lg transition-colors border border-slate-300 break-all"
            >
              <span>{contractAddress}</span>
              <CopyIcon />
              {copied && (
                <span className="text-[#00A950] font-bold ml-2 text-xs uppercase tracking-wide">
                  Copied!
                </span>
              )}
            </button>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-6 font-body">
            <a
              href="https://app.uniswap.org/explore/tokens/celo/0x34c11a932853ae24e845ad4b633e3cef91afe583"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black hover:bg-slate-800 text-white text-center font-bold uppercase tracking-wide py-5 px-12 transition-all text-sm"
            >
              {t.ctaBtn1}
            </a>
            <a
              href={RECY_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent hover:bg-slate-100 text-[#040D1A] border border-[#040D1A] text-center font-bold uppercase tracking-wide py-5 px-12 transition-all text-sm inline-flex items-center justify-center gap-3"
            >
              <span>{t.ctaBtnApp}</span>
              <ExternalLinkIcon />
            </a>
          </div>
        </div>
      </section>

      {/* ====================================================================
          RODAPÉ
         ==================================================================== */}
      <footer className="bg-[#0a0a0a] pt-24 pb-12 border-t border-slate-800">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
            <div className="md:col-span-6">
              <div className="mb-8"><CrecyLogo className="h-24" /></div>
              <p className="text-slate-500 text-sm max-w-sm leading-relaxed font-body font-light mb-8">
                {t.footNotice}
              </p>
              <div className="text-sm text-slate-500 font-body font-bold uppercase tracking-widest">
                {t.footLoc}
              </div>
            </div>

            <div className="md:col-span-3 font-body">
              <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-8 border-b border-slate-800 pb-4">
                {t.footCol2}
              </h4>
              <ul className="space-y-4 text-sm text-slate-500 font-light">
                <li><a href="#" className="hover:text-white transition-colors">{t.footCol2Li1}</a></li>
                <li>
                  <button
                    onClick={() => setActiveModal('privacy')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {t.footCol2Li2}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveModal('risk')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {t.footCol2Li3}
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 font-body">
              <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-8 border-b border-slate-800 pb-4">
                {t.footCol3}
              </h4>
              <ul className="space-y-4 text-sm text-slate-500 font-light">
                <li><a href="mailto:phil@detrash.io" className="hover:text-white transition-colors">{t.footCol3Li1}</a></li>
                <li><a href="mailto:adriano@detrash.io" className="hover:text-white transition-colors">{t.footCol3Li2}</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800 text-xs text-slate-600 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 font-body">
            <p className="whitespace-nowrap font-bold uppercase tracking-widest">{t.footCopyright}</p>
          </div>
        </div>
        <div className="mt-6 flex justify-center">
  <OfficialContractBadge/>
</div>
      </footer>
    </div>
  );
};

export default App;