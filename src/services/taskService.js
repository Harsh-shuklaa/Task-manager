import { db } from "../firebase";
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  where, 
  onSnapshot,
  orderBy,
  serverTimestamp,
  getDoc,
  setDoc,
  writeBatch
} from "firebase/firestore";

const TASKS_COLLECTION = "tasks";

export const taskService = {
  // Subscribe to user's tasks
  subscribeToTasks: (userId, callback, onError) => {
    if (!userId) return () => {};

    // Create a query against the collection.
    // ... (comments)
    
    const q = query(
      collection(db, "users", userId, "tasks"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const tasks = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          dueDate: doc.data().dueDate?.toDate?.() || doc.data().dueDate,
          createdAt: doc.data().createdAt?.toDate?.() || doc.data().createdAt,
        }));
        callback(tasks);
      },
      (error) => {
        console.error("Firestore Error:", error);
        if (onError) onError(error);
      }
    );

    return unsubscribe;
  },

  // Add a new task
  addTask: async (userId, taskData) => {
    if (!userId) throw new Error("User ID required");
    
    return await addDoc(collection(db, "users", userId, "tasks"), {
      ...taskData,
      createdAt: serverTimestamp(),
      completed: false,
      projectId: taskData.projectId || "inbox"
    });
  },

  // Update a task
  updateTask: async (userId, taskId, updates) => {
    if (!userId || !taskId) throw new Error("User ID and Task ID required");
    
    const taskRef = doc(db, "users", userId, "tasks", taskId);
    return await updateDoc(taskRef, updates);
  },

  // Delete a task
  deleteTask: async (userId, taskId) => {
    if (!userId || !taskId) throw new Error("User ID and Task ID required");
    
    const taskRef = doc(db, "users", userId, "tasks", taskId);
    return await deleteDoc(taskRef);
  },

  // Toggle completion status
  toggleTaskCompletion: async (userId, taskId, currentStatus) => {
    const newStatus = !currentStatus;
    await taskService.updateTask(userId, taskId, {
      completed: newStatus,
      completedAt: newStatus ? serverTimestamp() : null
    });
    
    if (newStatus) {
      await taskService.updateUserStats(userId);
    }
  },

  // --- Subtasks ---

  addSubtask: async (userId, taskId, title) => {
    if (!userId || !taskId || !title) throw new Error("Missing required arguments");
    
    const taskRef = doc(db, "users", userId, "tasks", taskId);
    const taskSnap = await getDoc(taskRef);
    
    if (taskSnap.exists()) {
      const currentSubtasks = taskSnap.data().subtasks || [];
      const newSubtask = {
        id: crypto.randomUUID(),
        title,
        completed: false
      };
      
      await updateDoc(taskRef, {
        subtasks: [...currentSubtasks, newSubtask]
      });
      return newSubtask;
    }
  },

  toggleSubtask: async (userId, taskId, subtaskId) => {
    if (!userId || !taskId || !subtaskId) throw new Error("Missing required arguments");
    
    const taskRef = doc(db, "users", userId, "tasks", taskId);
    const taskSnap = await getDoc(taskRef);
    
    if (taskSnap.exists()) {
      const currentSubtasks = taskSnap.data().subtasks || [];
      const updatedSubtasks = currentSubtasks.map(st => 
        st.id === subtaskId ? { ...st, completed: !st.completed } : st
      );
      
      await updateDoc(taskRef, {
        subtasks: updatedSubtasks
      });
    }
  },

  deleteSubtask: async (userId, taskId, subtaskId) => {
    if (!userId || !taskId || !subtaskId) throw new Error("Missing required arguments");
    
    const taskRef = doc(db, "users", userId, "tasks", taskId);
    const taskSnap = await getDoc(taskRef);
    
    if (taskSnap.exists()) {
      const currentSubtasks = taskSnap.data().subtasks || [];
      const updatedSubtasks = currentSubtasks.filter(st => st.id !== subtaskId);
      
      await updateDoc(taskRef, {
        subtasks: updatedSubtasks
      });
    }
  },

  // --- Projects ---

  // Subscribe to user's projects
  subscribeToProjects: (userId, callback, onError) => {
    if (!userId) return () => {};

    const q = query(
      collection(db, "users", userId, "projects"),
      orderBy("createdAt", "asc")
    );

    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const projects = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        callback(projects);
      },
      (error) => {
        console.error("Firestore Project Error:", error);
        if (onError) onError(error);
      }
    );

    return unsubscribe;
  },

  // Add a new project
  addProject: async (userId, projectData) => {
    if (!userId) throw new Error("User ID required");
    
    return await addDoc(collection(db, "users", userId, "projects"), {
      ...projectData,
      createdAt: serverTimestamp()
    });
  },

  // Delete a project
  deleteProject: async (userId, projectId) => {
    if (!userId || !projectId) throw new Error("User ID and Project ID required");
    
    const projectRef = doc(db, "users", userId, "projects", projectId);
    return await deleteDoc(projectRef);
  },

  // --- Stats \u0026 Streaks ---

  async updateUserStats(userId) {
    try {
      const today = new Date().toISOString().split('T')[0];
      const statsRef = doc(db, "users", userId, "stats", "daily");
      const statsSnap = await getDoc(statsRef);

      let currentStreak = 0;
      let lastActiveDate = null;

      if (statsSnap.exists()) {
        const data = statsSnap.data();
        currentStreak = data.streak || 0;
        lastActiveDate = data.lastActiveDate;
      }

      if (lastActiveDate === today) return;

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      if (lastActiveDate === yesterdayStr) {
        currentStreak += 1;
      } else {
        currentStreak = 1;
      }

      await setDoc(statsRef, {
        streak: currentStreak,
        lastActiveDate: today
      }, { merge: true });

    } catch (error) {
      console.error("Error updating stats:", error);
    }
  },

  subscribeToStats(userId, callback) {
    const statsRef = doc(db, "users", userId, "stats", "daily");
    return onSnapshot(statsRef, (doc) => {
      if (doc.exists()) {
        callback(doc.data());
      } else {
        callback({ streak: 0 });
      }
    });
  },

  updateTaskOrder: async (userId, batchUpdates) => {
    try {
      const batch = writeBatch(db);
      batchUpdates.forEach(({ id, order }) => {
        const ref = doc(db, "users", userId, "tasks", id);
        batch.update(ref, { order });
      });
      await batch.commit();
    } catch (error) {
      console.error("Error updating task order:", error);
    }
  }
};
