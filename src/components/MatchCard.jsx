import { formatDate, safeExternalUrl } from '../utils/content';

function Team({ team }) {
  const name = team?.name || 'TBD';
  return (
    <div className="match-team">
      <div className="team-avatar">
        {name.slice(0, 1).toUpperCase()}
        {team?.image && <img src={team.image} alt="" loading="lazy" onError={(event) => { event.currentTarget.remove(); }} />}
      </div>
      <span>{name}</span>
    </div>
  );
}

export default function MatchCard({ match, game }) {
  const streamUrl = safeExternalUrl(match.stream);
  const teams = Array.isArray(match.teams) ? match.teams : [];
  return (
    <article className="match-card" style={{ '--game-color': game?.color || '#7c8aa5' }}>
      <div className="match-card-top">
        <span className="match-game">{game?.name || 'Esports'}</span>
        <time dateTime={match.time}>{formatDate(match.time)}</time>
      </div>
      <div className="match-versus">
        <Team team={teams[0]} />
        <span className="versus">VS</span>
        <Team team={teams[1]} />
      </div>
      <p className="match-league">{match.league || 'Tournament match'}</p>
      {streamUrl && <a className="watch-link" href={streamUrl} target="_blank" rel="noopener noreferrer">Watch stream <span aria-hidden="true">↗</span></a>}
    </article>
  );
}
