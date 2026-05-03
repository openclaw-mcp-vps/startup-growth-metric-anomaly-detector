export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          ML-Powered Anomaly Detection
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Know the moment your growth metrics break pattern
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          AnomalyAlert connects to Google Analytics, Mixpanel, and more. Our ML engine watches your time-series data 24/7 and fires instant Slack or email alerts the second something looks off.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $49/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required for 14-day trial. Cancel anytime.</p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: '📊', title: 'Connect Analytics', body: 'OAuth integrations with GA4, Mixpanel, Amplitude, and Segment in minutes.' },
            { icon: '🤖', title: 'ML Detection', body: 'Time-series anomaly detection flags spikes, drops, and trend breaks automatically.' },
            { icon: '🔔', title: 'Instant Alerts', body: 'Get Slack messages and emails with full context — metric, magnitude, and likely cause.' },
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Growth Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$49</p>
          <p className="text-[#8b949e] mb-6">/month per workspace</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            {[
              'Unlimited metric monitors',
              'GA4, Mixpanel, Amplitude, Segment',
              'ML anomaly detection (Z-score + ARIMA)',
              'Slack + email alerts with context',
              'Alert history & audit log',
              '14-day free trial',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-5">
          {[
            {
              q: 'How does the anomaly detection work?',
              a: 'We use a combination of Z-score statistical analysis and ARIMA time-series modeling to establish a baseline for each metric. When a data point deviates significantly from the predicted range, an alert is triggered with the magnitude and context.',
            },
            {
              q: 'Which analytics platforms are supported?',
              a: 'We currently support Google Analytics 4, Mixpanel, Amplitude, and Segment via OAuth. More integrations are added regularly based on user requests.',
            },
            {
              q: 'Can I customize alert thresholds?',
              a: 'Yes. Each metric monitor lets you set sensitivity levels (low, medium, high) and choose which channels receive alerts. You can also mute monitors during planned campaigns or maintenance windows.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} AnomalyAlert. All rights reserved.
      </footer>
    </main>
  )
}
