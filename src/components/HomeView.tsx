import {
  ArrowRight,
  Bell,
  CalendarHeart,
  FileText,
  HeartPulse,
  PhoneCall,
  Pill,
  Stethoscope,
} from 'lucide-react';
import { LANGUAGES } from '../config/languages';
import {
  FlowId,
  LanguageCode,
  MedicineItem,
  ReminderItem,
  WomensHealthData,
} from '../types/health';

interface HomeViewProps {
  language: LanguageCode;
  medicines: MedicineItem[];
  reminders: ReminderItem[];
  womensHealth: WomensHealthData;
  onOpenFlow: (flow: FlowId) => void;
}

function getCycleDay(lastPeriodStart: string): number {
  const start = new Date(lastPeriodStart);
  if (Number.isNaN(start.getTime())) return 1;
  const diffDays = Math.floor((Date.now() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(1, diffDays + 1);
}

export function HomeView({
  language,
  medicines,
  reminders,
  womensHealth,
  onOpenFlow,
}: HomeViewProps) {
  const lang = LANGUAGES[language];
  const takenCount = medicines.filter((m) => m.status === 'taken').length;
  const activeReminderCount = reminders.filter((r) => r.enabled).length;
  const cycleDay = getCycleDay(womensHealth.lastPeriodStart);

  const cards: {
    id: FlowId;
    title: string;
    desc: string;
    meta: string;
    icon: typeof HeartPulse;
    urgent?: boolean;
  }[] = [
    {
      id: 'symptoms',
      title: lang.ui.flowSymptomsTitle,
      desc: lang.ui.flowSymptomsDesc,
      meta: lang.ui.homeMetaSymptoms,
      icon: HeartPulse,
    },
    {
      id: 'doctor_search',
      title: lang.ui.flowDoctorTitle,
      desc: lang.ui.flowDoctorDesc,
      meta: lang.ui.homeMetaDoctor,
      icon: Stethoscope,
    },
    {
      id: 'report_explainer',
      title: lang.ui.flowReportTitle,
      desc: lang.ui.flowReportDesc,
      meta: lang.ui.homeMetaReport,
      icon: FileText,
    },
    {
      id: 'medicines',
      title: lang.ui.flowMedicinesTitle,
      desc: lang.ui.flowMedicinesDesc,
      meta: lang.ui.homeMetaMedicines(takenCount, medicines.length),
      icon: Pill,
    },
    {
      id: 'reminders',
      title: lang.ui.flowRemindersTitle,
      desc: lang.ui.flowRemindersDesc,
      meta: lang.ui.homeMetaReminders(activeReminderCount),
      icon: Bell,
    },
    {
      id: 'womens_health',
      title: lang.ui.flowWomensTitle,
      desc: lang.ui.flowWomensDesc,
      meta: lang.ui.homeMetaWomens(cycleDay),
      icon: CalendarHeart,
    },
    {
      id: 'emergency',
      title: lang.ui.flowEmergencyTitle,
      desc: lang.ui.flowEmergencyDesc,
      meta: lang.ui.homeMetaEmergency,
      icon: PhoneCall,
      urgent: true,
    },
  ];

  return (
    <section aria-labelledby="home-heading" className="space-y-6">
      <div className="health-card space-y-3 p-6 sm:p-8">
        <h1
          id="home-heading"
          className="text-2xl font-bold tracking-tight text-[#14221d] sm:text-3xl"
        >
          {lang.ui.homeTitle}
        </h1>
        <p className="text-base text-[#43574f]">{lang.ui.homeSubtitle}</p>
        <ul className="grid grid-cols-1 gap-2 pt-1 text-base font-medium text-[#0d6e52] sm:grid-cols-2 lg:grid-cols-3">
          {lang.ui.homeExamples.map((example) => (
            <li key={example} className="rounded-2xl bg-[#f5f7f6] px-4 py-2.5 text-[#14221d]">
              {example}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          const spanFull = idx === cards.length - 1 ? 'md:col-span-2' : '';

          return (
            <article
              key={card.id}
              className={`health-card flex flex-col justify-between gap-5 p-6 ${spanFull} ${
                card.urgent ? 'border-[#efb8b8] bg-[#fff7f7]' : ''
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                      card.urgent
                        ? 'bg-[#fee2e2] text-[#b91c1c]'
                        : 'bg-[#e7f3ee] text-[#0d6e52]'
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h2
                      className={`text-xl font-bold ${
                        card.urgent ? 'text-[#7f1d1d]' : 'text-[#14221d]'
                      }`}
                    >
                      {card.title}
                    </h2>
                    <p className="text-sm font-medium text-[#43574f] tabular-nums">
                      {card.meta}
                    </p>
                  </div>
                </div>
                <p className="text-base leading-relaxed text-[#43574f]">{card.desc}</p>
              </div>

              <button
                type="button"
                onClick={() => onOpenFlow(card.id)}
                className={`health-btn focus-ring flex w-full items-center justify-between px-6 text-lg font-bold ${
                  card.urgent
                    ? 'bg-[#b91c1c] text-white hover:bg-[#991b1b]'
                    : 'bg-[#0d6e52] text-white hover:bg-[#09543e]'
                }`}
              >
                <span>{card.title}</span>
                <ArrowRight className="h-6 w-6 shrink-0" aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
