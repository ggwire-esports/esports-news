export default function EmptyState({ title = 'Nothing to show yet', description = 'Check back soon for the latest updates.' }) {
  return (
    <div className="empty-state">
      <span className="empty-mark" aria-hidden="true">GG</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
