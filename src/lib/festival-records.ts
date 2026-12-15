export type RecordYear = 2023 | 2024 | 2025;

type FestivalRecord = {
  year: RecordYear;
  slug: string;
  title: string;
  marathiTitle: string;
  date: string;
  value: number;
  unit: string;
  marathiUnit: string;
  holders?: string;
  location: string;
  story: string;
  marathiStory: string;
  source: string;
  organiserReport?: true;
};

const guinness = "https://www.guinnessworldrecords.com/world-records/";
export const inauguralReport =
  "https://www.nbtindia.gov.in/writereaddata/attachment/wednesday-august-27-20255-32-33-pmannual-report-2023-2024-english-.pdf#page=49";

export const festivalRecords: readonly FestivalRecord[] = [
  {
    year: 2023,
    slug: "parents-reading",
    title: "Most parents reading to their children simultaneously",
    marathiTitle: "पालकांनी एकाच वेळी मुलांना पुस्तक वाचून दाखवण्याचा विक्रम",
    date: "2023-12-14",
    value: 3066,
    unit: "parents",
    marathiUnit: "पालक",
    holders: "Pune Book Festival, Pune Municipal Corporation and Suryakant Kakade & Associates",
    location: "Sir Parashurambhau College, Pune",
    story:
      "Parents read a Marathi book about caring for the environment to their children. The shared reading session took place ahead of the first festival edition.",
    marathiStory:
      "पहिल्या महोत्सवापूर्वी पालकांनी मुलांना पर्यावरण संवर्धनावरील मराठी पुस्तक एकाच वेळी वाचून दाखवले.",
    source: guinness + "most-parents-reading-to-their-children-simultaneously",
  },
  {
    year: 2023,
    slug: "largest-book-word",
    title: "Largest book word",
    marathiTitle: "पुस्तकांपासून तयार केलेला सर्वांत मोठा शब्द",
    date: "2023-12-15",
    value: 7500,
    unit: "books",
    marathiUnit: "पुस्तके",
    holders: "Pune Book Festival, Krishnakumar Goyal and Khadki Shikshan Sansthan",
    location: "Pune, Maharashtra",
    story:
      "Books in 22 languages were arranged to spell ‘भारत’ in Devanagari, drawing attention to India’s multilingual reading culture.",
    marathiStory: "२२ भाषांतील पुस्तके मांडून देवनागरी लिपीत ‘भारत’ हा शब्द साकारण्यात आला.",
    source: "https://www.guinnessworldrecords.de/world-records/609543-largest-book-word",
  },
  {
    year: 2023,
    slug: "largest-book-sentence",
    title: "Largest book sentence",
    marathiTitle: "पुस्तकांपासून तयार केलेले सर्वांत मोठे वाक्य",
    date: "2023-12-16",
    value: 18751,
    unit: "books",
    marathiUnit: "पुस्तके",
    location: "Fergusson College, Pune",
    story:
      "Participants arranged books to form ‘जयतु भारत’. National Book Trust’s report documents the achievement during Pune’s inaugural festival.",
    marathiStory:
      "पहिल्या महोत्सवात सहभागी नागरिकांनी पुस्तके मांडून ‘जयतु भारत’ हे वाक्य साकारले. या कामगिरीची नोंद राष्ट्रीय पुस्तक न्यासाच्या अहवालात आहे.",
    source: inauguralReport,
    organiserReport: true,
  },
  {
    year: 2023,
    slug: "reading-aloud-video-album",
    title: "Largest online video album of people reading aloud",
    marathiTitle: "मोठ्याने वाचन करणाऱ्यांचा सर्वांत मोठा ऑनलाइन व्हिडिओ संग्रह",
    date: "2023-12-21",
    value: 11043,
    unit: "videos",
    marathiUnit: "व्हिडिओ",
    location: "Pune, Maharashtra",
    story:
      "Readers recorded themselves reading the same passage aloud. National Book Trust counted 11,043 videos in the inaugural edition’s record album.",
    marathiStory:
      "वाचकांनी एकच उतारा मोठ्याने वाचतानाचे व्हिडिओ नोंदवले. राष्ट्रीय पुस्तक न्यासाच्या अहवालानुसार या संग्रहात ११,०४३ व्हिडिओ होते.",
    source: inauguralReport,
    organiserReport: true,
  },
  {
    year: 2024,
    slug: "largest-book-mosaic",
    title: "Largest book mosaic (pattern)",
    marathiTitle: "पुस्तकांपासून तयार केलेली सर्वांत मोठी नक्षी",
    date: "2024-12-13",
    value: 163.93,
    unit: "m²",
    marathiUnit: "चौ. मी.",
    holders: "Pune Book Festival and Lokmanya Multipurpose Co-Op Society Ltd.",
    location: "Pune, Maharashtra",
    story:
      "The mosaic used books to recreate the Saraswati Yantra. Guinness recorded its area the day before the second edition opened.",
    marathiStory:
      "पुस्तकांच्या मांडणीतून सरस्वती यंत्र साकारण्यात आले. दुसरा महोत्सव सुरू होण्याच्या आदल्या दिवशी त्याची नोंद झाली.",
    source: guinness + "773942-largest-book%C2%A0mosaic-pattern",
  },
  {
    year: 2024,
    slug: "books-by-one-author",
    title: "Most books of different titles by the same author on display",
    marathiTitle: "एकाच लेखकाची सर्वाधिक वेगवेगळी पुस्तके प्रदर्शनात",
    date: "2024-12-14",
    value: 481,
    unit: "titles",
    marathiUnit: "शीर्षके",
    holders:
      "Param Pujya Jain Acharya Shree Ratnasunder Surishwarji Maharaj Saheb, Ratnatrayee Trust and Pune Book Festival",
    location: "Pune, Maharashtra",
    story:
      "The display assembled 481 different titles by Jain Acharya Shree Ratnasunder Surishwarji Maharaj Saheb.",
    marathiStory:
      "जैन आचार्य श्री रत्नसुंदर सूरीश्वरजी महाराज साहेब यांच्या ४८१ वेगवेगळ्या पुस्तकांचे प्रदर्शन भरवण्यात आले.",
    source: guinness + "773982-most-books-of-different-titles-by-the-same-author-on-display",
  },
  {
    year: 2024,
    slug: "largest-book-sculpture",
    title: "Largest book sculpture",
    marathiTitle: "पुस्तकांपासून तयार केलेले सर्वांत मोठे शिल्प",
    date: "2024-12-20",
    value: 9.94,
    unit: "metres",
    marathiUnit: "मीटर",
    holders:
      "Pune Book Festival, Dalit Indian Chamber of Commerce and Industry (DICCI), and National Book Trust, India",
    location: "Pune, Maharashtra",
    story:
      "The sculpture depicted the Constitution of India, using books as the building material to mark the 75th anniversary of the Constitution’s adoption.",
    marathiStory:
      "भारतीय संविधानाच्या स्वीकृतीला ७५ वर्षे पूर्ण झाल्यानिमित्त पुस्तकांपासून संविधानाचे शिल्प उभारण्यात आले.",
    source: guinness + "481662-largest-sculpture-of-books",
  },
  {
    year: 2024,
    slug: "largest-book-photo-album",
    title: "Largest online photo album of books",
    marathiTitle: "पुस्तकांच्या छायाचित्रांचा सर्वांत मोठा ऑनलाइन संग्रह",
    date: "2024-12-22",
    value: 1111238,
    unit: "photos",
    marathiUnit: "छायाचित्रे",
    holders: "Pune Book Festival, Sakal Media Group and SPPU – Department of Technology",
    location: "Pune, Maharashtra",
    story:
      "Readers submitted book photographs to build an online collection introducing young readers to a wider range of books.",
    marathiStory:
      "तरुण वाचकांना विविध पुस्तकांची ओळख व्हावी यासाठी वाचकांनी पुस्तकांची छायाचित्रे पाठवून ऑनलाइन संग्रह तयार केला.",
    source: guinness + "433348-largest-online-photo-album-of-books",
  },
  {
    year: 2024,
    slug: "book-launch-live-stream",
    title: "Most viewers of a book launch live stream on YouTube",
    marathiTitle: "यूट्यूबवरील पुस्तक प्रकाशनाच्या थेट प्रक्षेपणाचे सर्वाधिक प्रेक्षक",
    date: "2024-12-25",
    value: 151161,
    unit: "viewers",
    marathiUnit: "प्रेक्षक",
    holders:
      "Shree Param Jain Acharya Shree Ratnasunder Surishwarji Maharaj Saheb, Ratnatrayee Trust and Pune Book Festival",
    location: "Balsana Jain Tirth, Maharashtra",
    story:
      "The festival was a named co-holder for this streamed book launch in Balsana. The launch took place after the Pune festival closed.",
    marathiStory:
      "पुण्यातील महोत्सव संपल्यानंतर बलसाणा येथे या पुस्तक प्रकाशनाचे थेट प्रक्षेपण झाले. पुणे पुस्तक महोत्सव या विक्रमाचा सहधारक होता.",
    source: guinness + "773945-most-viewers-of-a-book-launch-live-stream-on-youtube",
  },
  {
    year: 2025,
    slug: "largest-poster-display",
    title: "Largest display of posters",
    marathiTitle: "पोस्टरचे सर्वांत मोठे प्रदर्शन",
    date: "2025-12-12",
    value: 1678,
    unit: "posters",
    marathiUnit: "पोस्टर",
    holders:
      "Pune Book Festival, Yashwantrao Chavan Maharashtra Open University and RISE Foundation",
    location: "Pune, Maharashtra",
    story:
      "The posters illustrated words from tribal languages in central India and provided translations alongside the imagery.",
    marathiStory:
      "मध्य भारतातील आदिवासी भाषांमधील शब्द, त्यांचे अर्थ आणि त्यावर आधारित चित्रे या पोस्टरमध्ये मांडण्यात आली.",
    source: guinness + "768483-largest-display-of-posters",
  },
  {
    year: 2025,
    slug: "largest-photo-word",
    title: "Largest photo word",
    marathiTitle: "छायाचित्रांपासून तयार केलेला सर्वांत मोठा शब्द",
    date: "2025-12-15",
    value: 16275,
    unit: "photos",
    marathiUnit: "छायाचित्रे",
    holders:
      "Pune Book Festival, Savitribai Phule Pune University and Kohinoor – A Krishnakumar Goyal Enterprise",
    location: "Pune, Maharashtra",
    story: "Participants arranged photographs to spell the Marathi word ‘पुस्तक’ in Devanagari.",
    marathiStory: "सहभागींनी छायाचित्रे मांडून देवनागरी लिपीत ‘पुस्तक’ हा मराठी शब्द तयार केला.",
    source: guinness + "567256-largest-photo-word",
  },
  {
    year: 2025,
    slug: "pledge-video-album",
    title: "Largest online video album of people reciting an oath/pledge",
    marathiTitle: "प्रतिज्ञा म्हणणाऱ्यांचा सर्वांत मोठा ऑनलाइन व्हिडिओ संग्रह",
    date: "2025-12-20",
    value: 21498,
    unit: "videos",
    marathiUnit: "व्हिडिओ",
    holders: "Pune Book Festival, National Book Trust, India, and Bisleri International Pvt. Ltd.",
    location: "Pune, Maharashtra",
    story:
      "Participants recorded a pledge to reduce waste, save water and protect the environment.",
    marathiStory:
      "कचरा कमी करणे, पाणी वाचवणे आणि पर्यावरणाचे रक्षण करणे यासाठी नागरिकांनी प्रतिज्ञा म्हणतानाचे व्हिडिओ नोंदवले.",
    source: guinness + "439662-largest-online-video-album-of-people-reciting-an-oath-pledge",
  },
];

export const recordYears = [2023, 2024, 2025, 2026] as const;
