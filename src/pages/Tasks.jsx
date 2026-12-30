import { useMemo, useState } from "react";

import {
  Plus,
  Search,
  CalendarDays,
  MoreHorizontal,
  CheckCircle2,
  Circle,
  Clock3,
  ListTodo,
  ArrowUpRight,
} from "lucide-react";

import "./Tasks.css";

const initialTasks = [
  {
    id: 1,
    title: "Complete React Dashboard UI",
    description: "Finish dashboard components and refine responsive layouts.",
    category: "Development",
    priority: "High",
    status: "In Progress",
    date: "Today",
  },
  {
    id: 2,
    title: "Review JavaScript concepts",
    description: "Revise closures, promises and asynchronous JavaScript.",
    category: "Learning",
    priority: "Medium",
    status: "Todo",
    date: "Tomorrow",
  },
  {
    id: 3,
    title: "Update portfolio projects",
    description: "Add project descriptions and improve the presentation.",
    category: "Personal",
    priority: "High",
    status: "Todo",
    date: "Jan 02",
  },
  {
    id: 4,
    title: "Design authentication screens",
    description: "Create login and registration page layouts.",
    category: "Design",
    priority: "Low",
    status: "Completed",
    date: "Dec 27",
  },
  {
    id: 5,
    title: "Explore Firebase Firestore",
    description: "Understand collections, documents and security rules.",
    category: "Development",
    priority: "Medium",
    status: "In Progress",
    date: "Jan 04",
  },
];

const filters = ["All Tasks", "Todo", "In Progress", "Completed"];

function Tasks() {
  const [activeFilter, setActiveFilter] = useState("All Tasks");
  const [search, setSearch] = useState("");

  const filteredTasks = useMemo(() => {
    return initialTasks.filter((task) => {
      const matchesStatus =
        activeFilter === "All Tasks" || task.status === activeFilter;

      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase());

      return matchesStatus && matchesSearch;
    });
  }, [activeFilter, search]);

  const getStatusIcon = (status) => {
    if (status === "Completed") return <CheckCircle2 size={17} />;
    if (status === "In Progress") return <Clock3 size={17} />;
    return <Circle size={17} />;
  };

  return (
    <div className="tasks-page">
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

      <section className="tasks-overview">
        <div className="task-overview-card overview-total">
          <div className="overview-icon">
            <ListTodo size={20} />
          </div>
          <div>
            <span>Total tasks</span>
            <h2>{initialTasks.length.toString().padStart(2, "0")}</h2>
          </div>
        </div>

        <div className="task-overview-card overview-progress">
          <div className="overview-icon">
            <Clock3 size={20} />
          </div>
          <div>
            <span>In progress</span>
            <h2>
              {initialTasks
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
              {initialTasks
                .filter((task) => task.status === "Completed")
                .length.toString()
                .padStart(2, "0")}
            </h2>
          </div>
        </div>
      </section>

      <section className="tasks-board">
        <div className="tasks-board-header">
          <div>
            <h2>All tasks</h2>
            <p>Manage and track your daily work.</p>
          </div>

          <span className="tasks-count">{filteredTasks.length} tasks</span>
        </div>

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
                className={`task-filter ${activeFilter === filter ? "active" : ""}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="tasks-list">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <article className="task-item" key={task.id}>
                <div
                  className={`task-status-icon ${task.status.toLowerCase().replace(" ", "-")}`}
                >
                  {getStatusIcon(task.status)}
                </div>

                <div className="task-main">
                  <div className="task-title-row">
                    <h3>{task.title}</h3>
                    <span
                      className={`task-priority priority-${task.priority.toLowerCase()}`}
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
                      {task.date}
                    </span>
                  </div>
                </div>

                <div
                  className={`task-status status-${task.status.toLowerCase().replace(" ", "-")}`}
                >
                  {task.status}
                </div>

                <button
                  className="task-more"
                  aria-label={`More options for ${task.title}`}
                >
                  <MoreHorizontal size={20} />
                </button>
              </article>
            ))
          ) : (
            <div className="tasks-empty">
              <div>
                <Search size={25} />
              </div>
              <h3>No tasks found</h3>
              <p>Try another search or select a different status.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Tasks;
