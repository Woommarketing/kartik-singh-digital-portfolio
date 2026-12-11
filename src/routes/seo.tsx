import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/service-page";
import { SectionTitle } from "@/components/site/layout";
import { BarList } from "@/components/site/charts";
import { CountUp, Tilt } from "@/components/site/motion";
import { IMG } from "@/lib/images";
import { SEO_SITES, SEO_TOTALS } from "@/lib/site-data";

export const Route = createFileRoute("/seo")({
  head: () => serviceHead("SEO Services: On-page, Technical & Local — Kartik Singh, Woom", "On-page, off-page, technical and local SEO, keyword research and audits. Page 1 average position 8.7 in two months and page speed up 4.5.", "/seo"),
  component: Seo,
});

function Seo() {
  return (
    <ServicePage
      path="/seo"
      eyebrow="SEO"
      title="SEO that gets you to"
      accent="page one"
      intro="Search traffic is the customer who is already looking for you. I make sure Google — and the AI answers built on top of it — can find, understand and trust your website, so you show up when it matters."
      heroImg={IMG.seoSearch}
      heroAlt="Monitor showing search results and a rising ranking graph"
      offers={[
        { title: "SEO audit", text: "A full health check of crawling, indexing, speed, mobile usability, content gaps and backlinks, with a priority list of fixes." },
        { title: "Keyword research", text: "Search terms mapped to each page by intent and difficulty, using Semrush, Moz and Google Keyword Planner." },
        { title: "On-page SEO", text: "Titles, descriptions, headings, content, images and internal linking optimised so every page targets the right searches." },
        { title: "Technical SEO", text: "Core Web Vitals, page speed, sitemaps, structured data, canonical tags and fixing errors Google reports in Search Console." },
        { title: "Off-page & link building", text: "Earning quality backlinks through outreach, digital PR, directories and partnerships — no spammy link farms." },
        { title: "Local SEO & AI search", text: "Google Business Profile, local citations and reviews, plus clear, structured answers that AI search tools can quote." },
      ]}
      results={
        <>
          <SectionTitle eyebrow="Google Search Console" title="Rankings that moved" meta="3 sites · client names kept private" />
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { v: 8.7, f: (n: number) => n.toFixed(1), l: "average position, academic publishing site (page 1)" },
              { v: SEO_TOTALS.impressions, f: (n: number) => Math.round(n).toLocaleString("en-IN"), l: "search impressions across 3 sites" },
              { v: SEO_TOTALS.pageSpeedGain, f: (n: number) => "+" + n.toFixed(1), l: "page speed improvement on a publication site" },
            ].map((s) => (
              <Tilt key={s.l} className="rounded-[28px] border border-border p-6 shadow-soft">
                <p className="font-display text-[34px] font-extrabold text-brand"><CountUp value={s.v} format={s.f} /></p>
                <p className="mt-1 text-[14px] text-muted-foreground">{s.l}</p>
              </Tilt>
            ))}
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[28px] border border-border bg-muted p-6 md:p-8">
              <h3 className="text-[22px] font-extrabold">Search impressions per site</h3>
              <p className="mt-2 mb-6 text-[14px] text-muted-foreground">How often each site appeared in Google results.</p>
              <BarList items={SEO_SITES.map((s) => ({ label: s.label, sub: s.period, value: s.impressions }))} format={(n) => n.toLocaleString("en-IN")} />
            </div>
            <div className="rounded-[28px] border border-border p-6 md:p-8">
              <h3 className="text-[22px] font-extrabold">Average Google position</h3>
              <p className="mt-2 mb-6 text-[14px] text-muted-foreground">Lower is better. Positions 1–10 are page one.</p>
              <div className="space-y-5">
                {SEO_SITES.map((s) => (
                  <div key={s.label}>
                    <div className="mb-1.5 grid grid-cols-[minmax(0,1fr)_auto] gap-3 text-[14px]">
                      <p className="truncate font-semibold">{s.label}</p>
                      <p className="font-display font-extrabold">#{s.position}</p>
                    </div>
                    <div className="relative h-3 rounded-full bg-muted">
                      <div className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-primary/15" />
                      <span className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-background bg-brand shadow-cta" style={{ left: `${(s.position / 30) * 100}%` }} />
                    </div>
                    <p className="mt-1 text-[12px] text-muted-foreground">{s.clicks} clicks · {s.ctr}% click-through rate · {s.period}</p>
                  </div>
                ))}
                <p className="text-[12px] text-muted-foreground">Shaded zone = page one (positions 1–10).</p>
              </div>
            </div>
          </div>
          <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
            These are early-stage results on niche academic sites, where search volume is small but every visitor is highly qualified. Reaching page one is the hard part: once a page ranks in the top ten, clicks grow as content and links compound month after month.
          </p>
        </>
      }
      process={[
        "Audit the site in Search Console, Semrush and Moz and list every issue by impact.",
        "Fix technical problems first: speed, indexing, mobile and structured data.",
        "Map keywords to pages and rewrite titles, headings and content.",
        "Build internal links and earn quality backlinks every month.",
        "Monthly ranking and traffic report with the next content priorities.",
      ]}
      tools={["Google Search Console", "Semrush", "Moz", "Google Keyword Planner", "Hotjar", "PageSpeed Insights", "Google Business Profile", "Schema markup"]}
      faq={[
        { q: "Can you guarantee rank #1?", a: "No honest SEO can guarantee a position, because Google decides. What I can promise is a clear plan, steady work and transparent reporting — which is how one site reached page one in two months." },
        { q: "Is SEO still worth it with AI search?", a: "More than ever. AI answers pull from well-structured, trustworthy pages that already rank. Good SEO is what gets you quoted." },
        { q: "Do you write content too?", a: "Yes, blog posts, service pages and FAQs written for both readers and search engines." },
      ]}
    />
  );
}
