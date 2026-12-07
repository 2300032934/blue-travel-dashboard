
import React, { useMemo, useState } from 'react';
import styles from './TransactionTable.module.css';

function TransactionTable({ bookings }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateOrder, setDateOrder] = useState('newest');

  // Filter and sort records without changing original data
  const filteredBookings = useMemo(() => {
    const filtered = bookings.filter((booking) => {
      return (
        statusFilter === 'All' ||
        booking.status === statusFilter
      );
    });

    return [...filtered].sort((a, b) => {
      const dateDifference =
        new Date(a.date).getTime() -
        new Date(b.date).getTime();

      if (dateDifference !== 0) {
        return dateOrder === 'newest'
          ? -dateDifference
          : dateDifference;
      }

      // Stable tie-break using booking ID
      return a.id.localeCompare(b.id);
    });
  }, [bookings, statusFilter, dateOrder]);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);

  const formatDate = (date) =>
    new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(`${date}T00:00:00`));

  return (
    <section className={styles.container} aria-labelledby="transactions-title">
      <div className={styles.heading}>
        <div>
          <h2 id="transactions-title">Recent transactions</h2>
          <p>Manage and monitor your travel bookings</p>
        </div>

        <span className={styles.count}>
          {filteredBookings.length} bookings
        </span>
      </div>

      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <label htmlFor="status-filter">Filter by status</label>

          <select
            id="status-filter"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All statuses</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Pending">Pending</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label htmlFor="date-sort">Sort by date</label>

          <select
            id="date-sort"
            value={dateOrder}
            onChange={(event) => setDateOrder(event.target.value)}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
      </div>

      {filteredBookings.length === 0 ? (
        <div className={styles.empty}>
          <h3>No bookings found</h3>
          <p>Try selecting a different booking status.</p>
        </div>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Date</th>
                <th>Destination</th>
                <th>Guests</th>
                <th>Amount (INR)</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredBookings.map((booking) => (
                <tr key={booking.id}>
                  <td className={styles.bookingId}>{booking.id}</td>
                  <td>{formatDate(booking.date)}</td>
                  <td>{booking.destination}</td>
                  <td>{booking.travellers}</td>
                  <td className={styles.amount}>
                    {formatCurrency(booking.amount)}
                  </td>
                  <td>
                    <span
                      className={`${styles.status} ${
                        styles[booking.status.toLowerCase()]
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default TransactionTable;
