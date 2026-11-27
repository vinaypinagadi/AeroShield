import React, { useState, useEffect, useRef } from 'react';
import { Download, Copy, Check, X, FileText, FileCode } from 'lucide-react';
import { CompleteSmogPlan } from '../types/smog';
import { generateMarkdownReport, generateJsonReport } from '../utils/exportUtils';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: CompleteSmogPlan;
}

export const ExportModal: React.FC<ExportModalProps> = React.memo(({ isOpen, onClose, plan }) => {
  const [copiedType, setCopiedType] = useState<'md' | 'json' | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Close on Escape key & trap focus
  useEffect(() => {
    if (!isOpen) return;

    // Auto-focus modal close button on open
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const firstElement = focusable[0];
        const lastElement = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownload = (format: 'md' | 'json') => {
    const filename = `aero-shield-smog-plan-${plan.context.cityName.toLowerCase().replace(/\s+/g, '-') || 'plan'}.${format}`;
    let content = '';
    let mimeType = '';

    if (format === 'md') {
      content = generateMarkdownReport(plan);
      mimeType = 'text/markdown;charset=utf-8';
    } else {
      content = generateJsonReport(plan);
      mimeType = 'application/json;charset=utf-8';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopy = (format: 'md' | 'json') => {
    const text = format === 'md' ? generateMarkdownReport(plan) : generateJsonReport(plan);
    navigator.clipboard.writeText(text);
    setCopiedType(format);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn"
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 text-slate-100"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close export dialog"
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl">
            <Download className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h2 id="export-modal-title" className="text-xl font-bold tracking-tight text-white">
              Export Mitigation Plan
            </h2>
            <p className="text-xs text-slate-400">
              Download or copy your personalized winter smog mitigation strategy
            </p>
          </div>
        </div>

        <div className="space-y-4 my-6">
          {/* Markdown Option */}
          <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-xl flex items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-slate-800 text-slate-200 rounded-lg">
                <FileText className="w-5 h-5 text-emerald-400" aria-hidden="true" />
              </div>
              <div>
                <strong className="text-sm font-semibold text-white block">
                  Markdown Report (.md)
                </strong>
                <span className="text-xs text-slate-400">
                  Formatted for noticeboards, school memos, or documentation
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCopy('md')}
                aria-label="Copy Markdown to clipboard"
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 transition-colors flex items-center space-x-1 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              >
                {copiedType === 'md' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => handleDownload('md')}
                aria-label="Download Markdown file"
                className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold rounded-lg shadow-sm transition-colors flex items-center space-x-1 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Save</span>
              </button>
            </div>
          </div>

          {/* JSON Option */}
          <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-xl flex items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-slate-800 text-slate-200 rounded-lg">
                <FileCode className="w-5 h-5 text-cyan-400" aria-hidden="true" />
              </div>
              <div>
                <strong className="text-sm font-semibold text-white block">
                  Structured JSON Data (.json)
                </strong>
                <span className="text-xs text-slate-400">
                  Machine-readable for data integration, IoT gateways, and backups
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCopy('json')}
                aria-label="Copy JSON to clipboard"
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 transition-colors flex items-center space-x-1 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              >
                {copiedType === 'json' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => handleDownload('json')}
                aria-label="Download JSON file"
                className="px-3 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold rounded-lg shadow-sm transition-colors flex items-center space-x-1 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Save</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-3 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
});

ExportModal.displayName = 'ExportModal';
