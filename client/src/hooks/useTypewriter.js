import { useState, useEffect, useRef } from 'react'

export default function useTypewriter(
  words = [],
  typeSpeed = 100,
  deleteSpeed = 60,
  pauseTime = 2000
) {
  const [displayText, setDisplayText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    if (!words.length) return

    const currentWord = words[wordIndex % words.length]

    const tick = () => {
      if (isDeleting) {
        setDisplayText(prev => prev.slice(0, -1))
        if (displayText.length <= 1) {
          setIsDeleting(false)
          setWordIndex(i => (i + 1) % words.length)
          timeoutRef.current = setTimeout(tick, 400)
          return
        }
        timeoutRef.current = setTimeout(tick, deleteSpeed)
      } else {
        setDisplayText(currentWord.slice(0, displayText.length + 1))
        if (displayText.length === currentWord.length) {
          timeoutRef.current = setTimeout(() => setIsDeleting(true), pauseTime)
          return
        }
        timeoutRef.current = setTimeout(tick, typeSpeed)
      }
    }

    timeoutRef.current = setTimeout(tick, typeSpeed)
    return () => clearTimeout(timeoutRef.current)
  }, [displayText, isDeleting, wordIndex, words, typeSpeed, deleteSpeed, pauseTime])

  return { displayText, isDeleting }
}
