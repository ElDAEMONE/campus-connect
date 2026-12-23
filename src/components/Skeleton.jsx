export function EventCardSkeleton() {
  return (
    <div className="event-card skeleton-card" aria-label="Loading event">
      <div className="skeleton skeleton--cover" />
      <div className="skeleton-card__body">
        <div className="skeleton skeleton--pill" />
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--line" />
        <div className="skeleton skeleton--line-short" />
        <div className="skeleton skeleton--button" />
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 5 }) {
  return Array.from({ length: rows }).map((_, index) => (
    <tr key={index}>
      <td><span className="skeleton skeleton--avatar" /></td>
      <td><span className="skeleton skeleton--line" /></td>
      <td><span className="skeleton skeleton--line-short" /></td>
      <td><span className="skeleton skeleton--pill" /></td>
      <td><span className="skeleton skeleton--button-small" /></td>
    </tr>
  ));
}
