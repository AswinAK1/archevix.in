"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatedBackdrop } from "@/components/animated-backdrop";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { useLanguage } from "@/lib/i18n";
import { landingCopy } from "@/lib/landing-copy";
import { services as serviceCatalogue } from "@/lib/quiz-data";

const buttonPrimary =
  "inline-flex items-center justify-center gap-2 rounded bg-primary px-6 py-3 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover";
const buttonGhost =
  "inline-flex items-center justify-center gap-2 rounded border border-outline bg-transparent px-6 py-3 font-label text-label-lg text-primary transition-colors duration-state-change hover:bg-primary/10";

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto max-w-[1200px] px-5 lg:px-6 ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className="font-label text-label-sm uppercase text-primary">{children}</span>;
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  className = "",
}: {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div
      className={`flex flex-col gap-3 ${centered ? "mx-auto max-w-2xl items-center text-center" : "max-w-2xl"} ${className}`}
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-balance font-headline text-headline-lg-mobile text-on-surface lg:text-headline-lg">
        {title}
      </h2>
      {body ? (
        <p className="text-pretty font-body text-body-md text-on-surface-muted lg:text-body-lg">{body}</p>
      ) : null}
    </div>
  );
}

export function Hero() {
  const { lang } = useLanguage();
  const copy = landingCopy[lang];

  return (
    <section id="home" className="relative isolate overflow-hidden border-b border-outline-subtle">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="animate-drift object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface/55 via-surface/50 to-surface" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(10,10,10,0.15),rgba(10,10,10,0.8))]" />
        <AnimatedBackdrop className="opacity-70" />
      </div>

      <Container className="relative flex flex-col items-center py-20 text-center sm:py-24 lg:py-28">
        <div className="animate-fade-up">
          <Eyebrow>{copy.hero.eyebrow}</Eyebrow>
        </div>

        <h1
          className="mt-6 max-w-4xl animate-fade-up text-balance font-display text-display-lg-mobile text-on-surface lg:text-display-lg"
          style={{ animationDelay: "90ms" }}
        >
          {copy.hero.title}
        </h1>

        <p
          className="mt-5 max-w-2xl animate-fade-up text-pretty font-body text-body-md text-on-surface-subtle lg:text-body-lg"
          style={{ animationDelay: "180ms" }}
        >
          {copy.hero.body}
        </p>

        <div
          className="mt-9 flex w-full animate-fade-up flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center"
          style={{ animationDelay: "260ms" }}
        >
          <Link href="/quiz/welcome" className={buttonPrimary}>
            {copy.hero.primary}
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
          <Link href="/services" className={buttonGhost}>
            {copy.hero.secondary}
          </Link>
        </div>

        <div
          className="mt-10 flex animate-fade-up flex-wrap items-center justify-center gap-x-8 gap-y-3"
          style={{ animationDelay: "340ms" }}
        >
          {copy.hero.trust.map((item, index) => (
            <div key={item} className="flex items-center gap-2">
              <Icon
                name={index === 0 ? "verified" : index === 1 ? "translate" : "headset"}
                className="h-4 w-4 shrink-0 text-primary"
              />
              <span className="font-body text-body-sm text-on-surface-subtle">{item}</span>
            </div>
          ))}
        </div>

        <div
          className="mt-14 grid w-full max-w-3xl animate-fade-up grid-cols-3 divide-x divide-outline-subtle rounded-lg border border-outline-subtle bg-surface/60 py-5 backdrop-blur-sm"
          style={{ animationDelay: "420ms" }}
        >
          {copy.hero.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1 px-2 text-center">
              <span className="font-headline text-headline-md tabular-nums text-primary lg:text-headline-lg">
                {stat.value}
              </span>
              <span className="font-body text-[12px] leading-5 text-on-surface-muted lg:text-body-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </Container>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
    </section>
  );
}

export function PageHero({
  page,
  children,
}: {
  page: "services" | "solutions" | "about" | "contact";
  children?: React.ReactNode;
}) {
  const { lang } = useLanguage();
  const copy = landingCopy[lang];
  const block = {
    services: copy.servicesPage,
    solutions: copy.solutionsPage,
    about: copy.aboutPage,
    contact: copy.contactPage,
  }[page];

  return (
    <section className="relative isolate overflow-hidden border-b border-outline-subtle">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/mesh-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface/80 via-surface/65 to-surface" />
        <AnimatedBackdrop className="opacity-70" />
      </div>

      <Container className="py-16 lg:py-24">
        <div className="flex max-w-3xl animate-fade-up flex-col gap-4">
          <Eyebrow>{block.eyebrow}</Eyebrow>
          <h1 className="text-balance font-display text-display-lg-mobile text-on-surface lg:text-display-lg">
            {block.title}
          </h1>
          <p className="max-w-2xl text-pretty font-body text-body-md text-on-surface-subtle lg:text-body-lg">
            {block.body}
          </p>
          {children ? <div className="flex flex-wrap items-center gap-3 pt-3">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}

export function ServicesPreview() {
  const { lang } = useLanguage();
  const copy = landingCopy[lang];
  const cards = copy.services.cards.slice(0, 3);

  return (
    <section className="border-b border-outline-subtle bg-surface py-section-sm lg:py-section-lg">
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow={copy.home.servicesEyebrow}
              title={copy.home.servicesTitle}
              body={copy.home.servicesBody}
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 font-label text-label-lg text-primary transition-colors duration-state-change hover:text-primary-hover"
            >
              {copy.home.servicesCta}
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 80} className="h-full">
              <Link
                href="/services"
                className="group flex h-full flex-col gap-4 rounded-lg border border-outline-subtle bg-surface-card p-6 transition-all duration-state-change hover:-translate-y-0.5 hover:border-outline hover:bg-surface-card/80"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded border border-outline-subtle bg-surface text-primary">
                  <Icon name={card.icon} className="h-5 w-5" />
                </span>
                <h3 className="font-title text-title-lg text-on-surface">{card.title}</h3>
                <p className="flex-1 font-body text-body-md text-on-surface-muted">{card.body}</p>
                <span className="inline-flex items-center gap-1.5 pt-2 font-label text-label-lg text-primary">
                  {copy.services.learnMore}
                  <Icon
                    name="arrowRight"
                    className="h-4 w-4 transition-transform duration-state-change group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Capabilities() {
  const { lang } = useLanguage();
  const copy = landingCopy[lang];
  const panel = copy.capabilities;

  return (
    <section className="border-b border-outline-subtle bg-surface py-section-sm lg:py-section-lg">
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading eyebrow={panel.eyebrow} title={panel.title} />
            <span className="shrink-0 rounded-full border border-outline px-3 py-1 font-label text-label-md tabular-nums text-primary">
              {panel.badge}
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {panel.cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 70} className="h-full">
              <div className="flex h-full flex-col gap-3 rounded-lg border border-outline-subtle bg-surface-card p-5 transition-colors duration-state-change hover:border-outline">
                <div className="flex items-center justify-between gap-2">
                  <Icon name={card.icon} className="h-6 w-6 text-primary" />
                  <span className="text-right font-label text-label-sm uppercase text-on-surface-muted">
                    {card.tag}
                  </span>
                </div>
                <h3 className="pt-1 font-title text-title-md text-on-surface">{card.title}</h3>
                <p className="font-body text-body-sm text-on-surface-muted">{card.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ServicesDetail() {
  const { lang } = useLanguage();
  const copy = landingCopy[lang];

  return (
    <section id="detail" className="border-b border-outline-subtle bg-surface-alt py-section-sm lg:py-section-lg">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={copy.servicesPage.detailEyebrow}
            title={copy.servicesPage.detailTitle}
            body={copy.servicesPage.detailBody}
          />
        </Reveal>

        <div className="mt-10 border-t border-outline-subtle">
          {serviceCatalogue.map((service, index) => (
            <Reveal key={service.id} delay={index * 40}>
              <article className="grid gap-6 border-b border-outline-subtle py-8 lg:grid-cols-12 lg:gap-10 lg:py-10">
                <div className="flex flex-col gap-3 lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <span className="font-label text-label-sm tabular-nums text-on-surface-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px w-8 bg-outline-subtle" aria-hidden="true" />
                    <Icon name={service.icon} className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-headline text-headline-sm text-on-surface lg:text-headline-md">
                    {service.title[lang]}
                  </h3>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary transition-colors duration-state-change hover:text-primary-hover"
                  >
                    {copy.servicesPage.startLink}
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </Link>
                </div>

                <div className="flex flex-col gap-5 lg:col-span-7">
                  <p className="max-w-2xl font-body text-body-md text-on-surface-subtle">{service.summary[lang]}</p>
                  <div className="flex flex-col gap-2">
                    <span className="font-label text-label-md uppercase text-on-surface-muted">
                      {copy.servicesPage.included}
                    </span>
                    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {service.bullets.map((bullet) => (
                        <li
                          key={bullet.en}
                          className="flex items-start gap-2 font-body text-body-sm text-on-surface"
                        >
                          <Icon name="checkCircle" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>{bullet[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function EngagementModels() {
  const { lang } = useLanguage();
  const copy = landingCopy[lang].servicesPage;

  return (
    <section className="border-b border-outline-subtle bg-surface py-section-sm lg:py-section-lg">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={copy.modelsEyebrow}
            title={copy.modelsTitle}
            body={copy.modelsBody}
            align="center"
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {copy.models.map((model, index) => (
            <Reveal key={model.name} delay={index * 70} className="h-full">
              <div className="flex h-full flex-col gap-4 rounded-lg border border-outline-subtle bg-surface-card p-6">
                <span className="font-label text-label-sm tabular-nums text-on-surface-muted">
                  0{index + 1}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-headline text-headline-sm text-on-surface">{model.name}</h3>
                  <p className="font-body text-body-sm text-on-surface-muted">{model.summary}</p>
                </div>
                <ul className="mt-auto flex flex-col gap-2 border-t border-outline-subtle pt-4">
                  {model.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 font-body text-body-sm text-on-surface-subtle">
                      <Icon name="checkCircle" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function QuizBanner() {
  const { lang } = useLanguage();
  const copy = landingCopy[lang];

  return (
    <section id="find-solution" className="border-b border-outline-subtle bg-surface py-section-sm lg:py-section-lg">
      <Container>
        <Reveal>
          <div className="relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-lg border border-outline bg-surface-card p-6 sm:p-10 lg:grid-cols-12 lg:gap-8 lg:p-12">
            <Image
              src="/images/mesh-bg.jpg"
              alt=""
              fill
              sizes="1200px"
              className="pointer-events-none object-cover opacity-25"
            />
            <AnimatedBackdrop className="opacity-60" />
            <div className="relative flex flex-col gap-3 lg:col-span-8">
              <div className="flex items-center gap-2">
                <Icon name="mic" className="h-5 w-5 text-primary" />
                <Eyebrow>{copy.quizBanner.eyebrow}</Eyebrow>
              </div>
              <h2 className="text-balance font-headline text-headline-lg-mobile text-on-surface lg:text-headline-lg">
                {copy.quizBanner.title}
              </h2>
              <p className="max-w-prose font-body text-body-md text-on-surface-muted lg:text-body-lg">
                {copy.quizBanner.body}
              </p>
            </div>

            <div className="relative flex lg:col-span-4 lg:justify-end">
              <Link href="/quiz/welcome" className={`${buttonPrimary} w-full lg:w-auto`}>
                {copy.quizBanner.cta}
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function Process() {
  const { lang } = useLanguage();
  const copy = landingCopy[lang];

  return (
    <section id="how-we-work" className="border-b border-outline-subtle bg-surface-alt py-section-sm lg:py-section-lg">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={copy.process.eyebrow} title={copy.process.title} />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {copy.process.steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 70} className="h-full">
              <div
                className={`flex h-full flex-col gap-3 border-t pt-6 ${
                  index === 0 ? "border-outline" : "border-outline-subtle"
                }`}
              >
                <span className="font-label text-label-md uppercase tabular-nums text-primary">
                  STEP {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-title text-title-lg text-on-surface">{step.title}</h3>
                <p className="font-body text-body-md text-on-surface-muted">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function HomeAbout() {
  const { lang } = useLanguage();
  const copy = landingCopy[lang];

  return (
    <section id="about" className="border-b border-outline-subtle bg-surface py-section-sm lg:py-section-lg">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              eyebrow={copy.home.aboutEyebrow}
              title={copy.home.aboutTitle}
              body={copy.home.aboutBody}
            />
            <Link href="/about" className={`${buttonGhost} mt-6`}>
              {copy.home.aboutCta}
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={120}>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-outline-subtle bg-outline-subtle">
              {copy.about.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1 bg-surface-card p-6">
                  <span className="font-headline text-headline-md tabular-nums text-primary">
                    {stat.value}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-muted">{stat.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function Story() {
  const { lang } = useLanguage();
  const copy = landingCopy[lang].aboutPage;

  return (
    <section className="border-b border-outline-subtle bg-surface-alt py-section-sm lg:py-section-lg">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading eyebrow={copy.storyEyebrow} title={copy.storyTitle} />
          </Reveal>
          <Reveal className="flex flex-col gap-5 lg:col-span-8" delay={100}>
            {copy.story.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="max-w-2xl font-body text-body-lg text-on-surface-subtle">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function Values() {
  const { lang } = useLanguage();
  const copy = landingCopy[lang];

  return (
    <section className="border-b border-outline-subtle bg-surface py-section-sm lg:py-section-lg">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={copy.aboutPage.valuesEyebrow}
            title={copy.aboutPage.valuesTitle}
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {copy.about.features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 70} className="h-full">
              <div className="flex h-full flex-col gap-3 rounded-lg border border-outline-subtle bg-surface-card p-6">
                <Icon name={feature.icon} className="h-6 w-6 text-primary" />
                <h3 className="font-title text-title-md text-on-surface">{feature.title}</h3>
                <p className="font-body text-body-sm text-on-surface-muted">{feature.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function StatsBand() {
  const { lang } = useLanguage();
  const copy = landingCopy[lang];

  return (
    <section className="border-b border-outline-subtle bg-surface-alt py-12">
      <Container>
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {copy.about.stats.map((stat) => (
            <Reveal key={stat.label}>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-headline-md tabular-nums text-primary lg:text-headline-lg">
                  {stat.value}
                </span>
                <span className="font-body text-body-sm text-on-surface-muted">{stat.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Promises() {
  const { lang } = useLanguage();
  const copy = landingCopy[lang].aboutPage;

  return (
    <section className="border-b border-outline-subtle bg-surface py-section-sm lg:py-section-lg">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={copy.promisesEyebrow} title={copy.promisesTitle} />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {copy.promises.map((promise, index) => (
            <Reveal key={promise.title} delay={index * 60} className="h-full">
              <div className="flex h-full items-start gap-4 rounded-lg border border-outline-subtle bg-surface-card p-6">
                <Icon name="checkCircle" className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-on-surface">{promise.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-muted">{promise.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Industries() {
  const { lang } = useLanguage();
  const copy = landingCopy[lang].solutionsPage;

  return (
    <section className="border-b border-outline-subtle bg-surface py-section-sm lg:py-section-lg">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={copy.industriesEyebrow} title={copy.industriesTitle} />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {copy.industries.map((industry, index) => (
            <Reveal key={industry.title} delay={index * 60} className="h-full">
              <article className="group flex h-full flex-col gap-3 rounded-lg border border-outline-subtle bg-surface-card p-6 transition-colors duration-state-change hover:border-outline">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded border border-outline-subtle bg-surface text-primary">
                  <Icon name={industry.icon} className="h-5 w-5" />
                </span>
                <h3 className="font-title text-title-md text-on-surface">{industry.title}</h3>
                <p className="font-body text-body-sm text-on-surface-muted">{industry.body}</p>
              </article>
            </Reveal>
          ))}

          <Reveal delay={300} className="h-full">
            <Link
              href="/quiz/welcome"
              className="flex h-full flex-col justify-between gap-4 rounded-lg border border-outline bg-primary/10 p-6 transition-colors duration-state-change hover:bg-primary/15"
            >
              <div className="flex flex-col gap-2">
                <Icon name="personSearch" className="h-6 w-6 text-primary" />
                <h3 className="font-title text-title-md text-on-surface">{landingCopy[lang].quizBanner.cta}</h3>
                <p className="font-body text-body-sm text-on-surface-muted">{landingCopy[lang].solutionsPage.ctaBody}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary">
                {landingCopy[lang].solutionsPage.ctaButton}
                <Icon name="arrowRight" className="h-4 w-4" />
              </span>
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function FinderSteps() {
  const { lang } = useLanguage();
  const copy = landingCopy[lang].solutionsPage;

  return (
    <section className="border-b border-outline-subtle bg-surface-alt py-section-sm lg:py-section-lg">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={copy.stepsEyebrow} title={copy.stepsTitle} align="center" />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {copy.steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 80} className="h-full">
              <div className="flex h-full flex-col gap-3 border-t border-outline-subtle pt-6">
                <span className="font-headline text-headline-md tabular-nums text-primary">0{index + 1}</span>
                <h3 className="font-title text-title-lg text-on-surface">{step.title}</h3>
                <p className="font-body text-body-md text-on-surface-muted">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link href="/quiz/welcome" className={buttonPrimary}>
            {copy.ctaButton}
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function Compare() {
  const { lang } = useLanguage();
  const copy = landingCopy[lang].solutionsPage;

  return (
    <section className="border-b border-outline-subtle bg-surface py-section-sm lg:py-section-lg">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={copy.compareEyebrow} title={copy.compareTitle} />
        </Reveal>

        <div className="mt-8 overflow-hidden rounded-lg border border-outline-subtle">
          {copy.compare.map((row) => (
            <div
              key={row.need}
              className="grid grid-cols-1 items-center gap-2 border-b border-outline-subtle px-5 py-4 last:border-b-0 sm:grid-cols-2 sm:gap-6"
            >
              <span className="font-body text-body-md text-on-surface">{row.need}</span>
              <span className="flex items-center gap-2 font-label text-label-lg text-primary">
                <Icon name="arrowRight" className="h-4 w-4 shrink-0" />
                {row.solution}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function CtaBand({
  section,
}: {
  section: "home" | "services" | "solutions" | "about";
}) {
  const { lang } = useLanguage();
  const copy = landingCopy[lang];
  const block =
    section === "home"
      ? copy.home
      : section === "services"
        ? copy.servicesPage
        : section === "solutions"
          ? copy.solutionsPage
          : copy.aboutPage;

  return (
    <section className="relative isolate overflow-hidden border-b border-outline-subtle bg-surface-alt">
      <Image
        src="/images/mesh-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-surface/30" />
      <AnimatedBackdrop className="opacity-60" />

      <Container className="relative py-16 lg:py-20">
        <Reveal className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 className="text-balance font-headline text-headline-lg-mobile text-on-surface lg:text-headline-lg">
              {block.ctaTitle}
            </h2>
            <p className="text-pretty font-body text-body-md text-on-surface-muted lg:text-body-lg">
              {block.ctaBody}
            </p>
          </div>
          <Link href="/contact" className={`${buttonPrimary} shrink-0`}>
            {block.ctaButton}
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}

export function ContactPanel() {
  const { lang } = useLanguage();
  const copy = landingCopy[lang].contact;
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "contact",
          ...form,
          consent: true,
          language: lang,
        }),
      });

      if (!response.ok) throw new Error("Lead could not be saved");

      setForm({ name: "", phone: "", email: "", message: "" });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  function update(field: keyof typeof form) {
    return (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
      setStatus((current) => (current === "sending" ? current : "idle"));
    };
  }

  return (
    <section id="contact" className="relative isolate overflow-hidden border-b border-outline-subtle bg-surface-alt py-section-sm lg:py-section-lg">
      <AnimatedBackdrop className="opacity-50" />
      <Container className="relative grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <Eyebrow>{copy.eyebrow}</Eyebrow>
            <h2 className="font-headline text-headline-lg-mobile text-on-surface lg:text-headline-md">
              {copy.title}
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">{copy.body}</p>
          </div>

          <div className="flex flex-col gap-4 border-t border-outline-subtle pt-5">
            <div className="flex items-start gap-3">
              <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="font-title text-title-md text-on-surface">{copy.officeLabel}</p>
                <p className="font-body text-body-sm text-on-surface-muted">{copy.office}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Icon name="mail" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="font-title text-title-md text-on-surface">{copy.emailLabel}</p>
                <a
                  href={`mailto:${copy.email}`}
                  className="font-body text-body-sm text-on-surface-muted transition-colors duration-state-change hover:text-primary"
                >
                  {copy.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Icon name="chat" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="font-title text-title-md text-on-surface">{copy.whatsappLabel}</p>
                <a
                  href="https://wa.me/919496240561"
                  target="_blank"
                  rel="noreferrer"
                  className="font-body text-body-sm tabular-nums text-on-surface-muted transition-colors duration-state-change hover:text-primary"
                >
                  {copy.whatsapp}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Icon name="instagram" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="font-title text-title-md text-on-surface">{copy.instagramLabel}</p>
                <a
                  href="https://www.instagram.com/archevix.in"
                  target="_blank"
                  rel="noreferrer"
                  className="font-body text-body-sm text-on-surface-muted transition-colors duration-state-change hover:text-primary"
                >
                  {copy.instagram}
                </a>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 rounded-lg border border-outline-subtle bg-surface-card p-5 sm:p-8 lg:col-span-7"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="font-label text-label-md uppercase text-on-surface-subtle">{copy.name}</span>
              <input
                type="text"
                required
                value={form.name}
                onChange={update("name")}
                placeholder={copy.namePlaceholder}
                className="field"
                autoComplete="name"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-label text-label-md uppercase text-on-surface-subtle">{copy.phone}</span>
              <input
                type="tel"
                required
                inputMode="tel"
                value={form.phone}
                onChange={update("phone")}
                placeholder={copy.phonePlaceholder}
                className="field"
                autoComplete="tel"
              />
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="font-label text-label-md uppercase text-on-surface-subtle">
              {copy.emailField}
            </span>
            <div className="relative flex items-center">
              <Icon name="mail" className="pointer-events-none absolute left-3.5 h-5 w-5 text-on-surface-muted" />
              <input
                type="email"
                required
                inputMode="email"
                value={form.email}
                onChange={update("email")}
                placeholder={copy.emailPlaceholder}
                className="field pl-11"
                autoComplete="email"
              />
            </div>
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-label text-label-md uppercase text-on-surface-subtle">{copy.message}</span>
            <textarea
              rows={4}
              value={form.message}
              onChange={update("message")}
              placeholder={copy.messagePlaceholder}
              className="field resize-y"
            />
          </label>

          <div className="flex flex-col gap-2">
            <button
              type="submit"
              disabled={status === "sending"}
              className={`${buttonPrimary} self-start disabled:cursor-wait disabled:opacity-60`}
            >
              {status === "sending" ? copy.sending : copy.submit}
            </button>
            {status === "sent" ? (
              <p role="status" className="max-w-prose font-body text-body-sm text-primary">
                {copy.sent}
              </p>
            ) : status === "error" ? (
              <p role="alert" className="max-w-prose font-body text-body-sm text-error">
                {copy.error}
              </p>
            ) : (
              <p className="max-w-prose font-body text-body-sm text-on-surface-muted">{copy.note}</p>
            )}
          </div>
        </form>
      </Container>
    </section>
  );
}

export function FaqSection() {
  const { lang } = useLanguage();
  const copy = landingCopy[lang].contactPage;

  return (
    <section className="border-b border-outline-subtle bg-surface py-section-sm lg:py-section-lg">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <SectionHeading eyebrow={copy.faqEyebrow} title={copy.faqTitle} />
          <div className="rounded-lg border border-outline-subtle bg-surface-card p-6">
            <Eyebrow>{copy.promiseLabel}</Eyebrow>
            <h3 className="mt-3 font-title text-title-lg text-on-surface">{copy.promiseTitle}</h3>
            <p className="mt-2 font-body text-body-sm text-on-surface-muted">{copy.promiseBody}</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          {copy.faq.map((item) => (
            <details key={item.q} className="group border-b border-outline-subtle py-5 first:border-t">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-title text-title-md text-on-surface [&::-webkit-details-marker]:hidden">
                {item.q}
                <Icon name="plus" className="faq-plus h-4 w-4 shrink-0 text-primary" />
              </summary>
              <p className="mt-3 max-w-2xl font-body text-body-md text-on-surface-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
