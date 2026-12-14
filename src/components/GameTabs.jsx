export default function GameTabs({ games, selectedGame, onSelect }) {
  return (
    <div className="game-tabs" role="group" aria-label="Filter news by game">
      <button
        type="button"
        className={`game-tab ${selectedGame === 'all' ? 'is-active' : ''}`}
        aria-pressed={selectedGame === 'all'}
        onClick={() => onSelect('all')}
      >All games</button>
      {games.map((game) => (
        <button
          type="button"
          key={game.id}
          className={`game-tab ${selectedGame === game.id ? 'is-active' : ''}`}
          style={{ '--game-color': game.color }}
          aria-pressed={selectedGame === game.id}
          onClick={() => onSelect(game.id)}
        >{game.name}</button>
      ))}
    </div>
  );
}
