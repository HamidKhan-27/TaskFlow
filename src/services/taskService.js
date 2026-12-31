import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase/firebase";

// Get user's task collection
const getTasksCollection = (userId) => {
  return collection(db, "users", userId, "tasks");
};

// Listen to real-time task updates
export const subscribeToTasks = (userId, callback, onError) => {
  const tasksCollection = getTasksCollection(userId);

  return onSnapshot(
    tasksCollection,
    (snapshot) => {
      const tasks = snapshot.docs.map((taskDoc) => ({
        id: taskDoc.id,
        ...taskDoc.data(),
      }));

      callback(tasks);
    },
    onError,
  );
};

// Add task
export const addTask = async (userId, taskData) => {
  return addDoc(getTasksCollection(userId), {
    ...taskData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
};

// Update task
export const updateTask = async (userId, taskId, taskData) => {
  const taskRef = doc(db, "users", userId, "tasks", taskId);

  return updateDoc(taskRef, {
    ...taskData,
    updatedAt: serverTimestamp(),
  });
};

// Delete task
export const deleteTask = async (userId, taskId) => {
  const taskRef = doc(db, "users", userId, "tasks", taskId);

  return deleteDoc(taskRef);
};
