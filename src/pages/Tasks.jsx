import { useEffect, useMemo, useState } from "react";

import {
  Plus,
  Search,
  CalendarDays,
  MoreHorizontal,
  CheckCircle2,
  Circle,
  Clock3,
  ListTodo,
  X,
  Pencil,
  Trash2,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import {
  subscribeToTasks,
  addTask,
  updateTask,
  deleteTask,
} from "../services/taskService";

import "./Tasks.css";

const filters = ["All Tasks", "Todo", "In Progress", "Completed"];

const emptyForm = {
  title: "",
  description: "",
  category: "Personal",
  priority: "Medium",
  status: "Todo",
  date: "",
};

function formatDate(date) {
  if (!date) return "No due date";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const selectedDate = new Date(`${date}T00:00:00`);

  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  if (selectedDate.getTime() === today.getTime()) {
    return "Today";
  }

  if (selectedDate.getTime() === tomorrow.getTime()) {
    return "Tomorrow";
  }

  return selectedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
  });
}

function Tasks() {
  const { currentUser } = useAuth();

  // Task states
  const [tasks, setTasks] = useState([]);
  const [tasksLoading, setTasksLoading] = useState(true);
  const [tasksError, setTasksError] = useState("");

  // Filter and search states
  const [activeFilter, setActiveFilter] = useState("All Tasks");
  const [search, setSearch] = useState("");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [editingTaskId, setEditingTaskId] = useState(null);

  // Action menu state
  const [openMenuId, setOpenMenuId] = useState(null);

  // Saving state
  const [isSaving, setIsSaving] = useState(false);

  // ========================================
  // FIRESTORE REAL-TIME TASK SUBSCRIPTION
  // ========================================

  useEffect(() => {
    if (!currentUser?.uid) return;

    setTasksLoading(true);
    setTasksError("");
    setTasks([]);

    const unsubscribe = subscribeToTasks(
      currentUser.uid,
      (fetchedTasks) => {
        setTasks(fetchedTasks);
        setTasksLoading(false);
      },
      (error) => {
        console.error("Tasks loading failed:", error);

        setTasksError("Unable to load tasks. Please try again.");

        setTasksLoading(false);
      },
    );

    return unsubscribe;
  }, [currentUser?.uid]);

  // ========================================
  // FILTERED TASKS
  // ========================================

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesStatus =
        activeFilter === "All Tasks" || task.status === activeFilter;

      const searchTerm = search.toLowerCase();

      const matchesSearch =
        (task.title || "").toLowerCase().includes(searchTerm) ||
        (task.description || "").toLowerCase().includes(searchTerm);

      return matchesStatus && matchesSearch;
    });
  }, [tasks, activeFilter, search]);

  // ========================================
  // FORM HANDLER
  // ========================================

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ========================================
  // ADD / EDIT TASK
  // ========================================

  const handleSubmitTask = async (event) => {
    event.preventDefault();

    if (isSaving || !currentUser?.uid) return;

    setIsSaving(true);

    try {
      if (editingTaskId !== null) {
        await updateTask(currentUser.uid, editingTaskId, formData);
      } else {
        await addTask(currentUser.uid, formData);
      }

      setFormData(emptyForm);
      setEditingTaskId(null);
      setIsModalOpen(false);

      setActiveFilter("All Tasks");
      setSearch("");
    } catch (error) {
      console.error("Task saving failed:", error);

      window.alert("Unable to save task. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  // ========================================
  // EDIT TASK
  // ========================================

  const handleEditTask = (task) => {
    setFormData({
      title: task.title || "",
      description: task.description || "",
      category: task.category || "Personal",
      priority: task.priority || "Medium",
      status: task.status || "Todo",
      date: task.date || "",
    });

    setEditingTaskId(task.id);
    setIsModalOpen(true);
    setOpenMenuId(null);
  };

  // ========================================
  // DELETE TASK
  // ========================================

  const handleDeleteTask = async (taskId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?",
    );

    if (!confirmed || !currentUser?.uid) return;

    try {
      await deleteTask(currentUser.uid, taskId);
      setOpenMenuId(null);
    } catch (error) {
      console.error("Task deletion failed:", error);

      window.alert("Unable to delete task. Please try again.");
    }
  };

  // ========================================
  // CLOSE MODAL
  // ========================================

  const closeModal = () => {
    if (isSaving) return;

    setIsModalOpen(false);
    setFormData(emptyForm);
    setEditingTaskId(null);
  };

  // ========================================
  // STATUS ICON
  // ========================================

  const getStatusIcon = (status) => {
    if (status === "Completed") {
      return <CheckCircle2 size={17} />;
    }

    if (status === "In Progress") {
      return <Clock3 size={17} />;
    }

    return <Circle size={17} />;
  };

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="tasks-page">
      {/* PAGE HEADING */}

      <section className="tasks-heading">
        <div>
          <span className="tasks-eyebrow">YOUR WORKSPACE</span>

          <h1>
            My Tasks<span>.</span>
          </h1>

          <p>Organize your priorities and keep moving forward.</p>
        </div>

        <div className="tasks-heading-icon">
          <ListTodo size={27} />
        </div>
      </section>

      {/* TASK OVERVIEW */}

      <section className="tasks-overview">
        <div className="task-overview-card overview-total">
          <div className="overview-icon">
            <ListTodo size={20} />
          </div>

          <div>
            <span>Total tasks</span>

            <h2>{tasks.length.toString().padStart(2, "0")}</h2>
          </div>
        </div>

        <div className="task-overview-card overview-progress">
          <div className="overview-icon">
            <Clock3 size={20} />
          </div>

          <div>
            <span>In progress</span>

            <h2>
              {tasks
                .filter((task) => task.status === "In Progress")
                .length.toString()
                .padStart(2, "0")}
            </h2>
          </div>
        </div>

        <div className="task-overview-card overview-done">
          <div className="overview-icon">
            <CheckCircle2 size={20} />
          </div>

          <div>
            <span>Completed</span>

            <h2>
              {tasks
                .filter((task) => task.status === "Completed")
                .length.toString()
                .padStart(2, "0")}
            </h2>
          </div>
        </div>
      </section>

      {/* TASK BOARD */}

      <section className="tasks-board">
        <div className="tasks-board-header">
          <div>
            <h2>All tasks</h2>
            <p>Manage and track your daily work.</p>
          </div>

          <div className="tasks-header-actions">
            <span className="tasks-count">{filteredTasks.length} tasks</span>

            <button
              className="add-task-btn"
              onClick={() => setIsModalOpen(true)}
              disabled={tasksLoading}
            >
              <Plus size={17} />
              Add Task
            </button>
          </div>
        </div>

        {/* SEARCH AND FILTERS */}

        <div className="tasks-toolbar">
          <div className="tasks-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="tasks-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                className={`task-filter ${
                  activeFilter === filter ? "active" : ""
                }`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* TASK LIST */}

        <div className="tasks-list">
          {tasksLoading ? (
            <div className="tasks-empty">
              <Clock3 size={25} />
              <h3>Loading tasks...</h3>
              <p>Your workspace is being prepared.</p>
            </div>
          ) : tasksError ? (
            <div className="tasks-empty">
              <h3>Unable to load tasks</h3>
              <p>{tasksError}</p>
            </div>
          ) : filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <article className="task-item" key={task.id}>
                {/* STATUS ICON */}

                <div
                  className={`task-status-icon ${(task.status || "Todo")
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {getStatusIcon(task.status)}
                </div>

                {/* TASK DETAILS */}

                <div className="task-main">
                  <div className="task-title-row">
                    <h3>{task.title}</h3>

                    <span
                      className={`task-priority priority-${(
                        task.priority || "Medium"
                      ).toLowerCase()}`}
                    >
                      <span />
                      {task.priority}
                    </span>
                  </div>

                  <p className="task-description">{task.description}</p>

                  <div className="task-meta">
                    <span className="task-category">{task.category}</span>

                    <span className="task-due-date">
                      <CalendarDays size={14} />
                      {formatDate(task.date)}
                    </span>
                  </div>
                </div>

                {/* STATUS BADGE */}

                <div
                  className={`task-status status-${(task.status || "Todo")
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {task.status}
                </div>

                {/* ACTION MENU */}

                <div className="task-actions">
                  <button
                    className="task-more"
                    aria-label={`More options for ${task.title}`}
                    aria-expanded={openMenuId === task.id}
                    onClick={() =>
                      setOpenMenuId(openMenuId === task.id ? null : task.id)
                    }
                  >
                    <MoreHorizontal size={20} />
                  </button>

                  {openMenuId === task.id && (
                    <div className="task-action-menu">
                      <button onClick={() => handleEditTask(task)}>
                        <Pencil size={15} />
                        Edit task
                      </button>

                      <button
                        className="delete-task-option"
                        onClick={() => handleDeleteTask(task.id)}
                      >
                        <Trash2 size={15} />
                        Delete task
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))
          ) : (
            <div className="tasks-empty">
              <div>
                <Search size={25} />
              </div>

              <h3>No tasks found</h3>

              <p>
                {tasks.length === 0
                  ? "Create your first task to get started."
                  : "Try another search or select a different status."}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CREATE / EDIT MODAL */}

      {isModalOpen && (
        <div className="task-modal-overlay" onClick={closeModal}>
          <div
            className="task-modal"
            onClick={(event) => event.stopPropagation()}
          >
            {/* MODAL HEADER */}

            <div className="task-modal-header">
              <div>
                <span className="tasks-eyebrow">TASK MANAGEMENT</span>

                <h2>
                  {editingTaskId !== null ? "Edit Task" : "Create New Task"}
                </h2>

                <p>
                  {editingTaskId !== null
                    ? "Update your task information."
                    : "Add a new task to your workspace."}
                </p>
              </div>

              <button
                type="button"
                className="task-modal-close"
                onClick={closeModal}
                aria-label="Close modal"
                disabled={isSaving}
              >
                <X size={20} />
              </button>
            </div>

            {/* TASK FORM */}

            <form onSubmit={handleSubmitTask} className="task-form">
              <div className="task-form-group">
                <label htmlFor="task-title">Task title *</label>

                <input
                  id="task-title"
                  name="title"
                  type="text"
                  placeholder="What needs to be done?"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  maxLength={80}
                />
              </div>

              <div className="task-form-group">
                <label htmlFor="task-description">Description</label>

                <textarea
                  id="task-description"
                  name="description"
                  placeholder="Add some details about this task..."
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  maxLength={300}
                />
              </div>

              {/* CATEGORY AND PRIORITY */}

              <div className="task-form-row">
                <div className="task-form-group">
                  <label htmlFor="task-category">Category</label>

                  <select
                    id="task-category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                  >
                    <option>Personal</option>
                    <option>Development</option>
                    <option>Learning</option>
                    <option>Design</option>
                    <option>Work</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="task-form-group">
                  <label htmlFor="task-priority">Priority</label>

                  <select
                    id="task-priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleInputChange}
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
              </div>

              {/* STATUS AND DUE DATE */}

              <div className="task-form-row">
                <div className="task-form-group">
                  <label htmlFor="task-status">Status</label>

                  <select
                    id="task-status"
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                  >
                    <option>Todo</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </div>

                <div className="task-form-group">
                  <label htmlFor="task-date">Due date</label>

                  <input
                    id="task-date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* FORM ACTIONS */}

              <div className="task-form-actions">
                <button
                  type="button"
                  className="task-cancel-btn"
                  onClick={closeModal}
                  disabled={isSaving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="task-submit-btn"
                  disabled={isSaving}
                >
                  {editingTaskId !== null ? (
                    <Pencil size={17} />
                  ) : (
                    <Plus size={17} />
                  )}

                  {isSaving
                    ? "Saving..."
                    : editingTaskId !== null
                      ? "Save Changes"
                      : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Tasks;
