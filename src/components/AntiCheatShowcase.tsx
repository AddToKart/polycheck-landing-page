"use client";

import { useState } from "react";
import { Send, UserX, Navigation, ImageIcon, Clock } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const questions = [
  {
    icon: Send,
    question: "What if I send the code to an absent friend?",
    short: "Scanning alone isn’t enough for an in-person class.",
    detail:
      "In-person check-ins also use the student’s location to check that they’re near the classroom. Online classes use time limits, and your teacher can ask for a short passcode.",
  },
  {
    icon: UserX,
    question: "What if someone else tries to sign in as me?",
    short: "Student accounts allow one signed-in device at a time.",
    detail:
      "If you need to switch devices and can’t sign in, ask your teacher for help.",
  },
  {
    icon: Navigation,
    question: "Why does PolyCheck ask for my location?",
    short: "It checks that you’re near your in-person class.",
    detail:
      "PolyCheck asks for your location when you scan for an in-person class. Online class check-ins don’t use your location.",
  },
  {
    icon: ImageIcon,
    question: "What if I save a screenshot and use it later?",
    short: "An old screenshot stops working.",
    detail:
      "Each code is only open for a short time. In face-to-face classes you also have to be in the room, and the same student can't be counted twice for one class.",
  },
  {
    icon: Clock,
    question: "What if I change the time on my phone?",
    short: "The class code still has its own time limit.",
    detail:
      "When your check-in is sent, PolyCheck checks whether the class code was open at the time of your scan.",
  },
];

export default function AntiCheatShowcase() {
  const [selected, setSelected] = useState(0);
  const current = questions[selected];

  return (
    <section id="fair" className="bg-page px-5 sm:px-8 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="Fair attendance" title="How PolyCheck keeps attendance fair.">
          See how time limits, location checks, and student accounts help keep the class list accurate.
        </SectionHeading>

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-4 lg:gap-6 items-stretch">
          <Reveal>
            <div className="flex flex-col gap-2.5">
              {questions.map((item, i) => {
                const isSelected = selected === i;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setSelected(i)}
                      aria-expanded={isSelected}
                      className={`card flex w-full min-h-16 items-center gap-4 p-4 text-left transition-colors ${
                        isSelected ? "card-edge bg-[var(--accent-wash)]" : "hover:bg-[var(--accent-wash)]"
                      }`}
                    >
                      <item.icon aria-hidden="true" className={`w-5 h-5 shrink-0 ${isSelected ? "text-accent" : "text-muted"}`} />
                      <span className="font-bold text-[15px] sm:text-base leading-snug text-ink">{item.question}</span>
                    </button>
                    {/* On phones the answer opens right under its question. */}
                    {isSelected ? (
                      <div className="panel p-5 lg:hidden">
                        <p className="panel-head font-lora font-bold text-xl mb-2">{item.short}</p>
                        <p className="text-[15px] leading-relaxed">{item.detail}</p>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal className="hidden lg:block" delay={120}>
            <div aria-live="polite" className="panel flex h-full flex-col justify-center p-10">
              <current.icon aria-hidden="true" className="panel-head w-10 h-10 mb-6" />
              <p className="panel-head font-lora font-bold text-3xl leading-snug mb-4">{current.short}</p>
              <p className="text-base leading-relaxed">{current.detail}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
