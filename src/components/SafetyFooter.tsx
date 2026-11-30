import { ShieldCheck } from 'lucide-react';
import { LANGUAGES } from '../config/languages';
import { LanguageCode } from '../types/health';

interface SafetyFooterProps {
  language: LanguageCode;
}

export function SafetyFooter({ language }: SafetyFooterProps) {
  const langConfig = LANGUAGES[language];

  return (
    <footer className="mt-8 border-t border-[#dde6e1] pt-6 pb-8">
      <div className="health-card flex flex-col gap-3 bg-[#f9fbfa] p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#0d6e52]" aria-hidden="true" />
          <div className="space-y-1.5 text-sm leading-relaxed text-[#43574f]">
            <p className="text-base font-bold text-[#14221d]">
              {langConfig.ui.alwaysConsultDoctor}
            </p>
            <p>{langConfig.ui.sessionPrivacyNote}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
