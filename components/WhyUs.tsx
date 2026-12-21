import Image from "next/image";
import { ArrowRight } from "lucide-react";
import styles from "./WhyUs.module.css";

const REASONS = [
  {
    title: "Recruiting",
    problem: "A truck without a driver costs you money every day it sits.",
    answer: "We run the search for drivers, so new applicants keep coming while you run the loads.",
  },
  {
    title: "Hiring audit",
    problem: "Drivers apply, then disappear, and nobody knows at which step.",
    answer: "We go through your hiring from the first ad to the first day and show you what to fix.",
  },
  {
    title: "Lead handling",
    problem: "A lead that waits until tomorrow has already called another carrier.",
    answer: "We answer, follow up and keep every lead moving until it is a yes or a no.",
  },
  {
    title: "Lead quality",
    problem: "A long list of names is useless if most of them can't drive for you.",
    answer: "We filter leads against your requirements before they reach your recruiter.",
  },
  {
    title: "Full hiring",
    problem: "Ads, calls, paperwork and onboarding pull your office away from dispatch.",
    answer: "We help with the whole process, from the first call until the driver is hired.",
  },
];

const PLANS = [
  { drivers: 5,  note: "For a small fleet filling its empty trucks." },
  { drivers: 15, note: "For a carrier that is adding trucks." },
  { drivers: 20, note: "For a fleet that hires every week." },
];

export default function WhyUs() {
  return (
    <section id="why" className={styles.page}>
      <div className={styles.hero} data-nav-dark>
        <div className={styles.heroText}>
          <h2>
            Why you <span>need us.</span>
          </h2>
          <p>
            Trucks only earn when someone is driving them.
            We find the drivers, screen them and help you hire them.
          </p>
          <a href="#contact" className={styles.cta}>
            Get in touch
            <ArrowRight size={16} aria-hidden />
          </a>
        </div>
        <Image
          src="/premium-truck.webp"
          alt="Black semi-truck with its headlights on"
          width={1900}
          height={1440}
          sizes="(max-width: 900px) 100vw, 64vw"
          className={styles.truck}
        />
      </div>

      <div className="resp-section">
        <div className="resp-container">
          <h3 className={styles.heading}>
            Five reasons<br />carriers call us.
          </h3>
          <div className={styles.reasons}>
            {REASONS.map(r => (
              <article key={r.title} className={styles.reason}>
                <h4>{r.title}</h4>
                <p>{r.problem}</p>
                <p className={styles.answer}>{r.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className={`resp-section ${styles.plansSection}`}>
        <div className="resp-container">
          <h3 className={styles.heading}>
            How many drivers<br />do you need?
          </h3>
          <div className={styles.plans}>
            {PLANS.map(p => (
              <article key={p.drivers} className={styles.plan}>
                <h4>
                  <strong>{p.drivers}</strong> drivers a month
                </h4>
                <p>{p.note}</p>
                <a href="#contact" aria-label={`Get a quote for ${p.drivers} drivers a month`}>
                  Get a quote
                  <ArrowRight size={16} aria-hidden />
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
