import type { Room } from './data/portfolio'

// Echo the brass pattern on each door in the corresponding room header.
export function RoomInlay({ material }: Pick<Room, 'material'>) {
  return (
    <svg
      className="room-inlay"
      viewBox="0 0 360 200"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {material === 'teal' && (
        <g transform="translate(180 154)">
          <circle r="45" />
          <circle r="52" />
          <circle r="126" />
          {Array.from({ length: 25 }, (_, i) => (
            <path key={i} d="M0 -52V-225" transform={'rotate(' + (i * 7.5 - 90) + ')'} />
          ))}
        </g>
      )}
      {material === 'wine' &&
        Array.from({ length: 10 }, (_, i) => (
          <path
            key={i}
            d="M0 138H40V103L180 4L320 103V138H360"
            transform={'translate(0 ' + (i * 24 - 114) + ')'}
          />
        ))}
      {material === 'slate' &&
        Array.from({ length: 12 }, (_, i) => (
          <circle key={i} cx={166 + i * 4} cy="20" r={37 + 13 * i} />
        ))}
      {material === 'ochre' && (
        <g transform="translate(180 178)">
          {Array.from({ length: 13 }, (_, i) => (
            <path
              key={i}
              d="M0 0L-11 -158Q0 -186 11 -158Z"
              transform={'rotate(' + (i * 10 - 60) + ')'}
            />
          ))}
        </g>
      )}
      {material === 'sage' &&
        Array.from({ length: 11 }, (_, i) => (
          <path
            key={i}
            d={'M0 0 V' + (135 - Math.abs(5 - i) * 19) + 'l7 8 7-8V0'}
            transform={'translate(' + (i * 30 + 23) + ')'}
          />
        ))}
    </svg>
  )
}
