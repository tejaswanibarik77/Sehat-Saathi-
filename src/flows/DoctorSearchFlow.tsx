import { CalendarCheck2, MapPin, Search, Stethoscope } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { LANGUAGES } from '../config/languages';
import { SAMPLE_DOCTORS } from '../data/sampleData';
import { DoctorSpecialty, LanguageCode } from '../types/health';

interface DoctorSearchFlowProps {
  language: LanguageCode;
  selectedSpecialty: DoctorSpecialty;
  area: string;
  bookedDoctorId: string | null;
  onSelectSpecialty: (spec: DoctorSpecialty) => void;
  onSearchArea: (area: string) => void;
  onBookDoctor: (doctorId: string, doctorName: string, area: string) => void;
  onFindDoctorPrompt?: () => void;
}

const SPECIALTY_OPTIONS: { id: DoctorSpecialty; labelKey: string }[] = [
  { id: 'cardiologist', labelKey: 'cardiologist' },
  { id: 'gynecologist', labelKey: 'gynecologist' },
  { id: 'physician', labelKey: 'physician' },
  { id: 'pediatrician', labelKey: 'pediatrician' },
];

export function DoctorSearchFlow({
  language,
  selectedSpecialty,
  area,
  bookedDoctorId,
  onSelectSpecialty,
  onSearchArea,
  onBookDoctor,
}: DoctorSearchFlowProps) {
  const lang = LANGUAGES[language];
  const [areaInput, setAreaInput] = useState(area);

  const matchingDoctors = SAMPLE_DOCTORS.filter((d) =>
    selectedSpecialty === 'general' ? true : d.specialty === selectedSpecialty
  );
  const displayDoctors = matchingDoctors.length > 0 ? matchingDoctors : SAMPLE_DOCTORS;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!areaInput.trim()) return;
    onSearchArea(areaInput.trim());
  };

  return (
    <section aria-labelledby="doctor-heading" className="space-y-6">
      <div className="health-card space-y-5 p-6 sm:p-8">
        <div>
          <h1
            id="doctor-heading"
            className="text-2xl font-bold tracking-tight text-[#14221d] sm:text-3xl"
          >
            {lang.ui.flowDoctorTitle}
          </h1>
          <p className="mt-2 text-base text-[#43574f]">
            {lang.ui.doctorSearchIntro} {lang.ui.alwaysConsultDoctor}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SPECIALTY_OPTIONS.map((opt) => {
            const sample = SAMPLE_DOCTORS.find((d) => d.specialty === opt.id);
            const label = sample?.specialtyLabels[language] ?? opt.id;
            const active = selectedSpecialty === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectSpecialty(opt.id)}
                className={`health-btn focus-ring flex items-center justify-center px-4 text-center text-base font-bold ${
                  active
                    ? 'bg-[#0d6e52] text-white'
                    : 'border border-[#cfdcd5] bg-[#f5f7f6] text-[#14221d] hover:bg-[#e7f3ee]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={areaInput}
            onChange={(e) => setAreaInput(e.target.value)}
            placeholder={lang.ui.doctorAreaPlaceholder}
            aria-label={lang.ui.doctorAreaPlaceholder}
            className="focus-ring min-h-[60px] flex-1 rounded-[20px] border border-[#cfdcd5] bg-[#f8faf9] px-4 text-base text-[#14221d]"
          />
          <button
            type="submit"
            className="health-btn focus-ring inline-flex items-center justify-center gap-2 bg-[#14221d] px-6 text-lg font-bold text-white hover:bg-[#243831]"
          >
            <Search className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{lang.ui.doctorSearchBtn}</span>
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {displayDoctors.map((doc) => {
          const isBooked = bookedDoctorId === doc.id;
          const displayArea = area.trim() || doc.areaHint;
          return (
            <article
              key={doc.id}
              className={`health-card flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center ${
                isBooked ? 'border-2 border-[#0d6e52] bg-[#f0f9f5]' : ''
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0d6e52]">
                  <Stethoscope className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{doc.specialtyLabels[language]}</span>
                </div>
                <h2 className="text-xl font-bold text-[#14221d]">{doc.name}</h2>
                <p className="flex items-center gap-1.5 text-base text-[#43574f]">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {doc.clinic} · {displayArea} · {doc.timings}
                  </span>
                </p>
                {isBooked && (
                  <p className="text-sm font-bold text-[#0d6e52]">
                    {lang.ui.doctorBookedLabel}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => onBookDoctor(doc.id, doc.name, displayArea)}
                className={`health-btn focus-ring inline-flex min-w-[210px] items-center justify-center gap-2 px-6 text-lg font-bold ${
                  isBooked
                    ? 'border border-[#0d6e52] bg-white text-[#0d6e52]'
                    : 'bg-[#0d6e52] text-white hover:bg-[#09543e]'
                }`}
              >
                <CalendarCheck2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{lang.ui.doctorBookBtn}</span>
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
