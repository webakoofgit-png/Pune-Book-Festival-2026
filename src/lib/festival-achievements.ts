import culturePhoto from "@/assets/gallery/photo-2.webp";
import crowdPhoto from "@/assets/gallery/photo-3.webp";
import authorsPhoto from "@/assets/gallery/photo-4.webp";
import partnerPhoto from "@/assets/gallery/photo-9.webp";
import salesPhoto from "@/assets/gallery/photo-13.webp";
import recordPhoto from "@/assets/gallery/photo-17.webp";
import childrenPhoto from "@/assets/recap/2025-childrens-pavilion.webp";
import readingPhoto from "@/assets/recap/2023-festival.jpg";

export const evidence = {
  nbt2023:
    "https://www.nbtindia.gov.in/writereaddata/attachment/thursday-october-10-20245-02-31-pmletter-for-participation-in-pune-book-festival-14-22-december-2024-.pdf#page=1",
  nbt2024:
    "https://www.nbtindia.gov.in/writereaddata/attachment/tuesday-may-27-20254-23-08-pmdecember-2024.pdf#page=2",
  pti2025:
    "https://www.theweek.in/wire-updates/national/2025/12/22/bes25-mh-pune-book-festival.amp.html",
  nbtEducation:
    "https://www.linkedin.com/posts/nationalbooktrustindia_pune-book-festival-2025-1321-dec-organized-activity-7407084184923652098-8mci",
  nbtDialogues:
    "https://www.nbtindia.gov.in/enewsletters/18-31-dec-2025/inspiring-dialogues-take-place-at-pune-book-festival-2025.html",
  litFest: "https://www.punebookfestival.org/assets/pdf/Pune%20Lit%20Fest%20Brochure.pdf",
  nbt2026:
    "https://www.nbtindia.gov.in/bookfairs/file/9_brochure_-_pune_book_festival_2026_1777461109",
  wari: "https://www.nbtindia.gov.in/writereaddata/attachment/tuesday-october-13-20263-36-22-pmnewsletter-august-2026.pdf#page=8",
  unescoVisit:
    "https://timesofindia.indiatimes.com/city/pune/pune-book-festival-starts-part-of-bid-to-get-world-book-capital-2027-status/articleshow/125953713.cms",
  sales2024:
    "https://indianexpress.com/article/cities/pune/pune-book-festival-held-december-13-to-21-nashik-chhatrapati-sambhaji-nagar-venues-to-be-added-next-year-10113338/",
  dindi: "https://www.pccoepune.com/pdf/NSS-Regular-Activity-Report-2024-25.pdf#page=53",
  reading2023:
    "https://www.nbtindia.gov.in/writereaddata/attachment/tuesday-april-2-202410-38-58-amdecember-2023.pdf#page=2",
} as const;

export type Localised = { en: string; mr: string };
export type ArchiveLanguage = keyof Localised;
export const localised = (en: string, mr: string): Localised => ({ en, mr });

type Entry = {
  year: number;
  title: Localised;
  copy: Localised;
  source: string;
  metric?: { value: number; unit: "visits" | "INR" | "books"; lowerBound?: true };
};

type Category = {
  title: Localised;
  intro: Localised;
  photo: string;
  alt: Localised;
  note?: Localised;
  entries: readonly Entry[];
};

const t = localised;

export const recordCategory = {
  title: t("World Records", "विश्वविक्रम"),
  intro: t(
    "Browse documented Guinness World Records across festival editions.",
    "महोत्सवाच्या विविध वर्षांतील नोंदवलेले गिनीज विश्वविक्रम पाहा.",
  ),
  photo: recordPhoto,
  alt: t(
    "Festival participants holding a framed certificate and Indian flags",
    "प्रमाणपत्र आणि भारतीय ध्वज हातात घेतलेले महोत्सवातील सहभागी",
  ),
};

export const achievementCategories = {
  footfall: {
    title: t("Footfall", "उपस्थिती"),
    intro: t(
      "How many visits the organisers reported for each festival edition.",
      "प्रत्येक महोत्सवासाठी आयोजकांनी जाहीर केलेली उपस्थिती.",
    ),
    photo: crowdPhoto,
    alt: t("Aerial view of the festival exhibition grounds", "प्रदर्शन परिसराचे विहंगम दृश्य"),
    note: t(
      "These are source-reported estimates or lower bounds. The sources do not publish a consistent counting method or identify unique visitors. Citywide reading campaign participation is outside this table.",
      "ही स्रोतांतील अंदाजित किंवा किमान आकडेवारी आहे. सर्व वर्षांसाठी एकसारखी मोजणी पद्धत किंवा स्वतंत्र व्यक्तींची संख्या प्रकाशित झालेली नाही. शहरव्यापी वाचन उपक्रमाची उपस्थिती यात समाविष्ट नाही.",
    ),
    entries: [
      {
        year: 2023,
        title: t("Inaugural edition", "पहिला महोत्सव"),
        copy: t(
          "National Book Trust reported more than 5 lakh visits to the nine-day fair.",
          "राष्ट्रीय पुस्तक न्यासाच्या नोंदीनुसार नऊ दिवसांच्या मेळाव्याला ५ लाखांहून अधिक भेटी मिळाल्या.",
        ),
        source: evidence.nbt2023,
        metric: { value: 500000, unit: "visits", lowerBound: true },
      },
      {
        year: 2024,
        title: t("Second edition", "दुसरा महोत्सव"),
        copy: t(
          "National Book Trust’s December newsletter put attendance above 10 lakh.",
          "राष्ट्रीय पुस्तक न्यासाच्या डिसेंबरच्या वृत्तपत्रानुसार उपस्थिती १० लाखांपेक्षा जास्त होती.",
        ),
        source: evidence.nbt2024,
        metric: { value: 1000000, unit: "visits", lowerBound: true },
      },
      {
        year: 2025,
        title: t("Third edition", "तिसरा महोत्सव"),
        copy: t(
          "Organisers reported footfall of 12.5 lakh at the close of the festival.",
          "महोत्सवाच्या समारोपावेळी आयोजकांनी १२.५ लाख उपस्थितीची नोंद दिली.",
        ),
        source: evidence.pti2025,
        metric: { value: 1250000, unit: "visits" },
      },
    ],
  },
  "book-sales": {
    title: t("Book Sales", "पुस्तक विक्री"),
    intro: t(
      "Reported sales and the book trade at Fergusson College.",
      "फर्ग्युसन महाविद्यालयातील पुस्तक विक्रीची नोंद.",
    ),
    photo: salesPhoto,
    alt: t("Visitors browsing books at the exhibition", "प्रदर्शनात पुस्तके पाहणारे वाचक"),
    note: t(
      "Turnover is reported by organisers and measured in Indian rupees. Book counts are shown separately where supported by the cited source.",
      "उलाढाल आयोजकांनी जाहीर केली असून ती भारतीय रुपयांत आहे. स्रोताचा आधार असल्यास विकलेल्या पुस्तकांची संख्या स्वतंत्रपणे दिली आहे.",
    ),
    entries: [
      {
        year: 2024,
        title: t("Reported book sales", "नोंदवलेली पुस्तक विक्री"),
        copy: t(
          "Organisers reported turnover above ₹40 crore and around 600 stalls.",
          "आयोजकांनी ४० कोटी रुपयांवरील उलाढाल आणि सुमारे ६०० स्टॉल नोंदवले.",
        ),
        source: evidence.sales2024,
        metric: { value: 400000000, unit: "INR", lowerBound: true },
      },
      {
        year: 2025,
        title: t("Reported book sales", "नोंदवलेली पुस्तक विक्री"),
        copy: t(
          "Organisers reported turnover above ₹50 crore.",
          "आयोजकांनी ५० कोटी रुपयांवरील उलाढाल नोंदवली.",
        ),
        source: evidence.pti2025,
        metric: { value: 500000000, unit: "INR", lowerBound: true },
      },
      {
        year: 2025,
        title: t("Books sold", "विकलेली पुस्तके"),
        copy: t(
          "The closing report recorded 30 lakh books sold during the edition.",
          "समारोपाच्या वृत्तानुसार या महोत्सवात ३० लाख पुस्तके विकली गेली.",
        ),
        source: evidence.pti2025,
        metric: { value: 3000000, unit: "books" },
      },
    ],
  },
  "literary-impact": {
    title: t("Literary Impact", "साहित्यिक प्रभाव"),
    intro: t(
      "Book launches, author conversations and Pune Lit Fest.",
      "पुस्तक प्रकाशने, लेखकांशी संवाद आणि पुणे लिट फेस्ट.",
    ),
    photo: authorsPhoto,
    alt: t("Speakers in conversation on the festival stage", "महोत्सवाच्या मंचावर संवाद साधणारे वक्ते"),
    entries: [
      {
        year: 2024,
        title: t("Stories and songwriting", "कथा आणि गीतलेखन"),
        copy: t(
          "Akshat Gupta spoke about mythological fiction and Sameer Anjaan discussed film music and poetry.",
          "अक्षत गुप्ता यांनी पौराणिक कथालेखनावर, तर समीर अंजान यांनी चित्रपट संगीत आणि कवितेवर संवाद साधला.",
        ),
        source: evidence.nbt2024,
      },
      {
        year: 2025,
        title: t("Pune Lit Fest conversations", "पुणे लिट फेस्टमधील संवाद"),
        copy: t(
          "The festival hosted conversations with S. Jaishankar on diplomacy and astronaut Shubhanshu Shukla on his experiences.",
          "महोत्सवात एस. जयशंकर यांच्याशी राजनयावर आणि अंतराळवीर शुभांशू शुक्ला यांच्याशी त्यांच्या अनुभवांवर संवाद झाला.",
        ),
        source: evidence.nbtDialogues,
      },
    ],
  },
  education: {
    title: t("Education", "शैक्षणिक उपक्रम"),
    intro: t(
      "Hands-on programmes that encourage children to explore books and ideas.",
      "मुलांना पुस्तके आणि कल्पना समजून घेण्यासाठी प्रत्यक्ष सहभागाचे उपक्रम.",
    ),
    photo: childrenPhoto,
    alt: t("Children raise their hands at the Children’s Pavilion", "बाल विभागात हात वर करणारी मुले"),
    entries: [
      {
        year: 2024,
        title: t("Design a book cover", "पुस्तकाचे मुखपृष्ठ तयार करा"),
        copy: t(
          "The Children’s Corner offered storytelling and workshops, including designing a book cover.",
          "बाल विभागात कथाकथन आणि पुस्तकाचे मुखपृष्ठ तयार करण्यासह विविध कार्यशाळा झाल्या.",
        ),
        source: evidence.nbt2024,
      },
      {
        year: 2025,
        title: t("Children’s Pavilion", "बाल विभाग"),
        copy: t(
          "On day five, more than 1,000 students joined activities including Marathi storytelling, maths games and poster-making.",
          "पाचव्या दिवशी एक हजाराहून अधिक विद्यार्थ्यांनी मराठी कथाकथन, गणिताचे खेळ आणि पोस्टर बनवण्याच्या उपक्रमांत भाग घेतला.",
        ),
        source: evidence.nbtEducation,
      },
    ],
  },
  "international-impact": {
    title: t("International Impact", "आंतरराष्ट्रीय सहभाग"),
    intro: t(
      "Documented international engagement with Pune’s reading and literary community.",
      "पुण्याच्या वाचन आणि साहित्य क्षेत्राशी झालेल्या आंतरराष्ट्रीय संवादाची नोंद.",
    ),
    photo: authorsPhoto,
    alt: t("Pune Book Festival stage discussion", "पुणे पुस्तक महोत्सवातील मंचावरील चर्चा"),
    entries: [
      {
        year: 2025,
        title: t("UNESCO delegation at the opening", "उद्घाटनाला युनेस्कोचे शिष्टमंडळ"),
        copy: t(
          "A UNESCO team attended the opening of the 2025 festival as Pune pursued a World Book Capital bid.",
          "पुणे जागतिक पुस्तक राजधानीसाठी प्रयत्न करत असताना २०२५ च्या महोत्सवाच्या उद्घाटनाला युनेस्कोचे शिष्टमंडळ उपस्थित होते.",
        ),
        source: evidence.unescoVisit,
      },
    ],
  },
  "reading-movement": {
    title: t("Reading Movement", "वाचन चळवळ"),
    intro: t(
      "Reading initiatives that reach beyond the exhibition grounds.",
      "प्रदर्शनाच्या परिसरापलीकडे पोहोचणारे वाचन उपक्रम.",
    ),
    photo: readingPhoto,
    alt: t("Guests at the inaugural Pune Book Festival", "पहिल्या पुणे पुस्तक महोत्सवातील पाहुणे"),
    entries: [
      {
        year: 2023,
        title: t("Shantata: a shared reading hour", "शांतता: एकत्र वाचनाचा तास"),
        copy: t(
          "The inaugural edition brought students, teachers and other organisations into a citywide reading initiative.",
          "पहिल्या महोत्सवात विद्यार्थी, शिक्षक आणि विविध संस्था शहरव्यापी वाचन उपक्रमात सहभागी झाल्या.",
        ),
        source: evidence.reading2023,
      },
      {
        year: 2026,
        title: t("Sahitya Wari", "साहित्य वारी"),
        copy: t(
          "A mobile book exhibition brought reading outreach into the Wari pilgrimage.",
          "फिरत्या पुस्तक प्रदर्शनातून वारीमध्ये वाचनाचा प्रसार करण्यात आला.",
        ),
        source: evidence.wari,
      },
    ],
  },
  "institutional-impact": {
    title: t("Institutional Impact", "संस्थात्मक सहकार्य"),
    intro: t(
      "The organisations that helped the festival and its reading initiatives take shape.",
      "महोत्सव आणि वाचन उपक्रमांना आकार देणाऱ्या संस्था.",
    ),
    photo: partnerPhoto,
    alt: t("A ribbon-cutting at Pune Book Festival", "पुणे पुस्तक महोत्सवातील उद्घाटन"),
    entries: [
      {
        year: 2024,
        title: t("Festival collaboration", "महोत्सवातील सहकार्य"),
        copy: t(
          "National Book Trust, India worked with Sakal Media Group and Savitribai Phule Pune University on the 2024 edition.",
          "२०२४ च्या आयोजनासाठी राष्ट्रीय पुस्तक न्यासाने सकाळ मीडिया ग्रुप आणि सावित्रीबाई फुले पुणे विद्यापीठासोबत काम केले.",
        ),
        source: evidence.nbt2024,
      },
      {
        year: 2026,
        title: t("Sahitya Wari partners", "साहित्य वारीतील सहकारी संस्था"),
        copy: t(
          "National Book Trust, the university’s NSS and Maharashtra Sahitya Parishad jointly organised the mobile exhibition.",
          "राष्ट्रीय पुस्तक न्यास, विद्यापीठाचे राष्ट्रीय सेवा योजना विभाग आणि महाराष्ट्र साहित्य परिषद यांनी फिरते प्रदर्शन संयुक्तपणे आयोजित केले.",
        ),
        source: evidence.wari,
      },
    ],
  },
  "cultural-impact": {
    title: t("Cultural Impact", "सांस्कृतिक प्रभाव"),
    intro: t(
      "Processions, performances and Marathi literary traditions at the festival.",
      "महोत्सवातील दिंडी, कलासादरीकरणे आणि मराठी साहित्यपरंपरा.",
    ),
    photo: culturePhoto,
    alt: t("A festival procession in traditional dress", "पारंपरिक वेशभूषेतील महोत्सवाची दिंडी"),
    entries: [
      {
        year: 2024,
        title: t("Granth Dindi", "ग्रंथदिंडी"),
        copy: t(
          "A book procession travelled from Navi Peth to Fergusson College Road, bringing Maharashtra’s dindi tradition to the festival.",
          "नवी पेठ ते फर्ग्युसन महाविद्यालय रस्ता या मार्गाने निघालेल्या ग्रंथदिंडीने महाराष्ट्राची दिंडीपरंपरा महोत्सवात आणली.",
        ),
        source: evidence.dindi,
      },
      {
        year: 2024,
        title: t("Performance and storytelling", "सादरीकरण आणि कथाकथन"),
        copy: t(
          "Literary discussions, theatre and The Folk Fest ran alongside the book exhibition.",
          "पुस्तक प्रदर्शनाबरोबर साहित्यचर्चा, नाट्य आणि ‘द फोक फेस्ट’चे कार्यक्रम झाले.",
        ),
        source: evidence.nbt2024,
      },
    ],
  },
} satisfies Record<string, Category>;

export type AchievementCategory = keyof typeof achievementCategories;
export const achievementSlugs = Object.keys(achievementCategories) as AchievementCategory[];
export const getAchievement = (slug: string): Category | undefined =>
  Object.hasOwn(achievementCategories, slug)
    ? achievementCategories[slug as AchievementCategory]
    : undefined;

export function displayMetric(metric: NonNullable<Entry["metric"]>, lang: ArchiveLanguage) {
  const locale = lang === "mr" ? "mr-IN" : "en-IN";
  const format = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  const divisor = metric.value >= 10000000 ? 10000000 : 100000;
  const suffix = divisor === 10000000 ? t("crore", "कोटी") : t("lakh", "लाख");
  const value = `${format.format(metric.value / divisor)} ${suffix[lang]}${metric.lowerBound ? "+" : ""}`;
  if (metric.unit === "INR") return `₹${value}`;
  return `${value} ${metric.unit === "books" ? t("books", "पुस्तके")[lang] : t("visits", "भेटी")[lang]}`;
}
