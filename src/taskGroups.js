const DAY = 24 * 60 * 60 * 1000;

const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

// "2026-01-05" on its own is parsed as UTC, which shows the day before in some time zones.
export const parseDueDate = (value) => {
  const [year, month, day] = value.slice(0, 10).split('-').map(Number);
  return new Date(year, month - 1, day);
};

const daysUntil = (value) => Math.round((parseDueDate(value) - startOfDay(new Date())) / DAY);

export const dueLabel = (value) => {
  const days = daysUntil(value);
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  if (days === -1) return 'Yesterday';
  return parseDueDate(value).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
};

const groupOf = (task) => {
  if (task.completed) return 'Done';
  if (!task.dueDate) return 'No due date';
  const days = daysUntil(task.dueDate);
  if (days < 0) return 'Overdue';
  return days === 0 ? 'Today' : 'Upcoming';
};

const GROUPS = ['Overdue', 'Today', 'Upcoming', 'No due date', 'Done'];
const PRIORITY_RANK = { HIGH: 0, MEDIUM: 1, LOW: 2 };

const byDateThenPriority = (a, b) =>
  (a.dueDate ?? '').localeCompare(b.dueDate ?? '') ||
  (PRIORITY_RANK[a.priority] ?? 3) - (PRIORITY_RANK[b.priority] ?? 3);

export const groupTasks = (tasks) =>
  GROUPS.map((name) => ({
    name,
    tasks: tasks.filter((task) => groupOf(task) === name).sort(byDateThenPriority),
  })).filter((group) => group.tasks.length > 0);
