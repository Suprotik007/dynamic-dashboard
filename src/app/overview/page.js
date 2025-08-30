import React from 'react';
import {  ordersData } from '../orders/page';
// import { orders } from '../src/app/orders/page';

export default function Overview() {
  const total = ordersData.length;
  const delivered = ordersData.filter(order => order.status === "delivered").length;
  const pending = ordersData.filter(order => order.status === "pending").length;

  return (
    <div className="p-6  bg-gray-300 w-full">
      <h1 className="text-2xl text-black font-bold mb-6">Overview</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">Total Orders</p>
          <h2 className="text-3xl font-bold text-gray-700">{total}</h2>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">Delivered</p>
          <h2 className="text-3xl font-bold text-green-600">{delivered}</h2>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">Pending</p>
          <h2 className="text-3xl font-bold text-yellow-600">{pending}</h2>
        </div>
      </div>
    </div>
  );
}
