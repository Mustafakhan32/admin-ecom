// src/components/Dashboard.jsx
import React from 'react';
import { useAuth } from '../store/Auth';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, Tooltip, CartesianGrid, XAxis, YAxis, Legend, ResponsiveContainer } from 'recharts';

// Dummy data for charts
const data = [
  { name: 'Jan', users: 4000, orders: 2400 },
  { name: 'Feb', users: 3000, orders: 2210 },
  { name: 'Mar', users: 2000, orders: 2290 },
  { name: 'Apr', users: 2780, orders: 2000 },
  { name: 'May', users: 1890, orders: 2181 },
  { name: 'Jun', users: 2390, orders: 2500 },
  { name: 'Jul', users: 3490, orders: 2100 },
];

// Data for Pie Chart
const pieData = [
  { name: 'Completed', value: 400 },
  { name: 'Pending', value: 300 },
  { name: 'Cancelled', value: 300 },
];

// Sales by Product Category (dummy data)
const categoryData = [
  { name: 'Shirts', sales: 4000 },
  { name: 'Pants', sales: 3000 },
  { name: 'Shoes', sales: 5000 },
  { name: 'Accessories', sales: 2000 },
];

// Revenue Breakdown (dummy data)
const revenueData = [
  { name: 'Online Sales', revenue: 6000 },
  { name: 'In-Store Sales', revenue: 4000 },
];

// Colors for Pie Chart
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export default function Dashboard() {
  const [auth] = useAuth(); // Access the auth context


  return (
    <div className="p-6">
      <h2 className="text-3xl font-semibold mb-6">Admin Dashboard</h2>

      {/* User Info Card */}
      {/* User Info Card */}
      <div className="flex space-x-4">
  {/* User Info Card */}
  <div className="bg-white shadow-lg rounded-lg p-4 mb-6 flex-1">
    <h3 className="text-xl font-semibold mb-4">Current Admin User Information</h3>
    <p><strong>Name:</strong> {auth?.user?.name || 'N/A'}</p>
    <p><strong>Email:</strong> {auth?.user?.email || 'N/A'}</p>
    <p><strong>Phone:</strong> {auth?.user?.phone || 'N/A'}</p>
    <p><strong>Address:</strong> {auth?.user?.address || 'N/A'}</p>
  </div>

  {/* Action Card */}
  <div className="bg-white shadow-lg rounded-lg p-4 mb-6 flex-1">
    <h3 className="text-xl font-semibold mb-4">Actions</h3>
    <button className="w-full mb-2 p-2 bg-blue-500 text-white rounded">Edit Profile</button>
    <button className="w-full mb-2 p-2 bg-green-500 text-white rounded">Change Password</button>
    <button className="w-full p-2 bg-red-500 text-white rounded">Delete Account</button>
  </div>
</div>


      {/* Line and Bar Charts Side by Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div>
          <h3 className="text-xl font-semibold mb-4 ml-16">User Growth Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="users" stroke="#8884d8" />
              <Line type="monotone" dataKey="orders" stroke="#82ca9d" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4 ml-16">Orders per Month</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="orders" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sales by Product Category and Revenue Breakdown Side by Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div>
          <h3 className="text-xl font-semibold mb-4 ml-16">Sales by Product Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="sales" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        {/* Full-Width Pie Chart for Order Status */}
        <div>
          <h3 className="text-xl font-semibold mb-4 ml-16">Order Status Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={120}
                fill="#8884d8"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
