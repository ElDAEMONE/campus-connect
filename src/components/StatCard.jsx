export default function StatCard({ label, value, change, icon: Icon, tone = 'indigo', detail }) {
  return (
    <article className="stat-card">
      <div className={`stat-card__icon stat-card__icon--${tone}`} aria-hidden="true">
        <Icon size={21} />
      </div>
      <div className="stat-card__body">
        <p>{label}</p>
        <strong>{value}</strong>
        <div className="stat-card__footer">
          {change && <span className="stat-card__change">{change}</span>}
          {detail && <span>{detail}</span>}
        </div>
      </div>
    </article>
  );
}
