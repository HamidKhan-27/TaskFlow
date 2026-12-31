import { useEffect, useMemo, useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock3,
  CheckCircle2,
  Circle,
  ListTodo,
  CalendarCheck,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { subscribeToTasks } from "../services/taskService";

import "./Calender.css";

// ========================================
// DATE HELPERS
// ========================================

const getDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getDateFromKey = (dateKey) => {
  const [year, month, day] = dateKey.split("-").map(Number);

  return new Date(year, month - 1, day);
};

const formatSelectedDate = (dateKey) => {
  return getDateFromKey(dateKey).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

// ========================================
// CALENDAR COMPONENT
// ========================================

function Calender() {
  const { currentUser } = useAuth();

  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const [selectedDate, setSelectedDate] = useState(getDateKey(today));

  const [tasks, setTasks] = useState([]);
  const [tasksLoading, setTasksLoading] = useState(true);
  const [tasksError, setTasksError] = useState("");

  // ========================================
  // FIRESTORE SUBSCRIPTION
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
        console.error("Calendar tasks loading failed:", error);
        setTasksError("Unable to load calendar tasks. Please try again.");
        setTasksLoading(false);
      },
    );

    return unsubscribe;
  }, [currentUser?.uid]);

  // ========================================
  // CALENDAR DAYS
  // ========================================

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    // Monday-first calendar
    const startingDay = (firstDay.getDay() + 6) % 7;

    const totalCells = Math.ceil((startingDay + lastDay.getDate()) / 7) * 7;

    return Array.from({ length: totalCells }, (_, index) => {
      const date = new Date(year, month, index - startingDay + 1);

      return {
        date,
        dateKey: getDateKey(date),
        isCurrentMonth: date.getMonth() === month,
        isToday: getDateKey(date) === getDateKey(today),
      };
    });
  }, [currentMonth]);

  // ========================================
  // TASKS FOR SELECTED DATE
  // ========================================

  const selectedTasks = useMemo(() => {
    return tasks
      .filter((task) => task.date === selectedDate)
      .sort((a, b) => {
        const priorityOrder = {
          High: 1,
          Medium: 2,
          Low: 3,
        };

        return (
          (priorityOrder[a.priority] || 4) - (priorityOrder[b.priority] || 4)
        );
      });
  }, [tasks, selectedDate]);

  // ========================================
  // MONTH TASK SUMMARY
  // ========================================

  const monthTasks = useMemo(() => {
    const monthPrefix = `${currentMonth.getFullYear()}-${String(
      currentMonth.getMonth() + 1,
    ).padStart(2, "0")}`;

    return tasks.filter((task) => task.date?.startsWith(monthPrefix));
  }, [tasks, currentMonth]);

  const completedCount = monthTasks.filter(
    (task) => task.status === "Completed",
  ).length;

  const pendingCount = monthTasks.length - completedCount;

  // ========================================
  // NAVIGATION
  // ========================================

  const goToPreviousMonth = () => {
    setCurrentMonth(
      (previous) =>
        new Date(previous.getFullYear(), previous.getMonth() - 1, 1),
    );
  };

  const goToNextMonth = () => {
    setCurrentMonth(
      (previous) =>
        new Date(previous.getFullYear(), previous.getMonth() + 1, 1),
    );
  };

  const goToToday = () => {
    const now = new Date();

    setCurrentMonth(new Date(now.getFullYear(), now.getMonth(), 1));
    setSelectedDate(getDateKey(now));
  };

  // ========================================
  // TASK STATUS ICON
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
    <div className="calendar-page">
      {/* PAGE HEADING */}

      <section className="calendar-heading">
        <div>
          <span className="calendar-eyebrow">PLAN YOUR TIME</span>

          <h1>
            My Calendar<span>.</span>
          </h1>

          <p>Stay organized and keep track of your upcoming deadlines.</p>
        </div>

        <div className="calendar-heading-icon">
          <CalendarDays size={27} />
        </div>
      </section>

      {/* MONTH OVERVIEW */}

      <section className="calendar-overview">
        <div className="calendar-overview-card calendar-overview-total">
          <div className="calendar-overview-icon">
            <ListTodo size={20} />
          </div>

          <div>
            <span>Monthly tasks</span>
            <h2>{monthTasks.length.toString().padStart(2, "0")}</h2>
          </div>
        </div>

        <div className="calendar-overview-card calendar-overview-pending">
          <div className="calendar-overview-icon">
            <Clock3 size={20} />
          </div>

          <div>
            <span>Remaining</span>
            <h2>{pendingCount.toString().padStart(2, "0")}</h2>
          </div>
        </div>

        <div className="calendar-overview-card calendar-overview-completed">
          <div className="calendar-overview-icon">
            <CalendarCheck size={20} />
          </div>

          <div>
            <span>Completed</span>
            <h2>{completedCount.toString().padStart(2, "0")}</h2>
          </div>
        </div>
      </section>

      {/* CALENDAR CONTENT */}

      <section className="calendar-layout">
        {/* MONTHLY CALENDAR */}

        <div className="calendar-main-card">
          <div className="calendar-month-header">
            <div>
              <span className="calendar-section-label">YOUR SCHEDULE</span>

              <h2>
                {currentMonth.toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </h2>
            </div>

            <div className="calendar-navigation">
              <button
                type="button"
                className="calendar-today-btn"
                onClick={goToToday}
              >
                Today
              </button>

              <button
                type="button"
                className="calendar-nav-btn"
                onClick={goToPreviousMonth}
                aria-label="Previous month"
              >
                <ChevronLeft size={19} />
              </button>

              <button
                type="button"
                className="calendar-nav-btn"
                onClick={goToNextMonth}
                aria-label="Next month"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>

          {/* WEEKDAYS */}

          <div className="calendar-weekdays">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>

          {/* CALENDAR GRID */}

          <div className="calendar-grid">
            {calendarDays.map((day) => {
              const dayTasks = tasks.filter(
                (task) => task.date === day.dateKey,
              );

              const isSelected = selectedDate === day.dateKey;

              return (
                <button
                  type="button"
                  key={day.dateKey}
                  className={`calendar-day ${
                    !day.isCurrentMonth ? "outside-month" : ""
                  } ${day.isToday ? "today" : ""} ${
                    isSelected ? "selected" : ""
                  }`}
                  onClick={() => setSelectedDate(day.dateKey)}
                  aria-label={`${day.dateKey}, ${dayTasks.length} tasks`}
                  aria-pressed={isSelected}
                >
                  <span className="calendar-day-number">
                    {day.date.getDate()}
                  </span>

                  {dayTasks.length > 0 && (
                    <div className="calendar-day-indicators">
                      {dayTasks.slice(0, 3).map((task) => (
                        <span
                          key={task.id}
                          className={`calendar-task-dot priority-dot-${(
                            task.priority || "Medium"
                          ).toLowerCase()}`}
                        />
                      ))}

                      {dayTasks.length > 3 && (
                        <span className="calendar-more-count">
                          +{dayTasks.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* CALENDAR LEGEND */}

          <div className="calendar-legend">
            <span>
              <i className="legend-dot legend-high" />
              High priority
            </span>

            <span>
              <i className="legend-dot legend-medium" />
              Medium priority
            </span>

            <span>
              <i className="legend-dot legend-low" />
              Low priority
            </span>
          </div>
        </div>

        {/* SELECTED DATE TASKS */}

        <aside className="calendar-details-card">
          <div className="calendar-details-header">
            <div>
              <span className="calendar-section-label">DAILY OVERVIEW</span>
              <h2>Selected day</h2>
            </div>

            <div className="calendar-details-icon">
              <CalendarDays size={21} />
            </div>
          </div>

          <div className="calendar-selected-date">
            <span>{formatSelectedDate(selectedDate)}</span>
            <h3>{selectedTasks.length.toString().padStart(2, "0")}</h3>
            <p>
              {selectedTasks.length === 1
                ? "Task scheduled"
                : "Tasks scheduled"}
            </p>
          </div>

          <div className="calendar-details-divider" />

          <div className="calendar-day-tasks">
            <div className="calendar-day-tasks-heading">
              <h3>Tasks for this day</h3>
              <span>{selectedTasks.length}</span>
            </div>

            {tasksLoading ? (
              <div className="calendar-empty">
                <Clock3 size={23} />
                <p>Loading your tasks...</p>
              </div>
            ) : tasksError ? (
              <div className="calendar-empty">
                <p>{tasksError}</p>
              </div>
            ) : selectedTasks.length > 0 ? (
              <div className="calendar-task-list">
                {selectedTasks.map((task) => (
                  <article className="calendar-task-item" key={task.id}>
                    <div
                      className={`calendar-task-status ${(task.status || "Todo")
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {getStatusIcon(task.status)}
                    </div>

                    <div className="calendar-task-info">
                      <h4>{task.title}</h4>

                      <span>{task.category || "General"}</span>

                      <div className="calendar-task-badges">
                        <span
                          className={`calendar-priority priority-${(
                            task.priority || "Medium"
                          ).toLowerCase()}`}
                        >
                          {task.priority || "Medium"}
                        </span>

                        <span
                          className={`calendar-status status-${(
                            task.status || "Todo"
                          )
                            .toLowerCase()
                            .replace(" ", "-")}`}
                        >
                          {task.status || "Todo"}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="calendar-empty">
                <div className="calendar-empty-icon">
                  <CalendarDays size={24} />
                </div>

                <h4>No tasks scheduled</h4>

                <p>There are no tasks assigned to this date.</p>
              </div>
            )}
          </div>
        </aside>
      </section>
    </div>
  );
}

export default Calender;
