# TaskFlow — Personal Task Management App

A modern, responsive task management application built with React and Firebase. TaskFlow helps users organize daily tasks, manage priorities, track progress, and stay productive through a clean Claymorphism-inspired interface.

## ✨ Features

- **Authentication** — Secure user registration and login with Firebase Authentication.
- **Dashboard** — Overview of tasks, productivity, and upcoming deadlines.
- **Task Management** — Create, edit, delete, and manage personal tasks.
- **Task Priorities** — Low, Medium, and High priority levels.
- **Task Status** — Todo, In Progress, and Completed.
- **Search & Filtering** — Search tasks and filter them by status.
- **Calendar** — View tasks and their due dates.
- **Profile Settings** — Update username and profile picture.
- **Cloudinary Upload** — Upload and manage profile images.
- **Dark Mode** — Switch between Light and Dark themes with saved preferences.
- **Responsive Design** — Optimized for desktop, tablet, and mobile devices.
- **Real-time Updates** — Firebase Firestore keeps task data synchronized.

## 🛠️ Tech Stack

| Technology              | Purpose                       |
| ----------------------- | ----------------------------- |
| React                   | Frontend                      |
| Vite                    | Development and build tool    |
| React Router DOM        | Routing                       |
| Firebase Authentication | User authentication           |
| Cloud Firestore         | Database                      |
| Cloudinary              | Profile image uploads         |
| Lucide React            | Icons                         |
| CSS                     | Styling and responsive design |
| Git & GitHub            | Version control               |
| Vercel                  | Deployment                    |

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/HamidKhan-27/TaskFlow.git
```

### 2. Navigate to the project

```bash
cd TaskFlow
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id

VITE_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_cloudinary_upload_preset
```

Replace the placeholder values with your own Firebase and Cloudinary configuration.

### 5. Start development server

```bash
npm run dev
```

### 6. Build for production

```bash
npm run build
```

### 7. Run ESLint

```bash
npm run lint
```

## 🌐 Live Demo

[TaskFlow — Live Application](https://task-flow-hamid.vercel.app/)

## 📸 Screenshots

### Dashboard

**Light Mode**

![Dashboard Light](./screenshots/Dashboard_light.jpeg)

**Dark Mode**

![Dashboard Dark](./screenshots/Dashboard_dark.jpeg)

### Tasks

**Light Mode**

![Tasks Light](./screenshots/Tasks_light.jpeg)

**Dark Mode**

![Tasks Dark](./screenshots/Tasks_dark.jpeg)

### Calendar

**Light Mode**

![Calendar Light](./screenshots/Calender_light.jpeg)

**Dark Mode**

![Calendar Dark](./screenshots/Calender_dark.jpeg)

### Settings

**Light Mode**

![Settings Light](./screenshots/Settings_light.jpeg)

**Dark Mode**

![Settings Dark](./screenshots/Settings_dark.jpeg)

## 🔐 Environment & Security

- Keep `.env` out of version control.
- Never expose private API secrets.
- Configure Firebase Authentication authorized domains.
- Use your own Firebase and Cloudinary credentials.

## 👨‍💻 Author

**Hamid Khan**

- GitHub: [@HamidKhan-27](https://github.com/HamidKhan-27)

## 📄 License

This project is created for learning and portfolio purposes.
