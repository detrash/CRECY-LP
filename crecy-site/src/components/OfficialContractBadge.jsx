import { useState } from 'react';
import { CRECY_CONTRACTS } from '../config/contracts';

const LABELS = {
  pt: {
    title: 'Contrato Oficial cRECY (Ethereum Mainnet)',
    copy: 'Copiar endereço',
    copied: 'Endereço copiado',
    etherscan: 'Ver no Etherscan ↗',
  },
  en: {
    title: 'Official cRECY Contract (Ethereum Mainnet)',
    copy: 'Copy address',
    copied: 'Address copied',
    etherscan: 'View on Etherscan ↗',
  },
};

export function OfficialContractBadge({ lang = 'pt' }) {
  const [copied, setCopied] = useState(false);
  const { address, etherscanTokenUrl } = CRECY_CONTRACTS.ethereumMainnet;
  const text = LABELS[lang] || LABELS.pt;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = address;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      aria-label={text.title}
      className="w-full max-w-2xl rounded-xl border border-zinc-800 bg-zinc-950/90 p-4 text-left text-zinc-200"
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold tracking-wide text-zinc-400">
          {text.title}
        </span>
        <a
          href={etherscanTokenUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-emerald-400 underline underline-offset-4 transition-colors hover:text-emerald-300"
        >
          {text.etherscan}
        </a>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <code
          data-testid="crecy-checksum-address"
          className="normal-case select-all break-all rounded-lg border border-zinc-800/80 bg-zinc-900 px-3 py-2 font-mono text-xs text-zinc-100 sm:text-sm"
        >
          {address}
        </code>

        <button
          type="button"
          onClick={handleCopy}
          className="shrink-0 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-emerald-500/60 hover:bg-zinc-800"
        >
          {copied ? text.copied : text.copy}
        </button>
      </div>
    </section>
  );
}