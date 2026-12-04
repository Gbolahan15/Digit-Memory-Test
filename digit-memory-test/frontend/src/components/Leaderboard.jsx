export default function Leaderboard({ scores, loading, error }) {
  return (
    <div className="w-full max-w-md rounded-2xl bg-slate-800 p-8 shadow-xl">
      <h2 className="mb-4 text-2xl font-bold text-white">Top 10</h2>

      {loading && <p className="text-slate-400">Loading...</p>}
      {error && <p className="text-red-400">{error}</p>}
      {!loading && !error && scores.length === 0 && (
        <p className="text-slate-400">No scores yet. Be the first!</p>
      )}

      <ol className="space-y-2">
        {scores.map((s, index) => (
          <li
            key={s.id}
            className="flex justify-between rounded-lg bg-slate-700 px-4 py-2 text-white"
          >
            <span>
              <span className="mr-2 text-slate-400">{index + 1}.</span>
              {s.player_name}
            </span>
            <span className="font-mono font-bold text-indigo-300">{s.level}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}