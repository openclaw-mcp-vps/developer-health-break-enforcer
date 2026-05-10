export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          Health Tracking for Developers
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Force Healthy Breaks<br />During Coding Sessions
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          DevBreak monitors your IDE activity, enforces customizable break schedules with blocking overlays, tracks eye strain metrics, and suggests exercises — so you ship code without wrecking your body.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $7/mo
        </a>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: "⏱", title: "Break Enforcement", desc: "Blocking overlays that actually stop you from ignoring breaks." },
            { icon: "👁", title: "Eye Strain Tracking", desc: "Monitors screen time and reminds you to follow the 20-20-20 rule." },
            { icon: "🏃", title: "Exercise Suggestions", desc: "Context-aware stretches and micro-workouts between coding sprints." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <div className="font-semibold text-white mb-1">{f.title}</div>
              <div className="text-sm text-[#8b949e]">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center shadow-lg">
          <div className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$7<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stay healthy while coding.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "IDE activity monitoring",
              "Customizable break schedules",
              "Blocking overlay enforcement",
              "Eye strain & posture metrics",
              "Exercise & stretch suggestions",
              "Team dashboard & analytics",
              "Native desktop notifications"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Get Started
          </a>
          <p className="text-xs text-[#8b949e] mt-3">Cancel anytime. 7-day free trial.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does DevBreak monitor my coding activity?",
              a: "DevBreak uses file system watchers and window focus detection via Electron to track when you're actively coding, without reading your code or sending any data to external servers."
            },
            {
              q: "Can I customize the break schedule?",
              a: "Yes. You can set break frequency, duration, and intensity. Choose from Pomodoro-style intervals, custom timers, or activity-based triggers that respond to how long you've been typing."
            },
            {
              q: "Does it work for remote dev teams?",
              a: "Absolutely. The team dashboard lets managers view aggregate health metrics, set team-wide break policies, and get alerts when team members are overworking — all without invasive monitoring."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e]">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] pb-8">
        &copy; {new Date().getFullYear()} DevBreak. All rights reserved.
      </footer>
    </main>
  )
}
