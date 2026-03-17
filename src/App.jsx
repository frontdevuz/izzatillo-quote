import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import VoiceControl from './VoiceControl'
import quoteLogo from './assets/quote (1).png'
import './App.css'

function App() {
  const [theme, setTheme] = useState('dark')
  const [language, setLanguage] = useState('en')
  const [micEnabled, setMicEnabled] = useState(true)

  const copy = useMemo(() => ({
    en: {
      brand: 'Izzatillo Quote',
      theme: 'Theme',
      lang: 'Lang',
      mic: 'Mic',
      heroKicker: 'everthing',
      heroTitle: 'Everything begins with family.',
      heroSub: 'You are the mirror of the family you come from: its love, its fears, its unfinished sentences.',
      heroQuote: 'Identity is inherited before it is chosen.',
      pepTalkKicker: 'comon',
      pepTalkQuote: 'Izzatillo, come on, you can do it. Every day, I say this to myself.',
      heroAuthor: 'Davlatov Izzatillo',
      storyKicker: 'before',
      storyTitle: 'Before eighteen, I believed time was endless.',
      storyBody: 'Home gave me my first philosophy: how to speak, what to fear, what to chase, what to avoid. Family does not just raise us — it programs our first version of reality.',
      timeline: [
        'Family gives language before the world gives logic.',
        'Childhood becomes the operating system of adult choices.',
        'Healing starts when inherited patterns become visible.',
      ],
      realizationKicker: 'time',
      realizationTitle: 'Time is not endless. It is an investment.',
      realizationSub: 'Every hour is either building your future or quietly financing your regret.',
      realizationQuote: 'Your time is building your future.',
      attentionKicker: 'Distractions',
      attentionTitle: 'Distractions look small. But their cost is not.',
      attentionCards: [
        'A few distracted minutes repeated daily become missing years.',
        'You rarely lose life in one big mistake; you lose it in tiny leaks.',
        'What steals your attention today rewrites your destiny tomorrow.',
        'what you focus on today becomes your future tomorrow.',
      ],
      messageKicker: "don't",
      messageTitleA: "Don't waste your time for small things.",
      messageTitleB: 'Build a future that matters.',
      messageBody: 'Attention is not only concentration; it is direction. The mind follows what it sees repeatedly. Protect your focus, and your life begins to obey your intention.',
      mainKicker: 'if',
      mainQuote: "If you want to do something, do it, if you don't succeed, don't give up, you will succeed!",
      secondKicker: 'attetion',
      secondQuote: 'Attention builds destiny.',
      finalKicker: 'choose',
      finalTitle: 'Choose what deserves your life.',
      finalSub: 'Family shapes your beginning. Attention shapes your becoming. Start now.',
      nobodyKicker: 'Nobody',
      nobodyQuote: 'Nobody is perfect — the real question is whether we are willing to grow.',
      thanksKicker: 'thanks',
      thanksTitle: 'Thanks for attention',
    },
    uz: {
      brand: 'Izzatillo Quote',
      theme: 'Mavzu',
      lang: 'Til',
      mic: 'Mik',
      heroKicker: 'everthing',
      heroTitle: 'Hammasi oiladan boshlanadi.',
      heroSub: 'Siz — kelib chiqqan oilangizning oynasisiz: mehri, qo‘rquvi va tugallanmagan gaplari bilan.',
      heroQuote: 'Shaxsiyat avval meros bo‘ladi, keyin tanlanadi.',
      pepTalkKicker: 'comon',
      pepTalkQuote: 'Izzatillo, come on, you can do it. Every day, I say this to myself.',
      heroAuthor: 'Davlatov Izzatillo',
      storyKicker: 'before',
      storyTitle: 'O‘n sakkiz yoshgacha vaqt cheksizdek tuyulardi.',
      storyBody: 'Uy bizga birinchi falsafani beradi: qanday gapirish, nimadan qo‘rqish, nimani quvish, nimadan qochish. Oila bizni faqat tarbiyalamaydi — haqiqatning ilk versiyasini dasturlaydi.',
      timeline: [
        'Oila mantiqdan oldin til beradi.',
        'Bolalik kattalik qarorlarining operatsion tizimiga aylanadi.',
        'Shifo meros bo‘lgan naqshlarni ko‘rgandan boshlanadi.',
      ],
      realizationKicker: 'time',
      realizationTitle: 'Vaqt cheksiz emas. Bu investitsiya.',
      realizationSub: 'Har bir soat yo kelajagingizni quradi, yo pushaymoningizni moliyalaydi.',
      realizationQuote: 'Vaqtingiz kelajagingizni qurmoqda.',
      attentionKicker: 'Distractions',
      attentionTitle: 'Chalg‘ishlar kichik ko‘rinadi. Narxi esa katta.',
      attentionCards: [
        'Har kuni qaytarilgan bir necha daqiqa chalg‘ish yo‘qolgan yillarga aylanadi.',
        'Hayot ko‘pincha bitta katta xatoda emas, mayda sizib ketishlarda yutiladi.',
        'Bugun diqqatni o‘g‘irlagan narsa ertaga taqdirni qayta yozadi.',
        'what you focus on today becomes your future tomorrow.',
      ],
      messageKicker: "don't",
      messageTitleA: 'Mayda narsalarga vaqtingizni sovurmang.',
      messageTitleB: 'Mazmunli kelajak quring.',
      messageBody: 'Diqqat faqat jamlanish emas — yo‘nalishdir. Aql nimani ko‘p ko‘rsa, o‘shanga ergashadi. Fokusni himoya qilsangiz, hayot niyatingizga bo‘ysuna boshlaydi.',
      mainKicker: 'if',
      mainQuote: 'Agar nimanidir xohlasangiz, qiling. Yiqilsangiz ham to‘xtamang — muvaffaqiyat bardavom odamniki.',
      secondKicker: 'attetion',
      secondQuote: 'Diqqat taqdirni quradi.',
      finalKicker: 'choose',
      finalTitle: 'Hayotingizga loyiq narsani tanlang.',
      finalSub: 'Oila boshlanishni belgilaydi. Diqqat esa davomni belgilaydi. Hoziroq boshlang.',
      nobodyKicker: 'Nobody',
      nobodyQuote: 'Nobody is perfect — the real question is whether we are willing to grow.',
      thanksKicker: 'thanks',
      thanksTitle: 'Thanks for attetion',
    },
  }), [])

  const t = copy[language]
  const appClassName = `app ${theme === 'light' ? 'theme-light' : ''}`
  const motionProps = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.28 },
    transition: { duration: 0.65, ease: 'easeOut' },
  }

  return (
    <div className={appClassName}>
      <VoiceControl enabled={micEnabled} sectionSelector=".story-section" />

      <header className="navbar">
        <div className="nav-container">
          <div className="nav-brand" aria-label="brand">
            <img src={quoteLogo} className="brand-logo" alt={t.brand} />
          </div>
          <div className="nav-controls">
            <button className="control-btn" onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}>
              {t.theme}: {theme === 'dark' ? 'Dark' : 'Light'}
            </button>
            <button className="control-btn" onClick={() => setLanguage((prev) => (prev === 'en' ? 'uz' : 'en'))}>
              {t.lang}: {language.toUpperCase()}
            </button>
            <button className={`control-btn ${micEnabled ? 'active' : ''}`} onClick={() => setMicEnabled((prev) => !prev)}>
              {t.mic}: {micEnabled ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      </header>

      <motion.section id="hero" data-section="hero" className="story-section" {...motionProps}>
        <div className="simple-bg" />
        <div className="noise-layer" />
        <div className="content center">
          <div className="hero-signature">
            <span className="hero-signature-line">{t.heroAuthor}</span>
            <span className="hero-signature-dot" />
          </div>
          <p className="kicker">{t.heroKicker}</p>
          <h1 className="headline hero-headline">{t.heroTitle}</h1>
          <p className="subheadline">{t.heroSub}</p>
          <p className="quote pull-quote">{t.heroQuote}</p>
        </div>
      </motion.section>

      <motion.section id="pep-talk" data-section="pep-talk" className="story-section" {...motionProps}>
        <div className="simple-bg" />
        <div className="noise-layer" />
        <div className="content center">
          <p className="kicker">{t.pepTalkKicker}</p>
          <p className="quote pull-quote">{t.pepTalkQuote}</p>
        </div>
      </motion.section>

      <motion.section id="nobody" data-section="nobody" className="story-section" {...motionProps}>
        <div className="simple-bg" />
        <div className="noise-layer" />
        <div className="content center">
          <p className="kicker">{t.nobodyKicker}</p>
          <p className="quote pull-quote">{t.nobodyQuote}</p>
        </div>
      </motion.section>

      <motion.section id="story" data-section="story" className="story-section" {...motionProps}>
        <div className="simple-bg" />
        <div className="noise-layer" />
        <div className="content">
          <p className="kicker">{t.storyKicker}</p>
          <div className="split-layout">
            <div>
              <h2 className="headline section-title">{t.storyTitle}</h2>
              <p className="body-text wide">{t.storyBody}</p>
            </div>
            <div className="timeline">
              {t.timeline.map((line, index) => (
                <div key={line} className="timeline-item">
                  <span className="timeline-index">0{index + 1}</span>
                  <p className="timeline-text">{line}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section id="realization" data-section="realization" className="story-section" {...motionProps}>
        <div className="simple-bg" />
        <div className="noise-layer" />
        <div className="content center">
          <p className="kicker">{t.realizationKicker}</p>
          <h2 className="headline section-title accent">{t.realizationTitle}</h2>
          <p className="subheadline">{t.realizationSub}</p>
          <p className="quote pull-quote">{t.realizationQuote}</p>
        </div>
      </motion.section>

      <motion.section id="attention" data-section="attention" className="story-section" {...motionProps}>
        <div className="simple-bg" />
        <div className="noise-layer" />
        <div className="content">
          <p className="kicker">{t.attentionKicker}</p>
          <h2 className="headline section-title">{t.attentionTitle}</h2>
          <div className="card-grid">
            {t.attentionCards.map((card, index) => (
              <div className="idea-card" key={card}>
                <span className="idea-number">0{index + 1}</span>
                <p>{card}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section id="message" data-section="message" className="story-section" {...motionProps}>
        <div className="simple-bg" />
        <div className="noise-layer" />
        <div className="content">
          <p className="kicker">{t.messageKicker}</p>
          <div className="split-layout">
            <div>
              <h2 className="mantra-line">{t.messageTitleA}</h2>
              <h3 className="mantra-line secondary">{t.messageTitleB}</h3>
            </div>
            <p className="body-text wide">{t.messageBody}</p>
          </div>
        </div>
      </motion.section>

      <motion.section id="main-quote" data-section="main-quote" className="story-section" {...motionProps}>
        <div className="simple-bg" />
        <div className="noise-layer" />
        <div className="content center">
          <p className="kicker">{t.mainKicker}</p>
          <p className="quote pull-quote">{t.mainQuote}</p>
          <p className="author">— {t.heroAuthor}</p>
        </div>
      </motion.section>

      <motion.section id="second-quote" data-section="second-quote" className="story-section" {...motionProps}>
        <div className="simple-bg" />
        <div className="noise-layer" />
        <div className="content center">
          <p className="kicker">{t.secondKicker}</p>
          <p className="quote secondary">{t.secondQuote}</p>
          <p className="subheadline">what you focus on today becomes your future tomorrow.</p>
        </div>
      </motion.section>

      <motion.section id="final" data-section="final" className="story-section" {...motionProps}>
        <div className="simple-bg" />
        <div className="noise-layer" />
        <div className="content center">
          <p className="kicker">{t.finalKicker}</p>
          <h2 className="headline section-title">{t.finalTitle}</h2>
          <p className="subheadline">{t.finalSub}</p>
        </div>
      </motion.section>

      <motion.section id="thanks" data-section="thanks" className="story-section" {...motionProps}>
        <div className="simple-bg" />
        <div className="noise-layer" />
        <div className="content center">
          <p className="kicker">{t.thanksKicker}</p>
          <h2 className="headline section-title accent">{t.thanksTitle}</h2>
        </div>
      </motion.section>

      <footer className="site-footer">
        <p>Izzatillo Davlatov Copyright ©️ 2026 . All Rights Reserved.</p>
      </footer>
    </div>
  )
}

export default App
