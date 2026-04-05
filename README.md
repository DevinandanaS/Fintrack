# FinTrack - Modern Personal Finance Dashboard

FinTrack is an aesthetically premium, responsive, and fully functional personal finance dashboard built using React, Vite, and Redux Toolkit. It showcases robust state management along with state-of-the-art visual experiences like glassmorphism, fluid animations, and rich dark-mode theming.

## Features & Requirements Satisfied

This project covers all the **core requirements**, evaluation criteria, and **optional enhancements** specified:

### Core Requirements Included
1. **Dashboard Overview (`/overview`)**: Displays summary cards (Total net worth, income, expenses, and savings), an interactive time-based line chart (Spending Trend), and a categorical breakdown doughnut chart.
2. **Transactions Section (`/transactions`)**: High-density table specifying date, vendor, category tag, amount, and an income/expense distinction with dynamic color rendering.
3. **Budgeting & Accounts**: Additional comprehensive interfaces extending functionality for limit tracking and multi-wallet management.
4. **Analytics**: Deeper insights utilizing Bar charts and GitHub-style heatmaps.

### Optional Enhancements Included
- **Dark Mode**: Enforced a premium dark mode UI out-of-the-box (`var(--bg-dark)`, text contrasts).
- **Data Persistence**: Leveraging `localStorage` connected to Redux (`store.js`) ensuring seamless cross-reload session and financial data persistence.
- **Mock API Integration**: Simulated asynchronous network calls inside the unified `Login` page.
- **Animations / Transitions**: CSS keyframe `animate-fade-in` sequences, dynamic routing effects, and interactive hover feedback on components.
- **Export Functionality**: Pre-styled actionable links targeting CSV and PDF analytical exports.

## Technical Architecture & State Management

### Tech Stack
- **Frontend Core**: React 18 / Vite 
- **State Management**: Redux Toolkit (`financeSlice`, `authSlice`)
- **Routing**: React Router DOM (`react-router-dom`)
- **Charting**: Chart.js (`react-chartjs-2`)
- **Iconography**: Lucide React (`lucide-react`)

### State Management Approach
The application embraces a scalable global state mechanism. All global activities (transactions, budgets, and authorization) are isolated into independent slices ensuring modularity:
- **`authSlice`**: Triggers boolean flags representing login context. Interacts directly with local-storage hydration payload.
- **`financeSlice`**: Embeds arrays for budgets, ledger transactions, and accounts. Actions natively mutate these vectors implicitly allowing robust reactivity across React components.

## Setup Instructions

Ensure that you have Node.js and NPM correctly running, then run the operations inside the `fintrack` directory natively:

```bash
# 1. Navigate to the project directory
cd fintrack

# 2. Install Dependencies
npm install

# 3. Launch Local Development Server
npm run dev
```

Navigate to [http://localhost:5173](http://localhost:5173) to operate the application. 

> **Authentication Tip**: The application employs Mock authentication! To proceed against the Login route, submit **any** dummy email and password!
