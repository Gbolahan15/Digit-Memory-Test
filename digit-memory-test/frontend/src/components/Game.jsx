import { useState, useEffect } from 'react'
import { submitScore } from '../api'

function generateDigits(length) {
  let digits = ''
  for (let i = 0; i < length; i++) {
    digits += Math.floor(Math.random() * 10)
  }
  return digits
}

export default function Game({ onScoreSaved }) {
  const [phase, setPhase] = useState('start') // start | showing | input | gameover
  const [level, setLevel] = useState(1)
  const [digits, setDigits] = useState('')
  const [answer, setAnswer] = useState('')

  const [playerName, setPlayerName] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [saveError, setSaveError] = useState('')

  const startRound = (newLevel) => {
    setLevel(newLevel)
    setDigits(generateDigits(newLevel))
    setAnswer('')
    setSaved(false)
    setSaveError('')
    setPhase('showing')
  }

  useEffect(() => {
    if (phase !== 'showing') return
    const showTime = 1000 + level * 700
    const timer = setTimeout(() => setPhase('input'), showTime)
    return () => clearTimeout(timer)
  }, [phase, level])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (answer === digits) {
      startRound(level + 1)
    } else {
      setPhase('gameover')
    }
  }

  const score = level - 1 // levels fully cleared

  const handleSave = async (e) => {
    e.preventDefault()
    if (!playerName.trim()) return

    setSaving(true)
    setSaveError('')
    try {
      await submitScore(playerName.trim(), score)
      setSaved(true)
      onScoreSaved() // tell App to reload the leaderboard
    } catch {
      setSaveError('Could not save your score. Is the server running?')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="w-full max-w-md rounded-2xl bg-slate-800 p-8 text-center shadow-xl">
      <h1 className="mb-6 text-3xl font-bold text-white">Digit Memory Test</h1>

      {phase === 'start' && (
        <div>
          <p className="mb-6 text-slate-300">
            Memorise the digits, then type them back. Each round adds one more digit.
          </p>
          <button
            onClick={() => startRound(1)}
            className="rounded-lg bg-indigo-500 px-6 py-3 font-semibold text-white hover:bg-indigo-400"
          >
            Start Game
          </button>
        </div>
      )}

      {phase === 'showing' && (
        <div>
          <p className="mb-4 text-sm uppercase tracking-widest text-slate-400">
            Level {level}
          </p>
          <p className="text-5xl font-mono font-bold tracking-widest text-indigo-300">
            {digits}
          </p>
          <p className="mt-6 text-slate-400">Memorise it...</p>
        </div>
      )}

      {phase === 'input' && (
        <form onSubmit={handleSubmit}>
          <p className="mb-4 text-sm uppercase tracking-widest text-slate-400">
            Level {level}
          </p>
          <p className="mb-4 text-slate-300">What were the digits?</p>
          <input
            type="text"
            inputMode="numeric"
            autoFocus
            value={answer}
            onChange={(e) => setAnswer(e.target.value.replace(/\D/g, ''))}
            className="mb-4 w-full rounded-lg bg-slate-700 p-3 text-center text-2xl font-mono tracking-widest text-white outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="submit"
            className="rounded-lg bg-indigo-500 px-6 py-3 font-semibold text-white hover:bg-indigo-400"
          >
            Submit
          </button>
        </form>
      )}

      {phase === 'gameover' && (
        <div>
          <p className="mb-2 text-2xl font-bold text-red-400">Game Over</p>
          <p className="text-slate-300">The digits were</p>
          <p className="mb-2 text-3xl font-mono font-bold text-white">{digits}</p>
          <p className="mb-4 text-slate-300">
            You typed{' '}
            <span className="font-mono text-red-300">{answer || '(nothing)'}</span>
          </p>
          <p className="mb-6 text-lg text-white">
            Your score: <span className="font-bold text-indigo-300">{score}</span>
          </p>

          {score === 0 && (
            <p className="mb-6 text-sm text-slate-400">
              Clear at least level 1 to save a score.
            </p>
          )}

          {score > 0 && !saved && (
            <form onSubmit={handleSave} className="mb-6">
              <input
                type="text"
                maxLength={30}
                placeholder="Your name"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="mb-3 w-full rounded-lg bg-slate-700 p-3 text-center text-white outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <button
                type="submit"
                disabled={saving || !playerName.trim()}
                className="rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-white hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Score'}
              </button>
              {saveError && <p className="mt-3 text-sm text-red-400">{saveError}</p>}
            </form>
          )}

          {saved && <p className="mb-6 text-emerald-400">Score saved!</p>}

          <button
            onClick={() => startRound(1)}
            className="rounded-lg bg-indigo-500 px-6 py-3 font-semibold text-white hover:bg-indigo-400"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  )
}