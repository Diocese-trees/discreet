// Build-time script to fetch Wikipedia thumbnails & 2-line extracts for the Hall of Heroes.
// Run manually: node scripts/sync-heroes-wiki.mjs

const slugs = [
  'Jamshed_Nusserwanjee_Mehta',
  'Nazia_Hassan',
  'Aitzaz_Hasan',
  'Noor_Jehan',
  'Abida_Parveen',
  'Mai_Dhai',
  'Shehzad_Roy',
  'Hadiqa_Kiani',
  'Sadequain',
  'Saadat_Hasan_Manto',
  'Mir_Taqi_Mir',
  'Ghalib',
  'Hafeez_Jalandhari',
  'Satya_Prakash_Singha',
  'Iqbal_Masih',
  'Abdul_Ghaffar_Khan',
  'Salman_Taseer',
  'Nergis_Mavalvala',
  'Shah_Abdul_Latif_Bhittai',
  'Bulleh_Shah',
  'Sachal_Sarmast',
]

const results = []
for (const slug of slugs) {
  try {
    const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${slug}`, {
      headers: { 'User-Agent': 'DISCREET-Site-Builder/1.0 (growth.discreet@gmail.com)' },
    })
    if (!res.ok) {
      console.warn(`SKIP ${slug}: HTTP ${res.status}`)
      continue
    }
    const data = await res.json()
    results.push({
      id: slug.toLowerCase(),
      name: data.title,
      imageUrl: data.thumbnail?.source ?? null,
      balloonIntro: (data.extract ?? '').split('. ').slice(0, 2).join('. ') + '.',
      wikiUrl: data.content_urls?.desktop?.page ?? null,
    })
  } catch (err) {
    console.warn(`ERROR ${slug}:`, err.message)
  }
}

console.log(JSON.stringify(results, null, 2))
