// Runs writes for the same user one after another. Two sells sent at the same moment could
// otherwise both pass the "do you hold enough?" check before either is saved.
// In-memory, so it covers one server process (our single Render instance), not a cluster.
const queues = new Map();

export async function withUserLock(userId, task) {
  const key = String(userId);
  const previous = queues.get(key) ?? Promise.resolve();
  const current = previous.catch(() => {}).then(task);
  const tail = current.catch(() => {});
  queues.set(key, tail);
  try {
    return await current;
  } finally {
    if (queues.get(key) === tail) queues.delete(key);
  }
}
