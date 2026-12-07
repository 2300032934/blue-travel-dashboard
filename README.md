# Blue Travel Operations Dashboard

A responsive React-based dashboard for Blue Travel Agency India's internal operations. It provides an overview of travel bookings, confirmed sales, booking statistics, and transaction records.

## Project Overview

The Blue Travel Operations Dashboard helps internal users monitor travel booking activity through a clean and responsive interface.

The dashboard includes:
- Booking statistics and summary cards.
- Confirmed sales revenue.
- Sales analytics by destination.
- Transaction history for 30 travel bookings.
- Booking status filtering.
- Date-based sorting.
- Responsive desktop, tablet, and mobile layouts.

## Technologies Used

- React.js
- Vite
- JavaScript (ES6+)
- CSS Modules
- Recharts
- HTML5

## Features

### 1. Summary Cards
Displays:
- Confirmed Sales
- Total Bookings
- Confirmed Bookings
- Pending Bookings

### 2. Sales Analytics
A bar chart visualizes confirmed booking revenue across six destinations:
- Goa
- Jaipur
- Udaipur
- Manali
- Mysuru
- Kochi

### 3. Transaction Table
Displays 30 travel booking records, including:
- Booking ID
- Booking Date
- Destination
- Number of Travellers
- Booking Amount
- Booking Status

### 4. Filtering and Sorting
- Filter bookings by Confirmed, Pending, or Cancelled.
- Sort bookings by newest or oldest date.
- Display the matching booking count.

### 5. Responsive Design
Optimized for desktop, tablet, and mobile screen sizes.

## Installation and Setup

### Prerequisites
- Node.js
- npm
- Visual Studio Code

### Step 1: Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open the project folder

```bash
cd REACT_STARTER
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Start the development server

```bash
npm run dev
```

Open the localhost URL displayed in your terminal.

## Project Structure

```text
REACT_STARTER/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.module.css
│   │   ├── Sidebar.jsx
│   │   ├── Sidebar.module.css
│   │   ├── SummaryCard.jsx
│   │   ├── SummaryCard.module.css
│   │   ├── SalesChart.jsx
│   │   ├── SalesChart.module.css
│   │   ├── TransactionTable.jsx
│   │   └── TransactionTable.module.css
│   │
│   ├── App.jsx
│   ├── App.module.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Responsive Testing

The application was checked using Chrome Developer Tools at these viewport dimensions:

| Device | Resolution |
|---|---|
| Desktop | 1440 × 900 |
| Tablet | 768 × 1024 |
| Mobile | 375 × 812 |

## Project Objective

To develop a high-fidelity, responsive frontend dashboard for visualizing travel sales statistics and transaction logs using React functional components, reusable UI components, and modular CSS.

## Author

Blue Travel Operations Dashboard – Frontend Development Project.
