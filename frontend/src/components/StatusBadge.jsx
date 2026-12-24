export default function StatusBadge({ status }) {
  const styles = { Pending: 'pending', 'In Progress': 'progress', Resolved: 'resolved' };
  return <span className={`badge ${styles[status] || ''}`}>{status}</span>;
}
