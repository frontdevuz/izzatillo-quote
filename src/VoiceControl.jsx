import { useEffect, useMemo, useRef } from 'react'

const SECTION_COMMANDS = {
  hero: ['hero', 'zero', 'everthing', 'everything', 'ever thing', 'everthing section', 'everything section'],
  pepTalk: ['comon', 'come on', 'common', 'izzatillo', 'you can do it', 'pep talk'],
  nobody: ['nobody', 'no body', 'nobody section'],
  story: ['story', 'before', 'before section', 'be for'],
  realization: ['realization', 'realisation', 'time', 'time section'],
  attention: ['distractions', 'distraction', 'distractions section'],
  message: ['message', "don't", 'dont', 'don t', "don't section"],
  main: ['main', 'main quote', 'if', 'if section'],
  secondQuote: ['second quote', 'second quotes', 'quote two', 'second coat', 'quote second', '2nd quote', 'attetion', 'attention', 'at tention', 'attetion section', 'attention section'],
  final: ['final', 'choose', 'choose section'],
  thanks: ['thanks', 'thank you', 'thank', 'thanks section'],
}

function normalizeTranscript(text) {
  return text
    .toLowerCase()
    .replace(/[’`ʻ]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

function includesAny(transcript, commands) {
  return commands.some((command) => transcript.includes(command))
}

function hasCommandPhrase(transcript, phrase) {
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+')
  return new RegExp(`(?:^|\\s)${escaped}(?:$|\\s)`, 'i').test(transcript)
}

function findSectionKey(transcript) {
  const hasSecondWord = /\b(second|2nd)\b/i.test(transcript)
  const hasQuoteWord = /\b(quote|coat|quotes)\b/i.test(transcript)
  if (hasSecondWord && hasQuoteWord) {
    return 'secondQuote'
  }

  const entries = Object.entries(SECTION_COMMANDS)
  for (const [key, aliases] of entries) {
    if (aliases.some((alias) => hasCommandPhrase(transcript, alias))) {
      return key
    }
  }
  for (const [key, aliases] of entries) {
    if (includesAny(transcript, aliases)) {
      return key
    }
  }
  return null
}

function scrollToSectionById(sectionId, sectionSelector) {
  const byData = document.querySelector(`${sectionSelector}[data-section="${sectionId}"]`)
  const byId = document.getElementById(sectionId)
  const target = byData || byId
  if (!target) return false
  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return true
}

export default function VoiceControl({ sectionSelector = '.story-section', enabled = true }) {
  const recognitionRef = useRef(null)
  const shouldListenRef = useRef(false)

  const SpeechRecognition = useMemo(
    () => window.SpeechRecognition || window.webkitSpeechRecognition || null,
    [],
  )

  const isSupported = Boolean(SpeechRecognition)

  useEffect(() => {
    if (!isSupported || !enabled) {
      shouldListenRef.current = false
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
      return undefined
    }

    const recognition = new SpeechRecognition()
    let retryInterval = 0
    recognition.lang = 'en-US'
    recognition.continuous = true
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    recognition.onend = () => {
      if (shouldListenRef.current) {
        try {
          recognition.start()
        } catch {
          shouldListenRef.current = false
        }
      }
    }

    recognition.onerror = (event) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        shouldListenRef.current = false
      }
    }

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .slice(event.resultIndex)
        .map((result) => result[0].transcript)
        .join(' ')

      const normalizedTranscript = normalizeTranscript(transcript)
      if (!normalizedTranscript) return

      const sectionKey = findSectionKey(normalizedTranscript)
      if (sectionKey) {
        const targetSectionId = sectionKey === 'main'
          ? 'main-quote'
          : sectionKey === 'secondQuote'
            ? 'second-quote'
            : sectionKey === 'pepTalk'
              ? 'pep-talk'
            : sectionKey
        scrollToSectionById(targetSectionId, sectionSelector)
      }
    }

    const tryStartListening = () => {
      shouldListenRef.current = true
      try {
        recognition.start()
        return true
      } catch {
        return false
      }
    }

    const startOnInteraction = () => {
      if (tryStartListening()) {
        window.removeEventListener('pointerdown', startOnInteraction)
        window.removeEventListener('keydown', startOnInteraction)
        if (retryInterval) {
          window.clearInterval(retryInterval)
          retryInterval = 0
        }
      }
    }

    recognitionRef.current = recognition

    if (!tryStartListening()) {
      window.addEventListener('pointerdown', startOnInteraction, { passive: true })
      window.addEventListener('keydown', startOnInteraction)
      retryInterval = window.setInterval(() => {
        if (shouldListenRef.current) {
          tryStartListening()
        }
      }, 2500)
    }

    return () => {
      shouldListenRef.current = false
      window.removeEventListener('pointerdown', startOnInteraction)
      window.removeEventListener('keydown', startOnInteraction)
      if (retryInterval) {
        window.clearInterval(retryInterval)
      }
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [SpeechRecognition, isSupported, sectionSelector, enabled])

  return null
}
