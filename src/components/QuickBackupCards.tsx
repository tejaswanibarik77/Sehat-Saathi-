import { FileText, Heart, PhoneCall, Pill, Stethoscope } from 'lucide-react';
import { CONVERSATION_STRINGS } from '../config/conversationStrings';
import { LANGUAGES } from '../config/languages';
import { TranslationService } from '../services/TranslationService';
import { LanguageCode } from '../types/health';

interface QuickBackupCardsProps {
  language: LanguageCode;
  onSelectCommand: (phrase: string) => void;
}

export function QuickBackupCards({
  language,
  onSelectCommand,
}: QuickBackupCardsProps) {
  const lang = LANGUAGES[language];
  const conv = CONVERSATION_STRINGS[language];
  const tapCommands = TranslationService.getTapCommands(language);

  const cards = [
    {
      id: 'report',
      title: lang.ui.flowReportTitle,
      command: tapCommands.explainReport,
      icon: FileText,
      tone: 'border-[#cfdcd5] bg-white hover:border-[#00897B] hover:bg-[#edf8f4] text-[#14221d]',
      iconColor: 'text-[#00897B]',
    },
    {
      id: 'medicines',
      title: lang.ui.flowMedicinesTitle,
      command: tapCommands.forgotMedicine,
      icon: Pill,
      tone: 'border-[#cfdcd5] bg-white hover:border-[#00897B] hover:bg-[#edf8f4] text-[#14221d]',
      iconColor: 'text-[#00897B]',
    },
    {
      id: 'doctor',
      title: lang.ui.flowDoctorTitle,
      command: tapCommands.findDoctor,
      icon: Stethoscope,
      tone: 'border-[#cfdcd5] bg-white hover:border-[#00897B] hover:bg-[#edf8f4] text-[#14221d]',
      iconColor: 'text-[#00897B]',
    },
    {
      id: 'womens',
      title: lang.ui.flowWomensTitle,
      command: tapCommands.womensHealth,
      icon: Heart,
      tone: 'border-[#cfdcd5] bg-white hover:border-[#00897B] hover:bg-[#edf8f4] text-[#14221d]',
      iconColor: 'text-[#9333ea]',
    },
    {
      id: 'emergency',
      title: lang.ui.flowEmergencyTitle,
      command: tapCommands.emergency,
      icon: PhoneCall,
      tone: 'border-[#e5b5b5] bg-[#fef2f2] hover:bg-[#fee2e2] text-[#991b1b]',
      iconColor: 'text-[#b91c1c]',
    },
  ];

  return (
    <section aria-labelledby="backup-cards-heading" className="space-y-3">
      <h2 id="backup-cards-heading" className="text-sm font-semibold text-[#43574f]">
        {conv.labels.backupCardsHeading}
      </h2>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectCommand(card.command)}
              className={`focus-ring flex min-h-[82px] flex-col items-center justify-center gap-2 rounded-[20px] border p-4 text-center shadow-xs transition-colors ${card.tone}`}
            >
              <Icon className={`h-6 w-6 shrink-0 ${card.iconColor}`} aria-hidden="true" />
              <span className="text-sm font-bold leading-snug">{card.title}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
