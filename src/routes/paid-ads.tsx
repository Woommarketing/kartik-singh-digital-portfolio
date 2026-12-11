import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/service-page";
import { SectionTitle } from "@/components/site/layout";
import { GrowthChart, BarList } from "@/components/site/charts";
import { CountUp, Tilt } from "@/components/site/motion";
import { IMG } from "@/lib/images";
import { CAMPAIGNS, GROWTH, META_TOTALS, compact, formatInr } from "@/lib/site-data";

export const Route = createFileRoute("/paid-ads")({
  head: () => serviceHead("Meta, Google & LinkedIn Ads — Kartik Singh, Woom", "Performance ads on Meta, Google and LinkedIn. 8.7M people reached, 20.1M impressions and ₹1L+ ad spend managed at ₹12.08 per 1,000 reached.", "/paid-ads"),
  component: PaidAds,
});

function PaidAds() {
  return (
    <ServicePage
      path="/paid-ads"
      eyebrow="Paid Ads"
      title="Meta, Google & LinkedIn ads that"
      accent="scale reach"
      intro="I plan, launch and optimise paid campaigns that put your brand in front of the right people at the lowest sensible cost. Every campaign is built around one clear goal, tested in small steps and tuned every week."
      heroImg={IMG.adsDashboard}
      heroAlt="Laptop with an ad performance dashboard beside a phone showing an ad"
      offers={[
        { title: "Meta Ads (Facebook & Instagram)", text: "Awareness, reach, traffic, lead and sales campaigns, including Advantage+ setups, carousels, reels ads and retargeting of people who already engaged." },
        { title: "Google Ads", text: "Search campaigns built on buying-intent keywords, Performance Max across search, YouTube and display, negative keyword hygiene and ad extensions." },
        { title: "LinkedIn Ads", text: "B2B campaigns that target by job title, seniority, industry and company size, with lead-gen forms and sponsored content for decision-makers." },
        { title: "Audience strategy", text: "Interest and behaviour research, lookalike and custom audiences, and country-by-country testing for brands going global." },
        { title: "Creative testing", text: "Several hooks, formats and messages tested side by side, so budget flows to the ad people actually respond to." },
        { title: "Tracking that works", text: "Meta Pixel and Conversions API, Google Ads conversion tags and clean UTM links, so every result can be traced to a campaign." },
      ]}
      results={
        <>
          <SectionTitle eyebrow="Meta Ads results" title="Real campaigns, real numbers" meta="3 ad accounts · 7 awareness campaigns" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { v: META_TOTALS.reach, f: (n: number) => Math.round(n).toLocaleString("en-IN"), l: "total people reached" },
              { v: META_TOTALS.impressions, f: (n: number) => Math.round(n).toLocaleString("en-IN"), l: "total impressions" },
              { v: META_TOTALS.spend, f: (n: number) => formatInr(n), l: "ad spend managed" },
              { v: META_TOTALS.bestCostPer1k, f: (n: number) => formatInr(n, 2), l: "best cost per 1,000 reached" },
            ].map((s) => (
              <Tilt key={s.l} className="rounded-[28px] border border-border p-6 shadow-soft">
                <p className="font-display text-[30px] font-extrabold text-brand"><CountUp value={s.v} format={s.f} /></p>
                <p className="mt-1 text-[14px] text-muted-foreground">{s.l}</p>
              </Tilt>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
            These were reach and brand awareness campaigns, so the goal was to show each brand to as many of the right people as possible for the lowest cost. "Cost per 1,000 reached" is what it cost to put the ad in front of 1,000 unique people. The average across all seven campaigns was {formatInr(META_TOTALS.avgCostPer1k, 2)}.
          </p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[28px] border border-border bg-muted p-6 md:p-8">
              <h3 className="text-[22px] font-extrabold">Global awareness brand: foreign reach</h3>
              <p className="mt-2 text-[14px] text-muted-foreground">From 32,959 to 1,365,450 people as budget moved to the best-responding countries.</p>
              <GrowthChart className="mt-6" series={[{ label: "Cumulative reach", values: GROWTH.globalForeignReach, tone: "primary" }]} />
            </div>
            <div className="rounded-[28px] border border-border bg-muted p-6 md:p-8">
              <h3 className="text-[22px] font-extrabold">Research brand, India: reach vs impressions</h3>
              <p className="mt-2 text-[14px] text-muted-foreground">2,993,067 people reached at ₹2.81 per 1,000 — the most efficient campaign of the seven.</p>
              <GrowthChart className="mt-6" series={[{ label: "Reach", values: GROWTH.researchIndiaReach, tone: "primary" }, { label: "Impressions", values: GROWTH.researchIndiaImpressions, tone: "orange" }]} />
            </div>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[28px] border border-border p-6 md:p-8">
              <h3 className="mb-6 text-[22px] font-extrabold">People reached per campaign</h3>
              <BarList items={CAMPAIGNS.map((c) => ({ label: c.name, sub: c.market, value: c.reach, ...(c.badge ? { badge: c.badge } : {}) }))} format={(n) => compact(n)} />
            </div>
            <div className="overflow-x-auto rounded-[28px] border border-border p-6 md:p-8">
              <h3 className="mb-4 text-[22px] font-extrabold">Campaign breakdown</h3>
              <table className="w-full min-w-[520px] text-left text-[14px]">
                <thead className="text-[12px] text-muted-foreground"><tr><th className="py-2 font-semibold">Campaign</th><th className="font-semibold">Reach</th><th className="font-semibold">Impressions</th><th className="font-semibold">Spend</th><th className="font-semibold">Per 1,000</th></tr></thead>
                <tbody className="divide-y divide-border">
                  {CAMPAIGNS.map((c) => (
                    <tr key={c.name + c.market}>
                      <td className="py-3 pr-3"><span className="font-semibold">{c.name}</span><br /><span className="text-[12px] text-muted-foreground">{c.market}</span></td>
                      <td>{c.reach.toLocaleString("en-IN")}</td>
                      <td>{c.impressions.toLocaleString("en-IN")}</td>
                      <td>{formatInr(c.spend)}</td>
                      <td className="font-semibold">{formatInr(c.costPer1k, 2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      }
      process={[
        "Free audit of your current ad accounts, pixel setup and landing pages.",
        "Pick the right platform mix: Meta for demand creation, Google for search intent, LinkedIn for B2B decision-makers.",
        "Build audiences, write copy and design 3–5 creative variations per ad set.",
        "Launch with a test budget, then scale winners and switch off losers every week.",
        "Weekly plain-language report: spend, reach, results and next actions.",
      ]}
      tools={["Meta Ads Manager", "Meta Business Suite", "Google Ads", "Performance Max", "LinkedIn Campaign Manager", "Google Keyword Planner", "Meta Pixel & Conversions API", "Hotjar", "Canva", "CapCut"]}
      faq={[
        { q: "What budget do I need to start?", a: "You can test meaningfully from around ₹10,000–₹15,000 a month on Meta. One research brand campaign reached nearly 3 million people on ₹8,396. Google and LinkedIn usually need a little more because clicks cost more." },
        { q: "Do you also run lead and sales campaigns?", a: "Yes. The results shown here are awareness campaigns, but the same process applies to lead forms, website conversions and e-commerce sales, with tracking set up first." },
        { q: "Who pays the ad platforms?", a: "You do, directly, from your own ad account. My fee is separate, so you always see exactly what was spent on media." },
      ]}
    />
  );
}
