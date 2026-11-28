import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowUpRight, Camera, ChevronDown, Clapperboard, HeartHandshake,
  Mail, Megaphone, Phone, Play, Users, Video,
} from "lucide-react";
import ar from "../../content/ar.json";
import en from "../../content/en.json";
import audit from "../../content/pdf-audit.json";
import { CardCarousel } from "./card-carousel";
import { MobileNav } from "./mobile-nav";
import { PortfolioMotion } from "./portfolio-motion";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";

const icons = [HeartHandshake, Camera, Clapperboard, Video, Users, Megaphone];
const anchors = ["about", "services", "featured-work", "initiatives", "contact"];

const social = [
  { name: "YouTube", url: "https://youtube.com/@baraamalaika-954", count: "250K+", icon: "/youtube.png" },
  { name: "Facebook", url: "https://www.facebook.com/profile.php?id=100002298332862", count: "~346,700", icon: "/facebook.png" },
  { name: "Instagram", url: "https://www.instagram.com/baraa_malaika/", count: "~175,000", icon: "/instagram.png" },
];

const resumeUrl = "https://docs.google.com/document/d/1w0y7n061RoJt5Gz6qrtVtVSIbWavqpaNOHjdGbxzM08/edit?usp=sharing";
const carouselSizes = "(max-width: 639px) 85vw, (max-width: 1023px) 46vw, (max-width: 1312px) 32vw, 388px";
const splitSizes = "(max-width: 767px) 93vw, (max-width: 1312px) 45vw, 620px";
const heroSizes = "(max-width: 767px) clamp(120px, 34vw, 176px), (max-width: 1312px) 45vw, 620px";
const workImagePositions: Record<string, string> = {
  "/works/work6.jpg": "center 17%",
  "/works/work3.jpg": "center 47%",
};

const ui = {
  en: {
    skip: "Skip to content",
    menu: "Menu",
    intro: "I document people and community initiatives with care for the dignity of those whose stories I tell.",
    seriesTitles: ["Taxi of Goodness", "Ramadan series", "Goodness Continues", "For Your Eyes, Aleppo", "Awareness series"],
    previous: "Previous",
    next: "Next",
    pause: "Pause autoplay",
    play: "Resume autoplay",
    carousel: "carousel",
    social: "Social media",
    placeholder: "Image placeholder",
    pressImageAlt: "Baraa speaking on camera",
  },
  ar: {
    skip: "انتقل إلى المحتوى",
    menu: "القائمة",
    intro: "أوثّق قصص الناس والمبادرات المجتمعية، مع الحرص على احترام كرامة أصحابها.",
    seriesTitles: ["تكسي الخير", "سلسلة رمضان", "الخير باقي", "لعيونك يا حلب", "سلسلة توعية"],
    previous: "السابق",
    next: "التالي",
    pause: "إيقاف التشغيل التلقائي",
    play: "استئناف التشغيل التلقائي",
    carousel: "عرض متتابع",
    social: "وسائل التواصل الاجتماعي",
    placeholder: "صورة مؤقتة",
    pressImageAlt: "براء يتحدث أمام الكاميرا",
  },
};

function External({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="text-link">
      {children}
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}

function SectionHeading({ id, title, text }: { id: string; title: string; text?: string }) {
  return (
    <div className="section-heading">
      <h2 id={id}>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function MediaPlaceholder({ label, image }: { label: string; image: string }) {
  return (
    <figure className="media-placeholder">
      <div className="photo placeholder-photo">
        <Image src={image} alt="" fill sizes={splitSizes} data-reveal-image />
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function SocialLinks({ className, label, iconsOnly = false }: { className: string; label: string; iconsOnly?: boolean }) {
  return (
    <nav className={`social-links ${className}`} aria-label={label}>
      {social.map((platform) => (
        <a key={platform.name} href={platform.url} target="_blank" rel="noreferrer" className="social-link"
          aria-label={iconsOnly ? platform.name : undefined} title={iconsOnly ? platform.name : undefined}>
          <Image src={platform.icon} alt="" width={21} height={21} />
          {!iconsOnly && <span lang="en">{platform.name}</span>}
        </a>
      ))}
    </nav>
  );
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang !== "ar" && lang !== "en") notFound();

  const t = lang === "ar" ? ar : en;
  const labels = ui[lang];
  const direction = lang === "ar" ? "rtl" : "ltr";
  const alternate = lang === "ar" ? "en" : "ar";
  const localized = (item: { ar: string; en: string }) => item[lang];
  const navigation = t.nav.map((label, i) => ({ label, href: `#${anchors[i]}` }));

  return (
    <div className="portfolio">
      <a href="#main-content" className="skip-link">{labels.skip}</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a href="#" className="wordmark">{t.name}</a>
          <nav aria-label={t.navigationLabel} className="desktop-nav">
            {navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <SocialLinks className="header-social" label={labels.social} iconsOnly />
            <a className="language-link" href={`/${alternate}`} hrefLang={alternate} lang={alternate}>
              {lang === "ar" ? "English" : "العربية"}
            </a>
            <MobileNav links={navigation} menuLabel={labels.menu} navigationLabel={t.navigationLabel} />
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <PortfolioMotion>
          <section className="hero" aria-labelledby="page-title">
            <div className="shell hero-layout">
              <div className="hero-copy">
                <h1 id="page-title">{t.name}</h1>
                <p className="hero-role">
                  {t.role.split(" | ").map((role, index) => (
                    <span key={role}>
                      {index > 0 && <span className="hero-role-divider" aria-hidden="true"> / </span>}
                      {role}
                    </span>
                  ))}
                </p>
                <TextGenerateEffect className="hero-intro [&_span]:!text-[var(--muted)]" words={labels.intro} />
                <div className="hero-actions">
                  <a href="#featured-work" className="button button-primary">
                    {t.viewWork}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                  <a href={resumeUrl} target="_blank" rel="noreferrer" className="button button-secondary">{t.resume}</a>
                </div>
                <SocialLinks className="hero-social" label={labels.social} />
              </div>
              <div className="hero-frame">
                <div className="photo hero-photo">
                  <Image src="/pro.png" alt={t.name} fill sizes={heroSizes} preload />
                </div>
              </div>
            </div>
          </section>

          <section className="reach" aria-label={t.impactLabel}>
            <dl className="shell reach-grid">
              <div>
                <dt>{t.views}</dt>
                <dd><bdi dir="ltr">350M+</bdi></dd>
              </div>
              {social.map((platform, index) => (
                <div key={platform.name}>
                  <dt><Image src={platform.icon} alt="" width={19} height={19} />{t.followers[index]}</dt>
                  <dd>
                    <a href={platform.url} target="_blank" rel="noreferrer" aria-label={`${platform.count} ${t.followers[index]}`}>
                      <bdi dir="ltr">{platform.count}</bdi>
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="about" className="section shell about-layout" aria-labelledby="about-title">
            <div className="photo about-photo">
              <Image src="/hero.png" alt={t.name} fill sizes={splitSizes} data-reveal-image />
            </div>
            <div className="about-copy">
              <SectionHeading id="about-title" title={t.aboutTitle} />
              <p>{t.about}</p>
              <blockquote>{t.philosophy}</blockquote>
              <p className="about-impact">{t.impactText}</p>
            </div>
          </section>

          <section id="services" className="section section-tint" aria-labelledby="services-title">
            <div className="shell services-layout">
              <div className="photo services-photo">
                <Image src="/personal-2.webp" alt={t.imageAlt} fill sizes={splitSizes} data-reveal-image />
              </div>
              <CardCarousel heading={<SectionHeading id="services-title" title={t.servicesTitle} />}
                labelId="services-title" direction={direction} labels={labels}>
                {t.services.map(([title, description], index) => {
                  const Icon = icons[index];
                  return (
                    <li key={title} className="service-card">
                      <Icon aria-hidden="true" strokeWidth={1.5} />
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </li>
                  );
                })}
              </CardCarousel>
            </div>
          </section>

          <section id="featured-work" className="section shell" aria-labelledby="work-title">
            <CardCarousel heading={<SectionHeading id="work-title" title={t.workTitle} text={t.workText} />}
              labelId="work-title" direction={direction} labels={labels} interval={3500}>
              {t.works.map((work) => (
                <li key={work.title}>
                  <a href={work.url} target="_blank" rel="noreferrer" className="work-card" aria-label={`${t.watch}: ${work.title}`}>
                    <div className="photo work-photo">
                      <Image src={work.image} alt="" fill sizes={carouselSizes} style={{ objectPosition: workImagePositions[work.image] }} />
                      <span className="work-play" aria-hidden="true"><Play /></span>
                    </div>
                    <div className="work-copy">
                      <h3>{work.title}</h3>
                      <p>{work.description}</p>
                      <span className="text-link">{t.watch}<ArrowUpRight aria-hidden="true" /></span>
                    </div>
                  </a>
                </li>
              ))}
            </CardCarousel>
          </section>

          <section id="initiatives" className="section section-tint" aria-labelledby="initiatives-title">
            <div className="shell initiatives-layout" data-pin-area>
              <div className="initiatives-aside">
                <div data-pin-panel>
                  <SectionHeading id="initiatives-title" title={t.initiativesTitle} text={t.initiativesText} />
                  <div className="photo initiative-photo">
                    <Image src="/personal-3.webp" alt={t.imageAlt} fill sizes={splitSizes} data-reveal-image />
                  </div>
                  <div className="pin-progress" aria-hidden="true"><span /></div>
                </div>
              </div>
              <div className="initiatives-content">
                <ul className="initiative-list">
                  {t.initiatives.map((name) => <li key={name}>{name}</li>)}
                </ul>
                <div className="series">
                  <h3>{t.seriesTitle}</h3>
                  <p>{t.seriesText}</p>
                  <div className="series-list">
                    {audit.series.map((item, index) => (
                      <details key={item.en} name="initiative-series">
                        <summary>
                          {labels.seriesTitles[index]}
                          <ChevronDown aria-hidden="true" />
                        </summary>
                        <div className="series-content">
                          {index !== 2 && <p>{localized(item)}</p>}
                          <div className="link-row">
                            {item.urls.map((url, i) => <External key={url} href={url}>{t.episode} {i + 1}</External>)}
                          </div>
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
                <section className="regional-section" aria-labelledby="regional-title">
                  <SectionHeading id="regional-title" title={t.regional.title} text={t.regional.text} />
                  <div className="regional-grid">
                    {audit.regionalInitiatives.map((item, index) => (
                      <article key={item.en} className="regional-card">
                        {index === 0 ? (
                          <div className="photo regional-photo">
                            <Image src="/works/work3.jpg" alt="" fill sizes="(max-width: 639px) 91vw, (max-width: 767px) 45vw, 325px" data-reveal-image />
                          </div>
                        ) : (
                          <MediaPlaceholder label={labels.placeholder} image="/placeholders/jordan.webp" />
                        )}
                        <div className="regional-copy">
                          <h3>{localized(item)}</h3>
                          <div className="link-row">
                            {item.urls.map((url, i) => <External key={url} href={url}>{t.episode} {i + 1}</External>)}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </section>

          <section className="section section-compact" aria-labelledby="partners-title">
            <div className="shell partners-layout">
              <MediaPlaceholder label={labels.placeholder} image="/placeholders/partnerships.webp" />
              <div className="partners-content">
                <CardCarousel heading={<SectionHeading id="partners-title" title={t.partnersTitle} text={t.partnersText} />}
                  labelId="partners-title" direction={direction} labels={labels} interval={7500}>
                  {audit.collaborations.map((item) => (
                    <li className="partner-card" key={item.en}>
                      <h3>{localized(item)}</h3>
                      <div className="link-row">
                        {item.urls.map((url, i) => (
                          <External href={url} key={url}>{item.urls.length > 1 ? `${t.watch} ${i + 1}` : t.watch}</External>
                        ))}
                      </div>
                    </li>
                  ))}
                </CardCarousel>
                <p className="more-partners">{t.morePartners}</p>
              </div>
            </div>
          </section>

          <section className="section section-compact section-tint" aria-labelledby="press-title">
            <div className="shell press-layout">
              <div>
                <SectionHeading id="press-title" title={t.pressTitle} />
                <ul className="press-list">
                  {audit.media.map((item) => (
                    <li key={item.url}>
                      <a href={item.url} target="_blank" rel="noreferrer">
                        <span>{localized(item)}</span>
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="notable">
                <div className="photo press-photo">
                  <Image src="/media.png" alt={labels.pressImageAlt} fill sizes={splitSizes} data-reveal-image />
                </div>
                <h3>{t.topVideos}</h3>
                <dl>
                  {Object.entries(audit.reportedViews).map(([platform, videos]) => (
                    <div key={platform}>
                      <dt lang="en">{platform}</dt>
                      <dd className="link-row">
                        {videos.map((video) => (
                          <External key={video.url} href={video.url}><bdi dir="ltr">{video.views}</bdi> {t.viewCount}</External>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          <section className="section" aria-labelledby="journey-title">
            <div className="shell journey-layout">
              <div>
                <SectionHeading id="journey-title" title={t.journeyTitle} />
                <ol className="timeline">
                  {t.timeline.map(([year, description]) => (
                    <li key={year}>
                      <bdi dir="ltr">{year.replaceAll("–", "-")}</bdi>
                      <p>{description}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="recognition">
                <h3>{t.educationTitle}</h3>
                <p>{t.education}</p>
                <h3>{t.awardsTitle}</h3>
                <ul>{t.awards.map((award) => <li key={award}>{award}</li>)}</ul>
                <div className="photo award-photo">
                  <Image src="/award1.png" alt={t.awards[2]} fill sizes="(max-width: 767px) 90vw, 450px" />
                </div>
              </div>
            </div>
          </section>

          <figure className="section section-compact shell statement">
            <blockquote>“{t.quote}”</blockquote>
            <p>{t.quoteText}</p>
            <figcaption>
              <Image src="/hero.jpg" alt="" width={44} height={44} />
              <span>{t.name}</span>
            </figcaption>
          </figure>

          <section id="contact" className="section section-compact section-tint" aria-labelledby="contact-title">
            <div className="shell contact-layout">
              <div>
                <SectionHeading id="contact-title" title={t.contactTitle} text={t.contactText} />
                <div className="contact-actions">
                  <a className="button button-primary" href="mailto:baraama993@gmail.com">
                    <Mail aria-hidden="true" />
                    <bdi dir="ltr">baraama993@gmail.com</bdi>
                  </a>
                  <a className="button button-secondary" href="tel:+963940662763">
                    <Phone aria-hidden="true" />
                    <bdi dir="ltr">+963 940 662 763</bdi>
                  </a>
                </div>
                <SocialLinks className="contact-social" label={labels.social} />
              </div>
              <div className="photo contact-photo">
                <Image src="/personal.jpg" alt={t.name} fill sizes={splitSizes} data-reveal-image />
              </div>
            </div>
          </section>
        </PortfolioMotion>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <a href="#" className="wordmark">{t.name}</a>
          <p>{t.location}</p>
          <p>© {new Date().getFullYear()} {t.name}. {t.rights}.</p>
        </div>
      </footer>
    </div>
  );
}
