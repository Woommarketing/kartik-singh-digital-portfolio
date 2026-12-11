import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/service-page";
import { Section, SectionTitle, Chip } from "@/components/site/layout";
import { Tilt } from "@/components/site/motion";
import { IMG } from "@/lib/images";

export const Route = createFileRoute("/web-development")({
  head: () => serviceHead("Web Development: Custom, WordPress & Shopify — Kartik Singh, Woom", "Fast, SEO-ready websites: custom-coded with React and Python, WordPress for content sites and Shopify for e-commerce stores.", "/web-development"),
  component: WebDev,
});

const PLATFORMS = [
  { name: "WordPress", best: "Content, service & publishing sites", why: "WordPress powers a huge share of the web because it makes publishing easy. Your team can add pages, blogs and offers without a developer, and plugins add SEO, forms and even WooCommerce stores. It's the right choice when content and SEO are your main growth engines." },
  { name: "Shopify", best: "Online stores & D2C brands", why: "Shopify is built for selling. Secure checkout, UPI and card payments, inventory, shipping, discounts and abandoned-cart emails work out of the box, and it handles traffic spikes from ad campaigns without crashing. You focus on products and marketing, not server maintenance." },
  { name: "Custom code", best: "Unique products & web apps", why: "When a template can't do what you need — custom dashboards, real-time features, unusual integrations — I build from scratch with React on the front end and Python on the back end, with MongoDB or PostgreSQL for data. Total control, top speed, no plugin bloat." },
];

function WebDev() {
  return (
    <ServicePage
      path="/web-development"
      eyebrow="Web Development"
      title="Websites built to"
      accent="convert traffic"
      intro="Ads and SEO bring people in; your website decides whether they stay. I build fast, mobile-first sites that load quickly, rank well and turn visitors into enquiries and sales."
      heroImg={IMG.webdevCode}
      heroAlt="Code editor next to a laptop previewing a website"
      offers={[
        { title: "Business & service websites", text: "Clear, fast sites that explain what you do and make it easy to get in touch." },
        { title: "E-commerce stores", text: "Shopify or WooCommerce stores with product pages, payments and shipping set up properly." },
        { title: "Landing pages", text: "Single-purpose pages for ad campaigns, designed around one action and tested for conversion." },
        { title: "Custom web apps", text: "Bespoke features and tools built with React and a Python backend when off-the-shelf won't do." },
        { title: "Speed & SEO built in", text: "Optimised images, clean code, structured data and Core Web Vitals checked before launch." },
        { title: "Tracking ready", text: "Meta Pixel, Google Ads tags and Search Console connected on day one, so marketing can be measured." },
      ]}
      results={
        <>
          <SectionTitle eyebrow="Choosing a platform" title="Why WordPress, Shopify or custom?" />
          <div className="grid gap-5 lg:grid-cols-3">
            {PLATFORMS.map((p) => (
              <Tilt key={p.name} className="h-full">
                <div className="h-full rounded-[28px] border border-border bg-background p-7 shadow-soft">
                  <p className="font-display text-[28px] font-extrabold text-brand">{p.name}</p>
                  <p className="mt-1 text-[13px] font-semibold text-foreground">Best for: {p.best}</p>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{p.why}</p>
                </div>
              </Tilt>
            ))}
          </div>
        </>
      }
      middle={
        <Section>
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <img src={IMG.ecommerce} alt="Tablet showing an online store beside packed shipping boxes" loading="lazy" className="aspect-[16/10] w-full rounded-[28px] object-cover shadow-brand" />
            <div>
              <SectionTitle eyebrow="Projects" title="Recent builds" />
              <div className="space-y-4">
                <a href="https://www.setusync.space" target="_blank" rel="noreferrer" className="block rounded-[22px] border border-border p-5 hover:bg-muted">
                  <p className="font-display text-[20px] font-extrabold">Setu ↗</p>
                  <p className="mt-1 text-[14px] text-muted-foreground">Instant, secure file sharing and real-time collaboration across devices.</p>
                  <div className="mt-3 flex flex-wrap gap-2"><Chip>React</Chip><Chip>Python</Chip><Chip>Real-time</Chip></div>
                </a>
                <a href="https://vrspublication.com" target="_blank" rel="noreferrer" className="block rounded-[22px] border border-border p-5 hover:bg-muted">
                  <p className="font-display text-[20px] font-extrabold">Visionary Research Solutions LLP ↗</p>
                  <p className="mt-1 text-[14px] text-muted-foreground">Publication support website with on-page, off-page and technical SEO, internal linking and page speed improved by 4.5.</p>
                  <div className="mt-3 flex flex-wrap gap-2"><Chip>WordPress</Chip><Chip>Technical SEO</Chip><Chip>Speed</Chip></div>
                </a>
              </div>
            </div>
          </div>
        </Section>
      }
      process={[
        "Discovery: goals, pages, content and the platform that fits.",
        "Wireframes and design in your brand style.",
        "Build, connect payments, forms and tracking.",
        "Speed, SEO and mobile testing before launch.",
        "Launch, training for your team and ongoing support.",
      ]}
      tools={["WordPress", "WooCommerce", "Shopify", "React", "Python", "MongoDB", "PostgreSQL", "Google Search Console", "PageSpeed Insights"]}
      faq={[
        { q: "Which platform should I pick?", a: "Selling products? Shopify. Publishing content or running a service business? WordPress. Need something unique? Custom code. I'll recommend one honestly in the free audit." },
        { q: "Can I edit the site myself?", a: "Yes. WordPress and Shopify sites come with a short walkthrough so your team can update content without me." },
        { q: "Do you redesign existing sites?", a: "Yes, including moving to a faster platform while keeping your Google rankings safe with proper redirects." },
      ]}
    />
  );
}
