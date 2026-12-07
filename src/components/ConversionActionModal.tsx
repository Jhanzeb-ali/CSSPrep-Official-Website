import React from 'react';
import { X, ExternalLink, Copy, Check, ShieldCheck, Smartphone, MessageCircle } from 'lucide-react';

export interface ConversionActionPayload {
  type: 'playstore' | 'apk' | 'whatsapp' | 'email';
  title: string;
  url: string;
  description: string;
}

interface ConversionActionModalProps {
  action: ConversionActionPayload | null;
  onClose: () => void;
}

export const ConversionActionModal: React.FC<ConversionActionModalProps> = ({ action, onClose }) => {
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    setCopied(false);
  }, [action]);

  if (!action) return null;

  const handleCopy = () => {
    navigator.clipboard?.writeText(action.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const Icon =
    action.type === 'whatsapp'
      ? MessageCircle
      : action.type === 'apk'
        ? ShieldCheck
        : Smartphone;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="conversion-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1E40AF]">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h3 id="conversion-modal-title" className="text-lg font-bold text-[#0F172A]">
                {action.title}
              </h3>
              <p className="text-xs font-medium text-[#475569]">CSSPrep Official Conversion Link</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#475569]">{action.description}</p>

        <div className="mt-4 rounded-xl bg-[#F8FAFC] border border-slate-200 p-3.5">
          <div className="text-xs font-semibold text-slate-500 mb-1">Configured Target Endpoint</div>
          <div className="flex items-center justify-between gap-2">
            <code className="text-xs font-mono text-[#1E40AF] break-all">{action.url}</code>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shrink-0"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#059669]" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
          <a
            href="#download"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            View Download Hub
          </a>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E40AF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2563EB] transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
