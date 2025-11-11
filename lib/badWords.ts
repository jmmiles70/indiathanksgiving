// Simple bad word filter
export const BAD_WORDS = [
  'damn',
  'hell',
  'crap',
  'stupid',
  'idiot',
  'dumb',
  'suck',
  'hate',
]

export function filterBadWords(text: string): string {
  let filtered = text
  BAD_WORDS.forEach((word) => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi')
    filtered = filtered.replace(regex, (match) => '*'.repeat(match.length))
  })
  return filtered
}
