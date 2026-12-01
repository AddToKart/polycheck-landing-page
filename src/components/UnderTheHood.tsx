import Link from "next/link";
import { ArrowRight, BookOpen, Check, ClipboardList, ShieldCheck, Smartphone } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const flow = [
  {
    icon: BookOpen,
    title: "School sets up the class",
    body: "Your school gives you an account. Your teacher adds you to a class or shares a code you can use to join.",
  },
  {
    icon: Smartphone,
    title: "You scan the class code",
    body: "Scan the code your teacher shows. For an in-person class, PolyCheck uses your location at that moment to check that you’re near the classroom.",
  },
  {
    icon: ShieldCheck,
    title: "PolyCheck checks and saves it",
    body: "The system checks that the code was open when you scanned, that you belong to the class, and that you haven’t already been counted.",
  },
  {
    icon: ClipboardList,
    title: "The class list updates",
    body: "You see the result in your attendance history. Your teacher can review problems, handle excuses, and download attendance reports.",
  },
];

export default function UnderTheHood() {
  return (
    <section id="tech" className="bg-soft border-y px-5 sm:px-8 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="How PolyCheck fits together" title="From your scan to the class list.">
          The Android app and the website use the same school account and attendance records. Here’s what happens between scanning and seeing your result.
        </SectionHeading>

        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-4 lg:gap-6 items-start">
          <Reveal className="h-full">
            <div className="panel h-full p-6 sm:p-8">
              <h3 className="panel-head font-lora font-bold text-2xl sm:text-3xl leading-tight">
                If the connection drops
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed">
                Open PolyCheck on the device you’ll use while you still have internet. That gives it time to get your class details ready.
              </p>
              <ul className="mt-5 space-y-4 border-t panel-line pt-5">
                <li className="flex gap-3 text-[15px] leading-relaxed">
                  <Check aria-hidden="true" className="panel-head mt-1 h-4 w-4 shrink-0" />
                  <span><strong>Online:</strong> your check-in is sent right away.</span>
                </li>
                <li className="flex gap-3 text-[15px] leading-relaxed">
                  <Check aria-hidden="true" className="panel-head mt-1 h-4 w-4 shrink-0" />
                  <span><strong>Offline:</strong> your device saves the check-in and sends it once you reconnect. It can take until then for your teacher to see it.</span>
                </li>
              </ul>
              <p className="mt-5 border-t panel-line pt-5 text-sm leading-relaxed">
                Your teacher can be online while your device is offline. A teacher who prepared the class and their Android app in advance can also show a code without internet.
              </p>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <ol className="card divide-y divide-line">
              {flow.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex items-start gap-4 p-5 sm:px-6">
                  <div className="icon-box"><Icon aria-hidden="true" className="w-5 h-5" /></div>
                  <div>
                    <h3 className="font-lora font-bold text-lg leading-snug text-ink">{title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal className="mt-4 lg:mt-6">
          <div className="card card-edge flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h3 className="font-lora font-bold text-xl text-ink">Who can see attendance?</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-muted">
                Students see their own records. Teachers see their own classes, and school staff see only the records their role allows.
              </p>
            </div>
            <Link href="/privacy" className="btn btn-ghost shrink-0">
              Read the privacy policy <ArrowRight aria-hidden="true" className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
