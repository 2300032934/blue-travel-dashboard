
import React, { useMemo } from 'react';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

import styles from './SalesChart.module.css';

function SalesChart({ bookings }) {
  // Calculate confirmed revenue for each destination
  const chartData = useMemo(() => {
    const sales = {};

    bookings
      .filter((booking) => booking.status === 'Confirmed')
      .forEach((booking) => {
        sales[booking.destination] =
          (sales[booking.destination] || 0) + booking.amount;
      });

    return Object.entries(sales)
      .map(([destination, revenue]) => ({
        destination,
        revenue,
      }))
      .sort((a, b) => b.revenue - a.revenue);
  }, [bookings]);

  const formatCurrency = (value) =>
    `₹${Number(value).toLocaleString('en-IN')}`;

  return (
    <section className={styles.chartContainer}>
      <div className={styles.heading}>
        <div>
          <h2>Sales by destination</h2>
          <p>Revenue from confirmed bookings</p>
        </div>
        <span className={styles.label}>November 2026</span>
      </div>

      <div className={styles.chart}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 15, right: 15, left: 10, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#e5edf3"
            />

            <XAxis
              dataKey="destination"
              tick={{ fill: '#52697b', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tickFormatter={(value) => `₹${value / 1000}k`}
              tick={{ fill: '#52697b', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={55}
            />

            <Tooltip
              formatter={(value) => [
                formatCurrency(value),
                'Confirmed sales',
              ]}
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
              }}
            />

            <Bar
              dataKey="revenue"
              fill="#176b9b"
              radius={[6, 6, 0, 0]}
              maxBarSize={55}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default SalesChart;
