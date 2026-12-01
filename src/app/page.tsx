import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, BookOpen,
  Check, ChevronDown, GraduationCap, ScanLine, Smartphone, WifiOff,
} from "lucide-react";
import { APK_URL, WEB_APP_URL } from "@/lib/config";
import HomeNavigation from "./HomeNavigation";
import styles from "./landing.module.css";

export const metadata: Metadata = {
  title: "PolyCheck | Class attendance for PUP",
  description: "Scan your teacher’s QR code to check in. Get the PolyCheck Android app or sign in on the website.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "PolyCheck | Class attendance for PUP",
    description: "Scan your teacher’s QR code to check in. Get the Android app or sign in on the website.",
    url: "/",
    images: [{ url: "/classroom-check-in.webp", width: 1440, height: 960 }],
  },
};

const steps = [
  {
    icon: BookOpen,
    title: "Open the app before class.",
    description: "Sign in while you have internet so PolyCheck can get your class details ready.",
  },
  {
    icon: ScanLine,
    title: "Scan your teacher’s code.",
    description: "Open the scanner and point your camera at the QR code shown in class. Allow location access if prompted.",
  },
  {
    icon: Check,
    title: "See your check-in.",
    description: "If you’re offline, the app saves your check-in on your phone and sends it when you reconnect.",
  },
];

const questions = [
  {
    question: "What if I don’t have internet in class?",
    answer: "Open the app while you’re connected before class so it can prepare your class details. If the signal drops during class, you can still scan with the Android app. Your saved check-in is sent when you reconnect.",
  },
  {
    question: "How do I get an account or join a class?",
    answer: "Ask your teacher or school administrator for your account. Once you’ve signed in, use the class code from your teacher if your class isn’t already listed.",
  },
  {
    question: "Can I use PolyCheck without an Android phone?",
    answer: "Yes. Open the PolyCheck website in your browser and sign in with your school account. Ask your teacher which way to check in for your class.",
  },
  {
    question: "What if my check-in is missing or wrong?",
    answer: "Check your attendance history after reconnecting. If you still spot a mistake, you can report it from your attendance record so your teacher can review it.",
  },
  {
    question: "What information does PolyCheck use?",
    answer: "PolyCheck uses your school account and class records to keep track of attendance. In-person check-ins can also use your location to confirm you’re near the classroom. The Privacy Policy explains what’s collected and why.",
  },
];

export default function Home() {
  return (
    <div className={styles.landing}>
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <HomeNavigation />

      <main id="main-content" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={`${styles.container} ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <p className={styles.kicker}>Class attendance for PUP</p>
              <h1 id="home-title">Check in.<br /> <em>Get to class.</em></h1>
              <p className={styles.lead}>Scan your teacher’s QR code to check in. The Android app can save your attendance even when the classroom has no signal.</p>
              <div className={styles.actions}>
                <a className={styles.primaryButton} href={APK_URL}>
                  <ArrowDownToLine size={19} aria-hidden="true" /> Download for Android
                </a>
                <a className={styles.textLink} href={WEB_APP_URL}>
                  Open the website <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
              <a className={styles.learnLink} href="#how">
                <ArrowDown size={15} aria-hidden="true" /> See how it works
              </a>
            </div>

            <figure className={styles.heroFigure}>
              <div className={styles.photoFrame}>
                <picture>
                  <source media="(max-width: 860px)" srcSet="/classroom-check-in-small.webp" />
                  <Image
                    src="/classroom-check-in.webp"
                    alt="A student holding a phone in a university classroom"
                    width={1440}
                    height={960}
                    loading="eager"
                    fetchPriority="high"
                    className={styles.heroPhoto}
                  />
                </picture>
                <div className={styles.photoShade} aria-hidden="true" />
                <span className={styles.finder} aria-hidden="true"><span /></span>
                <div className={styles.checkIn} aria-hidden="true">
                  <span className={styles.checkIcon}><Check size={22} strokeWidth={2.4} /></span>
                  <div><strong>Check-in saved</strong><span>Example attendance screen</span></div>
                </div>
              </div>
              <figcaption><WifiOff size={16} aria-hidden="true" /> No signal in class? Get the app ready before you go.</figcaption>
            </figure>
          </div>
        </section>

        <section className={styles.section} id="how" aria-labelledby="how-title">
          <div className={styles.container}>
            <div className={styles.sectionIntro}>
              <p className={styles.kicker}>How it works</p>
              <h2 id="how-title">From your seat<br />to checked in.</h2>
            </div>
            <ol className={styles.steps}>
              {steps.map(({ icon: Icon, title, description }, index) => (
                <li className={styles.step} key={title}>
                  <div className={styles.stepTop}><Icon aria-hidden="true" size={24} strokeWidth={1.6} /><span>0{index + 1}</span></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${styles.section} ${styles.roleSection}`} id="features" aria-labelledby="roles-title">
          <div className={styles.container} id="roles">
            <div className={styles.sectionIntro}>
              <p className={styles.kicker}>Who it’s for</p>
              <h2 id="roles-title">Useful on both sides<br />of the classroom.</h2>
            </div>
            <div className={styles.roles}>
              <article className={styles.role}>
                <GraduationCap aria-hidden="true" size={28} strokeWidth={1.6} />
                <h3>For students</h3>
                <p>Check in from your phone, see your class schedule, and look up past attendance. If a record looks wrong, send it to your teacher for review.</p>
              </article>
              <article className={styles.role}>
                <BookOpen aria-hidden="true" size={28} strokeWidth={1.6} />
                <h3>For teachers</h3>
                <p>Show a QR code when class starts, see who checked in, and download attendance reports when it’s time to submit them.</p>
              </article>
            </div>
            <div className={styles.fairNote} id="fair">
              <p><strong>For school staff.</strong> Review attendance reports and manage accounts with your school’s permissions.</p>
              <Link className={styles.textLink} href="/privacy">How we handle your information <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.questionsSection}`} id="questions" aria-labelledby="questions-title">
          <div className={`${styles.container} ${styles.questionsGrid}`}>
            <div className={styles.sectionIntro}>
              <p className={styles.kicker}>FAQs</p>
              <h2 id="questions-title">Good to know<br />before class.</h2>
            </div>
            <div className={styles.questions}>
              {questions.map(({ question, answer }) => (
                <details key={question}>
                  <summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.download} id="download" aria-labelledby="download-title">
          <div className={`${styles.container} ${styles.downloadInner}`}>
            <div>
              <p className={styles.kicker}><Smartphone size={17} aria-hidden="true" /> Get PolyCheck</p>
              <h2 id="download-title">Ready for your<br />next class?</h2>
              <p>Download the Android app or sign in on the website with your school account.</p>
            </div>
            <div className={styles.actions}>
              <a className={styles.primaryButton} href={APK_URL}>
                <ArrowDownToLine size={19} aria-hidden="true" /> Download for Android
              </a>
              <a className={styles.textLink} href={WEB_APP_URL}>
                Open the website <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footerInner}`}>
          <a href="/" className={styles.brand} aria-label="PolyCheck home">
            <Image src="/polycheck-mark.webp" alt="" width={34} height={34} />
            <span>PolyCheck<span>.</span></span>
          </a>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms &amp; Conditions</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
