import { useState } from "react"

export default function BrawlStarsSignupForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#7c3aed33,transparent_40%),radial-gradient(circle_at_bottom,#06b6d433,transparent_40%)]" />

      <div className="w-full max-w-2xl backdrop-blur-2xl bg-white/10 border border-white/10 rounded-3xl shadow-2xl p-8 md:p-12 relative z-10 animate-in fade-in duration-700">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-violet-500/20 border border-violet-400/20 text-violet-200 text-sm mb-5">
            🎮 Brawl Stars Challenge
          </div>

          <h1 className="text-4xl md:text-5xl font-black leading-tight bg-gradient-to-r from-violet-400 via-cyan-300 to-pink-400 bg-clip-text text-transparent">
            Melde dich für das Video an
          </h1>

          <p className="text-gray-300 mt-4 text-lg leading-relaxed">
            Nur für Twitch-Subscriber 💜
            <br />
            Nur 5 Teilnehmer werden ausgewählt.
          </p>

          <div className="mt-6 flex items-center justify-center gap-3 flex-wrap">
            <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-violet-200">
              🎥 YouTube Video
            </div>

            <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-cyan-200">
              🔴 Live auf Twitch
            </div>

            <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-pink-200">
              🏆 Brawl Pass Plus
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Discord Name
            </label>
            <input
              type="text"
              placeholder="z.B. MaxMustermann#1234"
              className="w-full rounded-2xl bg-white/5 border border-white/10 px-5 py-4 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-500/40 transition-all duration-300 placeholder:text-gray-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Twitch Username
            </label>
            <input
              type="text"
              placeholder="Dein Twitch Name"
              className="w-full rounded-2xl bg-white/5 border border-white/10 px-5 py-4 outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-500/40 transition-all duration-300 placeholder:text-gray-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Alter
            </label>
            <input
              type="number"
              min="16"
              placeholder="Mindestens 16 Jahre"
              className="w-full rounded-2xl bg-white/5 border border-white/10 px-5 py-4 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/40 transition-all duration-300 placeholder:text-gray-500"
            />
          </div>

          <div className="space-y-4 rounded-2xl bg-white/5 border border-white/10 p-5">
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 h-5 w-5 rounded border-white/20 bg-black accent-violet-500"
              />
              <p className="text-gray-300 text-sm leading-relaxed">
                Ich bestätige, dass ich mindestens 16 Jahre alt bin.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 h-5 w-5 rounded border-white/20 bg-black accent-cyan-500"
              />
              <p className="text-gray-300 text-sm leading-relaxed">
                Ich bin damit einverstanden, dass ich im Twitch Stream und im YouTube Video aufgenommen werde.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 h-5 w-5 rounded border-white/20 bg-black accent-pink-500"
              />
              <p className="text-gray-300 text-sm leading-relaxed">
                Ich verstehe, dass nur 5 Teilnehmer ausgewählt werden und kein Platz garantiert ist.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-violet-500/20 to-cyan-500/20 border border-white/10 p-5 text-sm text-gray-200 leading-relaxed">
            🏆 Der Gewinner erhält einen <span className="font-bold text-yellow-300">Brawl Pass Plus</span>.
            <br />
            Gespielt werden verschiedene Brawl Stars Challenges.
          </div>

          {submitted && (
            <div className="rounded-2xl border border-green-400/30 bg-green-500/10 p-5 text-green-200 text-center font-medium animate-in fade-in zoom-in duration-500">
              ✅ Anmeldung erfolgreich abgeschickt!
              <br />
              Falls du ausgewählt wirst, wirst du über Discord kontaktiert.
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 py-4 text-lg font-bold shadow-[0_0_40px_rgba(168,85,247,0.45)] hover:scale-[1.02] hover:shadow-[0_0_60px_rgba(34,211,238,0.45)] transition-all duration-300"
          >
            Jetzt anmelden 🚀
          </button>
        </form>

        <div className="mt-8 text-center text-xs text-gray-500 leading-relaxed">
          Teilnahme nur für aktive Twitch Subscriber.
          <br />
          Mit dem Absenden akzeptierst du die Teilnahmebedingungen.
        </div>
      </div>
    </div>
  )
}

