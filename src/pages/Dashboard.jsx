import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  CheckCircle2,
  Clock3,
  ListTodo,
  TrendingUp,
  CalendarDays,
  ArrowUpRight,
  ArrowRight,
  Circle,
  Target,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { subscribeToTasks } from "../services/taskService";
import "./Dashboard.css";

const getLocalDate = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatDate = (dateString) => {
  if (!dateString) return "No due date";
  const date = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "Invalid date";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

const getStatusClass = (status) => {
  return (status || "Todo").toLowerCase().replace(/\s+/g, "-");
};

function Dashboard() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const today = getLocalDate();

  // Subscribe to real-time task updates
  useEffect(() => {
    if (!currentUser?.uid) return;

    let isActive = true;

    const unsubscribe = subscribeToTasks(
      currentUser.uid,
      (updatedTasks) => {
        if (!isActive) return;

        setTasks(updatedTasks);
        setLoading(false);
        setError("");
      },
      (err) => {
        if (!isActive) return;

        console.error("Dashboard task error:", err);
        setError("Unable to load your tasks. Please try again.");
        setLoading(false);
      },
    );

    return () => {
      isActive = false;
      unsubscribe();
    };
  }, [currentUser?.uid]);

  // Calculate dashboard statistics
  const statistics = useMemo(() => {
    const total = tasks.length;

    const completed = tasks.filter(
      (task) => task.status === "Completed",
    ).length;

    const inProgress = tasks.filter(
      (task) => task.status === "In Progress",
    ).length;

    const pending = tasks.filter((task) => task.status === "Todo").length;
    return {
      total,
      completed,
      inProgress,
      pending,
      completionRate: total ? Math.round((completed / total) * 100) : 0,
    };
  }, [tasks]);

  // Upcoming deadlines
  const upcomingTasks = useMemo(() => {
    return tasks
      .filter(
        (task) =>
          task.date && task.date >= today && task.status !== "Completed",
      )
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 5);
  }, [tasks, today]);

  // Today's tasks
  const todayTasks = useMemo(() => {
    return tasks.filter((task) => task.date === today).slice(0, 5);
  }, [tasks, today]);

  // Overdue tasks
  const overdueCount = useMemo(() => {
    return tasks.filter(
      (task) => task.date && task.date < today && task.status !== "Completed",
    ).length;
  }, [tasks, today]);

  // User's first name
  const firstName =
    currentUser?.displayName?.trim().split(" ")[0] ||
    currentUser?.email?.split("@")[0] ||
    "there";

  // Statistics card configuration
  const statCards = [
    {
      title: "Total Tasks",
      value: statistics.total,
      description: "All your tasks",
      icon: ListTodo,
      className: "stat-mint",
    },
    {
      title: "Completed",
      value: statistics.completed,
      description: "Successfully finished",
      icon: CheckCircle2,
      className: "stat-peach",
    },
    {
      title: "In Progress",
      value: statistics.inProgress,
      description: "Currently working on",
      icon: Clock3,
      className: "stat-lavender",
    },
    {
      title: "To Do",
      value: statistics.pending,
      description: "Waiting to get started",
      icon: Target,
      className: "stat-yellow",
    },
  ];

  // Loading state
  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-loading">
          <div className="loading-spinner" />
          <p>Preparing your productivity space...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      {/* Welcome Hero */}
      <section className="welcome-card">
        <div className="welcome-content">
          <span className="welcome-label">
            <span className="welcome-label-dot" />
            YOUR PRODUCTIVITY SPACE
          </span>
          <h1>
            Welcome back,
            <span className="welcome-name"> {firstName}.</span>
          </h1>
          <p>
            Every small step counts. Stay focused, manage your priorities and
            make today productive.
          </p>
          <button
            className="create-task-btn"
            onClick={() => navigate("/tasks")}
          >
            <Plus size={18} />
            Manage Your Tasks
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="welcome-decoration">
          <div className="welcome-decoration-circle">
            <TrendingUp size={58} strokeWidth={1.5} />
          </div>

          <Sparkles className="welcome-sparkle sparkle-one" size={24} />
          <Sparkles className="welcome-sparkle sparkle-two" size={17} />
        </div>

        <div className="welcome-bottom-note">
          <span>YOUR DAILY REMINDER</span>
          <strong>Progress over perfection.</strong>
        </div>
      </section>

      {/* Statistics */}
      <section className="stats-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">YOUR OVERVIEW</span>
            <h2>At a glance</h2>
          </div>

          <span className="live-indicator">
            <span />
            Live updates
          </span>
        </div>

        <div className="stats-grid">
          {statCards.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className={`stat-card ${stat.className}`} key={stat.title}>
                <div className="stat-card-top">
                  <div className="stat-icon">
                    <Icon size={21} strokeWidth={2} />
                  </div>

                  <ArrowUpRight size={18} className="stat-arrow" />
                </div>

                <span className="stat-title">{stat.title}</span>
                <h2>{stat.value}</h2>
                <small>{stat.description}</small>
              </div>
            );
          })}
        </div>
      </section>

      {/* Error Message */}
      {error && (
        <div className="dashboard-error">
          <AlertCircle size={19} />
          {error}
        </div>
      )}

      {/* Dashboard Bento Grid */}
      <section className="dashboard-grid">
        {/* Productivity Overview */}
        <div className="dashboard-card productivity-card">
          <div className="card-heading">
            <div>
              <span className="section-eyebrow">YOUR PERFORMANCE</span>
              <h3>Productivity overview</h3>
              <p>How much of your task list is complete?</p>
            </div>

            <div className="card-heading-icon">
              <TrendingUp size={20} />
            </div>
          </div>

          <div className="productivity-content">
            <div
              className="progress-ring"
              style={{
                "--progress": `${statistics.completionRate}%`,
              }}
            >
              <div className="progress-ring-inner">
                <strong>{statistics.completionRate}%</strong>
                <span>Completed</span>
              </div>
            </div>

            <div className="productivity-details">
              <h4>
                {statistics.completionRate === 100 && statistics.total > 0
                  ? "Amazing work!"
                  : statistics.completionRate >= 50
                    ? "You're doing great!"
                    : "Every task counts!"}
              </h4>

              <p>
                {statistics.completed} out of {statistics.total} tasks
                completed.
              </p>

              <div className="productivity-bar">
                <span
                  style={{
                    width: `${statistics.completionRate}%`,
                  }}
                />
              </div>

              <div className="productivity-legend">
                <span>
                  <i className="legend-completed" />
                  Completed ({statistics.completed})
                </span>

                <span>
                  <i className="legend-remaining" />
                  Remaining ({statistics.total - statistics.completed})
                </span>
              </div>
            </div>
          </div>

          {overdueCount > 0 && (
            <div className="overdue-notice">
              <AlertCircle size={16} />
              {overdueCount} overdue {overdueCount === 1 ? "task" : "tasks"}{" "}
              need attention.
            </div>
          )}
        </div>

        {/* Upcoming Deadlines */}
        <div className="dashboard-card upcoming-card">
          <div className="card-heading">
            <div>
              <span className="section-eyebrow">STAY PREPARED</span>
              <h3>Upcoming deadlines</h3>
              <p>Your next important tasks</p>
            </div>

            <div className="card-heading-icon icon-peach">
              <CalendarDays size={20} />
            </div>
          </div>

          {upcomingTasks.length > 0 ? (
            <div className="deadline-list">
              {upcomingTasks.map((task) => {
                const [month, day] = formatDate(task.date).split(" ");

                return (
                  <div className="deadline-item" key={task.id}>
                    <div className="deadline-date">
                      <span>{month}</span>
                      <strong>{day}</strong>
                    </div>

                    <div className="deadline-info">
                      <h4>{task.title}</h4>

                      <span
                        className={`task-status status-${getStatusClass(
                          task.status,
                        )}`}
                      >
                        {task.status || "Todo"}
                      </span>
                    </div>

                    <span
                      className={`priority-dot priority-${(
                        task.priority || "low"
                      ).toLowerCase()}`}
                      title={`${task.priority || "Low"} priority`}
                    />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">
                <CalendarDays size={27} />
              </div>

              <h4>All clear ahead!</h4>
              <p>No upcoming deadlines. Enjoy your breathing room.</p>
            </div>
          )}

          <button
            className="card-footer-link"
            onClick={() => navigate("/tasks")}
          >
            View all tasks <ArrowRight size={16} />
          </button>
        </div>

        {/* Today's Tasks */}
        <div className="dashboard-card today-card">
          <div className="card-heading">
            <div>
              <span className="section-eyebrow">MAKE TODAY COUNT</span>
              <h3>Today's tasks</h3>
              <p>Your focus for today</p>
            </div>

            <div className="card-heading-icon icon-mint">
              <CheckCircle2 size={20} />
            </div>
          </div>

          {todayTasks.length > 0 ? (
            <div className="today-task-list">
              {todayTasks.map((task) => (
                <div className="today-task-item" key={task.id}>
                  <div
                    className={`today-task-check ${
                      task.status === "Completed" ? "is-completed" : ""
                    }`}
                  >
                    {task.status === "Completed" ? (
                      <CheckCircle2 size={19} />
                    ) : (
                      <Circle size={19} />
                    )}
                  </div>

                  <div className="today-task-info">
                    <h4
                      className={task.status === "Completed" ? "task-done" : ""}
                    >
                      {task.title}
                    </h4>

                    <span>{task.priority || "Low"} priority</span>
                  </div>

                  <span
                    className={`task-status status-${getStatusClass(
                      task.status,
                    )}`}
                  >
                    {task.status || "Todo"}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state today-empty">
              <div className="empty-state-icon">
                <Target size={27} />
              </div>

              <h4>No tasks scheduled for today</h4>
              <p>Add a due date to a task to see it here.</p>
            </div>
          )}

          <button
            className="card-footer-link"
            onClick={() => navigate("/tasks")}
          >
            Open task manager <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
