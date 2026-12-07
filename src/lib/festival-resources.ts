import literaryPhoto from "@/assets/gallery/photo-7.webp";
import culturalPhoto from "@/assets/gallery/photo-2.webp";
import childrenPhoto from "@/assets/recap/2025-childrens-pavilion.webp";
import { evidence, localised, type Localised } from "./festival-achievements";
import { festival2026 } from "./festival";

type ResourceSection = { title: Localised; text: Localised; url?: string; linkLabel?: Localised };
export type ResourcePage = {
  title: Localised;
  intro: Localised;
  sections: readonly ResourceSection[];
  photo?: { src: string; alt: Localised; credit: string };
  date?: string;
};

const t = localised;
export const directionsUrl =
  "https://www.google.com/maps/search/?api=1&query=Fergusson+College+Ground%2C+Pune";

export const initiatives = {
  "sahitya-wari": {
    title: t("Sahitya Wari", "साहित्य वारी"),
    intro: t(
      "A mobile book exhibition connecting the Wari pilgrimage and Pune’s reading movement.",
      "वारी आणि पुण्याच्या वाचन चळवळीला जोडणारे फिरते पुस्तक प्रदर्शन.",
    ),
    sections: [
      {
        title: t("Books on the move", "फिरते पुस्तक प्रदर्शन"),
        text: t(
          "National Book Trust, India launched the mobile exhibition in 2026 ahead of the fourth festival edition. The initiative combined reading outreach with messages about a healthy and environmentally conscious Wari.",
          "चौथ्या महोत्सवापूर्वी राष्ट्रीय पुस्तक न्यासाने २०२६ मध्ये फिरते प्रदर्शन सुरू केले. वाचनाचा प्रसार आणि आरोग्यदायी, पर्यावरणपूरक वारीचा संदेश हा उपक्रम घेऊन गेला.",
        ),
        url: evidence.wari,
        linkLabel: t("Read the National Book Trust report", "राष्ट्रीय पुस्तक न्यासाचा अहवाल वाचा"),
      },
      {
        title: t("The partners", "सहकारी संस्था"),
        text: t(
          "National Book Trust, India, Savitribai Phule Pune University’s NSS and Maharashtra Sahitya Parishad jointly organised the initiative.",
          "राष्ट्रीय पुस्तक न्यास, सावित्रीबाई फुले पुणे विद्यापीठाची राष्ट्रीय सेवा योजना आणि महाराष्ट्र साहित्य परिषद यांनी उपक्रम संयुक्तपणे आयोजित केला.",
        ),
      },
    ],
  },
  "childrens-corner": {
    title: t("Children’s Corner", "बाल विभाग"),
    intro: t(
      "Storytelling, art and hands-on reading activities for young visitors.",
      "लहान वाचकांसाठी कथाकथन, कला आणि प्रत्यक्ष सहभागाचे वाचन उपक्रम.",
    ),
    photo: {
      src: childrenPhoto,
      alt: t(
        "Children raising their hands at the 2025 Children’s Pavilion",
        "२०२५ च्या बाल विभागात हात वर करणारी मुले",
      ),
      credit: "National Book Trust, India",
    },
    sections: [
      {
        title: t("What past editions offered", "मागील महोत्सवातील उपक्रम"),
        text: t(
          "Children designed book covers in 2024. In 2025, the Children’s Pavilion hosted Marathi storytelling, maths activities and poster-making.",
          "२०२४ मध्ये मुलांनी पुस्तकांची मुखपृष्ठे तयार केली. २०२५ मध्ये मराठी कथाकथन, गणिताचे खेळ आणि पोस्टर बनवण्याचे उपक्रम झाले.",
        ),
        url: evidence.nbtEducation,
        linkLabel: t("Read the 2025 pavilion report", "२०२५ च्या बाल विभागाचा अहवाल वाचा"),
      },
      {
        title: t("2026 programme", "२०२६ चे कार्यक्रम"),
        text: t(
          "Check the festival schedule for published workshop times, age guidance and booking details.",
          "कार्यशाळेच्या जाहीर वेळा, वयोगट आणि नोंदणीच्या माहितीसाठी कार्यक्रमपत्रिका पाहा.",
        ),
      },
    ],
  },
} satisfies Record<string, ResourcePage>;

export const litFest: ResourcePage = {
  title: t("Pune Lit Fest", "पुणे लिट फेस्ट"),
  intro: t(
    "Author talks and conversations within Pune Book Festival.",
    "पुणे पुस्तक महोत्सवातील लेखकांच्या भेटी आणि साहित्यिक संवाद.",
  ),
  photo: {
    src: literaryPhoto,
    alt: t("A literary panel on the festival stage", "महोत्सवाच्या मंचावर साहित्यिक चर्चा"),
    credit: "Pune Book Festival photo archive",
  },
  sections: [
    {
      title: t("2026 programme", "२०२६ चे कार्यक्रम"),
      text: t(
        "Use the festival schedule to find published times, speakers and venues when the programme is released.",
        "कार्यक्रम जाहीर झाल्यावर वेळा, वक्ते आणि स्थळांसाठी महोत्सवाची कार्यक्रमपत्रिका पाहा.",
      ),
    },
    {
      title: t("2025 programme archive", "२०२५ च्या कार्यक्रमांचा संग्रह"),
      text: t(
        "The previous edition featured discussions on diplomacy, literature and public life. The festival brochure and National Book Trust’s recap document individual sessions.",
        "मागील महोत्सवात राजनय, साहित्य आणि सार्वजनिक जीवनावर चर्चा झाली. माहितीपत्रक आणि राष्ट्रीय पुस्तक न्यासाच्या अहवालात सत्रांची माहिती आहे.",
      ),
      url: evidence.litFest,
      linkLabel: t("Open the 2025 programme brochure", "२०२५ चे कार्यक्रमपत्रक उघडा"),
    },
  ],
};

export const visitorPages = {
  map: {
    title: t("Festival Map & Directions", "महोत्सवाचा नकाशा आणि मार्ग"),
    intro: t(festival2026.venue, "फर्ग्युसन महाविद्यालयाचे मैदान, पुणे"),
    sections: [
      {
        title: t("Directions to the venue", "स्थळाकडे जाण्याचा मार्ग"),
        text: t(
          "Search for Fergusson College Ground in Shivajinagar. Use the venue directions to plan your journey.",
          "शिवाजीनगरमधील फर्ग्युसन महाविद्यालयाचे मैदान शोधा. प्रवासासाठी नकाशातील मार्ग वापरा.",
        ),
        url: directionsUrl,
        linkLabel: t("Open venue directions", "नकाशात मार्ग उघडा"),
      },
      {
        title: t("On-site floor plan", "महोत्सव परिसराचा आराखडा"),
        text: t(
          "Detailed entrances, stalls and stage locations will appear once the festival floor plan is available.",
          "अधिकृत परिसर आराखडा उपलब्ध झाल्यावर प्रवेशद्वारे, स्टॉल आणि मंचांची ठिकाणे इथे दिसतील.",
        ),
      },
    ],
  },
  facilities: {
    title: t("On-site Facilities", "महोत्सवातील सुविधा"),
    intro: t(
      "Plan your visit to Fergusson College Ground.",
      "फर्ग्युसन महाविद्यालयाच्या मैदानाला भेट देण्याचे नियोजन करा.",
    ),
    sections: [
      {
        title: t("Parking and access", "पार्किंग आणि प्रवेश"),
        text: t(
          "Parking locations, designated entrances, accessible facilities and the helpdesk location are awaiting the organiser’s visitor advisory.",
          "पार्किंग, प्रवेशद्वारे, सुलभ प्रवेशाच्या सुविधा आणि मदत केंद्राची माहिती आयोजकांच्या सूचनेनंतर उपलब्ध होईल.",
        ),
      },
      {
        title: t("Venue directions", "स्थळाकडे जाण्याचा मार्ग"),
        text: t(
          "Get directions to the festival grounds before you leave.",
          "निघण्यापूर्वी महोत्सवाच्या स्थळाचा मार्ग पाहा.",
        ),
        url: directionsUrl,
        linkLabel: t("Find the venue on the map", "नकाशावर स्थळ पाहा"),
      },
    ],
  },
  faq: {
    title: t("Visitor FAQs", "भेटीबद्दल वारंवार विचारले जाणारे प्रश्न"),
    intro: t(
      "Dates, opening hours, directions and programme information.",
      "तारखा, वेळा, मार्ग आणि कार्यक्रमांची माहिती.",
    ),
    sections: [
      {
        title: t("When is the festival?", "महोत्सव कधी आहे?"),
        text: t(
          `${festival2026.dates}, ${festival2026.hours} daily.`,
          `${festival2026.marathiDates}, दररोज ${festival2026.marathiHours}.`,
        ),
      },
      {
        title: t("Where is the venue?", "महोत्सव कुठे आहे?"),
        text: t(festival2026.venue, "फर्ग्युसन महाविद्यालयाचे मैदान, पुणे"),
        url: directionsUrl,
        linkLabel: t("Get directions", "मार्ग पाहा"),
      },
      {
        title: t(
          "Where will registration and entry rules appear?",
          "नोंदणी आणि प्रवेशाचे नियम कुठे दिसतील?",
        ),
        text: t(
          "Look for the organiser’s visitor updates on Plan Your Visit and session details on the schedule page.",
          "प्रवेशासाठी ‘भेटीचे नियोजन’ आणि सत्रांसाठी कार्यक्रमपत्रिका पृष्ठावरील आयोजकांच्या सूचना पाहा.",
        ),
      },
    ],
  },
} satisfies Record<string, ResourcePage>;

export const newsArticles = {
  "shantata-reading-hour": {
    title: t(
      `Shantata reading hour on ${festival2026.shantata.date}`,
      `शांतता वाचन उपक्रम · ${festival2026.shantata.marathiDate}`,
    ),
    intro: t(
      `The latest announcement lists ${festival2026.shantata.date}, ${festival2026.shantata.hours}, for the shared reading hour.`,
      `ताज्या सूचनेनुसार ${festival2026.shantata.marathiDate}, ${festival2026.shantata.marathiHours}, या वेळेत सामूहिक वाचन उपक्रम होईल.`,
    ),
    date: "2026-11-29",
    sections: [
      {
        title: t("Read wherever you are", "जिथे असाल तिथे वाचा"),
        text: t(
          "Choose a book and set aside an hour to read at home, at school, in a library or at work.",
          "एखादे पुस्तक निवडा आणि घरी, शाळेत, ग्रंथालयात किंवा कामाच्या ठिकाणी एक तास वाचनासाठी द्या.",
        ),
        url: festival2026.shantata.announcementUrl,
        linkLabel: t("Read the date announcement", "तारखेची सूचना वाचा"),
      },
    ],
  },
  "fourth-edition-dates": {
    title: t("Fourth edition at Fergusson College", "फर्ग्युसन महाविद्यालयात चौथा महोत्सव"),
    intro: t(
      `${festival2026.name} runs ${festival2026.dates} at ${festival2026.venue}.`,
      `पुणे पुस्तक महोत्सव ${festival2026.marathiDates} दरम्यान फर्ग्युसन महाविद्यालयाच्या मैदानावर होईल.`,
    ),
    date: "2026-11-29",
    sections: [
      {
        title: t("Plan for nine days of books", "नऊ दिवसांचा पुस्तक महोत्सव"),
        text: t(
          `The National Book Trust brochure lists daily hours of ${festival2026.hours}.`,
          `राष्ट्रीय पुस्तक न्यासाच्या माहितीपत्रकानुसार महोत्सव दररोज ${festival2026.marathiHours} या वेळेत खुला असेल.`,
        ),
        url: evidence.nbt2026,
        linkLabel: t("Open the organiser’s brochure", "आयोजकांचे माहितीपत्रक उघडा"),
      },
    ],
  },
  "sahitya-wari-mobile-exhibition": {
    title: t("Sahitya Wari takes books on the road", "साहित्य वारीत फिरते पुस्तक प्रदर्शन"),
    intro: t(
      "A mobile exhibition brought books into the Wari pilgrimage ahead of Pune Book Festival 2026.",
      "पुणे पुस्तक महोत्सव २०२६ पूर्वी फिरत्या पुस्तक प्रदर्शनाने वारीत पुस्तके पोहोचवली.",
    ),
    date: "2026-08-01",
    sections: initiatives["sahitya-wari"].sections,
  },
} satisfies Record<string, ResourcePage>;

export const mediaPages = {
  press: {
    title: t("Press & Announcements", "प्रसिद्धी आणि सूचना"),
    intro: t(
      "Festival announcements and public organiser information.",
      "महोत्सवाच्या सूचना आणि आयोजकांची सार्वजनिक माहिती.",
    ),
    sections: [
      {
        title: t("2026 festival brochure", "२०२६ चे माहितीपत्रक"),
        text: t(
          "National Book Trust’s brochure contains festival dates, hours and exhibition information.",
          "राष्ट्रीय पुस्तक न्यासाच्या माहितीपत्रकात तारखा, वेळा आणि प्रदर्शनाची माहिती आहे.",
        ),
        url: evidence.nbt2026,
        linkLabel: t("Open the organiser’s brochure", "आयोजकांचे माहितीपत्रक उघडा"),
      },
    ],
  },
  coverage: {
    title: t("Media Coverage", "प्रसारमाध्यमांतील नोंदी"),
    intro: t(
      "Reports on the festival’s events, readers and achievements.",
      "महोत्सवाचे कार्यक्रम, वाचक आणि कामगिरीवरील वृत्तांत.",
    ),
    sections: [
      {
        title: t("2025 closing report", "२०२५ चा समारोप वृत्तांत"),
        text: t(
          "PTI reported organiser figures following the third edition’s close.",
          "तिसऱ्या महोत्सवाच्या समारोपानंतर पीटीआयने आयोजकांची आकडेवारी प्रसिद्ध केली.",
        ),
        url: evidence.pti2025,
        linkLabel: t("Read the PTI report", "पीटीआयचा वृत्तांत वाचा"),
      },
      {
        title: t("2024 festival recap", "२०२४ चा महोत्सव आढावा"),
        text: t(
          "National Book Trust’s newsletter covered the second edition’s events and Guinness World Records.",
          "राष्ट्रीय पुस्तक न्यासाच्या वृत्तपत्रात दुसऱ्या महोत्सवाचे कार्यक्रम आणि गिनीज विश्वविक्रमांचा आढावा आहे.",
        ),
        url: evidence.nbt2024,
        linkLabel: t("Read the newsletter", "वृत्तपत्र वाचा"),
      },
    ],
  },
  videos: {
    title: t("Festival Videos", "महोत्सवाचे व्हिडिओ"),
    intro: t(
      "Festival highlights, author conversations and V-Blogs from the archive.",
      "संग्रहातील महोत्सवाची क्षणचित्रे, लेखकांशी संवाद आणि व्हिडिओ ब्लॉग.",
    ),
    sections: [
      {
        title: t("Video archive", "व्हिडिओ संग्रह"),
        text: t(
          "Browse the festival’s previous video releases.",
          "महोत्सवाने पूर्वी प्रकाशित केलेले व्हिडिओ पाहा.",
        ),
        url: "https://www.punebookfestival.org/videos.html",
        linkLabel: t("Open the video archive", "व्हिडिओ संग्रह उघडा"),
      },
    ],
  },
  kit: {
    title: t("Media Resources", "प्रसारमाध्यमांसाठी साहित्य"),
    intro: t(
      "Public festival brochures and organiser reports.",
      "महोत्सवाची सार्वजनिक माहितीपत्रके आणि आयोजकांचे अहवाल.",
    ),
    sections: [
      {
        title: t("2026 brochure", "२०२६ चे माहितीपत्रक"),
        text: t(
          "The public National Book Trust brochure for the fourth edition.",
          "चौथ्या महोत्सवाचे राष्ट्रीय पुस्तक न्यासाचे सार्वजनिक माहितीपत्रक.",
        ),
        url: evidence.nbt2026,
        linkLabel: t("Open the 2026 brochure", "२०२६ चे माहितीपत्रक उघडा"),
      },
      {
        title: t("2025 Pune Lit Fest brochure", "२०२५ पुणे लिट फेस्ट माहितीपत्रक"),
        text: t(
          "The archived literary programme and session information.",
          "साहित्यिक कार्यक्रम आणि सत्रांची संग्रहीत माहिती.",
        ),
        url: evidence.litFest,
        linkLabel: t("Open the 2025 brochure", "२०२५ चे माहितीपत्रक उघडा"),
      },
    ],
  },
} satisfies Record<string, ResourcePage>;

export const programmePages = {
  "book-launches": {
    title: t("Book Launches", "पुस्तक प्रकाशने"),
    intro: t(
      "Explore the festival’s book launches and related author conversations.",
      "महोत्सवातील पुस्तक प्रकाशने आणि लेखकांशी संबंधित संवाद पाहा.",
    ),
    sections: [
      {
        title: t("2026 programme", "२०२६ चे कार्यक्रम"),
        text: t(
          "Once titles, stages and times are available, they will appear in the festival schedule. The 2024 National Book Trust report documents past launches.",
          "पुस्तकांची नावे, मंच आणि वेळा उपलब्ध झाल्यावर ती कार्यक्रमपत्रिकेत दिसतील. मागील प्रकाशनांची नोंद राष्ट्रीय पुस्तक न्यासाच्या २०२४ च्या अहवालात आहे.",
        ),
        url: evidence.nbt2024,
        linkLabel: t("Read about past launches", "मागील प्रकाशनांविषयी वाचा"),
      },
    ],
  },
  "cultural-programmes": {
    title: t("Cultural Programmes", "सांस्कृतिक कार्यक्रम"),
    intro: t(
      "Performances and literary traditions at Pune Book Festival.",
      "पुणे पुस्तक महोत्सवातील कलासादरीकरणे आणि साहित्यपरंपरा.",
    ),
    photo: {
      src: culturalPhoto,
      alt: t("Festival procession in traditional dress", "पारंपरिक वेशभूषेतील महोत्सवाची दिंडी"),
      credit: "Pune Book Festival photo archive",
    },
    sections: [
      {
        title: t("Granth Dindi and festival performances", "ग्रंथदिंडी आणि कलासादरीकरणे"),
        text: t(
          "Past editions have included a book procession, literary conversations and performances. The 2026 schedule will provide times for published events.",
          "मागील महोत्सवांत ग्रंथदिंडी, साहित्यिक संवाद आणि कलासादरीकरणे झाली. २०२६ च्या कार्यक्रमांच्या वेळा कार्यक्रमपत्रिकेत पाहता येतील.",
        ),
        url: evidence.dindi,
        linkLabel: t("Read the 2024 procession report", "२०२४ च्या ग्रंथदिंडीचा अहवाल वाचा"),
      },
    ],
  },
} satisfies Record<string, ResourcePage>;

const { email, phone } = festival2026.exhibitions;
const exhibitorContact = {
  title: t("Exhibition enquiries", "प्रदर्शनाविषयी चौकशी"),
  text: t(
    `National Book Trust, India lists ${email} and ${phone} for exhibitor enquiries in its 2026 brochure.`,
    `२०२६ च्या माहितीपत्रकात राष्ट्रीय पुस्तक न्यासाने प्रदर्शनाच्या चौकशीसाठी ${email} आणि ${phone} दिले आहेत.`,
  ),
  url: `mailto:${email}`,
  linkLabel: t("Email the exhibitions team", "प्रदर्शन विभागाला ईमेल करा"),
};

export const audiencePages = {
  exhibitors: {
    title: t("Exhibitors & Publishers", "प्रदर्शक आणि प्रकाशक"),
    intro: t(
      "Official exhibitor information for the 2026 book exhibition.",
      "२०२६ च्या पुस्तक प्रदर्शनासाठी प्रदर्शकांची अधिकृत माहिती.",
    ),
    sections: [
      {
        title: t("2026 exhibitor brochure", "२०२६ प्रदर्शक माहितीपत्रक"),
        text: t(
          "The organiser’s brochure lists the exhibition rules, application process and published booking dates. Refer to National Book Trust for the current booking status.",
          "माहितीपत्रकात प्रदर्शनाचे नियम, अर्ज प्रक्रिया आणि नोंदणीच्या तारखा आहेत. नोंदणीची सद्यस्थिती राष्ट्रीय पुस्तक न्यासाकडे तपासा.",
        ),
        url: evidence.nbt2026,
        linkLabel: t("Read the 2026 brochure", "२०२६ चे माहितीपत्रक वाचा"),
      },
      exhibitorContact,
      {
        title: t("Publisher directory", "प्रकाशकांची यादी"),
        text: t(
          "Publisher names and stall locations will be available once the organiser releases the visitor directory.",
          "आयोजकांनी अभ्यागत निर्देशिका जाहीर केल्यानंतर प्रकाशकांची नावे आणि स्टॉलची ठिकाणे उपलब्ध होतील.",
        ),
      },
    ],
  },
  contact: {
    title: t("Contact", "संपर्क"),
    intro: t(`Organised by ${festival2026.organiser}.`, "आयोजक: राष्ट्रीय पुस्तक न्यास, भारत."),
    sections: [
      exhibitorContact,
      {
        title: t("Festival updates", "महोत्सवाच्या सूचना"),
        text: t(
          "Follow the festival channel for public visitor and campaign updates.",
          "अभ्यागतांसाठी आणि वाचन उपक्रमांसाठी महोत्सवाच्या अधिकृत सूचना पाहा.",
        ),
        url: festival2026.instagramUrl,
        linkLabel: t("Pune Book Festival on Instagram", "इन्स्टाग्रामवर पुणे पुस्तक महोत्सव"),
      },
    ],
  },
  participate: {
    title: t("Take Part", "सहभागी व्हा"),
    intro: t(
      "Take part in the citywide reading hour or explore activities at the festival.",
      "शहरव्यापी वाचनाच्या तासात सहभागी व्हा किंवा महोत्सवातील कार्यक्रम पाहा.",
    ),
    sections: [
      {
        title: t("Join the shared reading hour", "सामूहिक वाचनात सहभागी व्हा"),
        text: t(
          `Pick a book and read wherever you are on ${festival2026.shantata.date}, ${festival2026.shantata.hours}.`,
          `${festival2026.shantata.marathiDate} रोजी ${festival2026.shantata.marathiHours} या वेळेत तुम्ही जिथे असाल तिथे आवडीचे पुस्तक वाचा.`,
        ),
      },
      {
        title: t("Find a programme", "कार्यक्रम निवडा"),
        text: t(
          "Use the festival schedule for published session times and any event-specific registration information.",
          "जाहीर सत्रांच्या वेळा आणि कार्यक्रमनिहाय नोंदणीसाठी महोत्सवाची कार्यक्रमपत्रिका पाहा.",
        ),
      },
    ],
  },
} satisfies Record<string, ResourcePage>;

export const aboutPages = {
  "our-story": {
    title: t("Our Story", "आमची वाटचाल"),
    intro: t(
      "Pune Book Festival began in 2023 at Fergusson College.",
      "पुणे पुस्तक महोत्सव २०२३ मध्ये फर्ग्युसन महाविद्यालयात सुरू झाला.",
    ),
    sections: [
      {
        title: t("The first edition", "पहिला महोत्सव"),
        text: t(
          "National Book Trust brought readers, writers and publishers together in a nine-day fair. The inaugural edition included a citywide reading hour and four Guinness World Records documented by the organiser.",
          "राष्ट्रीय पुस्तक न्यासाने नऊ दिवसांच्या मेळाव्यात वाचक, लेखक आणि प्रकाशकांना एकत्र आणले. पहिल्या महोत्सवात शहरव्यापी वाचनाचा तास झाला आणि चार गिनीज विश्वविक्रमांची नोंद झाली.",
        ),
        url: evidence.reading2023,
        linkLabel: t("Read the 2023 newsletter", "२०२३ चे वृत्तपत्र वाचा"),
      },
    ],
  },
  vision: {
    title: t("Our Vision", "आमचे ध्येय"),
    intro: t(
      "To make reading a shared part of Pune’s public life.",
      "वाचनाला पुण्याच्या सार्वजनिक जीवनाचा भाग बनवणे.",
    ),
    sections: [
      {
        title: t("Reading beyond the festival", "महोत्सवापलीकडे वाचन"),
        text: t(
          "The festival brings different languages and generations together through books. Initiatives such as Shantata and Sahitya Wari carry those experiences beyond the festival grounds.",
          "पुस्तकांच्या माध्यमातून महोत्सव विविध भाषा आणि पिढ्यांना एकत्र आणतो. शांतता आणि साहित्य वारीसारखे उपक्रम हा अनुभव महोत्सवाच्या परिसरापलीकडे नेतात.",
        ),
      },
    ],
  },
  committee: {
    title: t("Festival Organisation", "महोत्सवाचे आयोजन"),
    intro: t(
      "The organiser and coordination of Pune Book Festival.",
      "पुणे पुस्तक महोत्सवाचे आयोजक आणि समन्वय.",
    ),
    sections: [
      {
        title: t("National Book Trust, India", "राष्ट्रीय पुस्तक न्यास, भारत"),
        text: t(
          "National Book Trust, India, under the Ministry of Education, organises the fourth edition at Fergusson College Ground.",
          "शिक्षण मंत्रालयाच्या अंतर्गत असलेला राष्ट्रीय पुस्तक न्यास फर्ग्युसन महाविद्यालयाच्या मैदानावर चौथा महोत्सव आयोजित करतो.",
        ),
        url: evidence.nbt2026,
        linkLabel: t("Read the organiser’s brochure", "आयोजकांचे माहितीपत्रक वाचा"),
      },
      {
        title: t("Festival coordination", "महोत्सव समन्वय"),
        text: t(
          "Rajesh Pande has served as a festival convenor since the inaugural edition. The About page has his profile.",
          "पहिल्या महोत्सवापासून राजेश पांडे यांनी महोत्सवाचे संयोजक म्हणून काम केले आहे. त्यांचा परिचय ‘महोत्सवाविषयी’ पृष्ठावर आहे.",
        ),
      },
    ],
  },
  partners: {
    title: t("Festival Partners", "महोत्सवाचे सहकारी"),
    intro: t(
      "Documented collaborations across festival editions and reading initiatives.",
      "विविध महोत्सव आणि वाचन उपक्रमांतील सहकार्याची नोंद.",
    ),
    sections: [
      {
        title: t("Festival and reading partners", "महोत्सव आणि वाचन उपक्रमांचे सहकारी"),
        text: t(
          "National Book Trust’s reports document the organisations and their roles by initiative and edition.",
          "राष्ट्रीय पुस्तक न्यासाच्या अहवालात उपक्रम आणि वर्षानुसार संस्थांची आणि त्यांच्या भूमिकांची नोंद आहे.",
        ),
        url: evidence.wari,
        linkLabel: t("Read about Sahitya Wari’s partners", "साहित्य वारीतील सहकारी संस्थांविषयी वाचा"),
      },
    ],
  },
} satisfies Record<string, ResourcePage>;

export function findResource(pages: Record<string, ResourcePage>, key: string) {
  return Object.hasOwn(pages, key) ? pages[key] : undefined;
}
