import type { CSSProperties, ReactNode } from 'react'

// Target-language text that reads itself aloud when tapped.
// It's a button (so it works with the keyboard too) that looks like plain text:
// it keeps the font, colour and alignment around it and wraps like normal text.
// While something is already being read, a tap does nothing; it isn't `disabled`,
// because a click on a disabled button can reach the card and flip it.
export const SpeakableText = ({
  text,
  onSpeak,
  busy = false,
  className = '',
  style,
  children,
}: {
  text: string | undefined
  onSpeak: (text: string) => void
  busy?: boolean
  className?: string
  style?: CSSProperties
  children?: ReactNode
}) => (
  <button
    type="button"
    aria-disabled={busy || !text}
    className={`cursor-pointer [text-align:inherit] wrap-break-word ${className}`}
    style={style}
    onClick={(event) => {
      event.stopPropagation() // don't flip the card
      if (!busy && text) onSpeak(text)
    }}
  >
    {children ?? text}
  </button>
)
