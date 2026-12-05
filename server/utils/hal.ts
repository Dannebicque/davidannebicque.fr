export interface Publication {
  docid: string
  title: string
  authors: string[]
  /** Titre de la revue, de la conférence ou de l'ouvrage (affiché en italique) */
  venue: string
  /** Reste de la référence : date, lieu, volume, pages… */
  details: string
  /** DOI sans préfixe (10.xxxx/...), vide s'il n'y en a pas */
  doi: string
  year: string
  url: string
  type: string
  docType: string
}

type Text = string | string[]

/** HAL renvoie tantôt une chaîne, tantôt une liste selon le champ : ne jamais indexer une chaîne avec [0]. */
export interface HalDoc {
  docid: string | number
  title_s?: Text
  authFullName_s?: string[]
  journalTitle_s?: Text
  conferenceTitle_s?: Text
  bookTitle_s?: Text
  citationRef_s?: string
  publicationDate_s?: string
  uri_s?: string
  docType_s?: string
}

export interface HalResponse {
  response?: { docs?: HalDoc[] }
}

const TYPES: Record<string, string> = {
  ART: 'Article',
  COMM: 'Communication',
  POSTER: 'Poster',
  THESE: 'Thèse',
  HDR: 'HDR',
  COUV: "Chapitre d'ouvrage",
  OUV: 'Ouvrage',
  PROCEEDINGS: 'Actes de conférence',
  UNDEFINED: 'Publication',
  OTHER: 'Autre'
}

const MONTHS: Record<string, string> = {
  Jan: 'janv.', Feb: 'févr.', Mar: 'mars', Apr: 'avr.', May: 'mai', Jun: 'juin',
  Jul: 'juil.', Aug: 'août', Sep: 'sept.', Oct: 'oct.', Nov: 'nov.', Dec: 'déc.'
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ' }

export const first = (value?: Text): string => (Array.isArray(value) ? value[0] : value) ?? ''

/** Retire les balises puis décode les entités (nommées, décimales et hexadécimales). Le résultat est du texte brut. */
const toText = (html: string): string =>
  html
    .replace(/<[^>]*>/g, '')
    .replace(/&#x([0-9a-f]+);/gi, (_, h: string) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d: string) => String.fromCodePoint(Number(d)))
    .replace(/&(amp|lt|gt|quot|nbsp);/g, (_, n: string) => ENTITIES[n] ?? '')
    .replace(/\s+/g, ' ')
    .trim()

const DOI = /⟨(10\.\d{4,9}\/[^⟩\s]+)⟩/

/** Sépare la citation HAL « <i>Venue</i>, Jun 2026, Bordeaux, France » en lieu de publication, détails (en français) et DOI. */
export const splitCitation = (ref?: string): { venue: string; details: string; doi: string } => {
  if (!ref) return { venue: '', details: '', doi: '' }
  const m = ref.match(/^<i>([\s\S]*?)<\/i>([\s\S]*)$/)
  const venue = toText(m?.[1] ?? '')
  const rest = toText(m ? (m[2] ?? '') : ref)
  const doi = rest.match(DOI)?.[1] ?? ''
  const details = rest
    .replace(/⟨[^⟩]*⟩/g, '')
    .replace(/^[,.\s]+|[,.\s]+$/g, '')
    .replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b(?=\s+\d{4})/g, (mo) => MONTHS[mo] ?? mo)
  return { venue, details, doi }
}

const venueOf = (d: HalDoc): string => {
  switch (d.docType_s) {
    case 'ART': return first(d.journalTitle_s)
    case 'COMM':
    case 'POSTER': return first(d.conferenceTitle_s)
    case 'COUV':
    case 'OUV': return first(d.bookTitle_s)
    case 'THESE': return 'Thèse de doctorat'
    case 'HDR': return 'Habilitation à diriger des recherches'
    default: return first(d.journalTitle_s) || first(d.conferenceTitle_s) || first(d.bookTitle_s)
  }
}

export const normalizeHal = (docs: HalDoc[]): Publication[] =>
  docs.map((d): Publication => {
    const cite = splitCitation(d.citationRef_s)
    return {
      docid: String(d.docid),
      title: first(d.title_s) || 'Sans titre',
      authors: d.authFullName_s || [],
      venue: cite.venue || venueOf(d),
      details: cite.details,
      doi: cite.doi,
      year: d.publicationDate_s?.substring(0, 4) || '',
      url: d.uri_s || '',
      type: TYPES[d.docType_s || 'UNDEFINED'] || 'Publication',
      docType: d.docType_s || 'UNDEFINED'
    }
  })
