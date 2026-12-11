import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/service-page";
import { Section, SectionTitle } from "@/components/site/layout";
import { GrowthChart } from "@/components/site/charts";
import { CountUp, Tilt } from "@/components/site/motion";
import { IMG } from "@/lib/images";
import { GROWTH } from "@/lib/site-data";

export const Route = createFileRoute("/social-media")({
  head: () => serviceHead("Social Media Posts & Video Creation — Kartik Singh, Woom", "Instagram and Facebook post design, carousels, reels and AI-assisted video creation. One carousel reached 1.67M people with 7.27M impressions.", "/social-media"),
  component: Social,
});

function Social() {
  return (
    <ServicePage
      path="/social-media"
      eyebrow="Social Media"
      title="Posts and videos people"
      accent="stop scrolling for"
      intro="I run your Instagram and Facebook like a media brand: a clear content plan, designs that explain one idea fast, and short videos built to hook in the first second."
      heroImg={IMG.socialShoot}
      heroAlt="Phone on a tripod with a ring light filming a product flat lay"
      offers={[
        { title: "Post & carousel design", text: "On-brand Instagram and Facebook posts and swipeable carousels designed in Canva and Adobe Express." },
        { title: "Reels & short video", text: "Scripted reels with strong hooks, captions and trending audio, edited in CapCut for Instagram, Facebook and YouTube Shorts." },
        { title: "AI-assisted video creation", text: "AI tools for scripts, voiceovers, b-roll and quick variations, so you get more videos without a full production crew." },
        { title: "Content calendar", text: "A monthly plan mixing education, proof, behind-the-scenes and offers, so you never post just to post." },
        { title: "Captions & hashtags", text: "Copy that sounds like your brand, with keyword-rich captions that also help social search." },
        { title: "Boosting & ads", text: "Turning the best organic posts into paid ads, so proven content reaches far more people." },
      ]}
      results={
        <>
          <SectionTitle eyebrow="Content results" title="One carousel, 7.2M impressions" meta="Education brand" />
          <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
            <div className="grid gap-4">
              {[
                { v: 1674463, l: "people reached by one carousel campaign" },
                { v: 7267795, l: "impressions — each person saw it about 4 times" },
              ].map((s) => (
                <Tilt key={s.l} className="rounded-[28px] border border-border p-6 shadow-soft">
                  <p className="font-display text-[32px] font-extrabold text-brand"><CountUp value={s.v} format={(n) => Math.round(n).toLocaleString("en-IN")} /></p>
                  <p className="mt-1 text-[14px] text-muted-foreground">{s.l}</p>
                </Tilt>
              ))}
              <div className="rounded-[28px] bg-brand p-6 text-primary-foreground">
                <p className="font-display text-[22px] font-extrabold">Marked "High performing" by Meta</p>
                <p className="mt-1 text-[14px] opacity-90">Meta flags campaigns that beat similar ads. Carousels earn this by getting swipes and saves.</p>
              </div>
            </div>
            <div className="rounded-[28px] border border-border bg-muted p-6 md:p-8">
              <h3 className="text-[22px] font-extrabold">Education brand carousel: reach growth</h3>
              <p className="mt-2 text-[14px] text-muted-foreground">It reached 1.4M people fast, then kept adding new people at every stage.</p>
              <GrowthChart className="mt-6" series={[{ label: "Cumulative reach", values: GROWTH.educationCarouselReach, tone: "primary" }]} />
            </div>
          </div>
        </>
      }
      middle={
        <Section>
          <div className="grid gap-6 md:grid-cols-2">
            <figure className="overflow-hidden rounded-[28px] border border-border">
              <img src={IMG.videoEdit} alt="Video editing timeline with vertical reel clips" loading="lazy" className="aspect-[16/10] w-full object-cover" />
              <figcaption className="p-6"><p className="font-display text-[20px] font-extrabold">Video, edited for the feed</p><p className="mt-1 text-[14px] text-muted-foreground">Vertical first, captions on, hook in the first second.</p></figcaption>
            </figure>
            <figure className="overflow-hidden rounded-[28px] border border-border">
              <img src={IMG.heroCreator} alt="Creator filming a vertical video on a city street" loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
              <figcaption className="p-6"><p className="font-display text-[20px] font-extrabold">Creator-style content</p><p className="mt-1 text-[14px] text-muted-foreground">Native, talk-to-camera videos that feel like the feed, not an ad.</p></figcaption>
            </figure>
          </div>
        </Section>
      }
      process={[
        "Review your profile, competitors and what your audience already engages with.",
        "Agree on content pillars, tone and a monthly calendar.",
        "Design posts and produce reels in batches for approval.",
        "Publish, reply to comments and boost the best performers.",
        "Monthly report on reach, engagement and follower growth.",
      ]}
      tools={["Canva", "Adobe Express", "CapCut", "Meta Business Suite", "AI video & voice tools", "Instagram Insights"]}
      faq={[
        { q: "How many posts a month?", a: "Most brands do well with 12–16 posts and 4–8 reels a month. Consistency beats volume." },
        { q: "Do I need to be on camera?", a: "Not necessarily. Founder videos work well, but AI-assisted video, product shots and creator-style content are all options." },
        { q: "Which platforms do you handle?", a: "Instagram and Facebook primarily, with videos repurposed for YouTube Shorts and LinkedIn where it fits." },
      ]}
    />
  );
}
