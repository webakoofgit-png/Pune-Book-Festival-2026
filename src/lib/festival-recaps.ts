import festival2023 from "@/assets/recap/2023-festival.jpg";
import festival2024 from "@/assets/gallery/photo-13.webp";
import festival2025 from "@/assets/recap/2025-childrens-pavilion.webp";

export const festivalRecaps = [
  {
    year: 2023,
    title: "The first chapter",
    dates: "16–24 December 2023",
    summary: "Pune’s first edition brought readers, publishers and authors to Fergusson College.",
    image: festival2023,
    imageAlt: "Guests raising Indian flags onstage at the 2023 Pune Book Festival",
    credit: "National Book Trust, India",
    facts: [
      { label: "Publishers", value: "About 125" },
      { label: "Book stalls", value: "250+" },
      { label: "Guinness records", value: "4" },
    ],
    highlights: [
      {
        title: "Pune’s inaugural book festival",
        description:
          "National Book Trust, India brought publishers from across the country to Fergusson College. Chandrakant Patil and writer Sadanand More inaugurated the festival.",
      },
      {
        title: "Parents read together",
        description:
          "In one of the festival’s four Guinness World Records, 3,066 parents read aloud to their children at the same time.",
      },
      {
        title: "A programme for young readers",
        description:
          "School and college students joined children’s activities, literary sessions and cultural performances, with dedicated events for university and college groups.",
      },
    ],
    sources: [
      {
        label: "National Book Trust’s December 2023 newsletter and festival photo",
        url: "https://www.nbtindia.gov.in/writereaddata/attachment/tuesday-april-2-202410-38-58-amdecember-2023.pdf#page=1",
      },
      {
        label: "National Book Trust annual report",
        url: "https://www.nbtindia.gov.in/writereaddata/attachment/wednesday-august-27-20255-32-33-pmannual-report-2023-2024-english-.pdf#page=48",
      },
    ],
  },
  {
    year: 2024,
    title: "The next chapter",
    dates: "14–22 December 2024",
    summary:
      "The second edition brought book launches, author conversations and cultural performances to Pune.",
    image: festival2024,
    imageAlt: "Readers browsing the exhibition stalls in the festival photo archive",
    credit: "Festival photo archive",
    facts: [
      { label: "Visitors reported by NBT", value: "10 lakh+" },
      { label: "Book stalls", value: "600+" },
      { label: "Book sales", value: "₹40 crore+" },
    ],
    highlights: [
      {
        title: "Authors on stage",
        description:
          "Shiv Khera spoke on the opening day, Akshat Gupta discussed writing mythological fiction, and lyricist Sameer Anjaan spoke about Hindi film music and poetry.",
      },
      {
        title: "A record-setting book album",
        description:
          "Readers contributed to an online album that earned a Guinness World Record with 11,11,238 photographs of books.",
      },
      {
        title: "The Constitution built from books",
        description:
          "A structure made from more than one lakh books marked 75 years since the adoption of the Indian Constitution.",
      },
    ],
    sources: [
      { label: "2024 highlights on the festival website", url: "https://punebookfestival.org/" },
      {
        label: "National Book Trust’s December 2024 recap",
        url: "https://www.nbtindia.gov.in/writereaddata/attachment/tuesday-may-27-20254-23-08-pmdecember-2024.pdf#page=2",
      },
      {
        label: "Guinness World Records’ book photo album record",
        url: "https://www.guinnessworldrecords.com/world-records/433348-largest-online-photo-album-of-books",
      },
    ],
  },
  {
    year: 2025,
    title: "Joy of Reading",
    dates: "13–21 December 2025",
    summary:
      "The third edition brought readers together for author talks, book browsing and hands-on activities at the Children’s Pavilion.",
    image: festival2025,
    imageAlt: "Children raising their hands at the festival’s Children’s Pavilion",
    credit: "National Book Trust, India",
    facts: [
      { label: "Visitor footfall", value: "12.5 lakh" },
      { label: "Books sold", value: "30 lakh" },
      { label: "Book sales", value: "₹50 crore+" },
    ],
    highlights: [
      {
        title: "Children’s Pavilion",
        description:
          "Children sang along to a Marathi story told by Shraddha Nigavekar and took part in maths games and a poster-making activity about Rashtriya e-Pustakalaya.",
      },
      {
        title: "Pune Lit Fest conversations",
        description:
          "S. Jaishankar spoke about diplomacy in a conversation at Fergusson College. The festival also welcomed astronaut Shubhanshu Shukla.",
      },
      {
        title: "Readers filled the exhibition",
        description:
          "Young readers made up more than 60 percent of festival visitors, according to chief convenor Rajesh Pande.",
      },
    ],
    sources: [
      {
        label: "Pune Lit Fest programme on the festival website",
        url: "https://www.punebookfestival.org/assets/pdf/Pune%20Lit%20Fest%20Brochure.pdf",
      },
      {
        label: "National Book Trust’s Children’s Pavilion report",
        url: "https://www.linkedin.com/posts/nationalbooktrustindia_pune-book-festival-2025-1321-dec-organized-activity-7407084184923652098-8mci",
      },
      {
        label: "National Book Trust’s festival conversations",
        url: "https://www.nbtindia.gov.in/enewsletters/18-31-dec-2025/inspiring-dialogues-take-place-at-pune-book-festival-2025.html",
      },
      {
        label: "PTI’s festival closing report",
        url: "https://www.theweek.in/wire-updates/national/2025/12/22/bes25-mh-pune-book-festival.amp.html",
      },
    ],
  },
] as const;

export const festivalRecapYears = festivalRecaps.map(({ year }) => String(year)).reverse();
