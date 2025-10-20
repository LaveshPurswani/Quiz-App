# 🎯 Quiz App

An interactive and responsive **Quiz Application** built using **React + Tailwind CSS**, designed to test users’ general knowledge through randomized quiz questions.\
This project demonstrates dynamic state management, conditional rendering, component-driven architecture, and clean UI design practices.

---

## 🧠 Project Overview

The Quiz App presents a series of random questions, tracks user selections, calculates the score at the end, and displays the results — all with smooth transitions and an engaging design.

It’s a beginner-to-intermediate React project focused on:

- Component reusability
- State synchronization
- Controlled inputs (radio buttons)
- Dynamic rendering
- UI styling with Tailwind CSS

---

## 🧩 Features

✅ **Randomized Questions** — Each quiz session presents a different set of 5 questions from the dataset.\
✅ **Interactive UI** — Clean layout, hover animations, progress bar, and gradient design.\
✅ **Answer Tracking** — Remembers user selections per question.\
✅ **Dynamic Score Calculation** — Real-time score calculation on submit.\
✅ **Navigation System** — Previous/Next buttons to move between questions.\
✅ **Responsive Design** — Fully mobile-friendly using Tailwind CSS utilities.\
✅ **Gradient Progress Bar** — Indicates quiz completion visually.\
✅ **Custom Styled Radio Buttons** — Boxy, rounded, and animated selection UI.

---

## 🔧 Technologies Used

| Category        | Technology        |
| --------------- | ----------------- |
| Frontend        | React.js          |
| Styling         | Tailwind CSS      |
| Build Tool      | Vite              |
| Language        | JavaScript (ES6+) |
| Version Control | Git & GitHub      |

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/LaveshPurswani/Quiz-App.git
cd quiz-app
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run the app locally

```bash
npm run dev
```

### 4️⃣ View it in your browser

Vite will show a local development URL like:

```
http://localhost:5173/
```

🔗 **Access on mobile:**\
If your phone is connected to the same Wi-Fi, run:

```bash
npm run dev -- --host
```

Then open the IP address shown in terminal (e.g. `http://192.168.x.x:5173`) on your phone browser.

---

## 📂 Project Structure

```
src/
 ┣ components/
 ┃ ┗ QuizBox.jsx       # Main component containing quiz logic and UI
 ┣ data/
 ┃ ┗ quizData.js       # Static quiz dataset (10 questions)
 ┣ App.jsx             # Root component
 ┣ main.jsx            # Entry point
 ┗ index.css           # Tailwind setup and custom styles
```

---

## 🥮 Core Concepts Demonstrated

| Concept                   | Description                                                             |
| ------------------------- | ----------------------------------------------------------------------- |
| **State Management**      | Managing question index, score, and user answers using `useState`       |
| **Side Effects**          | `useEffect` for initializing random question order and syncing logic    |
| **Conditional Rendering** | Displaying components dynamically (Next/Prev buttons, question loading) |
| **Controlled Components** | Radio inputs synced with React state                                    |
| **Dynamic Styling**       | Tailwind classes with state-based logic (`checked` state highlighting)  |
| **Randomization**         | Generating unique question sets per session                             |
| **Modular Structure**     | Separation of data, components, and logic for scalability               |

---

## 🤉 Learning Outcomes

While building this project, the following concepts were learned and practiced:

- How to generate and manage **randomized quiz data**
- Proper use of **React state hooks (**`**, **`**)**
- Ensuring reactivity and avoiding stale states
- Implementing **conditional rendering** patterns
- Understanding how **checked state** controls form inputs
- Clean UI layout using **Tailwind utility classes**
- Debugging and refining **state dependencies** to avoid render issues
- Handling **controlled input components** and consistent UI updates

---

## 🌱 Future Improvements

🚧 Fetch quiz questions dynamically from a public API such as [Open Trivia DB](https://opentdb.com/api_config.php).\
🚧 Add timer-based quizzes and difficulty levels.\
🚧 Implement result summary screen (correct/incorrect answers).\
🚧 Add category and difficulty selection options.\
🚧 Store quiz history in `localStorage`.\
🚧 Support multiple quizzes or subjects.\
🚧 Add authentication and backend (Appwrite / Supabase) for persistent user data.

---