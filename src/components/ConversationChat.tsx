import {
  BellRing,
  CalendarCheck,
  Clock,
  FileText,
  Heart,
  MapPin,
  MessageSquare,
  PhoneCall,
  Pill,
  Stethoscope,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { CONVERSATION_STRINGS } from '../config/conversationStrings';
import { LANGUAGES } from '../config/languages';
import {
  EMERGENCY_HELPLINES,
  SAMPLE_MEDICINE_TRANSLATIONS,
} from '../data/sampleData';
import { TranslationService } from '../services/TranslationService';
import { VoiceLocaleManager } from '../services/VoiceLocaleManager';
import {
  ChatMessage,
  DoctorOption,
  LanguageCode,
  MedicineItem,
} from '../types/health';

interface ConversationChatProps {
  language: LanguageCode;
  messages: ChatMessage[];
  medicines: MedicineItem[];
  onSelectDoctorDetails: (index: number) => void;
  onBookDoctor: (doc: DoctorOption) => void;
  onToggleMedicine: (id: string) => void;
}

export function ConversationChat({
  language,
  messages,
  medicines,
  onSelectDoctorDetails,
  onBookDoctor,
  onToggleMedicine,
}: ConversationChatProps) {
  const lang = LANGUAGES[language];
  const conv = CONVERSATION_STRINGS[language];
  const visibleMessages = messages.slice(-50);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [visibleMessages.length]);

  const renderAttachment = (msg: ChatMessage) => {
    const att = msg.attachment;
    if (!att) return null;

    if (att.type === 'doctors' && att.doctors && att.doctors.length > 0) {
      return (
        <div className="mt-3 grid grid-cols-1 gap-3">
          {att.doctors.map((doc, idx) => (
            <div
              key={doc.id}
              className="rounded-[20px] border border-[#cfdcd5] bg-[#f8faf9] p-4 text-[#14221d]"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-bold text-[#00897B]">
                    {conv.labels.doctorPrefix} {idx + 1}
                  </span>
                  <h3 className="text-lg font-bold text-[#14221d]">{doc.name}</h3>
                  <p className="text-sm font-medium text-[#43574f]">
                    {doc.specialtyLabels[language]}
                  </p>
                </div>
                <span className="text-base font-bold text-[#00897B] tabular-nums">{doc.fee}</span>
              </div>

              <div className="mt-2.5 grid grid-cols-1 gap-1.5 text-sm text-[#43574f] sm:grid-cols-2">
                <p className="flex items-center gap-1.5">
                  <Stethoscope className="h-4 w-4 shrink-0 text-[#00897B]" aria-hidden="true" />
                  <span>{doc.clinic}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#00897B]" aria-hidden="true" />
                  <span>
                    {doc.area} · {TranslationService.formatDistance(doc.distance, language)}
                  </span>
                </p>
                <p className="flex items-center gap-1.5 sm:col-span-2">
                  <Clock className="h-4 w-4 shrink-0 text-[#00897B]" aria-hidden="true" />
                  <span>
                    {conv.labels.available}: {TranslationService.formatTimings(doc.timings, language)}
                  </span>
                </p>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onSelectDoctorDetails(idx)}
                  className="focus-ring min-h-[48px] flex-1 rounded-2xl border border-[#00897B] bg-white px-4 py-2 text-sm font-bold text-[#00897B] hover:bg-[#edf8f4]"
                >
                  {conv.labels.detailsBtn}
                </button>
                <button
                  type="button"
                  onClick={() => onBookDoctor(doc)}
                  className="focus-ring min-h-[48px] flex-1 rounded-2xl bg-[#00897B] px-4 py-2 text-sm font-bold text-white hover:bg-[#00796B]"
                >
                  {conv.labels.bookBtn}
                </button>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (att.type === 'doctor_detail' && att.doctor) {
      const doc = att.doctor;
      return (
        <div className="mt-3 rounded-[20px] border-2 border-[#00897B] bg-[#f8faf9] p-4 text-[#14221d]">
          <h3 className="text-lg font-bold text-[#14221d]">{doc.name}</h3>
          <p className="text-sm font-semibold text-[#00897B]">{doc.specialtyLabels[language]}</p>
          <dl className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-[#43574f]">{conv.labels.clinic}</dt>
              <dd className="font-bold">{doc.clinic}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#43574f]">{conv.labels.area}</dt>
              <dd className="font-bold">{doc.area}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#43574f]">{conv.labels.address}</dt>
              <dd>{doc.address}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#43574f]">{conv.labels.distance}</dt>
              <dd className="font-bold">{TranslationService.formatDistance(doc.distance, language)}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#43574f]">{conv.labels.fee}</dt>
              <dd className="font-bold text-[#00897B]">{doc.fee}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#43574f]">{conv.labels.available}</dt>
              <dd className="font-bold">{TranslationService.formatTimings(doc.timings, language)}</dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={() => onBookDoctor(doc)}
            className="focus-ring mt-4 min-h-[52px] w-full rounded-2xl bg-[#00897B] px-5 py-2.5 text-base font-bold text-white hover:bg-[#00796B]"
          >
            {conv.labels.bookBtn}
          </button>
        </div>
      );
    }

    if (att.type === 'booking_confirmed' && att.booking) {
      const b = att.booking;
      return (
        <div className="mt-3 rounded-[20px] border-2 border-[#00897B] bg-[#edf8f4] p-4 text-[#14221d]">
          <div className="flex items-center gap-2 text-[#00897B]">
            <CalendarCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="text-sm font-bold">{conv.labels.bookedBadge}</span>
          </div>
          <p className="mt-1.5 text-lg font-bold">{b.doctorName}</p>
          <p className="text-sm text-[#43574f]">
            {b.clinic} · {b.area} · {b.fee}
          </p>
          <p className="mt-1 text-sm font-medium text-[#14221d]">
            {conv.labels.available}: {TranslationService.formatTimings(b.timings, language)}
          </p>
        </div>
      );
    }

    if (att.type === 'reminder_saved' && att.reminder) {
      const r = att.reminder;
      return (
        <div className="mt-3 rounded-[20px] border-2 border-[#00897B] bg-[#edf8f4] p-4 text-[#14221d]">
          <div className="flex items-center gap-2 text-[#00897B]">
            <BellRing className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="text-base font-bold">{r.title}</span>
          </div>
          <p className="mt-1 text-sm font-semibold text-[#43574f]">
            {r.displayTime || r.time}{' '}
            {r.scheduledDate
              ? `· ${VoiceLocaleManager.formatDate(new Date(`${r.scheduledDate}T00:00:00`), language)}`
              : ''}
          </p>
        </div>
      );
    }

    if (att.type === 'medicines_list') {
      return (
        <div className="mt-3 space-y-2">
          {medicines.map((med) => {
            const loc = SAMPLE_MEDICINE_TRANSLATIONS[med.id]?.[language];
            const isTaken = med.status === 'taken';
            return (
              <div
                key={med.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#cfdcd5] bg-[#f8faf9] p-3"
              >
                <div className="flex items-center gap-2.5">
                  <Pill className="h-4 w-4 shrink-0 text-[#00897B]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-[#14221d]">
                      {loc?.name ?? med.name}
                    </p>
                    <p className="text-xs text-[#43574f]">
                      {loc?.slotLabel ?? med.slotLabel} · {med.scheduledTime}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleMedicine(med.id)}
                  className={`focus-ring min-h-[44px] rounded-xl px-3.5 text-sm font-bold ${
                    isTaken
                      ? 'border border-[#00897B] bg-[#edf8f4] text-[#00897B]'
                      : 'bg-[#00897B] text-white'
                  }`}
                >
                  {isTaken ? lang.ui.takenLabel : lang.ui.markTaken}
                </button>
              </div>
            );
          })}
        </div>
      );
    }

    if (att.type === 'report_values' && att.reportValues) {
      return (
        <div className="mt-3 space-y-2.5">
          {att.reportValues.map((item) => {
            const statusColor =
              item.status === 'within'
                ? 'text-[#0d6e52]'
                : item.status === 'above'
                ? 'text-[#b45309]'
                : 'text-[#b91c1c]';
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-[#cfdcd5] bg-[#f8faf9] p-3.5 text-[#14221d]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 shrink-0 text-[#00897B]" aria-hidden="true" />
                    <span className="text-sm font-bold">{item.testName[language]}</span>
                  </div>
                  <span className="text-sm font-bold tabular-nums">{item.value}</span>
                </div>
                <p className={`mt-1 text-xs font-bold ${statusColor}`}>
                  {item.statusLabels[language]} · {item.normalRange}
                </p>
                <p className="mt-1 text-xs text-[#43574f]">{item.plainNote[language]}</p>
              </div>
            );
          })}
        </div>
      );
    }

    if (att.type === 'womens_estimate' && att.womensEstimate) {
      const est = att.womensEstimate;
      return (
        <div className="mt-3 rounded-[20px] border border-[#d6c2df] bg-[#faf5fc] p-4 text-[#14221d]">
          <div className="flex items-center gap-2 text-[#7e22ce]">
            <Heart className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="text-base font-bold">{est.estimatedNextPeriod}</span>
          </div>
          <p className="mt-1.5 text-xs font-medium text-[#43574f]">
            {conv.labels.lastPeriodShort}:{' '}
            {VoiceLocaleManager.formatDate(new Date(`${est.lastPeriodStart}T00:00:00`), language)} ·{' '}
            {conv.labels.cycleLengthShort}: {est.cycleLengthDays}
          </p>
          <p className="mt-2 text-xs font-semibold text-[#7e22ce]">
            {lang.ui.alwaysConsultDoctor}
          </p>
        </div>
      );
    }

    if (att.type === 'emergency_card') {
      return (
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {EMERGENCY_HELPLINES.slice(0, 2).map((line) => (
            <a
              key={line.id}
              href={`tel:${line.number}`}
              className="focus-ring flex min-h-[52px] items-center justify-between rounded-2xl border border-[#e5b5b5] bg-[#fef2f2] px-4 py-2 text-[#991b1b] hover:bg-[#fee2e2]"
            >
              <span className="text-sm font-bold">{line.labels[language]}</span>
              <span className="inline-flex items-center gap-1.5 text-base font-extrabold">
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                {line.number}
              </span>
            </a>
          ))}
        </div>
      );
    }

    return null;
  };

  return (
    <section aria-labelledby="chat-heading" className="health-card flex flex-col p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <MessageSquare className="h-5 w-5 text-[#00897B]" aria-hidden="true" />
          <h2 id="chat-heading" className="text-lg font-bold text-[#14221d]">
            {lang.ui.chatTitle}
          </h2>
        </div>
        <span className="text-xs font-semibold text-[#43574f] tabular-nums">
          {visibleMessages.length} / 50
        </span>
      </div>

      <div className="h-[430px] space-y-4 overflow-y-auto rounded-[20px] bg-[#f5f7f6] p-4 sm:h-[480px]">
        {visibleMessages.length === 0 ? (
          <p className="text-base text-[#43574f]">{lang.ui.chatEmpty}</p>
        ) : (
          visibleMessages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <span className="mb-1 px-1 text-xs font-semibold text-[#43574f]">
                  {isUser ? lang.ui.youLabel : lang.ui.assistantLabel} · {msg.timestamp}
                </span>
                <div
                  className={`max-w-[92%] rounded-[22px] px-4 py-3 text-base leading-relaxed sm:max-w-[85%] sm:text-lg ${
                    isUser
                      ? 'bg-[#00897B] font-medium text-white'
                      : 'border border-[#d6e2dc] bg-white text-[#14221d] shadow-xs'
                  }`}
                >
                  <p>{msg.text}</p>
                  {!isUser && renderAttachment(msg)}
                </div>
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>
    </section>
  );
}
