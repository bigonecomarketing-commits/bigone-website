import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import styles from "./page.module.css";

const TITLE = "Why You Need Us | BigOne Agency";
const DESCRIPTION =
  "Drivers, brokers and shippers look your trucking company up before they call. See how BigOne makes sure what they find is worth calling.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/why-you-need-us" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/why-you-need-us",
    siteName: "BigOne Agency",
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

const AUDIENCES = [
  {
    who: "Drivers",
    check: "Your pay, your miles, your trucks, and whether anyone has posted this month.",
    build: "An Instagram with pay, routes and contacts pinned on top, and reels filmed with your own fleet.",
  },
  {
    who: "Brokers",
    check: "Whether you are a real carrier, with a working website and a number that gets answered.",
    build: "A fast website that shows your equipment, your lanes and your team, and turns visits into calls.",
  },
  {
    who: "Shippers",
    check: "Whether they can trust you with their freight more than the other carriers they have open.",
    build: "A brand that looks established, and outreach that puts your name in front of them early.",
  },
];

const OPTIONS = ["In-house hire", "General agency", "BigOne"];

const COMPARISON = [
  {
    label: "Knows trucking",
    values: ["Depends on who you hire", "Learns it on your account", "Works only with logistics, for 5 years"],
  },
  {
    label: "What you get",
    values: ["One person's skills", "The services they offer everyone", "Social, video, website, leads, design and brand faces"],
  },
  {
    label: "Filming your fleet",
    values: ["You organize the crew", "Usually a separate project", "On-site shoots and drone, edited by us"],
  },
  {
    label: "Your time",
    values: ["You manage it every day", "You explain the industry first", "You talk to one team"],
  },
];

const FACTS = [
  { value: "15+", label: "logistics clients" },
  { value: "5 years", label: "in logistics marketing" },
  { value: "$150K", label: "revenue generated" },
];

export default function WhyYouNeedUs() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <h1>
            Why you <span>need us.</span>
          </h1>
          <p>
            Drivers, brokers and shippers look you up before they call.
            We make sure what they find is worth calling.
          </p>
          <a href="#contact" className={styles.cta}>
            Get in touch
            <ArrowRight size={16} aria-hidden />
          </a>
        </div>
        <Image
          src="/semi-truck.png"
          alt="Semi-truck with a trailer"
          width={1080}
          height={834}
          priority
          sizes="(max-width: 900px) 100vw, 58vw"
          className={styles.truck}
        />
      </section>

      <section className="resp-section">
        <div className="resp-container">
          <h2 className={styles.heading}>
            They check you first.
          </h2>
          <div className={styles.audiences}>
            {AUDIENCES.map(a => (
              <article key={a.who} className={styles.audience}>
                <h3>{a.who}</h3>
                <div>
                  <h4>What they look for</h4>
                  <p>{a.check}</p>
                </div>
                <div className={styles.build}>
                  <h4>What we build</h4>
                  <p>{a.build}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`resp-section ${styles.compareSection}`}>
        <div className="resp-container">
          <h2 className={styles.heading}>
            Three ways to<br />get marketing done.
          </h2>
          <table className={styles.compare}>
            <thead>
              <tr>
                <td />
                {OPTIONS.map(o => <th key={o} scope="col">{o}</th>)}
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map(row => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.values.map((v, i) => (
                    <td key={OPTIONS[i]} data-option={OPTIONS[i]}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={`resp-section ${styles.factsSection}`}>
        <dl className={`resp-container ${styles.facts}`}>
          {FACTS.map(f => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Clients />
      <Contact />
    </main>
  );
}
