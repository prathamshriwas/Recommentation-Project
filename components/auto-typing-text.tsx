"use client"

import { useState, useEffect, useRef } from "react"

interface AutoTypingTextProps {
  texts: string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseDuration?: number
}

export function AutoTypingText({
  texts,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 2000,
}: AutoTypingTextProps) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [currentText, setCurrentText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [showCaret, setShowCaret] = useState(true)
  const caretIntervalRef = useRef<number | null>(null)

  useEffect(() => {
    const fullText = texts[currentTextIndex]

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          // Typing
          if (currentText.length < fullText.length) {
            setCurrentText(fullText.slice(0, currentText.length + 1))
            setIsTyping(true)
          } else {
            // Finished typing, pause then start deleting
            setIsTyping(false)
            setTimeout(() => setIsDeleting(true), pauseDuration)
          }
        } else {
          // Deleting
          if (currentText.length > 0) {
            setCurrentText(currentText.slice(0, -1))
            setIsTyping(true)
          } else {
            // Finished deleting, move to next text
            setIsDeleting(false)
            setIsTyping(false)
            setCurrentTextIndex((prev) => (prev + 1) % texts.length)
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed,
    )

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentTextIndex, texts, typingSpeed, deletingSpeed, pauseDuration])

  useEffect(() => {
    // When typing/deleting, show solid caret and stop blinking
    if (isTyping) {
      if (caretIntervalRef.current) {
        window.clearInterval(caretIntervalRef.current)
        caretIntervalRef.current = null
      }
      setShowCaret(true)
      return
    }

    // When paused, blink caret
    caretIntervalRef.current = window.setInterval(() => {
      setShowCaret((v) => !v)
    }, 500)

    return () => {
      if (caretIntervalRef.current) {
        window.clearInterval(caretIntervalRef.current)
        caretIntervalRef.current = null
      }
    }
  }, [isTyping])

  return (
    <span className="inline-flex items-baseline" aria-live="polite" aria-atomic="true">
      {currentText}
      <span
        className="ml-1 inline-block w-0.5 h-[1em] bg-primary align-middle"
        style={{ opacity: showCaret ? 1 : 0 }}
        aria-hidden="true"
      />
    </span>
  )
}

export default AutoTypingText
