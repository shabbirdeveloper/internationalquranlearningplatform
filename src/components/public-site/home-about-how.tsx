import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  BookOpenCheckIcon,
  CalendarCheckIcon,
  HeartHandshakeIcon,
  MessageCircleMoreIcon,
  MonitorPlayIcon,
  UserRoundCheckIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

const copy = {
  en: {
    aboutTitle: "Authentic learning, thoughtfully built for today’s families",
    aboutDescription:
      "SHIA TALEEM connects children, adults, and families with structured Quran and Islamic education rooted in the teachings of the Ahlul Bayt (A.S.).",
    aboutSupport:
      "Live one-to-one lessons combine qualified teachers, flexible international scheduling, and a clear learning path that respects every student’s pace.",
    aboutAction: "Discover our story",
    principles: [
      "Authentic Quran and Islamic studies",
      "Qualified male and female teachers",
      "Personal learning for every age",
    ],
    howDescription:
      "A simple, supported journey from your first enquiry to confident, consistent learning.",
    howAction: "See how it works",
  },
  ur: {
    aboutTitle: "مستند تعلیم، آج کے خاندانوں کے لیے سوچ سمجھ کر تیار کی گئی",
    aboutDescription:
      "SHIA TALEEM بچوں، بڑوں اور خاندانوں کو اہلِ بیتؑ کی تعلیمات پر مبنی منظم قرآن اور اسلامی تعلیم سے جوڑتا ہے۔",
    aboutSupport:
      "براہِ راست انفرادی اسباق میں قابل اساتذہ، بین الاقوامی اوقات کی سہولت اور ہر طالب علم کی رفتار کے مطابق واضح تعلیمی راستہ شامل ہے۔",
    aboutAction: "ہماری کہانی جانیں",
    principles: [
      "مستند قرآن اور اسلامیات",
      "قابل مرد و خواتین اساتذہ",
      "ہر عمر کے لیے ذاتی تعلیم",
    ],
    howDescription:
      "پہلی درخواست سے بااعتماد اور مستقل تعلیم تک ایک سادہ اور معاون سفر۔",
    howAction: "طریقۂ کار دیکھیں",
  },
  ar: {
    aboutTitle: "تعليم أصيل صُمم بعناية لعائلات اليوم",
    aboutDescription:
      "تربط SHIA TALEEM الأطفال والبالغين والعائلات بتعليم منظم للقرآن والدراسات الإسلامية مستند إلى تعاليم أهل البيت (ع).",
    aboutSupport:
      "تجمع الدروس الفردية المباشرة بين المعلمين المؤهلين والمواعيد الدولية المرنة ومسار واضح يراعي وتيرة كل طالب.",
    aboutAction: "تعرّف على قصتنا",
    principles: [
      "تعليم أصيل للقرآن والدراسات الإسلامية",
      "معلمون ومعلمات مؤهلون",
      "تعلم شخصي لجميع الأعمار",
    ],
    howDescription:
      "رحلة بسيطة ومدعومة من أول استفسار إلى تعلم واثق ومنتظم.",
    howAction: "اكتشف كيف نعمل",
  },
  fa: {
    aboutTitle: "آموزش اصیل، با طراحی سنجیده برای خانواده‌های امروز",
    aboutDescription:
      "SHIA TALEEM کودکان، بزرگسالان و خانواده‌ها را به آموزش منظم قرآن و معارف اسلامی بر پایه تعالیم اهل بیت (ع) پیوند می‌دهد.",
    aboutSupport:
      "کلاس‌های زنده و خصوصی، استادان شایسته، زمان‌بندی منعطف بین‌المللی و مسیری روشن متناسب با سرعت هر دانش‌آموز را کنار هم قرار می‌دهد.",
    aboutAction: "با داستان ما آشنا شوید",
    principles: [
      "آموزش اصیل قرآن و معارف اسلامی",
      "استادان زن و مرد شایسته",
      "یادگیری شخصی برای همه سنین",
    ],
    howDescription:
      "مسیری ساده و همراه، از نخستین درخواست تا یادگیری مطمئن و پیوسته.",
    howAction: "نحوه کار را ببینید",
  },
} satisfies Record<
  Locale,
  {
    aboutTitle: string;
    aboutDescription: string;
    aboutSupport: string;
    aboutAction: string;
    principles: string[];
    howDescription: string;
    howAction: string;
  }
>;

const principleIcons = [BookOpenCheckIcon, UserRoundCheckIcon, HeartHandshakeIcon] as const;
const stepIcons = [MessageCircleMoreIcon, MonitorPlayIcon, CalendarCheckIcon] as const;

export function HomeAboutHow({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary;
}) {
  const sectionCopy = copy[locale];

  return (
    <>
      <section className="border-b border-border/70 bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-8">
          <div
            data-premium-hover="media"
            className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-muted shadow-2xl shadow-foreground/10"
          >
            <Image
              src="/images/hero-online-class.png"
              alt={sectionCopy.aboutTitle}
              fill
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 52vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />
          </div>

          <div>
            <h2 className="font-heading text-3xl font-semibold tracking-[-0.04em] sm:text-4xl lg:text-5xl">
              {sectionCopy.aboutTitle}
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">
              {sectionCopy.aboutDescription}
            </p>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              {sectionCopy.aboutSupport}
            </p>

            <ul className="mt-8 border-t border-border/80">
              {sectionCopy.principles.map((principle, index) => {
                const Icon = principleIcons[index] ?? BookOpenCheckIcon;
                return (
                  <li
                    key={principle}
                    data-premium-hover="row"
                    className="group flex items-center gap-4 border-b border-border/80 py-4"
                  >
                    <span
                      data-hover-icon
                      className="flex size-10 shrink-0 items-center justify-center rounded-full bg-warm-surface text-primary"
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-sm font-semibold tracking-tight sm:text-base">
                      {principle}
                    </span>
                  </li>
                );
              })}
            </ul>

            <Button variant="outline" size="lg" className="mt-8" asChild>
              <Link href={`/${locale}/about`}>
                {sectionCopy.aboutAction}
                <ArrowRightIcon data-icon="inline-end" className="rtl:rotate-180" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="public-page-hero-pattern border-b border-sidebar-border py-20 text-sidebar-foreground sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl font-semibold tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                {dictionary.home.howItWorksTitle}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-sidebar-foreground/70">
                {sectionCopy.howDescription}
              </p>
            </div>
            <Button variant="secondary" size="lg" className="w-fit" asChild>
              <Link href={`/${locale}/how-it-works`}>
                {sectionCopy.howAction}
                <ArrowRightIcon data-icon="inline-end" className="rtl:rotate-180" />
              </Link>
            </Button>
          </div>

          <ol className="mt-12 grid border-y border-sidebar-border md:grid-cols-3">
            {dictionary.home.steps.map((step, index) => {
              const Icon = stepIcons[index] ?? CalendarCheckIcon;
              return (
                <li
                  key={step.title}
                  data-premium-hover="surface"
                  className="group relative border-b border-sidebar-border py-8 last:border-b-0 md:border-b-0 md:border-e md:px-8 md:first:ps-0 md:last:border-e-0 md:last:pe-0"
                >
                  <div className="flex items-center justify-between gap-5">
                    <span className="font-heading text-sm font-semibold text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      data-hover-icon
                      className="flex size-11 items-center justify-center rounded-full border border-sidebar-border bg-sidebar/70 text-gold"
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-8 font-heading text-xl font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-sidebar-foreground/65">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </>
  );
}
