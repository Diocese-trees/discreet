// Lightweight Vercel Serverless endpoint returning royalty-free ambient sound metadata.
// Zero auto-play; strictly opt-in from the client header Chill Sound toggle.

export const AMBIENT_TRACKS = [
  { id: 'rain', label: 'Soft Rain', license: 'Mixkit Free License', source: 'mixkit.co', url: null },
  { id: 'water', label: 'Quiet Stream', license: 'Mixkit Free License', source: 'mixkit.co', url: null },
  { id: 'wind', label: 'Night Wind', license: 'Mixkit Free License', source: 'mixkit.co', url: null },
] as const

export default function handler(_req: unknown, res: { status: (code: number) => { json: (body: unknown) => void } }) {
  res.status(200).json({
    optInOnly: true,
    darkModeDefault: 'silent',
    tracks: AMBIENT_TRACKS,
    credits: '/audio/CREDITS.md',
  })
}
