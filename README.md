# Financial Analytics Dashboard

A **financial analytics dashboard** built with **React** and **Vite**.  
It visualizes customer spending data with **interactive charts** and analytics components.  
The application can be run **locally for development** or **inside a Docker container** for production.

---

## 🛠 Tech Stack

- **Frontend:** React  
- **Bundler:** Vite  
- **Containerization:** Docker  
- **Language:** JavaScript  

---

## 📂 Project Structure
FAD/
│
├── src/
│ ├── components/
│ ├── App.jsx
│ └── main.jsx
│
├── public/
├── Dockerfile
├── package.json
└── README.md

---

## 🚀 Running Locally (Development)

### 1️⃣ Install Dependencies

```bash
npm install
npm run dev

```
Open your browser at:
```
http://localhost:5173/
```

## 📊 Features
- Displays customer spending data
- Category-wise expense breakdown
- Weekly trend visualization
- Interactive UI components

---


## 🎯 Learning Objectives
- Practice building React components
- Understand project structure
- Learn Docker containerization
- Deploy frontend applications using Docker


```markdown
## 🐳 Running with Docker
Prove of Docker
FAD/Screenshot 2026-02-21 195155.png
### 1️⃣ Build Docker Image
```bash
docker build -t financial-dashboard .
## 🐳 Run with Docker

### Build image
docker build -t financial-dashboard .

### Run container
docker run -p 3000:80 financial-dashboard

Open in browser: http://localhost:3000

