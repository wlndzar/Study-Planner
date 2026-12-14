import { useState, useEffect } from 'react';

const STORAGE_KEY = 'studyPlannerTasks';

export default function useTasks() {
  // Baca localStorage langsung saat inisialisasi state
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (err) {
      console.error('Gagal membaca localStorage', err);
      return [];
    }
  });

  // Simpan setiap kali tasks berubah
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (newTask) => {
    const task = {
      ...newTask,
      id: Date.now().toString(),
    };
    setTasks((prev) => [...prev, task]);
  };

  const updateTask = (id, updatedTask) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedTask } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return { tasks, addTask, updateTask, deleteTask };
}