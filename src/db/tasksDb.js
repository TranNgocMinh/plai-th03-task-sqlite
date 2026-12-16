import * as SQLite from 'expo-sqlite';

let dbPromise = null;

// One SQLite database on device. No API/backend or AsyncStorage involved.
export async function openTaskDatabase() {
  if (!dbPromise) {
    dbPromise = (async () => {
      const db = await SQLite.openDatabaseAsync('plai_th03_tasks.db');
      await db.execAsync(`
        PRAGMA journal_mode = WAL;
        CREATE TABLE IF NOT EXISTS tasks (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          completed INTEGER NOT NULL DEFAULT 0,
          created_at TEXT NOT NULL
        );
      `);
      return db;
    })().catch((error) => {
      dbPromise = null;
      throw error;
    });
  }
  return dbPromise;
}

export async function loadTasks() {
  const db = await openTaskDatabase();
  return db.getAllAsync('SELECT id, title, completed, created_at FROM tasks ORDER BY id DESC');
}

export async function insertTask(title) {
  const db = await openTaskDatabase();
  return db.runAsync('INSERT INTO tasks (title, completed, created_at) VALUES (?, 0, ?)',
    title, new Date().toISOString());
}

export async function updateTask(id, title) {
  const db = await openTaskDatabase();
  return db.runAsync('UPDATE tasks SET title = ? WHERE id = ?', title, id);
}

export async function setTaskCompleted(id, completed) {
  const db = await openTaskDatabase();
  return db.runAsync('UPDATE tasks SET completed = ? WHERE id = ?', completed ? 1 : 0, id);
}

export async function deleteTask(id) {
  const db = await openTaskDatabase();
  return db.runAsync('DELETE FROM tasks WHERE id = ?', id);
}
