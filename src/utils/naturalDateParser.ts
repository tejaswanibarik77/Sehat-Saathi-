import { VoiceLocaleManager } from '../services/VoiceLocaleManager';
import { LanguageCode } from '../types/health';

export interface ParsedReminderTime {
  dateObj: Date;
  scheduledDate: string; // YYYY-MM-DD
  scheduledDateISO: string;
  timeHHMM: string; // HH:MM
  isTomorrow: boolean;
  displayTime: Record<LanguageCode, string>;
}

const TOMORROW_WORDS = [
  'tomorrow',
  'tmrw',
  'kal',
  'कल',
  'আগামীকাল',
  'কাল',
  'ଆସନ୍ତାକାଲି',
  'କାଲି',
  'நாளை',
  'రేపు',
  'उद्या',
];

const TODAY_WORDS = [
  'today',
  'tonight',
  'aaj',
  'आज',
  'আজ',
  'ଆଜି',
  'இன்று',
  'ఈ రోజు',
  'ఈరోజు',
];

const MORNING_WORDS = [
  'morning',
  'subah',
  'सुबह',
  'সকাল',
  'ସକାଳ',
  'காலை',
  'ఉదయం',
  'सकाळ',
  'सकाळी',
];

const AFTERNOON_WORDS = [
  'afternoon',
  'noon',
  'dopahar',
  'दोपहर',
  'দুপুর',
  'ମଧ୍ୟାହ୍ନ',
  'மதியம்',
  'మధ్యాహ్నం',
  'दुपार',
  'दुपारी',
];

const EVENING_WORDS = [
  'evening',
  'shaam',
  'शाम',
  'সন্ধ্যা',
  'ସନ୍ଧ୍ୟା',
  'மாலை',
  'సాయంత్రం',
  'संध्याकाळ',
  'सायंकाळी',
];

const NIGHT_WORDS = [
  'tonight',
  'night',
  'raat',
  'रात',
  'রাত',
  'ରାତି',
  'இரவு',
  'రాత్రి',
  'रात्र',
  'रात्री',
];

/**
 * Normalizes Devanagari, Bengali, Odia, Tamil, and Telugu digits to ASCII 0-9.
 */
export function normalizeDigits(input: string): string {
  const digitBlocks = [
    0x0966, // Devanagari ०-९
    0x09e6, // Bengali ০-৯
    0x0b66, // Odia ୦-୯
    0x0be6, // Tamil ௦-௯
    0x0c66, // Telugu ౦-౯
  ];
  let out = input;
  for (const zeroCode of digitBlocks) {
    out = out.replace(
      new RegExp(`[${String.fromCharCode(zeroCode)}-${String.fromCharCode(zeroCode + 9)}]`, 'g'),
      (ch) => String(ch.charCodeAt(0) - zeroCode)
    );
  }
  return out;
}

function includesWord(text: string, list: string[]): boolean {
  return list.some((w) => text.includes(w));
}

function format12HourLocalized(hours24: number, minutes: number, lang: LanguageCode): string {
  const h12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const mm = String(minutes).padStart(2, '0');
  const timeCore = minutes === 0 ? `${h12}` : `${h12}:${mm}`;

  if (lang === 'en') {
    const suffix = hours24 >= 12 ? 'PM' : 'AM';
    return `${timeCore} ${suffix}`;
  }

  const periodLabels: Record<
    Exclude<LanguageCode, 'en'>,
    { morning: string; afternoon: string; evening: string; night: string }
  > = {
    hi: { morning: 'सुबह', afternoon: 'दोपहर', evening: 'शाम', night: 'रात' },
    bn: { morning: 'সকাল', afternoon: 'দুপুর', evening: 'সন্ধ্যা', night: 'রাত' },
    or: { morning: 'ସକାଳ', afternoon: 'ମଧ୍ୟାହ୍ନ', evening: 'ସନ୍ଧ୍ୟା', night: 'ରାତି' },
    ta: { morning: 'காலை', afternoon: 'மதியம்', evening: 'மாலை', night: 'இரவு' },
    te: { morning: 'ఉదయం', afternoon: 'మధ్యాహ్నం', evening: 'సాయంత్రం', night: 'రాత్రి' },
    mr: { morning: 'सकाळी', afternoon: 'दुपारी', evening: 'सायंकाळी', night: 'रात्री' },
  };

  const p = periodLabels[lang];
  const period =
    hours24 < 12 ? p.morning : hours24 < 17 ? p.afternoon : hours24 < 20 ? p.evening : p.night;

  return `${period} ${timeCore}`;
}

function buildDisplayMap(
  isTomorrow: boolean,
  hours24: number,
  minutes: number
): Record<LanguageCode, string> {
  return {
    en: `${isTomorrow ? 'tomorrow' : 'today'} at ${format12HourLocalized(hours24, minutes, 'en')}`,
    hi: `${isTomorrow ? 'कल' : 'आज'} ${format12HourLocalized(hours24, minutes, 'hi')} बजे`,
    bn: `${isTomorrow ? 'আগামীকাল' : 'আজ'} ${format12HourLocalized(hours24, minutes, 'bn')}টা`,
    or: `${isTomorrow ? 'ଆସନ୍ତାକାଲି' : 'ଆଜି'} ${format12HourLocalized(hours24, minutes, 'or')} ଟା`,
    ta: `${isTomorrow ? 'நாளை' : 'இன்று'} ${format12HourLocalized(hours24, minutes, 'ta')} மணி`,
    te: `${isTomorrow ? 'రేపు' : 'ఈ రోజు'} ${format12HourLocalized(hours24, minutes, 'te')} గంటలకు`,
    mr: `${isTomorrow ? 'उद्या' : 'आज'} ${format12HourLocalized(hours24, minutes, 'mr')} वाजता`,
  };
}

function toLocalYYYYMMDD(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * Converts natural spoken time phrases across all 7 languages
 * ("Tomorrow 10 AM", "कल सुबह 10 बजे", "5 मिनट में", "আগামীকাল সকাল 10টা") into a Date object.
 */
export function parseNaturalReminderTime(rawInput: string): ParsedReminderTime | null {
  const text = normalizeDigits((rawInput || '').trim().toLowerCase());
  if (!text) return null;

  const now = new Date();

  // Relative minutes / hours in English or regional languages
  const relEnMatch = text.match(/(?:in|after)\s+(\d{1,3})\s*(min|minute|minutes|hr|hour|hours)/i);
  const relRegMatch = text.match(
    /(\d{1,3})\s*(मिनट|घंटे|घंटा|মিনিট|ঘণ্টা|ମିନିଟ୍|ଘଣ୍ଟା|நிமிடம்|மணி|నిమిష|గంట|मिनिट|तास)/i
  );
  const relMatch = relEnMatch || relRegMatch;
  if (relMatch) {
    const qty = parseInt(relMatch[1], 10);
    const unit = relMatch[2].toLowerCase();
    const isHour =
      unit.startsWith('hr') ||
      unit.startsWith('hour') ||
      ['घंटे', 'घंटा', 'ঘণ্টা', 'ଘଣ୍ଟା', 'மணி', 'గంట', 'तास'].some((h) => unit.includes(h));
    const ms = isHour ? qty * 3600_000 : qty * 60_000;
    const target = new Date(now.getTime() + ms);
    const isTomorrow = toLocalYYYYMMDD(target) !== toLocalYYYYMMDD(now);
    const hh = target.getHours();
    const mm = target.getMinutes();
    return {
      dateObj: target,
      scheduledDate: toLocalYYYYMMDD(target),
      scheduledDateISO: target.toISOString(),
      timeHHMM: `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`,
      isTomorrow,
      displayTime: buildDisplayMap(isTomorrow, hh, mm),
    };
  }

  let isTomorrow = includesWord(text, TOMORROW_WORDS);
  const explicitlyToday = includesWord(text, TODAY_WORDS);

  let hours: number | null = null;
  let minutes = 0;

  // Match "10:30 AM", "10 AM", "10 बजे", "10টা", "10 மணி", "10 वाजता", "20:30"
  const timeMatch = text.match(/(?:^|\s)(\d{1,2})(?::(\d{2}))?\s*(am|pm|a\.m\.|p\.m\.)?/i);
  if (timeMatch) {
    const rawH = parseInt(timeMatch[1], 10);
    const rawM = timeMatch[2] ? parseInt(timeMatch[2], 10) : 0;
    const meridiem = timeMatch[3]?.replace(/\./g, '').toLowerCase();

    if (rawH >= 0 && rawH <= 23 && rawM >= 0 && rawM <= 59) {
      hours = rawH;
      minutes = rawM;

      if (meridiem === 'pm' && hours < 12) {
        hours += 12;
      } else if (meridiem === 'am' && hours === 12) {
        hours = 0;
      } else if (!meridiem) {
        if (
          (includesWord(text, EVENING_WORDS) ||
            includesWord(text, NIGHT_WORDS) ||
            includesWord(text, AFTERNOON_WORDS)) &&
          hours >= 1 &&
          hours <= 11
        ) {
          hours += 12;
        }
      }
    }
  }

  // Fallback to general period words ("Tomorrow morning", "कल सुबह", "Tonight")
  if (hours === null) {
    if (includesWord(text, MORNING_WORDS)) {
      hours = 8;
      minutes = 0;
    } else if (includesWord(text, AFTERNOON_WORDS)) {
      hours = 14;
      minutes = 0;
    } else if (includesWord(text, EVENING_WORDS)) {
      hours = 19;
      minutes = 0;
    } else if (includesWord(text, NIGHT_WORDS)) {
      hours = 21;
      minutes = 0;
    }
  }

  if (hours === null) {
    return null;
  }

  const target = new Date(now);
  if (isTomorrow) {
    target.setDate(target.getDate() + 1);
  }
  target.setHours(hours, minutes, 0, 0);

  if (!isTomorrow && !explicitlyToday && target.getTime() <= now.getTime()) {
    target.setDate(target.getDate() + 1);
    isTomorrow = true;
  }

  return {
    dateObj: target,
    scheduledDate: toLocalYYYYMMDD(target),
    scheduledDateISO: target.toISOString(),
    timeHHMM: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`,
    isTomorrow,
    displayTime: buildDisplayMap(isTomorrow, hours, minutes),
  };
}

const MONTH_NAMES: Record<string, number> = {
  jan: 0, january: 0, जनवरी: 0, জানুয়ারি: 0, ଜାନୁଆରୀ: 0, ஜனவரி: 0, జనవరి: 0, जानेवारी: 0,
  feb: 1, february: 1, फरवरी: 1, ফেব্রুয়ারি: 1, ଫେବୃଆରୀ: 1, பிப்ரவரி: 1, ఫిబ్రవరి: 1, फेब्रुवारी: 1,
  mar: 2, march: 2, मार्च: 2, মার্চ: 2, ମାର୍ଚ୍ଚ: 2, மார்ச்: 2, మార్చి: 2,
  apr: 3, april: 3, अप्रैल: 3, এপ্রিল: 3, ଅପ୍ରେଲ: 3, ஏப்ரல்: 3, ఏప్రిల్: 3, एप्रिल: 3,
  may: 4, मई: 4, মে: 4, ମଇ: 4, மே: 4, మే: 4, मे: 4,
  jun: 5, june: 5, जून: 5, জুন: 5, ଜୁନ୍: 5, ஜூன்: 5, జూన్: 5,
  jul: 6, july: 6, जुलाई: 6, জুলাই: 6, ଜୁଲାଇ: 6, ஜூலை: 6, జూలై: 6, जुलै: 6,
  aug: 7, august: 7, अगस्त: 7, আগস্ট: 7, ଅଗଷ୍ଟ: 7, ஆகஸ்ட்: 7, ఆగస్టు: 7, ऑगस्ट: 7,
  sep: 8, sept: 8, september: 8, सितंबर: 8, সেপ্টেম্বর: 8, ସେପ୍ଟେମ୍ବର: 8, செப்டம்பர்: 8, సెప్టెంబర్: 8, सप्टेंबर: 8,
  oct: 9, october: 9, अक्टूबर: 9, অক্টোবর: 9, ଅକ୍ଟୋବର: 9, அக்டோபர்: 9, అక్టోబర్: 9, ऑक्टोबर: 9,
  nov: 10, november: 10, नवंबर: 10, नवम्बर: 10, নভেম্বর: 10, ନଭେମ୍ବର: 10, நவம்பர்: 10, నవంబర్: 10, नोव्हेंबर: 10,
  dec: 11, december: 11, दिसंबर: 11, दिसम्बर: 11, ডিসেম্বর: 11, ଡିସେମ୍ବର: 11, டிசம்பர்: 11, డిసెంబర్: 11, डिसेंबर: 11,
};

/**
 * Parses spoken past dates across all 7 languages and formats displayDate
 * strictly in the active language locale using VoiceLocaleManager.
 */
export function parseSpokenCalendarDate(
  rawInput: string,
  language: LanguageCode = 'en'
): { isoDate: string; displayDate: string } | null {
  const text = normalizeDigits((rawInput || '').trim().toLowerCase());
  if (!text) return null;
  const now = new Date();

  const formatResult = (d: Date) => ({
    isoDate: toLocalYYYYMMDD(d),
    displayDate: VoiceLocaleManager.formatDate(d, language),
  });

  if (
    includesWord(text, ['today', 'आज', 'আজ', 'ଆଜି', 'இன்று', 'ఈ రోజు', 'ఈరోజు'])
  ) {
    return formatResult(now);
  }

  if (
    includesWord(text, [
      'yesterday',
      'कल',
      'গতকাল',
      'ଗତକାଲି',
      'நேற்று',
      'నిన్న',
      'काल',
    ])
  ) {
    const d = new Date(now);
    d.setDate(d.getDate() - 1);
    return formatResult(d);
  }

  const daysAgoMatch = text.match(
    /(\d{1,2})\s*(?:days?|दिन|দিন|ଦିନ|நாட்கள்|நாள்|రోజుల|రోజులు|दिवसांपूर्वी|दिवस)\s*(?:ago|back|पहले|আগে|ପୂର୍ବରୁ|முன்பு|క్రితం|पूर्वी)?/i
  );
  if (
    daysAgoMatch &&
    includesWord(text, ['ago', 'back', 'पहले', 'আগে', 'ପୂର୍ବରୁ', 'முன்பு', 'క్రితం', 'पूर्वी', 'दिवसांपूर्वी'])
  ) {
    const days = parseInt(daysAgoMatch[1], 10);
    if (days >= 0 && days <= 90) {
      const d = new Date(now);
      d.setDate(d.getDate() - days);
      return formatResult(d);
    }
  }

  const weeksAgoMatch = text.match(/(\d{1,2})\s*(?:weeks?|हफ्ते|सप्ताह|সপ্তাহ|ସପ୍ତାହ|வாரம்|వారాలు|आठवडे)/i);
  if (weeksAgoMatch) {
    const weeks = parseInt(weeksAgoMatch[1], 10);
    if (weeks >= 1 && weeks <= 12) {
      const d = new Date(now);
      d.setDate(d.getDate() - weeks * 7);
      return formatResult(d);
    }
  }

  // ISO YYYY-MM-DD
  const isoMatch = text.match(/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/);
  if (isoMatch) {
    const d = new Date(
      parseInt(isoMatch[1], 10),
      parseInt(isoMatch[2], 10) - 1,
      parseInt(isoMatch[3], 10)
    );
    if (!Number.isNaN(d.getTime())) return formatResult(d);
  }

  // DD/MM or DD/MM/YYYY or DD-MM-YYYY
  const slashMatch = text.match(/\b(\d{1,2})[/-](\d{1,2})(?:[/-](\d{2,4}))?\b/);
  if (slashMatch) {
    const day = parseInt(slashMatch[1], 10);
    const month = parseInt(slashMatch[2], 10) - 1;
    let year = slashMatch[3] ? parseInt(slashMatch[3], 10) : now.getFullYear();
    if (year < 100) year += 2000;
    const d = new Date(year, month, day);
    if (d.getTime() > now.getTime()) d.setFullYear(year - 1);
    if (!Number.isNaN(d.getTime()) && month >= 0 && month <= 11 && day >= 1 && day <= 31) {
      return formatResult(d);
    }
  }

  // "15 November" or "15 नवंबर" or "15 নଭেମ୍ବର" etc.
  for (const [monthName, monthIdx] of Object.entries(MONTH_NAMES)) {
    if (text.includes(monthName)) {
      const numMatch = text.match(/(\d{1,2})/);
      if (numMatch) {
        const day = parseInt(numMatch[1], 10);
        if (day >= 1 && day <= 31) {
          const d = new Date(now.getFullYear(), monthIdx, day);
          if (d.getTime() > now.getTime()) d.setFullYear(now.getFullYear() - 1);
          return formatResult(d);
        }
      }
    }
  }

  // Single day number like "5th" or "12"
  const bareDay = text.match(/(\d{1,2})(?:st|nd|rd|th)?/);
  if (bareDay) {
    const day = parseInt(bareDay[1], 10);
    if (day >= 1 && day <= 31) {
      const d = new Date(now.getFullYear(), now.getMonth(), day);
      if (d.getTime() > now.getTime()) {
        d.setMonth(d.getMonth() - 1);
      }
      return formatResult(d);
    }
  }

  return null;
}

export function parseCycleLengthDays(rawInput: string): number | null {
  const text = normalizeDigits((rawInput || '').trim().toLowerCase());
  const match = text.match(/(\d{2})/);
  if (match) {
    const n = parseInt(match[1], 10);
    if (n >= 18 && n <= 60) return n;
  }
  const wordNumbers: Record<string, number> = {
    'twenty five': 25,
    'twenty six': 26,
    'twenty seven': 27,
    'twenty eight': 28,
    'twenty nine': 29,
    thirty: 30,
    'thirty one': 31,
    'thirty two': 32,
  };
  for (const [k, v] of Object.entries(wordNumbers)) {
    if (text.includes(k)) return v;
  }
  return null;
}
