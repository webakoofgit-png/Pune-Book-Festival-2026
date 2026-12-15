type SessionTimes = readonly [start: string, end: string];

type LitFestSession = {
  time: SessionTimes;
  title: string;
  titleLang?: "en" | "hi";
  language: "Marathi" | "Hindi" | "English";
  speakers: string;
  moderator: string;
  venue?: string;
};

type CulturalEvent = {
  time: SessionTimes;
  title: string;
};

const midday = ["12:15", "13:30"] as const;
const earlyAfternoon = ["13:45", "15:00"] as const;
const midAfternoon = ["15:15", "16:30"] as const;
const lateAfternoon = ["16:45", "18:00"] as const;

const litFestSessions: Partial<Record<number, readonly LitFestSession[]>> = {
  14: [
    {
      time: ["13:00", "14:30"],
      title: "मंथन – शताब्दी संमेलनानिमित्त",
      language: "Marathi",
      speakers: "डॉ. सदानंद मोरे, डॉ. अरुणा ढेरे",
      moderator: "सारंग दर्शने",
    },
    {
      time: ["14:45", "16:00"],
      title: "लेखन, अभिनय आणि संकर्षण",
      language: "Marathi",
      speakers: "संकर्षण कऱ्हाडे",
      moderator: "सिद्धार्थ बेंद्रे",
    },
    {
      time: ["16:15", "17:30"],
      title: "नाविका सागर परिक्रमा",
      language: "English",
      speakers: "तारिणी टीम",
      moderator: "प्रतिभा चंद्रन",
    },
  ],
  15: [
    {
      time: midday,
      title: "एआय आणि भावना",
      language: "Marathi",
      speakers: "डॉ. अक्षय झाडगावकर",
      moderator: "वसुंधरा काशीकर",
    },
    {
      time: earlyAfternoon,
      title: "Key Drivers of Current Geo-Political Imbalance",
      titleLang: "en",
      language: "English",
      speakers: "वैशाली करमरकर",
      moderator: "वेदांत कुलकर्णी",
    },
    {
      time: midAfternoon,
      title: "दर्शन अनोळखी इतिहासाचे",
      language: "Marathi",
      speakers: "काका विधाते",
      moderator: "नचिकेत क्षिरे",
    },
    {
      time: lateAfternoon,
      title: "रंग, रेषा आणि शब्द",
      language: "Marathi",
      speakers: "राजू बाविस्कर",
      moderator: "विद्यागौरी ताम्हणकर",
    },
  ],
  16: [
    {
      time: midday,
      title: "फ्रॉड नॅरेटिव्हज",
      language: "English",
      speakers: "आरव्हीएस मणी",
      moderator: "योगेश परळे",
    },
    {
      time: earlyAfternoon,
      title: "वाचनातून घडत गेलेले लेखक",
      language: "Marathi",
      speakers: "प्रविण तरडे",
      moderator: "मिलिंद कुलकर्णी",
    },
    {
      time: midAfternoon,
      title: "व्यसनमुक्तीची प्रांजळ आत्मकथा",
      language: "Marathi",
      speakers: "राहुल रानडे आणि आदिती जोगळेकर",
      moderator: "वर्षा पवार-तावडे",
    },
    {
      time: lateAfternoon,
      title: "एका कवीची आकाशगंगा",
      language: "Marathi",
      speakers: "वैभव जोशी (कवी, गीतकार)",
      moderator: "स्नेहल दामले",
    },
  ],
  17: [
    {
      time: midday,
      title: "एक मुलाकात",
      titleLang: "hi",
      language: "Hindi",
      speakers: "भावना शेखर",
      moderator: "डॉ. आशुतोष जावडेकर",
    },
    {
      time: earlyAfternoon,
      title: "दुनिया बदलेंगी किताबोंसे",
      titleLang: "hi",
      language: "Hindi",
      speakers: "इंदिरा डांगी",
      moderator: "टिकम शेखावत",
    },
    {
      time: midAfternoon,
      title: "दुष्काळाला भिडताना",
      language: "Marathi",
      speakers: "सुरेश खानापूरकर",
      moderator: "डॉ. संजय चाकणे",
    },
    {
      time: lateAfternoon,
      title: "जो मेरी नस नस में हैं",
      titleLang: "hi",
      language: "Hindi",
      speakers: "मनोज मुंतशीर",
      moderator: "वसुंधरा काशीकर",
    },
  ],
  18: [
    {
      time: midday,
      title: "Understanding the Third Gender",
      titleLang: "en",
      language: "Hindi",
      speakers: "रविना दिदी, साधना दिदी, रेश्मा दिदी",
      moderator: "डॉ. संजय तांबट",
    },
    {
      time: earlyAfternoon,
      title: "Tampering with History",
      titleLang: "en",
      language: "English",
      speakers: "अरविंद सिंग",
      moderator: "दीनदयाळ वैद्य",
    },
    {
      time: midAfternoon,
      title: "नक्षलवाद की समाप्ती",
      titleLang: "hi",
      language: "Hindi",
      speakers: "राजीव रंजन प्रसाद",
      moderator: "वसुंधरा काशीकर",
    },
    {
      time: lateAfternoon,
      title: "दुःख माझे कोवळे",
      language: "Marathi",
      speakers: "प्रतिभा सराफ",
      moderator: "अश्विनी अतकरे",
    },
    {
      time: lateAfternoon,
      title: "एफडीए पलीकडचे मुंढे",
      language: "Marathi",
      speakers: "तुकाराम मुंढे",
      moderator: "प्रशांत आहेर",
      venue: "Main Pavilion",
    },
  ],
  19: [
    {
      time: midday,
      title: "मराठी साहित्यातील शेतकरी महिलेचं चित्रण व योगदान",
      language: "Marathi",
      speakers: "प्रतिमा इंगोले, वर्षा तोडमल, मनीषा देशपांडे",
      moderator: "रागिणी चंद्रात्रे",
    },
    {
      time: earlyAfternoon,
      title: "योद्धा चॅंपियन",
      language: "Marathi",
      speakers: "मुरलीकांत पेटकर आणि द्वितीया सोनवणे",
      moderator: "निरंजन मेढेकर",
    },
    {
      time: midAfternoon,
      title: "Why Maharashtra is number one",
      titleLang: "en",
      language: "English",
      speakers: "कौस्तुभ धवसे",
      moderator: "प्रशांत गिरबाने",
    },
    {
      time: lateAfternoon,
      title: "गरळ नको, जागर हवा",
      language: "Marathi",
      speakers: "आरजे सोहम, देवांगी पाटणकर",
      moderator: "अक्षय बिक्कड",
    },
  ],
};

const culturalEvents: Partial<Record<number, readonly CulturalEvent[]>> = {
  12: [{ time: ["19:00", "22:00"], title: "Urban Tamasha" }],
  13: [{ time: ["18:00", "21:00"], title: "Mauli" }],
  14: [{ time: ["19:30", "22:00"], title: "Raga Band (NBT)" }],
  15: [
    { time: ["17:00", "19:30"], title: "Amar Aag" },
    { time: ["20:00", "22:00"], title: "Ukrain Band (NBT)" },
  ],
  16: [{ time: ["18:00", "21:00"], title: "Asmita Maharashtrachi (NBT)" }],
  17: [{ time: ["17:30", "19:30"], title: "Akshar Akshar Tuzech Aahe" }],
  18: [
    { time: ["18:00", "19:30"], title: "Harshduhita" },
    { time: ["20:00", "22:00"], title: "Manganiar (NBT)" },
  ],
  19: [{ time: ["17:30", "19:00"], title: "Maithili Thakur" }],
};

const programmeDays = new Set(
  [...Object.keys(litFestSessions), ...Object.keys(culturalEvents)].map(Number),
);

export const festivalSchedule = [...programmeDays]
  .sort((first, second) => first - second)
  .map((day) => {
    const events = [
      ...(litFestSessions[day] ?? []).map((event) => ({ ...event, track: "lit-fest" as const })),
      ...(culturalEvents[day] ?? []).map((event) => ({ ...event, track: "cultural" as const })),
    ].sort((first, second) => first.time[0].localeCompare(second.time[0]));

    return { day, events };
  });
