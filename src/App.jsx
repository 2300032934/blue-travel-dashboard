
import React, { useEffect, useState } from 'react';

import Sidebar from './components/Sidebar';
import Header from './components/Header';
import SummaryCard from './components/SummaryCard';
import TransactionTable from './components/TransactionTable';
import SalesChart from './components/SalesChart';

import styles from './App.module.css';

function App() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch booking records from the supplied mock API
  useEffect(() => {
    async function fetchBookings() {
      try {
        const response = await fetch(
          `${import.meta.env.BASE_URL}api/bookings.json`
        );

        if (!response.ok) {
          throw new Error('Unable to load booking records.');
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error('Invalid booking data.');
        }

        setBookings(data);
      } catch (err) {
        setError(err.message || 'Something went wrong.');
      } finally {
        setLoading(false);
      }
    }

    fetchBookings();
  }, []);

  // Calculate dashboard statistics from all records
  const confirmedBookings = bookings.filter(
    (booking) => booking.status === 'Confirmed'
  );

  const pendingBookings = bookings.filter(
    (booking) => booking.status === 'Pending'
  );

  const confirmedSales = confirmedBookings.reduce(
    (total, booking) => total + booking.amount,
    0
  );

  const formatCurrency = (amount) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);

  const summaryCards = [
    {
      title: 'Confirmed Sales',
      value: formatCurrency(confirmedSales),
      subtitle: 'Revenue from confirmed bookings',
    },
    {
      title: 'Total Bookings',
      value: bookings.length,
      subtitle: 'All booking records',
    },
    {
      title: 'Confirmed Bookings',
      value: confirmedBookings.length,
      subtitle: 'Successfully confirmed',
    },
    {
      title: 'Pending Bookings',
      value: pendingBookings.length,
      subtitle: 'Awaiting confirmation',
    },
  ];

  return (
    <div className={styles.shell}>
      <Sidebar />

      <div className={styles.main}>
        <Header />

        <main className={styles.content} id="overview">
          <div className={styles.pageHeading}>
            <h1>Booking overview</h1>
            <p>November 2026 • All booking records</p>
          </div>

          {loading && (
            <p className={styles.message}>
              Loading booking records...
            </p>
          )}

          {error && (
            <p className={styles.error}>
              {error}
            </p>
          )}

          {!loading && !error && (
            <>
              <section
                className={styles.summaryGrid}
                aria-label="Booking statistics"
              >
                {summaryCards.map((card) => (
                  <SummaryCard
                    key={card.title}
                    title={card.title}
                    value={card.value}
                    subtitle={card.subtitle}
                  />
                ))}
              </section>
              <SalesChart bookings={bookings} />

              <TransactionTable bookings={bookings} />
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
