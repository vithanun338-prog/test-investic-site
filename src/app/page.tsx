import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { Section } from "@/components/Section";

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />

      <Section id="about" title="About INVESTIC">
        <p className="muted max-w-2xl">
          INVESTIC provides research, strategy, and technology for modern investors. We combine fundamental analysis with quantitative tools and AI workflows to help you act faster with more confidence.
        </p>
      </Section>

      <Section id="services" title="What we do">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {h: "Equity & Sector Research", d: "Concise, decision-grade insights for public markets."},
            {h: "Quant & Backtesting", d: "Signal research, factor studies, and portfolio analytics."},
            {h: "AI & Automation", d: "RAG knowledge bases, chatbots, and research assistants."},
          ].map((x) => (
            <div key={x.h} className="card">
              <h3 className="text-lg font-semibold">{x.h}</h3>
              <p className="mt-2 text-slate-300">{x.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="lab" title="Lab">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {h:"EV Supply Chain Map", d:"Interactive map + KPIs."},
            {h:"Pine Script Tools", d:"Wyckoff/EMA/MACD frameworks."},
            {h:"News Summarizer", d:"CEO/CFO quotes and key beats."},
          ].map(x => (
            <div key={x.h} className="card">
              <h3 className="text-lg font-semibold">{x.h}</h3>
              <p className="mt-2 text-slate-300">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="muted mt-4">* Placeholders — we’ll plug in your actual projects to match the PDF.</p>
      </Section>

      <Section id="case-studies" title="Case Studies">
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {h:"AI Chat for Research Team", d:"Reduced time-to-insight by 60% with a domain RAG system."},
            {h:"Quant Signals Suite", d:"Improved hit-rate by 7–12% using blended momentum + mean-reversion."}
          ].map(x => (
            <div key={x.h} className="card">
              <h3 className="text-lg font-semibold">{x.h}</h3>
              <p className="mt-2 text-slate-300">{x.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="contact" title="Let’s talk">
        <div className="card">
          <p className="muted">Ready to build? Email us at <a className="underline" href="mailto:hello@example.com">hello@example.com</a> or add your preferred form provider.</p>
        </div>
        <div className="mt-2 text-xs muted">
          * We can wire this to Formspree, Resend, Firebase, or your CRM later.
        </div>
      </Section>

      <footer className="container py-10 text-sm muted">
        © {new Date().getFullYear()} INVESTIC. All rights reserved.
      </footer>
    </main>
  );
}
