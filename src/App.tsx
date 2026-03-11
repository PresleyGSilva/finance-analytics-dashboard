import React from 'react';
import { useStore } from './store';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { RefreshCw, DollarSign, TrendingUp, TrendingDown } from 'lucide-react';

export default function App() {
  const { data, refreshData } = useStore();

  const totalRevenue = data.reduce((acc, curr) => acc + curr.revenue, 0);
  const totalExpenses = data.reduce((acc, curr) => acc + curr.expenses, 0);
  const netProfit = totalRevenue - totalExpenses;

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Financial Dashboard</h1>
        <button 
          onClick={refreshData}
          style={{ padding: '0.5rem 1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <RefreshCw size={16} /> Sync Data
        </button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ padding: '1.5rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3 style={{ color: '#666', marginTop: 0 }}><DollarSign size={16} /> Total Revenue</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0.5rem 0 0' }}>${totalRevenue.toLocaleString()}</p>
        </div>
        <div style={{ padding: '1.5rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3 style={{ color: '#666', marginTop: 0 }}><TrendingDown size={16} /> Total Expenses</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0.5rem 0 0' }}>${totalExpenses.toLocaleString()}</p>
        </div>
        <div style={{ padding: '1.5rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3 style={{ color: '#666', marginTop: 0 }}><TrendingUp size={16} /> Net Profit</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0.5rem 0 0', color: netProfit > 0 ? 'green' : 'red' }}>
            ${netProfit.toLocaleString()}
          </p>
        </div>
      </div>

      <div style={{ height: '400px', border: '1px solid #ddd', padding: '1rem', borderRadius: '8px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#10b981" activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="expenses" stroke="#ef4444" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
