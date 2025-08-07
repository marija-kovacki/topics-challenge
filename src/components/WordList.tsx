import { getColor, getFontSize } from '../utils/helpers'
import type { Word } from '../types'
import { Tooltip as ReactTooltip } from 'react-tooltip'

type WordListProps = {
  words: Word[]
  onWordClick: (word: Word) => void
}

export default function WordList({ words, onWordClick }: WordListProps) {
  return (
    <>
      {/* Wordlist header */}
      <h1 className="flex justify-center py-8 text-4xl font-bold bg-blue-950 text-white">
        Topics
        <span className="pl-2">
          <svg
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11 21C16.523 21 21 16.523 21 11C21 5.477 16.523 1 11 1C5.47701 1 1.00001 5.477 1.00001 11C0.997756 12.978 1.58395 14.9121 2.68401 16.556C2.80567 16.7377 2.57767 17.8857 2.00001 20C4.11467 19.4223 5.26267 19.1943 5.44401 19.316C7.08795 20.4161 9.02196 21.0023 11 21Z"
              stroke="white"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M7.30251 8.91H15.692M9.92351 6.869L8.46651 15.131M13.4235 6.869L11.9665 15.131M6.30251 13H14.692"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </h1>

      {/* Wordlist */}
      <div className="flex flex-wrap justify-center items-baseline xl:w-1/2 sm:w-full m-auto pt-10">
        {words.map((word) => (
          <div
            key={word.id}
            role="button"
            tabIndex={0}
            aria-label={`Show details for ${word.label}`}
            className={`${getColor(word.sentimentScore)} ${getFontSize(
              word.volume
            )} mt-1 ml-1 leading-none cursor-pointer capitalize hover:underline`}
            onClick={() => onWordClick(word)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onWordClick(word)
            }}
            data-tooltip-id={word.id}
          >
            {word.label}

            {/* Tooltip */}
            <ReactTooltip
              id={word.id}
              place="top"
              content={`Label: ${word.label}. Volume: ${word.volume}. Sentiment: ${word.sentimentScore}.`}
              style={{
                backgroundColor: '#162556',
                color: 'white',
                fontSize: 14,
              }}
            />
          </div>
        ))}
      </div>
    </>
  )
}
