import { useState, useEffect } from 'react'
import Game from './components/Game'
import Leaderboard from './components/Leaderboard'
import { fetchScores } from './api'

export default function App() {
  const [scores, setScores] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadScores = async () => {
    try {
      setError('')
      const data = await fetchScores()
      setScores(data)
    } catch {
      setError('Could not load the leaderboard. Is the Django server running?')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadScores()
  }, [])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-900 p-4 lg:flex-row lg:items-start lg:pt-16">
      <Game onScoreSaved={loadScores} />
      <Leaderboard scores={scores} loading={loading} error={error} />
    </div>
  )
}