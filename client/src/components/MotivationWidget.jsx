/**
 * Focus insights widget.
 * Replaces the old quote-based Motivation Mode with task-driven progress metrics.
 */
export default function MotivationWidget({ tasks = [] }) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const remainingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
  const nextTask = tasks.find((task) => !task.completed);

  const summaryMessage = totalTasks === 0
    ? "Add your first task to start building momentum."
    : remainingTasks === 0
      ? "Great work! You've completed all your tasks."
      : `Focus on: ${nextTask?.title}`;

  const tipMessage = totalTasks === 0
    ? "A clear task list is the best way to stay productive."
    : "Prioritize one task at a time to keep momentum going.";

  return (
    <div className="focus-widget">
      <h3>Focus Insights</h3>

      <div className="metric-row">
        <div className="metric-card">
          <span className="metric-label">Total</span>
          <strong>{totalTasks}</strong>
        </div>
        <div className="metric-card">
          <span className="metric-label">Completed</span>
          <strong>{completedTasks}</strong>
        </div>
        <div className="metric-card">
          <span className="metric-label">Remaining</span>
          <strong>{remainingTasks}</strong>
        </div>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${completionRate}%` }} />
      </div>

      <p className="focus-summary">{summaryMessage}</p>
      <p className="focus-tip">{tipMessage}</p>
    </div>
  );
}
