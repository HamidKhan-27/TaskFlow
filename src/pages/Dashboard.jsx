import {
  Plus,
  CheckCircle2,
  Clock3,
  ListTodo,
  TrendingUp,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-page">
      {/* Welcome Section */}
      <section className="welcome-card">
        <div className="welcome-content">
          <span className="welcome-label">YOUR PRODUCTIVITY SPACE</span>

          <h1>
            Welcome back,
            <span className="welcome-name"> Hamid.</span>
          </h1>

          <p>
            {" "}
            Stay focused on what matters. Your next achievement starts with one
            task.
          </p>

          <button className="create-task-btn">
            <Plus size={18} />
            Create New Task
          </button>
        </div>

        <div className="welcome-decoration">
          <TrendingUp size={76} strokeWidth={1.2} />
        </div>
      </section>

      {/* Statistics */}
      <section className="stats-grid">
        <div className="stat-card stat-mint">
          <div className="stat-icon">
            <ListTodo size={22} />
          </div>
          <span>Total Tasks</span>
          <h2>24</h2>
          <small>All your tasks</small>
        </div>

        <div className="stat-card stat-peach">
          <div className="stat-icon">
            <CheckCircle2 size={22} />
          </div>
          <span>Completed</span>
          <h2>12</h2>
          <small>Tasks finished</small>
        </div>

        <div className="stat-card stat-lavender">
          <div className="stat-icon">
            <Clock3 size={22} />
          </div>
          <span>In Progress</span>
          <h2>08</h2>
          <small>Currently working</small>
        </div>

        <div className="stat-card stat-yellow">
          <div className="stat-icon">
            <CalendarDays size={22} />
          </div>
          <span>Pending</span>
          <h2>04</h2>
          <small>Waiting to start</small>
        </div>
      </section>

      {/* Lower Bento Grid */}
      <section className="dashboard-grid">
        <div className="dashboard-card productivity-card">
          <div className="card-heading">
            <div>
              <h3>Weekly Productivity</h3>
              <p>Your progress this week</p>
            </div>
            <ArrowUpRight size={20} />
          </div>

          <div className="productivity-placeholder">Chart coming soon</div>
        </div>

        <div className="dashboard-card upcoming-card">
          <div className="card-heading">
            <div>
              <h3>Upcoming Deadlines</h3>
              <p>Stay ahead of your schedule</p>
            </div>
            <CalendarDays size={20} />
          </div>

          <div className="empty-state">
            <CalendarDays size={32} />
            <p>No upcoming deadlines yet.</p>
          </div>
        </div>

        <div className="dashboard-card today-card">
          <div className="card-heading">
            <div>
              <h3>Today's Tasks</h3>
              <p>Your daily focus</p>
            </div>
            <ArrowUpRight size={20} />
          </div>

          <div className="empty-state">
            <CheckCircle2 size={32} />
            <p>Your tasks will appear here.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
