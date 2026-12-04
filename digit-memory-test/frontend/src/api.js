const API_URL = 'http://127.0.0.1:8000/api/scores/'

export async function fetchScores() {
  const res = await fetch(API_URL)
  if (!res.ok) throw new Error('Failed to load leaderboard')
  return res.json()
}

export async function submitScore(player_name, level) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ player_name, level }),
  })
  if (!res.ok) throw new Error('Failed to save score')
  return res.json()
}