export default function Hero() {
  return (
    <section className="container pt-14 md:pt-24 pb-16 md:pb-24">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
            Investment intelligence,<br/> built for outcomes.
          </h1>
          <p className="mt-5 text-slate-300 max-w-xl">
            We turn data into decisions—combining research, AI, and market expertise to help you pick better investments and build resilient strategies.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="#contact" className="btn">Start a project</a>
            <a href="#services" className="btn" style={{background:'linear-gradient(135deg,#111827,#1f2937)'}}>Our services</a>
          </div>
        </div>
        <div className="card">
          <ul className="grid grid-cols-2 gap-4">
            {['Equity Research', 'Quant Signals', 'RAG/Agents', 'Backtesting', 'Dashboards', 'Workflows'].map((t) => (
              <li key={t} className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">{t}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm muted">* Demo items — we’ll replace with your actual offerings.</p>
        </div>
      </div>
    </section>
  );
}
