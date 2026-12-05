import { expect, test } from '@playwright/test'
import { first, normalizeHal, splitCitation } from '../server/utils/hal'

// Régression : HAL renvoie conferenceTitle_s / journalTitle_s comme une CHAÎNE (et non une liste) ;
// indexer [0] sur une chaîne ne donnait que son premier caractère (« 4ème Congrès… » devenait « 4 »).
const comm = {
  docid: 5750463,
  title_s: ['Complémentarité des approches extensive et intensive pour la synthèse de contrôleur logique correct par construction'],
  authFullName_s: ['Mathieu Roisin', 'David Annebicque', 'Bernard Riera', 'Pierre-Alain Yvars'],
  conferenceTitle_s: '4ème Congrès Annuel de la SAGIP',
  citationRef_s: '<i>4ème Congrès Annuel de la SAGIP</i>, Jun 2026, Bordeaux, France',
  publicationDate_s: '2026-06-10',
  uri_s: 'https://hal.science/hal-05750463v1',
  docType_s: 'COMM'
}

test.describe('références HAL', () => {
  test('une communication affiche le titre complet de la conférence, la date en français et le lieu', () => {
    const [p] = normalizeHal([comm])
    expect(p.venue).toBe('4ème Congrès Annuel de la SAGIP')
    expect(p.details).toBe('juin 2026, Bordeaux, France')
    expect(p.year).toBe('2026')
    expect(p.type).toBe('Communication')
    expect(p.authors).toHaveLength(4)
  })

  test('sans citation HAL, le titre est lu en chaîne comme en liste, jamais tronqué', () => {
    const { citationRef_s: _ignored, ...bare } = comm
    expect(normalizeHal([bare])[0].venue).toBe('4ème Congrès Annuel de la SAGIP')
    expect(normalizeHal([{ ...bare, conferenceTitle_s: ['Conférence A', 'B'] }])[0].venue).toBe('Conférence A')
    expect(normalizeHal([{ docid: 1, docType_s: 'ART', journalTitle_s: 'Sensors' }])[0].venue).toBe('Sensors')
    expect(first('abc')).toBe('abc')
    expect(first(['abc'])).toBe('abc')
    expect(first(undefined)).toBe('')
  })

  test('le DOI est extrait et son entité HTML décodée', () => {
    const c = splitCitation('<i>Sensors</i>, 2024, 24 (5), pp.1434. &#x27E8;10.3390/s24051434&#x27E9;')
    expect(c).toEqual({ venue: 'Sensors', details: '2024, 24 (5), pp.1434', doi: '10.3390/s24051434' })
  })

  test('les balises HTML de la citation sont retirées (texte brut uniquement)', () => {
    const c = splitCitation('<i>X &amp; Y</i>, <script>alert(1)</script> 2020 <b>Paris</b>')
    expect(`${c.venue}${c.details}`).not.toContain('<')
    expect(c.venue).toBe('X & Y')
  })

  test('une notice sans lieu de publication reste affichable', () => {
    const [p] = normalizeHal([{ docid: 2, title_s: 'Rapport', docType_s: 'UNDEFINED', citationRef_s: '[Rapport de recherche] HUMANISM. 2019' }])
    expect(p.venue).toBe('')
    expect(p.details).toBe('[Rapport de recherche] HUMANISM. 2019')
    expect(p.title).toBe('Rapport')
  })
})
