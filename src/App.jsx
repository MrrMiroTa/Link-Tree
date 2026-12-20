import { useEffect, useState } from 'react'
import {
  FaFacebook, FaInstagram, FaXTwitter, FaTelegram, FaWhatsapp, FaYoutube,
  FaTiktok, FaLinkedin, FaGithub, FaGlobe, FaPhone,
} from 'react-icons/fa6'
import { FiSun, FiMoon, FiShare2, FiLink } from 'react-icons/fi'
import { profile, links, ui } from './data'

const icons = {
  FaFacebook, FaInstagram, FaXTwitter, FaTelegram, FaWhatsapp, FaYoutube,
  FaTiktok, FaLinkedin, FaGithub, FaGlobe, FaPhone,
}

const read = (k, d) => { try { return localStorage.getItem(k) ?? d } catch { return d } }
const write = (k, v) => { try { localStorage.setItem(k, v) } catch { /* ignore */ } }

function Avatar() {
  const [failed, setFailed] = useState(false)
  const box = 'mx-auto h-36 w-36 rounded-[2.25rem] shadow-lg shadow-cobalt/30 dark:shadow-none'
  if (profile.photo && !failed) {
    return (
      <img
        src={profile.photo}
        alt={profile.name.km}
        width="144"
        height="144"
        decoding="async"
        onError={() => setFailed(true)}
        className={`${box} object-cover object-[50%_20%] ring-4 ring-white dark:ring-night-card`}
      />
    )
  }
  return (
    <div className={`${box} grid place-items-center bg-cobalt text-4xl font-bold text-white dark:bg-[#8FA2FF] dark:text-night`}>
      {profile.initials}
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState(() => read('lang', 'km'))
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const [toast, setToast] = useState('')
  const t = ui[lang]

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    document.documentElement.lang = lang
    write('theme', dark ? 'dark' : 'light')
    write('lang', lang)
    document.title = `${profile.name[lang]} | Links`
  }, [dark, lang])

  const flash = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2000)
  }

  // ចម្លងតំណ៖ Clipboard API → execCommand → ប្រអប់ឱ្យចម្លងដោយដៃ
  const copyLink = async (url) => {
    try {
      await navigator.clipboard.writeText(url)
      return true
    } catch { /* បន្តវិធីបន្ទាប់ */ }
    try {
      const ta = document.createElement('textarea')
      ta.value = url
      ta.setAttribute('readonly', '')
      ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0'
      document.body.appendChild(ta)
      ta.select()
      ta.setSelectionRange(0, url.length)
      const ok = document.execCommand('copy')
      document.body.removeChild(ta)
      return ok
    } catch { return false }
  }

  const share = async () => {
    const url = window.location.href
    if (navigator.share) {
      try {
        await navigator.share({ title: profile.name[lang], text: profile.name[lang], url })
        return
      } catch (e) {
        if (e && e.name === 'AbortError') return // អ្នកប្រើបិទម៉ឺនុយ
      }
    }
    if (await copyLink(url)) flash(t.copied)
    else window.prompt('Copy link', url)
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pb-10 pt-[max(1.25rem,env(safe-area-inset-top))]">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div role="group" aria-label={t.lang} className="flex rounded-full bg-white p-1 text-sm font-semibold shadow-sm dark:bg-night-card">
          {['km', 'en'].map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              aria-pressed={lang === l}
              className={`min-h-10 rounded-full px-4 transition-colors ${lang === l ? 'bg-cobalt text-white' : 'text-ink/60 dark:text-white/60'}`}
            >
              {l === 'km' ? 'ខ្មែរ' : 'EN'}
            </button>
          ))}
        </div>
        <button
          onClick={() => setDark((d) => !d)}
          aria-label={dark ? t.light : t.dark}
          className="grid h-12 w-12 place-items-center rounded-full bg-white text-xl shadow-sm dark:bg-night-card"
        >
          {dark ? <FiSun /> : <FiMoon />}
        </button>
      </div>

      {/* Profile */}
      <header className="mt-10 text-center">
        <Avatar />
        <h1 className="mt-5 text-3xl font-bold leading-snug">{profile.name[lang]}</h1>
        <p className="mx-auto mt-2 max-w-xs text-base leading-relaxed text-ink/70 dark:text-white/70">{profile.bio[lang]}</p>
      </header>

      {/* Links */}
      <nav className="mt-8 flex flex-col gap-3">
        {links.map((l, i) => {
          const Icon = icons[l.icon] || FiLink
          return (
            <a
              key={`${l.id}-${i}`}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[4.5rem] items-center gap-4 rounded-2xl bg-white p-3 pr-5 shadow-sm transition active:scale-[0.98] dark:bg-night-card"
            >
              <span
                className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-2xl text-white"
                style={{ backgroundColor: l.color }}
              >
                <Icon />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-semibold leading-snug">{l.label[lang]}</span>
                <span className="block truncate text-sm text-ink/60 dark:text-white/60">{l.hint[lang]}</span>
              </span>
            </a>
          )
        })}
      </nav>

      <button
        onClick={share}
        className="mx-auto mt-8 flex min-h-12 items-center gap-2 rounded-full border-2 border-cobalt/30 px-6 font-semibold text-cobalt dark:border-[#8FA2FF]/40 dark:text-[#8FA2FF]"
      >
        <FiShare2 /> {t.share}
      </button>

      <footer className="mt-auto pt-10 text-center text-sm text-ink/50 dark:text-white/40">{t.footer}</footer>

      {toast && (
        <div role="status" className="fixed inset-x-0 bottom-6 mx-auto w-fit rounded-full bg-ink px-5 py-3 text-sm text-white dark:bg-white dark:text-ink">
          {toast}
        </div>
      )}
    </main>
  )
}