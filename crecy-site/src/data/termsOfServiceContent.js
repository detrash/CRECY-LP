// ============================================================================
// DETRASH / RECY NETWORK — TERMS OF SERVICE CONTENT (EN & PT-BR)
// Operator: Manfred e Von Hauenschild Ltda. (Detrash Tecnologia)
// ============================================================================

import { ENTITY_INFO } from './privacyPolicyContent';

export const TERMS_INFO = {
  ...ENTITY_INFO,
  canonicalUrl: 'https://recy.life/terms-of-service',
  privacyUrl: '/privacy-policy',
  effectiveDateIso: '2026-12-09',
  version: '2.0',
};

export const termsOfServiceContent = {
  en: {
    pageTitle: 'Terms of Service — Detrash & Recy Network (cRECY)',
    metaDescription:
      'Official Terms of Service of Detrash (Manfred e Von Hauenschild Ltda., CNPJ 29.341.322/0001-86) governing recy.life, Recy App (app.recy.life), mobile apps, cRECY protocol interfaces, staking, ESG certificates, and institutional services.',
    backHome: 'Back to recy.life',
    printPdf: 'Print / Save PDF',
    openApp: 'Recy App',
    tocTitle: 'Contents',
    mobileTocToggle: 'Jump to section',
    quickLinksTitle: 'Quick Actions',
    quickRisksLink: 'Digital Asset Risks',
    quickPrivacyLink: 'Read Privacy Policy',
    quickContactLink: 'Legal Contact',
    heroTag: 'LEGAL & COMPLIANCE',
    heroTitle: 'Terms of Service',
    heroSubtitle:
      'The legally binding terms governing your access to and use of recy.life, the Recy App web and mobile applications, Recy Network protocol interfaces, ESG certificates, cRECY staking, and institutional services operated by Detrash (Manfred e Von Hauenschild Ltda.).',
    metaLabels: {
      effectiveDate: 'Effective & Last Updated',
      effectiveDateValue: 'December 9, 2026',
      governingLaw: 'Governing Law & Venue',
      governingLawValue: 'Brazil • Lauro de Freitas, BA',
      scope: 'Covered Ecosystem',
      scopeValue: 'Web • Recy App • Mobile • Web3',
      contact: 'Legal & Institutional Desk',
      contactValue: 'phil@detrash.io',
    },
    highlightsTitle: 'Key Terms at a Glance',
    highlights: [
      {
        code: '01',
        title: 'Informational & Non-Advisory',
        desc: 'Nothing on recy.life, app.recy.life, or our whitepaper constitutes investment, financial, legal, or tax advice, nor an offer of regulated securities.',
      },
      {
        code: '02',
        title: 'Self-Custody Responsibility',
        desc: 'Detrash is non-custodial. You retain sole control and responsibility for your WDK or external Web3 wallet keys, recovery phrases, and signed transactions.',
      },
      {
        code: '03',
        title: 'Zero Tolerance for Fraud',
        desc: 'Waste Treatment Agents and Auditors must submit authentic, verifiable proofs. Falsified or double-counted reports trigger immediate revocation and legal remedies.',
      },
      {
        code: '04',
        title: 'Brazilian Law & Sanctions Compliance',
        desc: 'Governed by Brazilian law (Lauro de Freitas, BA, preserving mandatory consumer forum rights) with strict OFAC, UN, EU, UK, and Brazil sanctions compliance.',
      },
    ],
    sections: [
      {
        id: 'acceptance',
        code: '01',
        title: 'Acceptance of Terms, Scope & Operator Identification',
        paragraphs: [
          'These Terms of Service ("Terms") constitute a legally binding agreement between you ("User", "you", or "your", whether acting as an individual or on behalf of a legal entity) and Manfred e Von Hauenschild Ltda., operating under the trade name Detrash Tecnologia ("Detrash", "we", "our", or "us").',
          'By accessing or browsing https://recy.life, reading https://wpp.recy.life, downloading or using the Recy App web platform (https://app.recy.life) or mobile applications, connecting or creating a Web3 wallet, submitting or auditing waste treatment reports, minting ESG certificates, staking or locking cRECY, or communicating with our institutional/OTC team, you confirm that you have read, understood, and agreed to be bound by these Terms and our Privacy Policy.',
          'If you do not agree to any provision of these Terms, you must immediately cease accessing and using our websites, applications, and protocol interfaces.',
        ],
        controllerBox: {
          title: 'Service Operator Identification',
          rows: [
            { label: 'Legal Entity (Razão Social)', value: 'Manfred e Von Hauenschild Ltda.' },
            { label: 'Trade Name (Nome Fantasia)', value: 'Detrash Tecnologia (Detrash)' },
            { label: 'Brazilian Tax ID (CNPJ)', value: '29.341.322/0001-86' },
            {
              label: 'Registered Headquarters',
              value: 'Rua Priscila B. Dutra, 541, Buraquinho, Lauro de Freitas – BA, CEP 42709-200, Brazil',
            },
            { label: 'Legal & Institutional Email', value: 'phil@detrash.io' },
          ],
        },
      },
      {
        id: 'eligibility-sanctions',
        code: '02',
        title: 'Eligibility, Sanctions Compliance & Local Laws',
        paragraphs: [
          'To access or use the Recy App, protocol interfaces, ESG certification modules, or institutional services, you represent and warrant that:',
        ],
        bullets: [
          'Legal Age & Capacity: You are at least 18 years old (or have reached the legal age of majority in your jurisdiction) and possess full legal capacity to enter into binding contracts. If you act on behalf of a company, fund, treasury, cooperative, waste generator, treatment facility, or auditing firm, you represent that you are duly authorized to bind that organization to these Terms.',
          'Sanctions & Restricted Jurisdictions: You are NOT located in, incorporated or organized under the laws of, or ordinarily resident in any country, region, or territory subject to comprehensive trade embargoes or economic sanctions imposed by the Office of Foreign Assets Control (OFAC — United States), the United Nations Security Council (UN), the European Union (EU), the United Kingdom (UK HMT), or the Federative Republic of Brazil; and you are NOT identified on any restricted, blocked, or designated parties list (including the SDN List), nor acting on behalf of any sanctioned person or entity.',
          'Compliance With Local Laws & Taxes: You are solely responsible for determining whether acquiring, holding, transferring, staking, locking, or using cRECY, USDC, NFTs, or Recy Network services is lawful in your jurisdiction, and for reporting and paying all applicable income, capital gains, value-added, or other taxes.',
        ],
      },
      {
        id: 'nature-no-advice',
        code: '03',
        title: 'Nature of the Recy Network, cRECY & No Financial Advice',
        paragraphs: [
          'The Recy Network is a Web3 environmental traceability and circular-economy protocol powered by smart contracts on public blockchains. cRECY is the native digital asset of the Recy Network, engineered with a hard-capped maximum supply of 22,000,000 cRECY and minted exclusively upon independent verification of sustainable waste treatment reports. Official contracts published by Detrash include Ethereum Mainnet ERC-20 (0x48568467c9eD0898B006B7d24f628b78106B94A5) and Celo (0x34c11a932853ae24e845ad4b633e3cef91afe583).',
          'Detrash develops and maintains web and mobile user interfaces that help participants interact with Recy Network smart contracts and off-chain audit workflows. Detrash is NOT a bank, custodian, registered broker-dealer, investment adviser, exchange, money transmitter, or regulated financial institution.',
        ],
        callout: {
          tone: 'amber',
          title: 'No Investment, Financial, Legal, or Tax Advice',
          body: 'All information on https://recy.life, https://app.recy.life, and https://wpp.recy.life — including asset theses, supply mechanics, historical or projected APY figures, market price ranges, and ESG commentary — is provided strictly for informational purposes. Nothing published by Detrash constitutes an offer to sell or solicitation to buy securities, financial advice, investment recommendation, or guarantee of financial return. Always conduct your own independent due diligence and consult qualified legal, financial, and tax professionals before allocating capital.',
        },
      },
      {
        id: 'wallets-self-custody',
        code: '04',
        title: 'Non-Custodial Wallets (WDK & Web3) and User Security',
        paragraphs: [
          'Interaction with Recy App modules requires either an integrated self-custodial wallet created/recovered locally via the Wallet Development Kit (WDK) or an external self-custodial Web3 wallet (such as MetaMask or WalletConnect/Reown).',
        ],
        bullets: [
          'Exclusive Key Control: You are solely responsible for generating, backing up, encrypting, and safeguarding your private keys, secret recovery phrases (seed phrases), passwords, and hardware devices. Detrash never holds custody of your digital assets and never has access to your private keys or seed phrases.',
          'Irreversible Transactions & Gas Fees: All blockchain transactions signed by your wallet are final and irreversible once confirmed on-chain. You are solely responsible for verifying destination addresses, official cRECY contract addresses, token amounts, and network gas fees prior to signing.',
          'No Recovery Guarantee: Detrash cannot reset wallet passwords, recover lost seed phrases, reverse erroneous transfers, or reimburse assets lost due to user error, compromised devices, malware, or third-party phishing attacks.',
        ],
      },
      {
        id: 'ecosystem-roles',
        code: '05',
        title: 'Ecosystem Roles, Waste Reporting & Independent Auditing',
        paragraphs: [
          'The Recy App supports distinct operational profiles with role-based permissions. By participating in any role, you agree to the specific responsibilities and compliance standards below:',
        ],
        table: {
          headers: ['Ecosystem Role', 'Core Permissions', 'Mandatory User Obligations'],
          rows: [
            [
              'Waste Generator',
              'Track verified waste batches linked to your wallet, inspect audit evidence, claim allocated cRECY rewards, and issue Waste Traceability Certificates.',
              'Provide accurate wallet details, verify batch authenticity before claiming ESG certificates, and avoid misrepresenting environmental outcomes.',
            ],
            [
              'Waste Treatment Agent',
              'Originate New Recy Reports recording post-treatment weight (kg), material, method, output product, excess disposal, and documentary proofs (PNG, JPG, PDF).',
              'Perform genuine physical sustainable waste treatment; submit truthful, unaltered weighing tickets, MTRs, and invoices; never duplicate, split fraudulently, or double-count batches across Recy or other credit programs.',
            ],
            [
              'Independent Auditor',
              'Review submitted reports against documentary evidence in the Validation Dashboard, approve or reject batches on-chain, and validate Traceability Certificates by ID.',
              'Conduct objective, diligent, good-faith verification; disclose and avoid conflicts of interest; never collude with Generators or Treatment Agents; maintain strict confidentiality of off-chain documentary proofs.',
            ],
            [
              'Institutional & Treasury User',
              'Stake cRECY, execute 24-month Impact Investment Locks (NFT), monitor multi-chain wallets, initiate third-party Fiat On-Ramp, or engage the OTC Desk.',
              'Maintain valid corporate authorization, satisfy any applicable KYB/AML requirements for OTC or on-ramp transactions, and perform independent investment and ESG compliance diligence.',
            ],
          ],
        },
        callout: {
          tone: 'emerald',
          title: 'Anti-Fraud, Review Period & Role Governance',
          body: 'The Recy Network incorporates a post-audit review window before token rewards become claimable. Detrash and protocol governance reserve the right to challenge suspicious batches, suspend or revoke Generator, Treatment Agent, or Auditor roles, and pursue civil or criminal remedies in the event of fabricated documents, environmental greenwashing, double-counting, or collusion.',
        },
      },
      {
        id: 'certificates-nfts',
        code: '06',
        title: 'ESG Traceability Certificates & Impact Investment NFTs',
        paragraphs: [
          'Organizations and participants may issue two distinct categories of on-chain certificates through the Recy App:',
        ],
        bullets: [
          'Waste Traceability Certificates: Consolidate validated waste treatment reports over Quarterly (90-day), Semiannual (6-month), or Annual (12-month) periods at transparent per-kg reference pricing payable in USDC or supported tokens. Fees paid for on-chain certificate issuance are non-refundable once confirmed on the blockchain, except where required by mandatory law or in cases of verifiable technical non-delivery.',
          'Impact Investment Certificate (NFT — 24-Month Lock): Allows participants to lock a specified quantity of cRECY in a non-custodial smart contract for 24 months and mint a non-transferable on-chain NFT certificate bearing the beneficiary or corporate name ("Clean World Partner"). You explicitly acknowledge that (i) locked cRECY tokens are technically inaccessible until smart-contract maturity; (ii) the inscribed beneficiary name is permanently public on the blockchain; and (iii) you must hold legal rights to use any corporate name or trademark entered on the certificate.',
          'Regulatory & ESG Reporting Disclaimer: Certificates provide cryptographic proof of audited Recy Network records, but Detrash does not warrant that any certificate automatically satisfies specific national Extended Producer Responsibility (EPR), reverse logistics, tax credit, or mandatory ESG disclosure frameworks in every jurisdiction. Organizations must confirm regulatory acceptance with their own environmental and legal advisors.',
        ],
      },
      {
        id: 'staking-yields',
        code: '07',
        title: 'cRECY Staking, Yields & Protocol Parameters',
        paragraphs: [
          'The Recy App provides an interface to non-custodial cRECY staking smart contracts designed to reward liquidity and retention (currently structured around a liquid base APY accrued continuously plus quarterly 90-day milestone bonuses, supported by protocol certificate revenue, with penalty-free unstaking of principal and zero slashing).',
          'You expressly understand and agree that:',
        ],
        bullets: [
          'Variable & Non-Guaranteed Rewards: Displayed APY figures (such as 15.0% base APY + 7.0% milestone bonus / 22.0% total APY) represent current protocol target parameters and are NOT fixed interest, guaranteed deposits, or bank yields. Reward rates depend on on-chain reward pool funding, real certificate revenue inflows, total staked supply, and protocol parameter updates.',
          'Smart Contract Execution: Staking, unstaking, milestone tracking, and reward claiming are executed directly by on-chain smart contracts. Unstaking before completing a 90-day milestone forfeits unvested milestone bonus accrual for that cycle in accordance with smart contract logic.',
          'Protocol Upgrades: Detrash or protocol governance may update staking parameters, supported tokens, or fee structures prospectively to maintain long-term ecosystem sustainability.',
        ],
      },
      {
        id: 'treasury-onramp-otc',
        code: '08',
        title: 'Multi-Chain Treasury, Fiat On-Ramp & OTC Desk',
        paragraphs: [
          'The Institutional Treasury module allows you to track read-only public wallet balances across Celo, Ethereum, Arbitrum, Base, Polygon, and Bitcoin alongside market price data (such as Uniswap pools on Celo). Portfolio valuations, historical variations (3M / 6M / 12M), and fiat conversions (BRL / USD) are informational estimates derived from third-party RPC nodes and price feeds and may experience latency or inaccuracies; do not rely on them as audited accounting statements.',
          'Automated Fiat On-Ramp (Fiat → USDC → cRECY): When you initiate purchases using credit/debit card, PIX, or bank transfer through third-party infrastructure integrated in Recy App (such as Reown AppKit and licensed fiat on-ramp partners), you contract directly with those regulated providers. Detrash is not a party to fiat payment processing, KYC/AML verification, payment reversals, or bank settlement, and is not responsible for swap slippage, exchange rate fluctuations, third-party fees, or rejected transactions.',
          'OTC Desk & Institutional Transactions: Direct institutional or corporate allocations conducted via our OTC Desk (phil@detrash.io or adriano@detrash.io) are governed by separate written agreements, bespoke KYB/AML onboarding, and settlement schedules, which supersede conflicting general provisions of these Terms for those specific transactions.',
        ],
      },
      {
        id: 'risks',
        code: '09',
        title: 'Digital Asset, Smart Contract & Market Risks',
        paragraphs: [
          'By interacting with cRECY, Recy App, or any Web3 protocol interface, you acknowledge and voluntarily assume significant technological, market, and regulatory risks, including but not limited to:',
        ],
        bullets: [
          'Early-Stage Protocol & Adoption Risk: The Recy Network and cRECY remain in an evolving stage of technical development and market adoption; ecosystem performance depends on continued growth in verified waste treatment volumes and network participation.',
          'Liquidity & Volatility Risk: Secondary market liquidity for cRECY is currently limited. Digital asset prices can fluctuate dramatically in short periods, and you may lose some or all of the value of digital assets you acquire.',
          'Smart Contract & Blockchain Risk: Despite auditing and testing, smart contracts, bridges, RPC providers, DEX pools, and underlying Layer-1/Layer-2 networks (Ethereum, Celo, etc.) may suffer from undiscovered bugs, exploits, consensus failures, congestion, high gas fees, or unexpected forks.',
          'Regulatory Uncertainty: Laws governing digital assets, staking, NFTs, and tokenized environmental assets are rapidly evolving worldwide and may restrict or adversely affect the utility, transferability, or value of cRECY.',
          'No Deposit Insurance: Digital assets held in self-custodial wallets or staked in smart contracts are NOT insured by any government agency (such as Brazil’s FGC or the U.S. FDIC).',
        ],
      },
      {
        id: 'prohibited-conduct',
        code: '10',
        title: 'Prohibited Conduct & Acceptable Use',
        paragraphs: [
          'You agree not to misuse our websites, applications, smart contracts, or brand. Specifically, you must NOT:',
        ],
        bullets: [
          'Submit fabricated, altered, duplicated, or fraudulent waste treatment reports, weighing tickets, MTRs, or invoices, or double-claim identical waste batches across multiple certification or credit schemes;',
          'Use the Recy Network or cRECY for money laundering, terrorist financing, sanctions evasion, tax evasion, bribery, or any unlawful activity;',
          'Attempt to exploit, hack, front-run maliciously, conduct denial-of-service (DDoS) attacks against, probe vulnerabilities without authorization in, or disrupt our websites, APIs, RPC infrastructure, or smart contracts;',
          'Engage in wash trading, spoofing, or manipulative market behavior regarding cRECY liquidity pools;',
          'Scrape, crawl excessively, reverse engineer proprietary off-chain source code, or bypass authentication or role-based access controls;',
          'Impersonate Detrash, Recy Network, an Independent Auditor, or another organization, or deploy spoofed tokens/websites misleading users about the official cRECY contract addresses.',
        ],
      },
      {
        id: 'mobile-app-stores',
        code: '11',
        title: 'Mobile Application License & App Store Terms (Apple & Google)',
        paragraphs: [
          'Subject to your compliance with these Terms, Detrash grants you a limited, revocable, non-exclusive, non-transferable, non-sublicensable license to download, install, and run the Recy App on compatible mobile devices that you own or control strictly for legitimate participation in the Recy Network.',
          'Where you download or access the Recy App via the Apple App Store or Google Play Store, the following additional terms apply:',
        ],
        bullets: [
          'Platform Providers Are Not Parties: These Terms are concluded strictly between you and Detrash (Manfred e Von Hauenschild Ltda.), and NOT with Apple Inc. ("Apple") or Google LLC ("Google"). Detrash — not Apple or Google — is solely responsible for the Recy App, its content, maintenance, support services, warranties (to the extent not disclaimed), and addressing user or third-party claims relating to the app.',
          'Usage Rules & Scope: Your use of the iOS app must comply with the Apple Media Services Terms and Conditions, and your use of the Android app must comply with the Google Play Terms of Service.',
          'Third-Party Beneficiary (Apple): Apple and Apple’s subsidiaries are third-party beneficiaries of these Terms with respect to iOS distributions, and upon your acceptance of these Terms, Apple has the right to enforce these Terms against you as a third-party beneficiary.',
          'Updates & Compatibility: Detrash may release periodic security, feature, or compliance updates. Failure to install mandatory updates may limit functionality or compatibility with upgraded smart contracts.',
        ],
      },
      {
        id: 'ip-user-content',
        code: '12',
        title: 'Intellectual Property & User-Submitted Audit Content',
        paragraphs: [
          'All intellectual property rights in and to the Detrash, Detrash Tecnologia, Recy Network, Recy App, and cRECY brand names, logos, visual designs, editorial copy, software interfaces, and proprietary off-chain code are owned by or licensed to Manfred e Von Hauenschild Ltda. Nothing in these Terms transfers ownership of Detrash’s intellectual property to you. Open-source smart contracts or third-party libraries remain governed by their respective open-source licenses.',
          'User Content & Audit Proofs License: You retain ownership of any documentary evidence (weighing tickets, MTRs, invoices), images, and corporate metadata you upload to the Recy App. By submitting such content, you represent that you have all necessary legal rights and authorizations to upload it, and you grant Detrash and designated Independent Auditors a worldwide, non-exclusive, royalty-free license to host, encrypt, reproduce, inspect, verify, and archive such content strictly for operating the Recy Network, validating waste treatment batches, maintaining ESG traceability records, preventing fraud, and complying with legal obligations.',
        ],
      },
      {
        id: 'disclaimers-liability',
        code: '13',
        title: 'Disclaimers, Limitation of Liability & Indemnification',
        paragraphs: [
          'Disclaimer of Warranties: TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, RECY.LIFE, RECY APP, MOBILE APPLICATIONS, AND ALL PROTOCOL INTERFACES ARE PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, OR STATUTORY — INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, NON-INFRINGEMENT, UNINTERRUPTED AVAILABILITY, OR ERROR-FREE OPERATION.',
          'Limitation of Liability: TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW (AND WITHOUT EXCLUDING LIABILITY THAT CANNOT LEGALLY BE EXCLUDED UNDER BRAZILIAN LAW, SUCH AS WILLFUL MISCONDUCT OR MANDATORY CONSUMER PROTECTIONS), NEITHER DETRASH NOR ITS PARTNERS, OFFICERS, EMPLOYEES, AUDITORS, OR AFFILIATES SHALL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES — INCLUDING LOSS OF DIGITAL ASSETS, LOST PROFITS, LOSS OF DATA, STAKING YIELD VARIANCES, SWAP SLIPPAGE, PRIVATE KEY LOSS, THIRD-PARTY ON-RAMP FAILURES, OR BLOCKCHAIN NETWORK INTERRUPTIONS.',
          'Subject to mandatory statutory rules, Detrash’s aggregate cumulative liability for direct damages arising out of or relating to these Terms or your use of our interfaces shall not exceed the greater of: (a) the total direct service fees actually paid by you to Detrash during the twelve (12) months immediately preceding the event giving rise to the claim, or (b) BRL 500.00 (five hundred Brazilian reais).',
          'Indemnification: You agree to defend, indemnify, and hold harmless Manfred e Von Hauenschild Ltda. (Detrash Tecnologia) and its officers, partners, employees, and representatives from and against any third-party claims, regulatory fines, losses, damages, and reasonable legal fees arising out of: (i) your breach of these Terms; (ii) any fraudulent, inaccurate, or double-counted waste treatment report or documentary evidence submitted by you; (iii) your violation of applicable laws, sanctions, or third-party rights; or (iv) misuse of Traceability or Impact Investment Certificates.',
        ],
      },
      {
        id: 'termination-changes',
        code: '14',
        title: 'Suspension, Termination, Modifications & General Provisions',
        paragraphs: [
          'Suspension & Termination: You may stop using our websites and uninstall the Recy App at any time. Detrash may suspend, restrict, or terminate your access to off-chain web/mobile interfaces or revoke ecosystem roles (Generator, Treatment Agent, Auditor) immediately and without prior notice if we reasonably suspect fraud, falsified environmental evidence, sanctions violations, security abuse, or material breach of these Terms. Because public blockchains are decentralized, termination of off-chain interface access does not affect your direct on-chain control over assets held in your self-custodial wallet.',
          'Modifications to Terms: We may revise these Terms periodically to reflect protocol upgrades, new Recy App modules, or legal changes. Updated Terms will be posted at https://recy.life/terms-of-service with a revised "Effective & Last Updated" date, and material changes will be highlighted via prominent website or in-app notice. Continued use after the effective date constitutes acceptance of the revised Terms.',
          'General Provisions: If any clause of these Terms is held invalid or unenforceable, the remaining clauses remain in full force (severability). Failure by Detrash to enforce any right does not constitute a waiver. Detrash shall not be liable for delays or failures caused by force majeure events (including blockchain halts, cloud/internet outages, natural disasters, or governmental actions). These Terms are published in English and Brazilian Portuguese; for matters governed by Brazilian law and adjudicated in Brazil, the Brazilian Portuguese version prevails in the event of any interpretive discrepancy.',
        ],
      },
      {
        id: 'governing-law-contact',
        code: '15',
        title: 'Governing Law, Jurisdiction & Legal Contact',
        paragraphs: [
          'Governing Law: These Terms and any dispute or claim arising out of or in connection with them or their subject matter shall be governed by and construed in accordance with the laws of the Federative Republic of Brazil, without regard to conflict-of-law principles.',
          'Jurisdiction & Consumer Forum Preservation: The parties irrevocably elect the Courts of the Judicial District of Lauro de Freitas, State of Bahia, Brazil (Comarca de Lauro de Freitas – BA) as the exclusive venue to resolve any dispute arising from these Terms — expressly preserving mandatory consumer forum rights guaranteed by applicable law (including the right of qualified Brazilian consumers to bring claims in their domicile court under the Brazilian Consumer Defense Code — Law No. 8.078/1990 — and non-waivable statutory consumer protections in other jurisdictions).',
          'Before initiating formal litigation, we encourage users and institutional counterparties to contact our legal team in good faith at phil@detrash.io so we can attempt an amicable resolution within 30 days.',
        ],
        contactCard: {
          title: 'Official Legal & Compliance Contact',
          entity: 'Manfred e Von Hauenschild Ltda. (Detrash Tecnologia)',
          cnpjLabel: 'CNPJ',
          cnpjValue: '29.341.322/0001-86',
          addressLabel: 'Registered Address',
          addressValue: 'Rua Priscila B. Dutra, 541, Buraquinho, Lauro de Freitas – BA, CEP 42709-200, Brazil',
          legalEmailLabel: 'Legal, Compliance & OTC Desk',
          legalEmailValue: 'phil@detrash.io',
          corporateEmailLabel: 'Corporate Solutions & Media',
          corporateEmailValue: 'adriano@detrash.io',
          privacyNoteLabel: 'Related Policy',
          privacyLinkLabel: 'View Detrash Privacy Policy (/privacy-policy)',
        },
      },
    ],
    footer: {
      notice:
        'cRECY is a digital asset associated with verifiable environmental activity. Digital assets involve significant risk, including potential loss of capital. These Terms govern your use of Detrash and Recy Network platforms.',
      backHome: 'Return to recy.life',
      privacyPolicy: 'Privacy Policy',
      recyApp: 'Launch Recy App',
      whitepaper: 'Read Whitepaper',
      copyright: '© 2026 Detrash — Manfred e Von Hauenschild Ltda. (CNPJ 29.341.322/0001-86)',
    },
  },

  pt: {
    pageTitle: 'Termos de Serviço — Detrash e Rede Recy (cRECY)',
    metaDescription:
      'Termos de Serviço oficiais da Detrash (Manfred e Von Hauenschild Ltda., CNPJ 29.341.322/0001-86) aplicáveis ao site recy.life, Recy App (app.recy.life), aplicativos móveis, interfaces do protocolo cRECY, staking, certificados ESG e serviços institucionais.',
    backHome: 'Voltar para recy.life',
    printPdf: 'Imprimir / Salvar PDF',
    openApp: 'Recy App',
    tocTitle: 'Índice',
    mobileTocToggle: 'Ir para seção',
    quickLinksTitle: 'Ações Rápidas',
    quickRisksLink: 'Riscos de Ativos Digitais',
    quickPrivacyLink: 'Ler Política de Privacidade',
    quickContactLink: 'Contato Jurídico',
    heroTag: 'JURÍDICO E CONFORMIDADE',
    heroTitle: 'Termos de Serviço',
    heroSubtitle:
      'As condições juridicamente vinculantes que regem o acesso e o uso do site recy.life, do Recy App (web e mobile), das interfaces do protocolo Rede Recy, dos certificados ESG, do staking de cRECY e dos serviços institucionais operados pela Detrash (Manfred e Von Hauenschild Ltda.).',
    metaLabels: {
      effectiveDate: 'Vigência e Atualização',
      effectiveDateValue: '9 de dezembro de 2026',
      governingLaw: 'Lei Aplicável e Foro',
      governingLawValue: 'Brasil • Lauro de Freitas, BA',
      scope: 'Ecossistema Abrangido',
      scopeValue: 'Web • Recy App • Mobile • Web3',
      contact: 'Jurídico e Mesa Institucional',
      contactValue: 'phil@detrash.io',
    },
    highlightsTitle: 'Principais Regras em Resumo',
    highlights: [
      {
        code: '01',
        title: 'Caráter Informativo e Não Consultivo',
        desc: 'Nada em recy.life, app.recy.life ou em nosso whitepaper constitui recomendação financeira, de investimento, jurídica ou tributária, nem oferta de valores mobiliários.',
      },
      {
        code: '02',
        title: 'Responsabilidade de Autocustódia',
        desc: 'A Detrash é não-custodial. Você mantém controle e responsabilidade exclusivos sobre chaves privadas, seed phrases e transações assinadas em carteiras WDK ou Web3 externas.',
      },
      {
        code: '03',
        title: 'Tolerância Zero a Fraudes',
        desc: 'Agentes de Tratamento e Auditores devem apresentar provas autênticas e verificáveis. Relatórios adulterados ou duplicados resultam em revogação imediata e responsabilização legal.',
      },
      {
        code: '04',
        title: 'Lei Brasileira e Conformidade com Sanções',
        desc: 'Regidos pelas leis do Brasil (foro de Lauro de Freitas – BA, preservados direitos obrigatórios do consumidor) com estrita observância a sanções OFAC, ONU, UE, Reino Unido e Brasil.',
      },
    ],
    sections: [
      {
        id: 'acceptance',
        code: '01',
        title: 'Aceitação dos Termos, Escopo e Identificação da Operadora',
        paragraphs: [
          'Estes Termos de Serviço ("Termos") constituem um contrato juridicamente vinculante entre você ("Usuário" ou "você", atuando como pessoa física ou representante de pessoa jurídica) e a Manfred e Von Hauenschild Ltda., atuando sob o nome fantasia Detrash Tecnologia ("Detrash", "nós" ou "nosso").',
          'Ao acessar ou navegar em https://recy.life, consultar https://wpp.recy.life, baixar ou utilizar o Recy App (versão web em https://app.recy.life ou aplicativos móveis), criar ou conectar uma carteira Web3, emitir ou auditar relatórios de tratamento de resíduos, gerar certificados ESG, realizar staking ou bloqueio de cRECY ou interagir com nossa Mesa Institucional/OTC, você declara ter lido, compreendido e aceito integralmente estes Termos e nossa Política de Privacidade.',
          'Caso não concorde com qualquer disposição destes Termos, você deve interromper imediatamente o acesso e o uso de nossos sites, aplicativos e interfaces do protocolo.',
        ],
        controllerBox: {
          title: 'Identificação da Operadora dos Serviços',
          rows: [
            { label: 'Razão Social', value: 'Manfred e Von Hauenschild Ltda.' },
            { label: 'Nome Fantasia', value: 'Detrash Tecnologia (Detrash)' },
            { label: 'CNPJ', value: '29.341.322/0001-86' },
            {
              label: 'Endereço da Sede',
              value: 'Rua Priscila B. Dutra, 541, Buraquinho, Lauro de Freitas – BA, CEP 42709-200, Brasil',
            },
            { label: 'E-mail Jurídico e Institucional', value: 'phil@detrash.io' },
          ],
        },
      },
      {
        id: 'eligibility-sanctions',
        code: '02',
        title: 'Elegibilidade, Sanções Internacionais e Leis Locais',
        paragraphs: [
          'Para acessar ou utilizar o Recy App, as interfaces do protocolo, os módulos de certificação ESG ou os serviços institucionais, você declara e garante que:',
        ],
        bullets: [
          'Maioridade e Capacidade Civil: Possui ao menos 18 anos completos (ou atingiu a maioridade legal em sua jurisdição) e detém plena capacidade jurídica para contratar. Caso atue em nome de empresa, fundo, tesouraria, cooperativa, gerador de resíduos, operador de tratamento ou auditoria, declara possuir poderes legítimos para vincular tal organização a estes Termos.',
          'Sanções e Jurisdições Restritas: NÃO está localizado, constituído, domiciliado nem reside habitualmente em país, região ou território sujeito a embargos abrangentes ou sanções econômicas impostas pelo Office of Foreign Assets Control (OFAC — EUA), Conselho de Segurança da ONU, União Europeia (UE), Reino Unido (UK HMT) ou República Federativa do Brasil; tampouco consta em listas de pessoas/entidades sancionadas (incluindo a SDN List) ou atua em benefício de terceiros sancionados.',
          'Conformidade Local e Tributária: É integralmente responsável por verificar a legalidade de adquirir, manter, transferir, fazer staking, bloquear ou utilizar cRECY, USDC, NFTs e serviços da Rede Recy em sua jurisdição, bem como por declarar e recolher todos os tributos aplicáveis.',
        ],
      },
      {
        id: 'nature-no-advice',
        code: '03',
        title: 'Natureza da Rede Recy, do Ativo cRECY e Ausência de Aconselhamento Financeiro',
        paragraphs: [
          'A Rede Recy é um protocolo Web3 de rastreabilidade ambiental e economia circular estruturado sobre contratos inteligentes em blockchains públicas. O cRECY é o ativo digital nativo da Rede Recy, projetado com fornecimento máximo rígido de 22.000.000 cRECY e emitido exclusivamente após a verificação independente de relatórios de tratamento sustentável de resíduos. Os contratos oficiais divulgados pela Detrash incluem Ethereum Mainnet ERC-20 (0x48568467c9eD0898B006B7d24f628b78106B94A5) e Celo (0x34c11a932853ae24e845ad4b633e3cef91afe583).',
          'A Detrash desenvolve e mantém interfaces tecnológicas web e mobile que facilitam a interação dos participantes com os contratos inteligentes da Rede Recy e com os fluxos de auditoria off-chain. A Detrash NÃO é banco, instituição financeira, custodiante, corretora de valores mobiliários, consultora de investimentos, exchange ou transmissora de moeda.',
        ],
        callout: {
          tone: 'amber',
          title: 'Ausência de Aconselhamento Financeiro, de Investimento, Jurídico ou Tributário',
          body: 'Todas as informações disponibilizadas em https://recy.life, https://app.recy.life e https://wpp.recy.life — incluindo teses de alocação, mecânica de emissão, taxas estimadas de APY, faixas de preço de mercado e conteúdos ESG — possuem caráter estritamente informativo. Nada publicado pela Detrash constitui oferta pública ou solicitação de compra de valores mobiliários, recomendação de investimento ou promessa de rentabilidade. Conduza sempre sua própria diligência e consulte profissionais jurídicos, financeiros e tributários antes de alocar recursos.',
        },
      },
      {
        id: 'wallets-self-custody',
        code: '04',
        title: 'Carteiras Autocustodiais (WDK e Web3) e Segurança do Usuário',
        paragraphs: [
          'O uso dos módulos do Recy App requer uma carteira autocustodial integrada criada ou recuperada localmente via Wallet Development Kit (WDK) ou uma carteira Web3 externa (como MetaMask ou WalletConnect/Reown).',
        ],
        bullets: [
          'Controle Exclusivo das Chaves: Você é o único responsável por gerar, fazer backup, criptografar e proteger suas chaves privadas, frases-semente de recuperação (seed phrases), senhas e dispositivos. A Detrash nunca mantém custódia de seus ativos digitais e jamais tem acesso às suas chaves privadas ou frases de recuperação.',
          'Irreversibilidade e Taxas de Rede (Gas): Todas as transações em blockchain assinadas por sua carteira são definitivas e irreversíveis após confirmação on-chain. Cabe exclusivamente a você conferir endereços de destino, endereços oficiais do contrato cRECY, quantidades e taxas de gas antes de confirmar qualquer assinatura.',
          'Impossibilidade de Recuperação: A Detrash não pode redefinir senhas de carteiras, recuperar seed phrases perdidas, estornar transferências enviadas incorretamente ou ressarcir ativos perdidos em razão de erro do usuário, comprometimento do dispositivo, malware ou ataques de phishing.',
        ],
      },
      {
        id: 'ecosystem-roles',
        code: '05',
        title: 'Perfis do Ecossistema, Relatórios de Resíduos e Auditoria Independente',
        paragraphs: [
          'O Recy App disponibiliza perfis operacionais distintos com permissões específicas. Ao atuar em qualquer perfil, você assume as responsabilidades e deveres de integridade abaixo:',
        ],
        table: {
          headers: ['Perfil no Ecossistema', 'Permissões Principais', 'Obrigações Obrigatórias do Usuário'],
          rows: [
            [
              'Gerador de Resíduos',
              'Acompanhar lotes validados vinculados à sua carteira, consultar evidências, resgatar recompensas elegíveis em cRECY e emitir Certificados de Rastreabilidade.',
              'Informar dados corretos de carteira, verificar a autenticidade dos lotes antes de emitir certificados ESG e abster-se de declarações ambientais enganosas.',
            ],
            [
              'Agente de Tratamento',
              'Emitir Novos Relatórios Recy registrando peso pós-tratamento (kg), material, método, produto gerado, destino do excedente e evidências documentais (PNG, JPG, PDF).',
              'Executar tratamento físico sustentável real; enviar tickets de pesagem, MTRs e notas fiscais autênticos e íntegros; nunca duplicar, fracionar fraudulentamente ou contabilizar em duplicidade lotes na Rede Recy ou em outros programas de créditos.',
            ],
            [
              'Auditor Independente',
              'Conferir relatórios enviados frente às evidências físicas no Dashboard de Validação, aprovar ou contestar lotes on-chain e consultar Certificados de Rastreabilidade por ID.',
              'Atuar com diligência técnica, imparcialidade e boa-fé; declarar e evitar conflitos de interesse; não praticar conluio com Geradores ou Agentes; preservar o sigilo das evidências documentais off-chain.',
            ],
            [
              'Usuário Institucional / Tesouraria',
              'Realizar staking de cRECY, efetuar bloqueio de 24 meses (NFT de Impacto), consolidar carteiras multi-chain, acionar On-Ramp fiduciário terceiro ou contatar a Mesa OTC.',
              'Manter autorização societária válida, cumprir eventuais etapas de KYB/AML exigidas em operações OTC ou de on-ramp e conduzir diligência própria de investimento e conformidade ESG.',
            ],
          ],
        },
        callout: {
          tone: 'emerald',
          title: 'Antifraude, Período de Revisão e Governança de Perfis',
          body: 'A Rede Recy prevê uma janela de revisão pós-auditoria antes da liberação das recompensas em tokens. A Detrash e a governança do protocolo reservam-se o direito de contestar lotes suspeitos, suspender ou revogar perfis de Gerador, Agente de Tratamento ou Auditor e adotar medidas cíveis e criminais cabíveis em caso de documentação falsificada, greenwashing, dupla contagem ou conluio.',
        },
      },
      {
        id: 'certificates-nfts',
        code: '06',
        title: 'Certificados de Rastreabilidade ESG e NFTs de Investimento de Impacto',
        paragraphs: [
          'Organizações e participantes podem emitir duas modalidades distintas de certificados on-chain por meio do Recy App:',
        ],
        bullets: [
          'Certificados de Rastreabilidade de Resíduos: Consolidam relatórios validados em janelas Trimestrais (90 dias), Semestrais (6 meses) ou Anuais (12 meses), com preço de referência transparente por kg pagável em USDC ou tokens suportados. Valores pagos na emissão on-chain não são reembolsáveis após confirmação em blockchain, salvo exigência legal obrigatória ou falha técnica comprovada na emissão.',
          'Certificado de Investimento de Impacto (NFT — Bloqueio de 24 Meses): Permite bloquear determinada quantidade de cRECY em contrato inteligente não-custodial por 24 meses, emitindo Certificado NFT intransferível com o nome da empresa ou beneficiário ("Parceiro do Mundo Limpo"). Você reconhece expressamente que (i) os cRECY bloqueados permanecem tecnicamente indisponíveis até o vencimento no contrato inteligente; (ii) o nome do beneficiário gravado no NFT torna-se publicamente visível na blockchain; e (iii) você deve deter legitimidade para utilizar qualquer razão social ou marca informada.',
          'Aviso de Conformidade Regulatória ESG: Os certificados fornecem comprovação criptográfica de registros auditados na Rede Recy, porém a Detrash não garante que cada certificado atenda automaticamente a regimes específicos de logística reversa, créditos tributários ou reportes ESG obrigatórios em todas as jurisdições. Cada organização deve confirmar a aceitação regulatória junto à sua assessoria jurídica e ambiental.',
        ],
      },
      {
        id: 'staking-yields',
        code: '07',
        title: 'Staking de cRECY, Rendimentos e Parâmetros do Protocolo',
        paragraphs: [
          'O Recy App oferece interface para contratos inteligentes não-custodiais de staking de cRECY voltados a incentivar liquidez e retenção de longo prazo (atualmente estruturados em APY base líquido acumulado continuamente somado a bônus trimestrais por marcos de 90 dias, sustentados por receitas de certificados do protocolo, sem slashing e com retirada livre do principal).',
          'Você compreende e concorda expressamente que:',
        ],
        bullets: [
          'Rendimentos Variáveis e Não Garantidos: Os percentuais de APY exibidos (como 15,0% APY base + 7,0% de bônus anualizado / até 22,0% APY total) refletem parâmetros atuais do protocolo e NÃO configuram renda fixa, depósito garantido ou rendimento bancário. As taxas efetivas dependem da liquidez da reserva de recompensas on-chain, do fluxo real de receitas de certificados, do volume total em staking e de eventuais ajustes de governança.',
          'Execução por Contrato Inteligente: Operações de depósito (stake), retirada (unstake), apuração de marcos e resgate de rendimentos são executadas diretamente por contratos inteligentes. A retirada antes do término de um ciclo de 90 dias acarreta a perda do bônus não consolidado daquele marco, conforme as regras do contrato.',
          'Atualizações de Parâmetros: A Detrash ou a governança do protocolo podem ajustar prospectivamente parâmetros de staking, tokens suportados ou tarifas para preservar a sustentabilidade do ecossistema.',
        ],
      },
      {
        id: 'treasury-onramp-otc',
        code: '08',
        title: 'Tesouraria Multi-Chain, On-Ramp Fiduciário e Mesa OTC',
        paragraphs: [
          'O módulo de Tesouraria Institucional permite visualizar saldos públicos em modo leitura nas redes Celo, Ethereum, Arbitrum, Base, Polygon e Bitcoin junto a cotações de mercado (como pools Uniswap na Celo). Valores consolidados, variações históricas (3M / 6M / 12M) e conversões fiduciárias (BRL / USD) são estimativas informativas baseadas em nós RPC e feeds externos, sujeitas a latência ou divergências, não substituindo demonstrações contábeis auditadas.',
          'On-Ramp Fiduciário Automático (Fiat → USDC → cRECY): Ao optar pela compra via cartão, PIX ou transferência bancária por meio de provedores terceiros integrados no Recy App (como Reown AppKit e parceiros licenciados de on-ramp), você contrata diretamente com esses provedores regulados. A Detrash não participa do processamento de pagamentos fiduciários, validação KYC/AML, estornos ou liquidação bancária, e não se responsabiliza por slippage no auto-swap, variação cambial, tarifas de terceiros ou recusas de pagamento.',
          'Mesa OTC e Alocações Institucionais: Operações institucionais ou corporativas diretas via Mesa OTC (phil@detrash.io ou adriano@detrash.io) são regidas por contratos bilaterais próprios, diligência KYB/AML e cronogramas específicos de liquidação, que prevalecem sobre eventuais disposições gerais conflitantes destes Termos.',
        ],
      },
      {
        id: 'risks',
        code: '09',
        title: 'Riscos de Ativos Digitais, Contratos Inteligentes e Mercado',
        paragraphs: [
          'Ao interagir com o cRECY, o Recy App ou qualquer interface do protocolo Web3, você reconhece e assume voluntariamente riscos tecnológicos, financeiros e regulatórios relevantes, incluindo:',
        ],
        bullets: [
          'Estágio Inicial e Adoção: O protocolo Rede Recy e o ativo cRECY encontram-se em fase contínua de evolução e adoção; o desempenho do ecossistema depende do crescimento sustentado do volume auditado de resíduos e da participação da rede.',
          'Liquidez Limitada e Volatilidade: A liquidez do cRECY em mercados secundários é atualmente limitada. Preços de ativos digitais podem sofrer oscilações severas em curtos intervalos, podendo resultar na perda parcial ou integral do capital alocado.',
          'Riscos Técnicos e de Blockchain: Mesmo submetidos a auditorias e testes, contratos inteligentes, pontes, provedores RPC, pools descentralizados e redes Layer-1/Layer-2 (Ethereum, Celo etc.) estão sujeitos a falhas não detectadas, ataques, congestionamentos, elevação de taxas de gas ou bifurcações (forks).',
          'Incerteza Regulatória: A regulamentação aplicável a criptoativos, staking, NFTs e ativos ambientais tokenizados evolui rapidamente em âmbito global, podendo restringir ou impactar a utilidade, negociação ou valor do cRECY.',
          'Ausência de Garantia Governamental: Ativos digitais mantidos em carteiras autocustodiais ou em contratos inteligentes NÃO contam com cobertura do Fundo Garantidor de Créditos (FGC), FDIC ou mecanismos governamentais similares.',
        ],
      },
      {
        id: 'prohibited-conduct',
        code: '10',
        title: 'Condutas Proibidas e Uso Aceitável',
        paragraphs: [
          'Você concorda em utilizar nossos sites, aplicativos, contratos inteligentes e marcas de forma lícita e ética. É expressamente proibido:',
        ],
        bullets: [
          'Enviar relatórios de tratamento de resíduos, tickets de pesagem, MTRs ou notas fiscais falsos, adulterados ou duplicados, ou reivindicar o mesmo lote físico em duplicidade em múltiplos sistemas de certificação ou créditos;',
          'Utilizar a Rede Recy ou o cRECY para lavagem de dinheiro, financiamento ao terrorismo, evasão de sanções, sonegação fiscal, corrupção ou qualquer prática ilícita;',
          'Tentar explorar vulnerabilidades, invadir, realizar ataques de negação de serviço (DDoS), testar segurança sem autorização prévia ou interferir na operação de nossos sites, APIs, infraestrutura RPC ou contratos inteligentes;',
          'Praticar wash trading, spoofing ou manipulação artificial de mercado em pools de liquidez de cRECY;',
          'Realizar raspagem abusiva de dados (scraping), engenharia reversa de código proprietário off-chain ou burlar controles de autenticação e permissões de perfil;',
          'Passar-se pela Detrash, pela Rede Recy, por um Auditor Independente ou por terceiros, ou criar tokens/sites fraudulentos induzindo usuários a erro sobre os contratos oficiais do cRECY.',
        ],
      },
      {
        id: 'mobile-app-stores',
        code: '11',
        title: 'Licença de Aplicativo Móvel e Termos das Lojas (Apple e Google)',
        paragraphs: [
          'Observado o cumprimento destes Termos, a Detrash concede a você uma licença limitada, revogável, não exclusiva, intransferível e não sublicenciável para baixar, instalar e executar o Recy App em dispositivos móveis compatíveis sob sua posse ou controle, exclusivamente para uso legítimo na Rede Recy.',
          'Ao baixar ou utilizar o Recy App por meio da Apple App Store ou da Google Play Store, aplicam-se também as condições abaixo:',
        ],
        bullets: [
          'Lojas Não São Partes do Contrato: Estes Termos são celebrados exclusivamente entre você e a Detrash (Manfred e Von Hauenschild Ltda.), e NÃO com a Apple Inc. ("Apple") ou a Google LLC ("Google"). A Detrash — e não a Apple ou o Google — é a única responsável pelo Recy App, seu conteúdo, manutenção, suporte, garantias (na medida não excluída) e atendimento a reclamações de usuários ou terceiros relacionadas ao aplicativo.',
          'Regras das Plataformas: O uso do aplicativo iOS sujeita-se aos Termos e Condições dos Serviços de Mídia da Apple, e o uso do aplicativo Android sujeita-se aos Termos de Serviço do Google Play.',
          'Terceiro Beneficiário (Apple): A Apple e suas subsidiárias são terceiros beneficiários destes Termos quanto à distribuição iOS e, mediante sua aceitação, a Apple detém o direito de exigir o cumprimento destes Termos na qualidade de terceiro beneficiário.',
          'Atualizações e Compatibilidade: A Detrash pode disponibilizar atualizações periódicas de segurança, funcionalidade ou conformidade; a não instalação de versões obrigatórias pode restringir o funcionamento ou a compatibilidade com contratos inteligentes atualizados.',
        ],
      },
      {
        id: 'ip-user-content',
        code: '12',
        title: 'Propriedade Intelectual e Licença de Conteúdo de Auditoria',
        paragraphs: [
          'Todos os direitos de propriedade intelectual relativos às marcas Detrash, Detrash Tecnologia, Rede Recy, Recy App e cRECY, bem como logotipos, identidade visual, textos institucionais, interfaces gráficas e código proprietário off-chain pertencem ou são licenciados à Manfred e Von Hauenschild Ltda. Nenhuma cláusula destes Termos transfere a você a titularidade da propriedade intelectual da Detrash. Contratos inteligentes open-source e bibliotecas de terceiros permanecem sujeitos às suas respectivas licenças de código aberto.',
          'Conteúdo Enviado pelo Usuário e Evidências Documentais: Você mantém a titularidade sobre evidências documentais (tickets de pesagem, MTRs, notas fiscais), imagens e dados corporativos enviados no Recy App. Ao submetê-los, declara possuir plena autorização legal para fazê-lo e concede à Detrash e aos Auditores Independentes designados uma licença mundial, não exclusiva e gratuita para hospedar, criptografar, reproduzir, inspecionar, validar e arquivar tais conteúdos estritamente para operação da Rede Recy, auditoria de lotes, emissão de certificados ESG, prevenção a fraudes e cumprimento de obrigações legais.',
        ],
      },
      {
        id: 'disclaimers-liability',
        code: '13',
        title: 'Isenções de Garantia, Limitação de Responsabilidade e Indenização',
        paragraphs: [
          'Isenção de Garantias: NA MÁXIMA EXTENSÃO PERMITIDA PELA LEGISLAÇÃO APLICÁVEL, OS SITES RECY.LIFE, O RECY APP, OS APLICATIVOS MÓVEIS E TODAS AS INTERFACES DO PROTOCOLO SÃO FORNECIDOS "NO ESTADO EM QUE SE ENCONTRAM" ("AS IS") E "CONFORME DISPONIBILIDADE" ("AS AVAILABLE"), SEM GARANTIAS EXPRESSAS, IMPLÍCITAS OU LEGAIS DE COMERCIABILIDADE, ADEQUAÇÃO A FINALIDADE ESPECÍFICA, DISPONIBILIDADE ININTERRUPTA OU AUSÊNCIA DE ERROS.',
          'Limitação de Responsabilidade: NA MÁXIMA EXTENSÃO PERMITIDA EM LEI (SEM EXCLUIR RESPONSABILIDADES LEGALMENTE INDISPONÍVEIS NO DIREITO BRASILEIRO, COMO DOLO OU NORMAS IMPERATIVAS DE PROTEÇÃO AO CONSUMIDOR), NEM A DETRASH NEM SEUS SÓCIOS, ADMINISTRADORES, COLABORADORES, AUDITORES OU AFILIADAS SERÃO RESPONSÁVEIS POR DANOS INDIRETOS, INCIDENTAIS, ESPECIAIS, CONSEQUENCIAIS OU PUNITIVOS — INCLUINDO PERDA DE ATIVOS DIGITAIS, LUCROS CESSANTES, PERDA DE DADOS, VARIAÇÃO DE APY, SLIPPAGE EM SWAPS, PERDA DE CHAVES PRIVADAS, FALHAS DE PROVEDORES TERCEIROS DE ON-RAMP OU INDISPONIBILIDADE DE REDES BLOCKCHAIN.',
          'Ressalvadas as hipóteses em que a lei veda limitação, a responsabilidade civil direta agregada da Detrash decorrente ou relacionada a estes Termos ou ao uso de nossas interfaces ficará limitada ao maior valor entre: (a) o total de tarifas diretas efetivamente pagas por você à Detrash nos doze (12) meses imediatamente anteriores ao fato gerador, ou (b) R$ 500,00 (quinhentos reais).',
          'Indenização: Você concorda em defender, indenizar e manter indene a Manfred e Von Hauenschild Ltda. (Detrash Tecnologia) e seus sócios, administradores, colaboradores e representantes contra quaisquer reclamações de terceiros, multas regulatórias, perdas, danos e honorários advocatícios razoáveis decorrentes de: (i) violação destes Termos; (ii) submissão de relatórios ou evidências ambientais falsos, inexatos ou duplicados; (iii) descumprimento de leis, sanções ou direitos de terceiros; ou (iv) uso indevido de Certificados de Rastreabilidade ou de Investimento de Impacto.',
        ],
      },
      {
        id: 'termination-changes',
        code: '14',
        title: 'Suspensão, Encerramento, Alterações e Disposições Gerais',
        paragraphs: [
          'Suspensão e Encerramento: Você pode deixar de utilizar nossos sites e desinstalar o Recy App a qualquer momento. A Detrash poderá suspender, restringir ou encerrar seu acesso às interfaces off-chain ou revogar perfis operacionais (Gerador, Agente de Tratamento, Auditor) de imediato caso haja fundada suspeita de fraude, adulteração de provas ambientais, violação de sanções, abuso técnico ou descumprimento grave destes Termos. Pela natureza descentralizada das blockchains públicas, o encerramento do acesso off-chain não impede seu controle direto on-chain sobre ativos mantidos em sua carteira autocustodial.',
          'Alterações destes Termos: Podemos atualizar estes Termos periodicamente para refletir evoluções do protocolo, novos módulos do Recy App ou mudanças legais. A versão atualizada será publicada em https://recy.life/terms-of-service com nova data de vigência, com aviso em destaque no site ou no Recy App em caso de mudanças relevantes. A continuidade de uso após a entrada em vigor implica concordância com os Termos revisados.',
          'Disposições Gerais: Caso qualquer cláusula seja declarada nula ou inexequível, as demais permanecerão em pleno vigor (independência das cláusulas). A tolerância da Detrash quanto a eventual descumprimento não implica renúncia de direitos. A Detrash não responde por falhas ou atrasos decorrentes de caso fortuito ou força maior (incluindo paralisações de redes blockchain, indisponibilidade de nuvem/internet, desastres naturais ou atos governamentais). Estes Termos são disponibilizados em inglês e português brasileiro; para controvérsias regidas pela lei brasileira e apreciadas no Brasil, prevalece a versão em português em caso de divergência interpretativa.',
        ],
      },
      {
        id: 'governing-law-contact',
        code: '15',
        title: 'Lei Aplicável, Foro e Contato Jurídico',
        paragraphs: [
          'Lei Aplicável: Estes Termos e qualquer disputa ou reclamação deles decorrente serão regidos e interpretados exclusivamente segundo as leis da República Federativa do Brasil, sem aplicação de normas de conflito de leis.',
          'Foro e Preservação dos Direitos do Consumidor: Fica eleito o foro da Comarca de Lauro de Freitas, Estado da Bahia, Brasil, como competente para dirimir quaisquer litígios decorrentes destes Termos — ressalvando-se expressamente o foro legal obrigatório de domicílio do consumidor sempre que aplicável o Código de Defesa do Consumidor brasileiro (Lei nº 8.078/1990) ou outras normas imperativas de proteção ao consumidor em sua jurisdição.',
          'Antes de instaurar demanda judicial, recomendamos que usuários e contrapartes institucionais entrem em contato de boa-fé com nossa equipe jurídica em phil@detrash.io para buscar composição amigável no prazo de 30 dias.',
        ],
        contactCard: {
          title: 'Canal Oficial Jurídico e de Conformidade',
          entity: 'Manfred e Von Hauenschild Ltda. (Detrash Tecnologia)',
          cnpjLabel: 'CNPJ',
          cnpjValue: '29.341.322/0001-86',
          addressLabel: 'Endereço da Sede',
          addressValue: 'Rua Priscila B. Dutra, 541, Buraquinho, Lauro de Freitas – BA, CEP 42709-200, Brasil',
          legalEmailLabel: 'Jurídico, Conformidade e Mesa OTC',
          legalEmailValue: 'phil@detrash.io',
          corporateEmailLabel: 'Soluções Corporativas e Imprensa',
          corporateEmailValue: 'adriano@detrash.io',
          privacyNoteLabel: 'Política Relacionada',
          privacyLinkLabel: 'Consultar Política de Privacidade da Detrash (/privacy-policy)',
        },
      },
    ],
    footer: {
      notice:
        'cRECY é um ativo digital associado à atividade ambiental verificável. Ativos digitais envolvem riscos significativos, incluindo potencial perda de capital. Estes Termos regem o uso das plataformas da Detrash e da Rede Recy.',
      backHome: 'Voltar para recy.life',
      privacyPolicy: 'Política de Privacidade',
      recyApp: 'Acessar Recy App',
      whitepaper: 'Ler Whitepaper',
      copyright: '© 2026 Detrash — Manfred e Von Hauenschild Ltda. (CNPJ 29.341.322/0001-86)',
    },
  },
};
