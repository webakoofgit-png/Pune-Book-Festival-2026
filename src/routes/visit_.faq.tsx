import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CalendarDays, Clock, MapPin, Ticket } from "lucide-react";

import {
  ArchiveHero,
  archiveHead,
  archiveSearch,
  languageSearch,
} from "@/components/festival-archive";
import { Button } from "@/components/ui/button";
import { festival2026 } from "@/lib/festival";
import { evidence, localised as t } from "@/lib/festival-achievements";
import { directionsUrl } from "@/lib/festival-resources";

const title = t("Visitor FAQs", "भेटीबद्दल वारंवार विचारले जाणारे प्रश्न");
const description = t(
  "Find answers about opening hours, entry, directions and festival programmes.",
  "महोत्सवाच्या वेळा, प्रवेश, प्रवास आणि कार्यक्रमांविषयी माहिती मिळवा.",
);

export const Route = createFileRoute("/visit_/faq")({
  validateSearch: languageSearch,
  head: ({ match }) => {
    const lang = match.search.lang ?? "en";
    return archiveHead("/visit/faq", lang, title[lang], description[lang]);
  },
  component: VisitorFaq,
});

function VisitorFaq() {
  const lang = Route.useSearch().lang ?? "en";
  const mr = lang === "mr";
  const search = archiveSearch(lang);
  const facts = [
    {
      Icon: CalendarDays,
      label: t("Festival dates", "महोत्सवाच्या तारखा"),
      value: t(festival2026.dates, festival2026.marathiDates),
    },
    {
      Icon: Clock,
      label: t("Daily hours · IST", "दररोजची वेळ · भारतीय प्रमाणवेळ"),
      value: t(festival2026.hours, festival2026.marathiHours),
    },
    {
      Icon: MapPin,
      label: t("Venue", "स्थळ"),
      value: t(festival2026.venue, "फर्ग्युसन महाविद्यालयाचे मैदान, पुणे"),
    },
  ];
  const groups = [
    {
      id: "faq-entry",
      Icon: Ticket,
      title: t("Entry & timings", "प्रवेश आणि वेळा"),
      items: [
        {
          question: t(
            "Where can I check entry and registration rules?",
            "प्रवेश आणि नोंदणीचे नियम कुठे पाहू?",
          ),
          answer: t(
            "Check the visitor guide for general entry updates. If you’re coming for a specific session, check the programme for any session-specific booking instructions.",
            "सर्वसाधारण प्रवेशासाठी भेटीचे मार्गदर्शक पाहा. एखाद्या सत्रासाठी येत असाल, तर त्याच्या नोंदणीच्या सूचना कार्यक्रमपत्रिकेत तपासा.",
          ),
          link: (
            <Link to="/visit" className="text-link">
              {mr ? "भेटीचे मार्गदर्शक" : "Plan your visit"} <ArrowRight aria-hidden="true" />
            </Link>
          ),
        },
        {
          question: t(
            "Are the festival hours and session times the same?",
            "महोत्सवाची वेळ आणि सत्रांच्या वेळा एकच आहेत का?",
          ),
          answer: t(
            "The hours above are listed in the National Book Trust brochure for the festival. Individual sessions have their own times. Check the schedule before leaving for a particular event.",
            "वरील वेळा राष्ट्रीय पुस्तक न्यासाच्या महोत्सव माहितीपत्रकात दिल्या आहेत. प्रत्येक सत्राची वेळ वेगळी असते. एखाद्या कार्यक्रमासाठी निघण्यापूर्वी कार्यक्रमपत्रिका पाहा.",
          ),
          link: (
            <a href={evidence.nbt2026} className="text-link">
              {mr ? "अधिकृत माहितीपत्रक" : "Official festival brochure"}{" "}
              <ArrowRight aria-hidden="true" />
            </a>
          ),
        },
      ],
    },
    {
      id: "faq-travel",
      Icon: MapPin,
      title: t("Travel & accessibility", "प्रवास आणि सुलभता"),
      items: [
        {
          question: t("How do I get to the venue?", "महोत्सवाच्या स्थळी कसे पोहोचू?"),
          answer: t(
            "Search for Fergusson College Ground in Shivajinagar, Pune. The map link opens directions to the venue.",
            "पुण्यातील शिवाजीनगरमधले फर्ग्युसन महाविद्यालयाचे मैदान शोधा. नकाशाच्या दुव्यावरून स्थळाकडे जाण्याचा मार्ग पाहता येईल.",
          ),
          link: (
            <a href={directionsUrl} className="text-link">
              {mr ? "नकाशात मार्ग पाहा" : "Get directions"} <ArrowRight aria-hidden="true" />
            </a>
          ),
        },
        {
          question: t(
            "Where can I check parking and step-free access?",
            "पार्किंग आणि पायऱ्यांशिवाय प्रवेशाची माहिती कुठे मिळेल?",
          ),
          answer: t(
            "Check On-site Facilities for the organiser’s parking advisory, designated entrances and accessibility information. If you need a specific arrangement, check before travelling.",
            "पार्किंग, निर्धारित प्रवेशद्वारे आणि सुलभ प्रवेशाच्या माहितीसाठी ‘महोत्सवातील सुविधा’ पृष्ठ पाहा. एखादी विशिष्ट व्यवस्था आवश्यक असल्यास प्रवासापूर्वी माहिती तपासा.",
          ),
          link: (
            <Link
              to="/visit/$section"
              params={{ section: "facilities" }}
              search={search}
              className="text-link"
            >
              {mr ? "महोत्सवातील सुविधा" : "On-site facilities"} <ArrowRight aria-hidden="true" />
            </Link>
          ),
        },
        {
          question: t(
            "Where can I find the entrances, stages and stalls?",
            "प्रवेशद्वारे, मंच आणि स्टॉलची ठिकाणे कुठे पाहू?",
          ),
          answer: t(
            "Use Festival Map & Directions for venue directions. That page also carries updates on the detailed festival floor plan.",
            "स्थळाकडे जाण्यासाठी ‘महोत्सवाचा नकाशा आणि मार्ग’ पाहा. परिसराच्या सविस्तर आराखड्याविषयीच्या सूचनाही तिथे मिळतील.",
          ),
          link: (
            <Link
              to="/visit/$section"
              params={{ section: "map" }}
              search={search}
              className="text-link"
            >
              {mr ? "नकाशा आणि मार्ग" : "Festival map"} <ArrowRight aria-hidden="true" />
            </Link>
          ),
        },
      ],
    },
    {
      id: "faq-programme",
      Icon: BookOpen,
      title: t("Programmes & book stalls", "कार्यक्रम आणि पुस्तकांचे स्टॉल"),
      items: [
        {
          question: t(
            "Where can I find talks, book launches and performances?",
            "चर्चा, पुस्तक प्रकाशने आणि सादरीकरणे कुठे पाहू?",
          ),
          answer: t(
            "The schedule is the place to check published session times, speakers and stages. Use it to plan which events you’d like to attend.",
            "जाहीर सत्रांच्या वेळा, वक्ते आणि मंच कार्यक्रमपत्रिकेत पाहता येतील. कोणत्या कार्यक्रमांना जायचे ते त्यानुसार ठरवा.",
          ),
          link: (
            <Link to="/schedule" className="text-link">
              {mr ? "कार्यक्रमपत्रिका" : "View schedule"} <ArrowRight aria-hidden="true" />
            </Link>
          ),
        },
        {
          question: t("What can children do at the festival?", "मुलांसाठी महोत्सवात काय आहे?"),
          answer: t(
            "Past Children’s Corner programmes included storytelling and creative activities. Check the Children’s Corner page for programme updates and look for age and booking details before choosing a workshop.",
            "मागील बाल विभागात कथाकथन आणि सर्जनशील उपक्रम झाले. नवीन कार्यक्रमांसाठी बाल विभागाचे पृष्ठ पाहा. कार्यशाळा निवडण्यापूर्वी वयोगट आणि नोंदणीची माहिती तपासा.",
          ),
          link: (
            <Link
              to="/initiatives/$initiative"
              params={{ initiative: "childrens-corner" }}
              search={search}
              className="text-link"
            >
              {mr ? "बाल विभाग" : "Children’s Corner"} <ArrowRight aria-hidden="true" />
            </Link>
          ),
        },
        {
          question: t(
            "Where can I look up publishers and book stalls?",
            "प्रकाशक आणि पुस्तकांचे स्टॉल कुठे शोधू?",
          ),
          answer: t(
            "The Exhibitors page has the organiser’s brochure and exhibition contact. Check there for updates on the visitor stall directory.",
            "‘प्रदर्शक आणि प्रकाशक’ पृष्ठावर आयोजकांचे माहितीपत्रक आणि प्रदर्शनासाठी संपर्क दिला आहे. स्टॉलच्या यादीविषयीच्या सूचनांसाठी ते पृष्ठ पाहा.",
          ),
          link: (
            <Link to="/exhibitors" search={search} className="text-link">
              {mr ? "प्रदर्शक आणि प्रकाशक" : "Exhibitors & publishers"}{" "}
              <ArrowRight aria-hidden="true" />
            </Link>
          ),
        },
      ],
    },
  ];

  return (
    <article className="festival-page festival-archive visitor-faq" lang={lang}>
      <ArchiveHero
        title={title[lang]}
        description={description[lang]}
        lang={lang}
        breadcrumbs={<Link to="/visit">{mr ? "भेटीचे नियोजन" : "Plan Your Visit"}</Link>}
      />
      <div className="section-wrap festival-archive__section">
        <dl className="visitor-faq__facts">
          {facts.map(({ Icon, label, value }) => (
            <div key={label.en}>
              <Icon aria-hidden="true" />
              <div>
                <dt>{label[lang]}</dt>
                <dd>{value[lang]}</dd>
              </div>
            </div>
          ))}
        </dl>
        {groups.map(({ id, Icon, title: groupTitle, items }) => (
          <section key={id} className="visitor-faq__group" aria-labelledby={id}>
            <h2 id={id}>
              <Icon aria-hidden="true" />
              {groupTitle[lang]}
            </h2>
            <dl className="visitor-faq__questions">
              {items.map(({ question, answer, link }) => (
                <div key={question.en}>
                  <dt>{question[lang]}</dt>
                  <dd>
                    <p>{answer[lang]}</p>
                    {link}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        <section className="visitor-faq__contact" aria-labelledby="faq-contact">
          <div>
            <h2 id="faq-contact">{mr ? "आणखी मदत हवी आहे?" : "Still have a question?"}</h2>
            <p>
              {mr
                ? "महोत्सवाचे संपर्क दुवे आणि सूचना पाहा."
                : "Find the festival’s contact links and announcements."}
            </p>
          </div>
          <Button asChild>
            <Link to="/contact" search={search}>
              {mr ? "संपर्क" : "Contact the festival"}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </section>
      </div>
    </article>
  );
}
