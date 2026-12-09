// ============================================================================
// DETRASH / RECY NETWORK — PRIVACY POLICY CONTENT (EN & PT-BR)
// Data Controller: Manfred e Von Hauenschild Ltda. (Detrash Tecnologia)
// ============================================================================

export const ENTITY_INFO = {
  legalName: 'Manfred e Von Hauenschild Ltda.',
  tradeName: 'Detrash Tecnologia',
  brandName: 'Detrash',
  cnpj: '29.341.322/0001-86',
  addressEn: 'Rua Priscila B. Dutra, 541, Buraquinho, Lauro de Freitas – BA, CEP 42709-200, Brazil',
  addressPt: 'Rua Priscila B. Dutra, 541, Buraquinho, Lauro de Freitas – BA, CEP 42709-200, Brasil',
  dpoName: 'Philipp Teles',
  dpoEmail: 'phil@detrash.io',
  corporateEmail: 'adriano@detrash.io',
  canonicalUrl: 'https://recy.life/privacy-policy',
  siteUrl: 'https://recy.life',
  appUrl: 'https://app.recy.life/',
  effectiveDateIso: '2026-12-09',
  version: '2.0',
};

export const privacyPolicyContent = {
  en: {
    pageTitle: 'Privacy Policy — Detrash & Recy Network (cRECY)',
    metaDescription:
      'Official Privacy Policy of Detrash (Manfred e Von Hauenschild Ltda.) governing recy.life, Recy App (app.recy.life), mobile applications, Web3 interfaces, and institutional services under LGPD, GDPR, and CCPA/CPRA.',
    backHome: 'Back to recy.life',
    printPdf: 'Print / Save PDF',
    openApp: 'Recy App',
    tocTitle: 'Contents',
    mobileTocToggle: 'Jump to section',
    quickLinksTitle: 'Quick Actions',
    quickDeletionLink: 'Request Data Deletion',
    quickContactLink: 'Contact DPO',
    heroTag: 'LEGAL & COMPLIANCE',
    heroTitle: 'Privacy Policy',
    heroSubtitle:
      'How Detrash (Manfred e Von Hauenschild Ltda.) collects, uses, protects, and respects personal data across recy.life, the Recy App, mobile applications, Web3 protocol interfaces, and institutional services.',
    metaLabels: {
      effectiveDate: 'Effective & Last Updated',
      effectiveDateValue: 'December 9, 2026',
      frameworks: 'Regulatory Alignment',
      frameworksValue: 'LGPD • GDPR • CCPA/CPRA',
      scope: 'Covered Ecosystem',
      scopeValue: 'Web • Recy App • Mobile • Web3',
      dpo: 'Data Protection Officer',
      dpoValue: 'Philipp Teles (phil@detrash.io)',
    },
    highlightsTitle: 'Privacy Commitments at a Glance',
    highlights: [
      {
        code: '01',
        title: 'No Sale of Personal Data',
        desc: 'We never sell, rent, or trade your personal data, and recy.life uses zero third-party advertising trackers or cross-site marketing pixels.',
      },
      {
        code: '02',
        title: 'Self-Custody Architecture',
        desc: 'When using WDK or external Web3 wallets, Detrash never accesses, collects, transmits, or stores your private keys or seed phrases.',
      },
      {
        code: '03',
        title: 'On-Chain Transparency',
        desc: 'Public blockchain records are immutable by design, while sensitive documentary audit proofs (MTR, invoices, weighing tickets) are transmitted and stored off-chain with restricted access.',
      },
      {
        code: '04',
        title: 'Global Rights & Data Deletion',
        desc: 'Full support for LGPD, GDPR, CCPA/CPRA rights and App Store / Google Play data deletion requests via our DPO at phil@detrash.io.',
      },
    ],
    sections: [
      {
        id: 'overview',
        code: '01',
        title: 'Introduction, Scope & Data Controller',
        paragraphs: [
          'This Privacy Policy explains how Manfred e Von Hauenschild Ltda., operating under the trade name Detrash Tecnologia ("Detrash", "we", "our", or "us"), processes personal information when you visit our websites, use the Recy App web or mobile applications, interact with the Recy Network protocol and cRECY digital asset interfaces, or communicate with our team.',
          'For purposes of the Brazilian General Data Protection Law (Lei Geral de Proteção de Dados Pessoais — LGPD, Law No. 13.709/2018), the European Union General Data Protection Regulation (GDPR), the UK GDPR, and the California Consumer Privacy Act as amended by the California Privacy Rights Act (CCPA/CPRA), Detrash acts as the Data Controller for the off-chain personal data we determine the purposes and means of processing.',
        ],
        bulletsTitle: 'This Privacy Policy applies to:',
        bullets: [
          'Our institutional website at https://recy.life and documentation portals (including https://wpp.recy.life);',
          'The Recy App web platform at https://app.recy.life and any associated iOS, Android, or Progressive Web App (PWA) distributions;',
          'Recy Network ecosystem modules, including Waste Treatment Reporting, Independent Auditor Validation, ESG Waste Traceability Certificates, cRECY Staking, Impact Investment NFT Certificates, and Institutional Treasury & Automated On-Ramp interfaces;',
          'Direct communications with Detrash, including institutional inquiries, prospectus requests, Over-the-Counter (OTC) desk conversations, corporate ESG partnerships, press/media inquiries, and technical support.',
        ],
        controllerBox: {
          title: 'Data Controller Identification',
          rows: [
            { label: 'Legal Entity (Razão Social)', value: 'Manfred e Von Hauenschild Ltda.' },
            { label: 'Trade Name (Nome Fantasia)', value: 'Detrash Tecnologia (Detrash)' },
            { label: 'Brazilian Tax ID (CNPJ)', value: '29.341.322/0001-86' },
            {
              label: 'Registered Headquarters',
              value: 'Rua Priscila B. Dutra, 541, Buraquinho, Lauro de Freitas – BA, CEP 42709-200, Brazil',
            },
            { label: 'Data Protection Officer (DPO)', value: 'Philipp Teles — phil@detrash.io' },
          ],
        },
      },
      {
        id: 'data-collected',
        code: '02',
        title: 'Information We Collect & Process',
        paragraphs: [
          'We adhere to the principle of data minimization: we collect only the information strictly necessary to deliver, secure, audit, and improve the Recy Network ecosystem and fulfill legal obligations. Depending on how you interact with Detrash, we may process the following categories of information:',
        ],
        table: {
          headers: ['Category', 'Examples of Data', 'Source & Context'],
          rows: [
            [
              'Institutional, OTC & Direct Communications',
              'Name, work email address, organization name, job title, message contents, and due diligence/KYB documentation voluntarily provided.',
              'Directly from you when emailing phil@detrash.io or adriano@detrash.io, requesting a prospectus, or onboarding as an institutional/corporate partner.',
            ],
            [
              'Waste Reports & Documentary Audit Evidence (Recy App)',
              'Generator and Treatment Agent public wallet addresses, post-treatment weight (kg), material type, treatment method, output product, excess disposal destination, and uploaded proofs (PNG, JPG, PDF) such as weighing tickets, Waste Transport Manifests (MTR), and invoices — which may incidentally include company details, CNPJ/tax IDs, signatures, facility addresses, or vehicle/driver identifiers.',
              'Submitted by Waste Treatment Agents and reviewed by Independent Auditors inside the Recy App.',
            ],
            [
              'ESG Traceability & Impact Certificates',
              'Beneficiary or corporate name inscribed on Impact Investment Certificate NFTs, certification period (Quarterly, Semiannual, Annual), consolidated weight metrics, and payment transaction hashes.',
              'Provided directly by organizations issuing Traceability Certificates or 24-month Impact Investment Locks.',
            ],
            [
              'Public Blockchain & Multi-Chain Treasury Data',
              'Public wallet addresses (EVM 0x... and Bitcoin bc1...), token balances, staking positions, certificate IDs, smart contract events, and transaction hashes across Celo, Ethereum, Arbitrum, Base, Polygon, and Bitcoin.',
              'Publicly available on decentralized blockchain ledgers and/or wallet addresses you voluntarily connect or register in the Treasury Dashboard.',
            ],
            [
              'Technical, Device & Diagnostic Metadata',
              'IP address, browser type, operating system, device model, app version, request timestamps, language/currency/theme preferences (e.g., EN/PT-BR, USD/BRL), and anonymized crash/error diagnostics.',
              'Automatically generated when accessing recy.life, app.recy.life, or mobile apps to ensure security, uptime, and responsive display.',
            ],
            [
              'Fiat On-Ramp & Payment Transactions (Third-Party)',
              'Fiat purchase amount, target wallet address, and order settlement status. Sensitive payment credentials (card numbers, PIX/bank details) and mandatory KYC/AML identity documents are collected directly by regulated on-ramp partners.',
              'Processed by integrated third-party infrastructure providers (such as Reown AppKit and licensed payment/on-ramp providers) when you initiate Fiat → USDC → cRECY purchases.',
            ],
          ],
        },
        callout: {
          tone: 'emerald',
          title: 'Strict Non-Custodial Wallet Guarantee (WDK & Web3 Wallets)',
          body: 'Whether you create or recover an integrated self-custodial wallet via the Wallet Development Kit (WDK) in Recy App or connect an external wallet (such as MetaMask or WalletConnect/Reown), Detrash NEVER has access to, collects, transmits, or stores your private keys, secret recovery phrases (seed phrases), or local wallet passphrases. Your cryptographic keys remain encrypted solely on your device under your exclusive control.',
        },
      },
      {
        id: 'mobile-permissions',
        code: '03',
        title: 'Mobile App Permissions & App Store Disclosures',
        paragraphs: [
          'For users accessing the Recy App via mobile applications (Google Play / Apple App Store) or mobile web browsers, Detrash requests device permissions strictly on a just-in-time basis when you initiate a specific feature:',
        ],
        table: {
          headers: ['Device Permission', 'Purpose', 'Collection & Retention'],
          rows: [
            [
              'Camera',
              'Capture photos of physical waste treatment evidence (weighing tickets, MTRs, invoices) or scan QR codes (wallet addresses and WalletConnect pairing URIs).',
              'Accessed only while you actively use the capture/scan feature. Never runs in the background. Images are uploaded only when you explicitly confirm report submission.',
            ],
            [
              'Photos, Media & File Storage',
              'Select existing PNG, JPG, or PDF documentary proofs from your device for waste report auditing, or save exported ESG certificates/receipts.',
              'Only the specific files you manually pick are read and transmitted. Detrash does not scan or index your photo library or filesystem.',
            ],
            [
              'Local Device Storage & Secure Keychain',
              'Store encrypted self-custodial WDK wallet state, interface theme, language (EN/PT-BR), and display currency (BRL/USD) locally on your device.',
              'Remains strictly on your device; cleared when you log out/reset the wallet or uninstall the application.',
            ],
            [
              'Network / Internet Access',
              'Connect to blockchain RPC nodes, synchronize portfolio/audit status, load pricing data, and submit encrypted evidence.',
              'Standard TLS/HTTPS encrypted communications only.',
            ],
          ],
        },
        bulletsTitle: 'Permissions and Sensitive Data We Do NOT Collect:',
        bullets: [
          'No background GPS or continuous precise geolocation tracking;',
          'No access to your device contacts, call logs, SMS messages, or microphone recordings;',
          'No collection or transmission of biometric templates (if you enable Face ID, Touch ID, or Android Biometric unlock, authentication is executed locally by your operating system secure enclave);',
          'No third-party advertising SDKs, IDFA / Google Advertising ID tracking, or cross-app behavioral tracking (Apple App Tracking Transparency tracking is not performed).',
        ],
      },
      {
        id: 'purposes-legal-bases',
        code: '04',
        title: 'How We Use Information & Legal Bases (LGPD & GDPR)',
        paragraphs: [
          'We process personal data only when supported by a valid legal basis under Article 7 of the LGPD and Article 6(1) of the GDPR. Below is how each processing purpose maps to its applicable legal basis:',
        ],
        table: {
          headers: ['Processing Purpose', 'LGPD Legal Basis', 'GDPR Legal Basis'],
          rows: [
            [
              'Delivering Recy App functionality: wallet session state, waste report origination, auditor review workflows, Traceability & Impact NFT issuance, staking telemetry, and multi-chain treasury dashboards.',
              'Execution of contract or preliminary procedures (Art. 7, V).',
              'Performance of a contract (Art. 6(1)(b)).',
            ],
            [
              'Environmental auditing integrity, anti-fraud / anti-greenwashing verification, network security, DDoS mitigation, and platform reliability.',
              'Legitimate interest of the controller or third parties (Art. 7, IX) and fraud prevention/security.',
              'Legitimate interests (Art. 6(1)(f)), balanced against your fundamental rights.',
            ],
            [
              'Responding to institutional, OTC desk, corporate ESG, media, and customer support inquiries sent to our team.',
              'Preliminary contractual procedures (Art. 7, V) and Legitimate interest (Art. 7, IX).',
              'Pre-contractual steps (Art. 6(1)(b)) and Legitimate interests (Art. 6(1)(f)).',
            ],
            [
              'Compliance with environmental traceability, tax, accounting, anti-money laundering (AML), court orders, and regulatory obligations.',
              'Compliance with legal or regulatory obligation (Art. 7, II) and regular exercise of rights (Art. 7, VI).',
              'Compliance with a legal obligation (Art. 6(1)(c)).',
            ],
            [
              'Accessing optional device permissions (camera, media picker) or sending optional institutional updates when requested.',
              'Consent of the data subject (Art. 7, I), revocable at any time.',
              'Consent (Art. 6(1)(a)), withdrawable at any time.',
            ],
          ],
        },
      },
      {
        id: 'blockchain-immutability',
        code: '05',
        title: 'Public Blockchain Transparency & Immutability',
        paragraphs: [
          'The Recy Network operates on public, decentralized blockchain protocols — including Ethereum Mainnet (official cRECY ERC-20 contract: 0x48568467c9eD0898B006B7d24f628b78106B94A5) and Celo (0x34c11a932853ae24e845ad4b633e3cef91afe583), as well as read-only multi-chain treasury syncing across Arbitrum, Base, Polygon, and Bitcoin.',
          'By cryptographic design, data written to a public blockchain — such as public wallet addresses, smart contract interactions, audited waste batch weights, material classifications, verification timestamps, and any corporate or beneficiary name you choose to inscribe on an Impact Investment Certificate NFT — is permanently recorded across a global network of independent nodes and publicly inspectable via block explorers (such as Etherscan or Celoscan).',
        ],
        callout: {
          tone: 'amber',
          title: 'Important Notice Regarding Erasure of On-Chain Data',
          body: 'Neither Detrash nor any central administrator can alter, conceal, or erase data once confirmed on a public blockchain. Before submitting on-chain transactions or inscribing a beneficiary name onto an ESG or Impact Investment NFT, please avoid entering sensitive personal details (such as personal home addresses, government ID numbers, or private contact information) in public blockchain fields.',
        },
      },
      {
        id: 'cookies-tracking',
        code: '06',
        title: 'Cookies, Local Storage & Tracking Technologies',
        paragraphs: [
          'We design our websites and applications with privacy-by-default. On https://recy.life, we do NOT deploy third-party advertising cookies, behavioral profiling trackers, social media retargeting pixels, or commercial data brokers.',
          'We use strictly necessary browser storage mechanisms (such as localStorage or essential session storage) solely to remember your functional preferences — including language choice (EN / PT-BR), visual theme, display currency (USD / BRL), and active self-custodial or Web3 wallet connection state within the Recy App.',
          'When your browser loads https://recy.life or https://app.recy.life, standard network requests to essential infrastructure services — including our web hosting/CDN provider, Google Fonts (for web typography), blockchain RPC nodes, and market price feeds (such as Uniswap pools on Celo) — naturally transmit basic technical headers (such as IP address and User-Agent) required by internet protocols to deliver content. We recognize Global Privacy Control (GPC) browser signals and do not sell or share personal information for cross-context behavioral advertising.',
        ],
      },
      {
        id: 'sharing-third-parties',
        code: '07',
        title: 'How We Share Information & Third-Party Service Providers',
        paragraphs: [
          'Detrash does NOT sell, lease, or rent personal data to third parties, nor do we share personal data for cross-context behavioral advertising. We disclose personal information strictly to the extent necessary under the following circumstances:',
        ],
        bullets: [
          'Independent Auditors & Report Counterparties: Documentary proofs (weighing tickets, MTRs, invoices) uploaded inside Recy App are shared with authorized Independent Auditors and the corresponding Waste Generator / Treatment Agent counterparties solely to verify sustainable waste treatment and issue audit attestations.',
          'Regulated Fiat On-Ramp & Wallet Infrastructure Partners: When you voluntarily choose to purchase USDC and auto-convert to cRECY via credit/debit card, PIX, or bank transfer through integrated providers (such as Reown AppKit and licensed on-ramp partners), you interact directly with those partners under their respective privacy policies and KYC/AML frameworks.',
          'Infrastructure, Cloud & RPC Service Providers: Hosting and CDN providers, encrypted document storage services, email service providers, and blockchain RPC node providers that process technical data solely on our behalf under confidentiality and data-protection obligations.',
          'Legal, Regulatory & Compliance Authorities: Courts, law enforcement, tax or environmental agencies, or data protection authorities (such as Brazil’s ANPD) when strictly required by law, valid legal process, or to defend legal claims and prevent fraud.',
          'Corporate Transactions: In connection with a merger, acquisition, financing, or reorganization involving Detrash, subject to equivalent privacy protections and prior notice where required by law.',
        ],
      },
      {
        id: 'international-transfers',
        code: '08',
        title: 'International Data Transfers',
        paragraphs: [
          'Detrash is headquartered in Brazil, while the Recy Network’s cloud infrastructure, blockchain RPC providers, and institutional partners operate globally — including in the United States, the European Economic Area (EEA), and other jurisdictions.',
          'Whenever off-chain personal data is transferred internationally, we implement legally recognized transfer mechanisms in accordance with Chapter V of the LGPD (Articles 33–36) and Chapter V of the GDPR, including standard contractual clauses (SCCs), adequacy decisions, or equivalent technical and contractual safeguards ensuring a consistent level of data protection.',
        ],
      },
      {
        id: 'retention-security',
        code: '09',
        title: 'Data Retention & Security Measures',
        paragraphs: [
          'We retain off-chain personal data only for as long as necessary to fulfill the purposes for which it was collected, maintain verifiable ESG audit trails, and comply with applicable statutory retention periods:',
        ],
        bullets: [
          'Institutional, OTC & Support Correspondence: Retained for the duration of the commercial relationship plus applicable statutory limitation periods (generally up to 5 years under Brazilian civil, tax, and commercial law).',
          'Waste Treatment Audit Evidence (MTR, Weighing Tickets, Invoices): Retained for the active lifecycle of associated ESG Traceability Certificates and minimum statutory environmental, fiscal, and anti-fraud audit periods (typically 5 years or longer where required by law).',
          'Technical & Security Logs: Retained for short operational windows (typically 30 to 180 days) to detect abuse, diagnose incidents, and satisfy Marco Civil da Internet (Brazilian Internet Bill of Rights, Law No. 12.965/2014) obligations where applicable.',
          'Local Self-Custody Wallet & App Preferences: Stored strictly on your device until cleared by you or upon uninstalling the application.',
          'Public Blockchain Records: Permanent and immutable by protocol architecture.',
        ],
        paragraphsAfter: [
          'Security Safeguards: Detrash implements administrative, technical, and organizational measures aligned with industry standards, including TLS/HTTPS encryption in transit, encrypted storage and role-based access controls (RBAC) for uploaded documentary audit evidence, least-privilege administrative access, and a non-custodial architecture that eliminates centralized custody of user private keys. While we strive to protect your information, no electronic transmission or storage method is completely infallible; you are solely responsible for safeguarding your device, wallet credentials, and recovery phrases.',
        ],
      },
      {
        id: 'data-deletion',
        code: '10',
        title: 'Account, Wallet & Data Deletion Instructions',
        paragraphs: [
          'In accordance with Google Play and Apple App Store data deletion standards, LGPD Article 18, GDPR Article 17, and CCPA/CPRA deletion rights, you may delete your local app data and request deletion of off-chain personal information held by Detrash at any time:',
        ],
        steps: [
          {
            step: 'Step 01',
            title: 'Remove Local App & Self-Custodial Wallet Data (Immediate)',
            body: 'Before removing a self-custodial WDK wallet, ensure you have safely backed up your recovery phrase if you hold assets. You can immediately disconnect wallets, clear browser/app storage, revoke Camera/Photos permissions in your iOS or Android device settings, or uninstall the Recy App. This immediately erases all locally stored wallet data and preferences from your device.',
          },
          {
            step: 'Step 02',
            title: 'Request Off-Chain Personal Data Deletion from Detrash',
            body: 'To request deletion of any off-chain personal data Detrash holds (such as email correspondence, institutional/corporate contact profiles, or eligible off-chain files), send an email to our Data Protection Officer at phil@detrash.io with the subject line "Data Deletion Request — Detrash / Recy". Please include the email address and/or public wallet address associated with your interaction so we can verify ownership and locate applicable records.',
          },
          {
            step: 'Step 03',
            title: 'Verification & Fulfillment Timeline',
            body: 'We acknowledge receipt within 5 business days and complete verified deletion requests within 15 days (under LGPD) and no later than 30 days (under GDPR and CCPA/CPRA), notifying you upon completion.',
          },
        ],
        deletionExceptions: {
          title: 'Scope & Legal Exceptions to Deletion',
          items: [
            'Immutable Blockchain Data: Transactions, wallet addresses, waste batch metadata, and NFT certificate attributes confirmed on public blockchains (Ethereum, Celo, etc.) cannot be erased by Detrash.',
            'Statutory & Audit Retention: Off-chain documentary evidence (such as MTRs, invoices, and weighing tickets) tied to issued, audited ESG Traceability Certificates or subject to mandatory tax, environmental, or regulatory preservation laws will be retained solely for the statutory compliance period and restricted from any other processing.',
            'Third-Party On-Ramp Providers: Data submitted directly to regulated fiat on-ramp partners (for card/PIX payments or KYC/AML) must be deleted or managed directly with the respective provider under their privacy policy and financial retention laws.',
          ],
        },
        deletionActionLabel: 'Send Data Deletion Request via Email',
        deletionMailto:
          'mailto:phil@detrash.io?subject=Data%20Deletion%20Request%20%E2%80%94%20Detrash%20%2F%20Recy&body=Hello%20Detrash%20Data%20Protection%20Officer%2C%0A%0AI%20would%20like%20to%20request%20the%20deletion%20of%20my%20off-chain%20personal%20data%20associated%20with%20Detrash%20%2F%20Recy%20Network.%0A%0AAssociated%20Email%3A%20%0AAssociated%20Public%20Wallet%20Address%20(if%20applicable)%3A%20%0ADetails%20of%20Request%3A%20',
      },
      {
        id: 'privacy-rights',
        code: '11',
        title: 'Your Privacy Rights (LGPD, GDPR & CCPA/CPRA)',
        paragraphs: [
          'Depending on your jurisdiction, you have comprehensive rights over your off-chain personal data. We honor valid privacy requests free of charge (unless manifestly unfounded or excessive) and will never discriminate against you for exercising your rights.',
        ],
        jurisdictions: [
          {
            badge: 'BRAZIL • LGPD (LAW NO. 13.709/2018)',
            title: 'Rights Under the Brazilian General Data Protection Law (Art. 18)',
            rights: [
              'Confirmation of the existence of personal data processing;',
              'Access to your personal data held by Detrash;',
              'Correction of incomplete, inaccurate, or outdated data;',
              'Anonymization, blocking, or elimination of unnecessary, excessive, or non-compliant data;',
              'Portability of data to another service or product provider, observing commercial and industrial secrets;',
              'Elimination of personal data processed based on your consent (subject to legal retention exceptions);',
              'Information regarding public and private entities with which Detrash shares data;',
              'Information on the possibility of denying consent and the consequences of refusal, plus revocation of consent at any time;',
              'Right to petition the Brazilian National Data Protection Authority (ANPD — Autoridade Nacional de Proteção de Dados).',
            ],
          },
          {
            badge: 'EEA, UK & SWITZERLAND • GDPR / UK GDPR',
            title: 'Rights Under European Data Protection Laws',
            rights: [
              'Right of access (Art. 15) to obtain confirmation and a copy of personal data processed;',
              'Right to rectification (Art. 16) of inaccurate or incomplete personal data;',
              'Right to erasure / "right to be forgotten" (Art. 17) for off-chain data, subject to legal obligations and blockchain immutability;',
              'Right to restriction of processing (Art. 18) under statutory conditions;',
              'Right to data portability (Art. 20) in a structured, commonly used, machine-readable format;',
              'Right to object (Art. 21) to processing grounded on legitimate interests;',
              'Right to withdraw consent at any time without affecting prior lawful processing;',
              'Right to lodge a complaint with your local Data Protection Supervisory Authority.',
            ],
          },
          {
            badge: 'UNITED STATES • CALIFORNIA (CCPA / CPRA) & STATE LAWS',
            title: 'California & U.S. Consumer Privacy Disclosures',
            rights: [
              'Right to Know & Access: Request disclosure of the categories and specific pieces of personal information collected, sources, business purposes, and categories of third-party recipients over the preceding 12 months;',
              'Right to Delete: Request deletion of off-chain personal information, subject to statutory exceptions;',
              'Right to Correct: Request correction of inaccurate personal information;',
              'No "Sale" or "Sharing": In the past 12 months, Detrash has NOT sold personal information and has NOT shared personal information for cross-context behavioral advertising. We do not knowingly sell or share personal information of consumers under 16 years of age;',
              'Sensitive Personal Information: Detrash does not collect or process Sensitive Personal Information to infer characteristics about you or for purposes beyond permitted service delivery and legal compliance;',
              'Right to Non-Discrimination: We will not deny services, charge different prices, or provide lower service quality for exercising your CCPA/CPRA rights.',
            ],
          },
        ],
        paragraphsAfter: [
          'How to Exercise Your Rights: Email our Data Protection Officer at phil@detrash.io specifying the right(s) you wish to exercise. To protect your security, we may ask you to verify your identity (or cryptographic ownership of a wallet address via a signed off-chain message, without ever asking for your private key or seed phrase). Authorized agents submitting requests under CCPA/CPRA must provide written authorization and identity verification.',
        ],
      },
      {
        id: 'children-privacy',
        code: '12',
        title: 'Children’s & Minors’ Privacy',
        paragraphs: [
          'The Recy Network, cRECY digital asset interfaces, Recy App, and institutional services are strictly intended for adults aged 18 and older (or the age of majority in your jurisdiction).',
          'We do not knowingly collect, solicit, or process personal data from children under 13 years of age (under U.S. COPPA), under 16 years of age (under GDPR), or from children and adolescents under 18 without verifiable parental or legal guardian consent (under LGPD Article 14). If you believe a minor has provided off-chain personal data to Detrash, please contact phil@detrash.io immediately so we can investigate and delete such information promptly.',
        ],
      },
      {
        id: 'third-party-links',
        code: '13',
        title: 'Third-Party Websites, Protocols & External Links',
        paragraphs: [
          'Our websites and applications include links and integrations with independent third-party protocols and services — including decentralized exchanges (such as Uniswap), blockchain explorers (Etherscan, Celoscan), wallet connection frameworks (Reown AppKit / WalletConnect), regulated fiat on-ramp providers, and partner portals.',
          'Once you leave our domain or interact directly with a third-party smart contract, wallet provider, or payment processor, your data is governed by that third party’s privacy policy and terms of service. Detrash does not control and is not responsible for the privacy practices of external platforms.',
        ],
      },
      {
        id: 'updates-contact',
        code: '14',
        title: 'Policy Updates & Contacting Our DPO',
        paragraphs: [
          'We may update this Privacy Policy periodically to reflect new Recy App features, protocol upgrades, mobile app store standards, or regulatory developments. Any revisions will be posted on this page (https://recy.life/privacy-policy) with an updated "Effective & Last Updated" date. For material changes affecting how we process your personal data, we will provide prominent notice on our website or within the Recy App.',
          'If you have questions, concerns, complaints, or wish to exercise any right under LGPD, GDPR, CCPA/CPRA, or app store policies, please contact our Data Protection Officer (Encarregado pelo Tratamento de Dados Pessoais):',
        ],
        contactCard: {
          title: 'Official Privacy & DPO Contact',
          entity: 'Manfred e Von Hauenschild Ltda. (Detrash Tecnologia)',
          cnpjLabel: 'CNPJ',
          cnpjValue: '29.341.322/0001-86',
          addressLabel: 'Registered Address',
          addressValue: 'Rua Priscila B. Dutra, 541, Buraquinho, Lauro de Freitas – BA, CEP 42709-200, Brazil',
          dpoLabel: 'Data Protection Officer (DPO)',
          dpoValue: 'Philipp Teles',
          emailLabel: 'Privacy & Data Rights Email',
          emailValue: 'phil@detrash.io',
          otherLabel: 'Corporate & Media Inquiries',
          otherValue: 'adriano@detrash.io',
          authorityNote:
            'Supervisory Authorities: Data subjects in Brazil may also contact the ANPD (gov.br/anpd); EEA/UK residents may contact their national Data Protection Authority; California residents may contact the California Privacy Protection Agency (cppa.ca.gov).',
        },
      },
    ],
    footer: {
      notice:
        'cRECY is a digital asset associated with verifiable environmental activity. This Privacy Policy governs personal data handling across Detrash and Recy Network platforms and does not constitute financial, investment, or legal advice.',
      backHome: 'Return to recy.life',
      recyApp: 'Launch Recy App',
      whitepaper: 'Read Whitepaper',
      copyright: '© 2026 Detrash — Manfred e Von Hauenschild Ltda. (CNPJ 29.341.322/0001-86)',
    },
  },

  pt: {
    pageTitle: 'Política de Privacidade — Detrash e Rede Recy (cRECY)',
    metaDescription:
      'Política de Privacidade oficial da Detrash (Manfred e Von Hauenschild Ltda.) aplicável ao site recy.life, Recy App (app.recy.life), aplicativos móveis, interfaces Web3 e serviços institucionais, em conformidade com a LGPD, GDPR e CCPA/CPRA.',
    backHome: 'Voltar para recy.life',
    printPdf: 'Imprimir / Salvar PDF',
    openApp: 'Recy App',
    tocTitle: 'Índice',
    mobileTocToggle: 'Ir para seção',
    quickLinksTitle: 'Ações Rápidas',
    quickDeletionLink: 'Solicitar Exclusão de Dados',
    quickContactLink: 'Falar com o Encarregado (DPO)',
    heroTag: 'JURÍDICO E CONFORMIDADE',
    heroTitle: 'Política de Privacidade',
    heroSubtitle:
      'Como a Detrash (Manfred e Von Hauenschild Ltda.) coleta, utiliza, protege e respeita dados pessoais no site recy.life, no Recy App, em aplicativos móveis, nas interfaces do protocolo Web3 e nos serviços institucionais.',
    metaLabels: {
      effectiveDate: 'Vigência e Atualização',
      effectiveDateValue: '9 de dezembro de 2026',
      frameworks: 'Conformidade Regulatória',
      frameworksValue: 'LGPD • GDPR • CCPA/CPRA',
      scope: 'Ecossistema Abrangido',
      scopeValue: 'Web • Recy App • Mobile • Web3',
      dpo: 'Encarregado de Dados (DPO)',
      dpoValue: 'Philipp Teles (phil@detrash.io)',
    },
    highlightsTitle: 'Compromissos de Privacidade em Resumo',
    highlights: [
      {
        code: '01',
        title: 'Não Vendemos Dados Pessoais',
        desc: 'Jamais vendemos, alugamos ou comercializamos dados pessoais, e o site recy.life não utiliza rastreadores de publicidade de terceiros nem pixels de marketing.',
      },
      {
        code: '02',
        title: 'Arquitetura Autocustodial',
        desc: 'Ao utilizar carteiras WDK ou carteiras Web3 externas, a Detrash nunca acessa, coleta, transmite ou armazena suas chaves privadas ou frases de recuperação (seed phrases).',
      },
      {
        code: '03',
        title: 'Transparência On-Chain',
        desc: 'Registros em blockchains públicas são imutáveis por natureza, enquanto evidências documentais de auditoria (MTR, notas fiscais, tickets de pesagem) trafegam e são armazenadas off-chain com acesso restrito.',
      },
      {
        code: '04',
        title: 'Direitos Globais e Exclusão',
        desc: 'Atendimento integral à LGPD, GDPR, CCPA/CPRA e às políticas de exclusão da Google Play e Apple App Store por meio do nosso DPO em phil@detrash.io.',
      },
    ],
    sections: [
      {
        id: 'overview',
        code: '01',
        title: 'Introdução, Escopo e Controlador dos Dados',
        paragraphs: [
          'Esta Política de Privacidade explica como a Manfred e Von Hauenschild Ltda., atuando sob o nome fantasia Detrash Tecnologia ("Detrash", "nós" ou "nosso"), realiza o tratamento de dados pessoais quando você visita nossos sites, utiliza o Recy App (versões web e mobile), interage com as interfaces da Rede Recy e do ativo digital cRECY ou se comunica com nossa equipe.',
          'Para os fins da Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018), do Regulamento Geral sobre a Proteção de Dados da União Europeia (GDPR), do UK GDPR e da Lei de Privacidade do Consumidor da Califórnia (CCPA/CPRA), a Detrash atua como Controladora dos dados pessoais tratados off-chain cujas finalidades e meios são por nós definidos.',
        ],
        bulletsTitle: 'Esta Política de Privacidade aplica-se a:',
        bullets: [
          'Nosso site institucional em https://recy.life e portais de documentação (incluindo https://wpp.recy.life);',
          'A plataforma web Recy App em https://app.recy.life e quaisquer distribuições móveis em iOS, Android ou Progressive Web App (PWA);',
          'Módulos do ecossistema Rede Recy, incluindo Emissão de Relatórios de Tratamento de Resíduos, Validação por Auditores Independentes, Certificados de Rastreabilidade ESG, Staking de cRECY, Certificados NFT de Investimento de Impacto e Dashboard de Tesouraria Institucional e On-Ramp Automático;',
          'Comunicações diretas com a Detrash, incluindo contatos institucionais, solicitações de prospecto, atendimento da Mesa OTC, parcerias corporativas ESG, imprensa e suporte técnico.',
        ],
        controllerBox: {
          title: 'Identificação da Controladora de Dados',
          rows: [
            { label: 'Razão Social', value: 'Manfred e Von Hauenschild Ltda.' },
            { label: 'Nome Fantasia', value: 'Detrash Tecnologia (Detrash)' },
            { label: 'CNPJ', value: '29.341.322/0001-86' },
            {
              label: 'Endereço da Sede',
              value: 'Rua Priscila B. Dutra, 541, Buraquinho, Lauro de Freitas – BA, CEP 42709-200, Brasil',
            },
            { label: 'Encarregado pelo Tratamento (DPO)', value: 'Philipp Teles — phil@detrash.io' },
          ],
        },
      },
      {
        id: 'data-collected',
        code: '02',
        title: 'Dados Pessoais que Coletamos e Tratamos',
        paragraphs: [
          'Adotamos o princípio da necessidade e minimização de dados: coletamos apenas as informações estritamente indispensáveis para operar, auditar, proteger e aprimorar o ecossistema da Rede Recy e cumprir obrigações legais. Conforme a forma como você interage com a Detrash, podemos tratar as seguintes categorias de informações:',
        ],
        table: {
          headers: ['Categoria', 'Exemplos de Dados', 'Origem e Contexto'],
          rows: [
            [
              'Comunicações Institucionais, OTC e Contato Direto',
              'Nome, e-mail corporativo, nome da empresa/organização, cargo, conteúdo das mensagens e documentos de diligência/KYB fornecidos voluntariamente.',
              'Fornecidos diretamente por você ao enviar e-mail para phil@detrash.io ou adriano@detrash.io, solicitar prospecto ou iniciar relacionamento institucional/OTC.',
            ],
            [
              'Relatórios de Resíduos e Evidências Documentais (Recy App)',
              'Endereços públicos de carteira do Gerador e do Agente de Tratamento, peso pós-tratamento (kg), tipo de material, método de tratamento, produto gerado, destino do excedente e evidências anexadas (PNG, JPG, PDF) — como tickets de pesagem, Manifestos de Transporte de Resíduos (MTR) e notas fiscais, que podem conter incidentalmente razão social, CNPJ, assinaturas, endereços de unidades ou placas/identificações de transporte.',
              'Enviados por Agentes de Tratamento de Resíduos e verificados por Auditores Independentes no Recy App.',
            ],
            [
              'Certificados de Rastreabilidade ESG e Investimento de Impacto',
              'Nome corporativo ou do beneficiário inscrito nos Certificados NFT de Investimento de Impacto, período de certificação (Trimestral, Semestral, Anual), massa consolidada e hashes das transações de pagamento.',
              'Informados diretamente pelas organizações que emitem Certificados de Rastreabilidade ou bloqueios de 24 meses.',
            ],
            [
              'Dados Públicos de Blockchain e Tesouraria Multi-Chain',
              'Endereços públicos de carteira (EVM 0x... e Bitcoin bc1...), saldos de tokens, posições de staking, IDs de certificados, eventos de contratos inteligentes e hashes de transações nas redes Celo, Ethereum, Arbitrum, Base, Polygon e Bitcoin.',
              'Públicos nas blockchains descentralizadas e/ou endereços conectados ou cadastrados voluntariamente por você no Dashboard de Tesouraria.',
            ],
            [
              'Metadados Técnicos, de Dispositivo e Diagnóstico',
              'Endereço IP, tipo de navegador, sistema operacional, modelo do dispositivo, versão do app, data e hora de acesso, preferências de idioma/moeda/tema (ex.: PT-BR/EN, BRL/USD) e logs técnicos de erro.',
              'Gerados automaticamente ao acessar recy.life, app.recy.life ou aplicativos móveis para garantir segurança, estabilidade e compatibilidade.',
            ],
            [
              'On-Ramp Fiduciário e Pagamentos (Parceiros Terceiros)',
              'Valor da operação em moeda fiduciária/USDC, endereço público de destino e status de liquidação. Dados sensíveis de pagamento (números de cartão, dados bancários/PIX) e documentos de verificação de identidade (KYC/AML) são coletados diretamente pelos provedores regulados.',
              'Processados por parceiros terceiros integrados (como Reown AppKit e provedores licenciados de on-ramp) quando você opta por comprar USDC e converter para cRECY.',
            ],
          ],
        },
        callout: {
          tone: 'emerald',
          title: 'Garantia de Autocustódia (WDK e Carteiras Web3)',
          body: 'Seja ao criar ou recuperar uma carteira autocustodial integrada via Wallet Development Kit (WDK) no Recy App, seja ao conectar uma carteira externa (como MetaMask ou WalletConnect/Reown), a Detrash NUNCA acessa, coleta, transmite ou armazena suas chaves privadas, frases-semente de recuperação (seed phrases) ou senhas locais da carteira. Suas chaves criptográficas permanecem criptografadas exclusivamente no seu dispositivo sob seu controle absoluto.',
        },
      },
      {
        id: 'mobile-permissions',
        code: '03',
        title: 'Permissões em Aplicativos Móveis e Requisitos de Lojas (Google Play / App Store)',
        paragraphs: [
          'Para usuários que acessam o Recy App por meio de aplicativos móveis (Google Play / Apple App Store) ou navegadores móveis, a Detrash solicita permissões do dispositivo estritamente sob demanda (just-in-time), apenas quando você aciona uma funcionalidade específica:',
        ],
        table: {
          headers: ['Permissão do Dispositivo', 'Finalidade', 'Coleta e Retenção'],
          rows: [
            [
              'Câmera',
              'Fotografar evidências físicas de tratamento de resíduos (tickets de pesagem, MTRs, notas fiscais) ou ler códigos QR (endereços de carteira e pareamento WalletConnect).',
              'Acessada somente enquanto você utiliza ativamente a captura ou leitura de QR. Nunca opera em segundo plano. Imagens só são enviadas quando você confirma o envio do relatório.',
            ],
            [
              'Fotos, Mídia e Arquivos',
              'Selecionar arquivos PNG, JPG ou PDF já armazenados no dispositivo para anexar a relatórios de auditoria ou salvar comprovantes e certificados ESG.',
              'Apenas os arquivos escolhidos manualmente por você são lidos e enviados. A Detrash não varre nem indexa sua galeria ou sistema de arquivos.',
            ],
            [
              'Armazenamento Local e Keychain Seguro',
              'Armazenar localmente o estado criptografado da carteira autocustodial (WDK), idioma (PT-BR/EN), tema visual e moeda de exibição (BRL/USD).',
              'Permanece estritamente no seu dispositivo; removido ao desconectar/redefinir a carteira ou desinstalar o aplicativo.',
            ],
            [
              'Acesso à Rede / Internet',
              'Conectar-se a nós RPC de blockchain, sincronizar saldos e status de auditoria, consultar cotações e enviar evidências criptografadas.',
              'Exclusivamente por conexões criptografadas via TLS/HTTPS.',
            ],
          ],
        },
        bulletsTitle: 'Permissões e Dados Sensíveis que NÃO Coletamos:',
        bullets: [
          'Não coletamos geolocalização GPS em segundo plano nem rastreamento contínuo de localização;',
          'Não acessamos lista de contatos, histórico de chamadas, mensagens SMS ou gravações de microfone;',
          'Não coletamos nem transmitimos templates biométricos (quando você ativa Face ID, Touch ID ou desbloqueio biométrico Android, a autenticação ocorre localmente no enclave seguro do próprio sistema operacional);',
          'Não utilizamos SDKs de publicidade de terceiros, rastreamento por IDFA / ID de Publicidade do Google ou rastreamento comportamental entre aplicativos (não realizamos tracking sujeito ao App Tracking Transparency da Apple).',
        ],
      },
      {
        id: 'purposes-legal-bases',
        code: '04',
        title: 'Finalidades do Tratamento e Bases Legais (LGPD e GDPR)',
        paragraphs: [
          'Todo tratamento de dados pessoais realizado pela Detrash é amparado por uma base legal válida prevista no art. 7º da LGPD e no art. 6º(1) do GDPR. A tabela abaixo correlaciona cada finalidade à sua respectiva base legal:',
        ],
        table: {
          headers: ['Finalidade do Tratamento', 'Base Legal (LGPD)', 'Base Legal (GDPR)'],
          rows: [
            [
              'Operação do Recy App: sessão de carteira, originação de relatórios de resíduos, fluxos de validação por auditores, emissão de Certificados de Rastreabilidade e NFTs de Impacto, telemetria de staking e dashboard multi-chain.',
              'Execução de contrato ou de procedimentos preliminares relacionados a contrato (Art. 7º, V).',
              'Execução de contrato (Art. 6º(1)(b)).',
            ],
            [
              'Integridade da auditoria ambiental, prevenção a fraudes e greenwashing, segurança da rede, proteção contra ataques DDoS e disponibilidade das plataformas.',
              'Legítimo interesse do controlador ou de terceiros (Art. 7º, IX) e prevenção à fraude/segurança.',
              'Interesses legítimos (Art. 6º(1)(f)), observados os direitos e liberdades fundamentais do titular.',
            ],
            [
              'Atendimento a solicitações institucionais, Mesa OTC, parcerias corporativas ESG, imprensa e suporte técnico.',
              'Procedimentos preliminares de contrato (Art. 7º, V) e Legítimo interesse (Art. 7º, IX).',
              'Diligências pré-contratuais (Art. 6º(1)(b)) e Interesses legítimos (Art. 6º(1)(f)).',
            ],
            [
              'Cumprimento de obrigações legais ambientais, fiscais, contábeis, de prevenção à lavagem de dinheiro (PLD/AML), ordens judiciais e requisições regulatórias.',
              'Cumprimento de obrigação legal ou regulatória (Art. 7º, II) e exercício regular de direitos (Art. 7º, VI).',
              'Cumprimento de obrigação jurídica (Art. 6º(1)(c)).',
            ],
            [
              'Acesso a permissões opcionais do dispositivo (câmera, seletor de arquivos) ou envio de comunicações institucionais opcionais quando solicitadas.',
              'Consentimento do titular (Art. 7º, I), revogável a qualquer momento.',
              'Consentimento (Art. 6º(1)(a)), revogável a qualquer momento.',
            ],
          ],
        },
      },
      {
        id: 'blockchain-immutability',
        code: '05',
        title: 'Transparência e Imutabilidade em Blockchains Públicas',
        paragraphs: [
          'A Rede Recy opera sobre protocolos de blockchain públicos e descentralizados — incluindo Ethereum Mainnet (contrato oficial ERC-20 do cRECY: 0x48568467c9eD0898B006B7d24f628b78106B94A5) e Celo (0x34c11a932853ae24e845ad4b633e3cef91afe583), além de sincronização de leitura multi-chain nas redes Arbitrum, Base, Polygon e Bitcoin.',
          'Por arquitetura criptográfica, informações gravadas em blockchains públicas — como endereços públicos de carteira, interações com contratos inteligentes, pesos de lotes auditados, classificação de materiais, carimbos de data/hora de verificação e qualquer nome corporativo ou de beneficiário que você opte por gravar em um Certificado NFT de Investimento de Impacto — ficam registradas permanentemente em nós independentes ao redor do mundo e são publicamente consultáveis em exploradores de blocos (como Etherscan e Celoscan).',
        ],
        callout: {
          tone: 'amber',
          title: 'Aviso Importante Sobre Exclusão de Dados On-Chain',
          body: 'Nem a Detrash nem qualquer administrador central pode alterar, ocultar ou apagar dados depois de confirmados em uma blockchain pública. Antes de confirmar transações on-chain ou preencher o nome do beneficiário em um Certificado NFT ESG ou de Investimento de Impacto, evite inserir dados pessoais sensíveis (como endereço residencial, CPF, RG ou telefone pessoal) em campos gravados em blockchain.',
        },
      },
      {
        id: 'cookies-tracking',
        code: '06',
        title: 'Cookies, Armazenamento Local e Tecnologias de Rastreamento',
        paragraphs: [
          'Projetamos nossos sites e aplicativos seguindo o princípio da privacidade por padrão (privacy by default). Em https://recy.life, NÃO utilizamos cookies de publicidade de terceiros, rastreadores de perfil comportamental, pixels de remarketing ou corretores de dados comerciais.',
          'Empregamos mecanismos estritamente necessários de armazenamento no navegador (como localStorage ou armazenamento de sessão essencial) exclusivamente para lembrar preferências funcionais — incluindo escolha de idioma (PT-BR / EN), tema visual, moeda de exibição (BRL / USD) e estado de conexão da carteira Web3 ou autocustodial no Recy App.',
          'Quando seu navegador carrega https://recy.life ou https://app.recy.life, requisições técnicas padrão a serviços essenciais de infraestrutura — como hospedagem/CDN, Google Fonts (para tipografia), nós RPC de blockchain e cotações de mercado (como pools do Uniswap na rede Celo) — transmitem naturalmente cabeçalhos técnicos básicos (como endereço IP e User-Agent) necessários ao funcionamento dos protocolos da internet. Respeitamos sinais de Global Privacy Control (GPC) e não vendemos nem compartilhamos dados pessoais para publicidade comportamental entre contextos.',
        ],
      },
      {
        id: 'sharing-third-parties',
        code: '07',
        title: 'Compartilhamento de Dados e Provedores Terceiros',
        paragraphs: [
          'A Detrash NÃO vende, aluga ou comercializa dados pessoais a terceiros, nem compartilha informações pessoais para publicidade comportamental. O compartilhamento ocorre estritamente quando necessário nas seguintes hipóteses:',
        ],
        bullets: [
          'Auditores Independentes e Contrapartes do Relatório: Evidências documentais (tickets de pesagem, MTRs, notas fiscais) anexadas no Recy App são disponibilizadas aos Auditores Independentes designados e às respectivas contrapartes (Gerador / Agente de Tratamento) exclusivamente para validação ambiental e conformidade ESG.',
          'Parceiros Regulados de On-Ramp Fiduciário e Infraestrutura de Carteira: Quando você escolhe voluntariamente comprar USDC e converter automaticamente para cRECY via cartão, PIX ou transferência por meio de provedores integrados (como Reown AppKit e parceiros licenciados de on-ramp), você interage diretamente com tais parceiros sob suas próprias políticas de privacidade e regras de KYC/AML.',
          'Provedores de Infraestrutura, Nuvem e RPC: Serviços de hospedagem/CDN, armazenamento criptografado de evidências, servidores de e-mail e provedores de nós RPC de blockchain que atuam como operadores sob deveres contratuais de confidencialidade e segurança.',
          'Autoridades Legais e Regulatórias: Poder Judiciário, órgãos policiais, autoridades fiscais, ambientais ou de proteção de dados (como a ANPD), quando exigido por lei, ordem judicial ou para prevenir fraudes e resguardar direitos.',
          'Operações Societárias: Em caso de fusão, aquisição, reorganização ou transferência societária envolvendo a Detrash, mantidas salvaguardas equivalentes de privacidade e mediante aviso prévio quando exigido em lei.',
        ],
      },
      {
        id: 'international-transfers',
        code: '08',
        title: 'Transferência Internacional de Dados',
        paragraphs: [
          'A Detrash tem sede no Brasil, enquanto a infraestrutura em nuvem, provedores de nós RPC de blockchain e parceiros institucionais da Rede Recy operam em escala global — incluindo Estados Unidos, Espaço Econômico Europeu (EEE) e outras jurisdições.',
          'Sempre que dados pessoais off-chain forem transferidos internacionalmente, adotamos mecanismos legalmente reconhecidos em conformidade com o Capítulo V da LGPD (arts. 33 a 36) e o Capítulo V do GDPR, incluindo cláusulas-padrão contratuais, decisões de adequação ou salvaguardas técnicas e contratuais equivalentes que asseguram grau adequado de proteção.',
        ],
      },
      {
        id: 'retention-security',
        code: '09',
        title: 'Retenção de Dados e Medidas de Segurança',
        paragraphs: [
          'Mantemos dados pessoais off-chain somente pelo período necessário para cumprir as finalidades para as quais foram coletados, preservar a auditabilidade de certificados ESG emitidos e atender prazos legais e regulatórios aplicáveis:',
        ],
        bullets: [
          'Correspondências Institucionais, OTC e Suporte: Mantidas durante o relacionamento comercial acrescido dos prazos prescricionais legais aplicáveis (em regra, até 5 anos conforme a legislação civil, fiscal e comercial brasileira).',
          'Evidências de Auditoria de Resíduos (MTR, Tickets de Pesagem, Notas Fiscais): Mantidas durante a vigência dos Certificados de Rastreabilidade ESG vinculados e pelos prazos mínimos legais ambientais, tributários e antifraude (tipicamente 5 anos ou período superior quando exigido em lei).',
          'Logs Técnicos e de Segurança: Retidos por janelas operacionais reduzidas (normalmente de 30 a 180 dias) para prevenção de abusos, resposta a incidentes e observância ao Marco Civil da Internet (Lei nº 12.965/2014), quando aplicável.',
          'Carteira Autocustodial Local e Preferências do App: Armazenadas exclusivamente no seu dispositivo até serem limpas por você ou mediante desinstalação do aplicativo.',
          'Registros em Blockchains Públicas: Permanentes e imutáveis pela arquitetura descentralizada dos protocolos.',
        ],
        paragraphsAfter: [
          'Medidas de Segurança: A Detrash adota controles técnicos, administrativos e organizacionais alinhados às melhores práticas de mercado, incluindo criptografia em trânsito (TLS/HTTPS), armazenamento criptografado e controle de acesso baseado em perfis (RBAC) para evidências documentais de auditoria, princípio do menor privilégio e arquitetura autocustodial que elimina a custódia centralizada de chaves privadas de usuários. Embora empreguemos elevados padrões de segurança, nenhum sistema digital é absolutamente imune a incidentes; você permanece integralmente responsável pela guarda do seu dispositivo, credenciais e frases de recuperação (seed phrases).',
        ],
      },
      {
        id: 'data-deletion',
        code: '10',
        title: 'Instruções de Exclusão de Conta, Carteira e Dados',
        paragraphs: [
          'Em conformidade com as diretrizes de exclusão de dados da Google Play e da Apple App Store, o art. 18 da LGPD, o art. 17 do GDPR e os direitos de exclusão da CCPA/CPRA, você pode remover dados locais do aplicativo e solicitar a eliminação de dados pessoais off-chain mantidos pela Detrash a qualquer momento:',
        ],
        steps: [
          {
            step: 'Passo 01',
            title: 'Remover Dados Locais do App e Carteira Autocustodial (Imediato)',
            body: 'Antes de remover uma carteira autocustodial WDK, certifique-se de ter feito backup seguro da sua frase de recuperação caso possua ativos. Você pode desconectar carteiras, limpar o armazenamento local do navegador/app, revogar permissões de Câmera/Fotos nas configurações do iOS ou Android ou desinstalar o Recy App. Isso remove imediatamente todos os dados locais de carteira e preferências do seu dispositivo.',
          },
          {
            step: 'Passo 02',
            title: 'Solicitar Exclusão de Dados Pessoais Off-Chain à Detrash',
            body: 'Para solicitar a eliminação de quaisquer dados pessoais off-chain mantidos pela Detrash (como trocas de e-mail, cadastros de contato institucional/corporativo ou arquivos off-chain elegíveis), envie um e-mail para nosso Encarregado de Dados (DPO) em phil@detrash.io com o assunto "Solicitação de Exclusão de Dados — Detrash / Recy". Informe o e-mail e/ou endereço público de carteira associado para que possamos confirmar a titularidade e localizar os registros aplicáveis.',
          },
          {
            step: 'Passo 03',
            title: 'Verificação e Prazo de Atendimento',
            body: 'Confirmaremos o recebimento em até 5 dias úteis e concluiremos as solicitações validadas em até 15 dias (conforme a LGPD) e no máximo 30 dias (sob GDPR e CCPA/CPRA), enviando confirmação formal ao final do processo.',
          },
        ],
        deletionExceptions: {
          title: 'Escopo e Exceções Legais à Exclusão',
          items: [
            'Dados Imutáveis em Blockchain: Transações, endereços públicos de carteira, metadados de lotes auditados e atributos de Certificados NFT confirmados em blockchains públicas (Ethereum, Celo etc.) não podem ser apagados pela Detrash.',
            'Retenção Legal e Integridade de Auditoria: Evidências documentais off-chain (como MTRs, notas fiscais e tickets de pesagem) vinculadas a Certificados de Rastreabilidade ESG já emitidos ou sujeitas a guarda obrigatória ambiental, fiscal ou regulatória serão retidas exclusivamente pelo prazo legal aplicável, com uso restrito a tais finalidades.',
            'Provedores Terceiros de On-Ramp: Dados enviados diretamente a parceiros regulados de on-ramp fiduciário (pagamentos via cartão/PIX ou verificação KYC/AML) devem ser gerenciados ou excluídos diretamente junto ao respectivo provedor, nos termos da legislação financeira aplicável.',
          ],
        },
        deletionActionLabel: 'Enviar Solicitação de Exclusão por E-mail',
        deletionMailto:
          'mailto:phil@detrash.io?subject=Solicita%C3%A7%C3%A3o%20de%20Exclus%C3%A3o%20de%20Dados%20%E2%80%94%20Detrash%20%2F%20Recy&body=Ol%C3%A1%20Encarregado%20de%20Dados%20(DPO)%20da%20Detrash%2C%0A%0AGostaria%20de%20solicitar%20a%20exclus%C3%A3o%20dos%20meus%20dados%20pessoais%20off-chain%20associados%20%C3%A0%20Detrash%20%2F%20Rede%20Recy.%0A%0AE-mail%20associado%3A%20%0AEndere%C3%A7o%20p%C3%BAblico%20de%20carteira%20(se%20aplic%C3%A1vel)%3A%20%0ADetalhes%20da%20solicita%C3%A7%C3%A3o%3A%20',
      },
      {
        id: 'privacy-rights',
        code: '11',
        title: 'Seus Direitos como Titular (LGPD, GDPR e CCPA/CPRA)',
        paragraphs: [
          'Dependendo da sua jurisdição, você dispõe de amplos direitos sobre seus dados pessoais tratados off-chain. Atendemos solicitações legítimas gratuitamente (salvo pedidos manifestamente infundados ou excessivos) e nunca discriminaremos você pelo exercício dos seus direitos de privacidade.',
        ],
        jurisdictions: [
          {
            badge: 'BRASIL • LGPD (LEI Nº 13.709/2018)',
            title: 'Direitos Previstos no Art. 18 da LGPD',
            rights: [
              'Confirmação da existência de tratamento de dados pessoais;',
              'Acesso aos seus dados pessoais mantidos pela Detrash;',
              'Correção de dados incompletos, inexatos ou desatualizados;',
              'Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade com a LGPD;',
              'Portabilidade dos dados a outro fornecedor de serviço ou produto, observados os segredos comercial e industrial;',
              'Eliminação dos dados pessoais tratados com o seu consentimento (ressalvadas as hipóteses legais de guarda);',
              'Informação sobre entidades públicas e privadas com as quais a Detrash realizou uso compartilhado de dados;',
              'Informação sobre a possibilidade de não fornecer consentimento e suas consequências, bem como revogação do consentimento a qualquer momento;',
              'Direito de peticionar perante a Autoridade Nacional de Proteção de Dados (ANPD).',
            ],
          },
          {
            badge: 'EEE, REINO UNIDO E SUÍÇA • GDPR / UK GDPR',
            title: 'Direitos sob a Legislação Europeia de Proteção de Dados',
            rights: [
              'Direito de acesso (Art. 15) para obter confirmação e cópia dos dados pessoais tratados;',
              'Direito de retificação (Art. 16) de dados inexatos ou incompletos;',
              'Direito ao apagamento / "direito ao esquecimento" (Art. 17) para dados off-chain, observadas obrigações legais e a imutabilidade de blockchains;',
              'Direito à limitação do tratamento (Art. 18) nas hipóteses previstas em lei;',
              'Direito à portabilidade dos dados (Art. 20) em formato estruturado, de uso corrente e leitura automática;',
              'Direito de oposição (Art. 21) ao tratamento baseado em interesses legítimos;',
              'Direito de retirar o consentimento a qualquer tempo, sem prejudicar a licitude do tratamento anterior;',
              'Direito de apresentar reclamação perante a Autoridade de Controle de Proteção de Dados local.',
            ],
          },
          {
            badge: 'ESTADOS UNIDOS • CALIFÓRNIA (CCPA / CPRA) E LEIS ESTADUAIS',
            title: 'Direitos dos Consumidores da Califórnia e EUA',
            rights: [
              'Direito de Saber e Acessar: Solicitar a divulgação das categorias e itens específicos de informações pessoais coletadas, fontes, finalidades comerciais e categorias de terceiros destinatários nos últimos 12 meses;',
              'Direito de Exclusão: Solicitar a exclusão de dados pessoais off-chain, sujeito às exceções legais;',
              'Direito de Correção: Solicitar a correção de informações pessoais inexatas;',
              'Sem "Venda" nem "Compartilhamento" Publicitário: Nos últimos 12 meses, a Detrash NÃO vendeu informações pessoais e NÃO compartilhou dados para publicidade comportamental entre contextos, tampouco vende ou compartilha conscientemente dados de menores de 16 anos;',
              'Dados Pessoais Sensíveis: A Detrash não utiliza informações pessoais sensíveis para inferir características nem para finalidades além da prestação permitida dos serviços e cumprimento legal;',
              'Direito à Não Discriminação: Não negaremos serviços, não cobraremos valores diferenciados nem reduziremos a qualidade do atendimento pelo exercício dos seus direitos sob a CCPA/CPRA.',
            ],
          },
        ],
        paragraphsAfter: [
          'Como Exercer Seus Direitos: Envie um e-mail para nosso Encarregado de Dados (DPO) em phil@detrash.io indicando qual(is) direito(s) deseja exercer. Para sua segurança, poderemos solicitar verificação de identidade (ou comprovação criptográfica de titularidade de carteira mediante assinatura de mensagem off-chain — jamais solicitaremos sua chave privada ou seed phrase). Representantes autorizados sob a CCPA/CPRA devem apresentar procuração por escrito e comprovação de identidade.',
        ],
      },
      {
        id: 'children-privacy',
        code: '12',
        title: 'Privacidade de Crianças e Adolescentes',
        paragraphs: [
          'A Rede Recy, as interfaces do ativo digital cRECY, o Recy App e nossos serviços institucionais destinam-se estritamente a maiores de 18 anos (ou à maioridade legal em sua jurisdição).',
          'Não coletamos, solicitamos ou tratamos intencionalmente dados pessoais de crianças menores de 13 anos (COPPA/EUA), menores de 16 anos (GDPR) ou de crianças e adolescentes menores de 18 anos sem autorização verificável de pais ou responsáveis legais (art. 14 da LGPD). Caso acredite que um menor tenha fornecido dados pessoais off-chain à Detrash, entre em contato imediatamente pelo e-mail phil@detrash.io para que possamos apurar e excluir tais registros prontamente.',
        ],
      },
      {
        id: 'third-party-links',
        code: '13',
        title: 'Sites de Terceiros, Protocolos e Links Externos',
        paragraphs: [
          'Nossos sites e aplicativos contêm links e integrações com protocolos e serviços independentes de terceiros — incluindo corretoras descentralizadas (como Uniswap), exploradores de blockchain (Etherscan, Celoscan), frameworks de conexão de carteiras (Reown AppKit / WalletConnect), provedores regulados de on-ramp fiduciário e portais de parceiros.',
          'Ao sair do nosso domínio ou interagir diretamente com contratos inteligentes, provedores de carteira ou processadores de pagamento de terceiros, seus dados passam a ser regidos pelas políticas de privacidade e termos de uso desses respectivos terceiros. A Detrash não controla nem se responsabiliza pelas práticas de privacidade de plataformas externas.',
        ],
      },
      {
        id: 'updates-contact',
        code: '14',
        title: 'Atualizações desta Política e Contato com o Encarregado (DPO)',
        paragraphs: [
          'Podemos atualizar esta Política de Privacidade periodicamente para refletir novos módulos do Recy App, evoluções do protocolo, exigências de lojas de aplicativos ou alterações regulatórias. Toda atualização será publicada nesta página (https://recy.life/privacy-policy) com indicação da nova data de vigência. Em caso de alterações relevantes que impactem o tratamento dos seus dados pessoais, exibiremos aviso em destaque em nosso site ou dentro do Recy App.',
          'Em caso de dúvidas, solicitações, reclamações ou para exercer qualquer direito previsto na LGPD, GDPR, CCPA/CPRA ou políticas de lojas de aplicativos, entre em contato com o nosso Encarregado pelo Tratamento de Dados Pessoais (DPO):',
        ],
        contactCard: {
          title: 'Canal Oficial de Privacidade e DPO',
          entity: 'Manfred e Von Hauenschild Ltda. (Detrash Tecnologia)',
          cnpjLabel: 'CNPJ',
          cnpjValue: '29.341.322/0001-86',
          addressLabel: 'Endereço da Sede',
          addressValue: 'Rua Priscila B. Dutra, 541, Buraquinho, Lauro de Freitas – BA, CEP 42709-200, Brasil',
          dpoLabel: 'Encarregado de Dados (DPO)',
          dpoValue: 'Philipp Teles',
          emailLabel: 'E-mail de Privacidade e Direitos do Titular',
          emailValue: 'phil@detrash.io',
          otherLabel: 'Contato Corporativo e Imprensa',
          otherValue: 'adriano@detrash.io',
          authorityNote:
            'Autoridades de Controle: Titulares no Brasil podem contatar a ANPD (gov.br/anpd); residentes no EEE/Reino Unido podem acionar sua Autoridade Nacional de Proteção de Dados; residentes na Califórnia podem contatar a California Privacy Protection Agency (cppa.ca.gov).',
        },
      },
    ],
    footer: {
      notice:
        'cRECY é um ativo digital associado à atividade ambiental verificável. Esta Política de Privacidade rege o tratamento de dados pessoais nas plataformas da Detrash e da Rede Recy e não constitui aconselhamento financeiro, de investimento ou jurídico.',
      backHome: 'Voltar para recy.life',
      recyApp: 'Acessar Recy App',
      whitepaper: 'Ler Whitepaper',
      copyright: '© 2026 Detrash — Manfred e Von Hauenschild Ltda. (CNPJ 29.341.322/0001-86)',
    },
  },
};
