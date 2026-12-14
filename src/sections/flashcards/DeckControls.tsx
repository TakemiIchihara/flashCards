import { setAutoRead, useAutoRead } from './autoRead'

// The row under the card: going back a card on the left, the Auto-read switch on
// the right. The card's top is at half the screen height, its width is
// min(90%, 25rem) and it's 3:2, so this sits 1rem under it.
export const DeckControls = ({
  canGoBack,
  onPrevious,
}: {
  canGoBack: boolean
  onPrevious: () => void
}) => {
  const on = useAutoRead()
  return (
    <div className="absolute top-[calc(50dvh+min(90vw,25rem)*2/3+1rem)] flex w-[90%] max-w-100 items-center justify-between text-sm text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.4)]">
      <button
        type="button"
        disabled={!canGoBack}
        onClick={onPrevious}
        className="cursor-pointer rounded-full border-[1.5px] border-white bg-white/20 px-3 py-1 font-medium disabled:cursor-default disabled:opacity-60"
      >
        ←See Previous Card
      </button>

      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => setAutoRead(!on)}
        className="flex cursor-pointer items-center gap-2"
      >
        Auto-read
        <span
          aria-hidden
          className={`relative h-6 w-10 rounded-full shadow-inner transition-colors duration-200 ${
            on ? 'bg-[cornflowerblue]' : 'bg-white/30'
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform duration-200 ${
              on ? 'translate-x-4' : ''
            }`}
          />
        </span>
      </button>
    </div>
  )
}
