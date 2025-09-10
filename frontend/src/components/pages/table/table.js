import React, { useState, useEffect } from 'react';
import './TableComponent.css'; // Import your CSS file for styling

const TableComponent = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Simulated data
    const sampleData = [
      {
        orderId: '123',
        orderDate: '2023-08-30',
        status: 'Processing',
        customer: 'John Doe',
        ticket: 'T12345',
        phone: '123-456-7890',
        amount: '$100.00',
        gateway: 'PayPal',
      },
      {
        orderId: '123',
        orderDate: '2023-08-30',
        status: 'Processing',
        customer: 'John Doe',
        ticket: 'T12345',
        phone: '123-456-7890',
        amount: '$100.00',
        gateway: 'PayPal',
      },  
      {
        orderId: '123',
        orderDate: '2023-08-30',
        status: 'Processing',
        customer: 'John Doe',
        ticket: 'T12345',
        phone: '123-456-7890',
        amount: '$100.00',
        gateway: 'PayPal',
      },
      {
        orderId: '123',
        orderDate: '2023-08-30',
        status: 'Booked',
        customer: 'John Doe',
        ticket: 'T12345',
        phone: '123-456-7890',
        amount: '$100.00',
        gateway: 'PayPal',
      },
      {
        orderId: '123',
        orderDate: '2023-08-30',
        status: 'Booked',
        customer: 'John Doe',
        ticket: 'T12345',
        phone: '123-456-7890',
        amount: '$100.00',
        gateway: 'PayPal',
      },
      {
        orderId: '123',
        orderDate: '2023-08-30',
        status: 'Booked',
        customer: 'John Doe',
        ticket: 'T12345',
        phone: '123-456-7890',
        amount: '$100.00',
        gateway: 'PayPal',
      },
      {
        orderId: '123',
        orderDate: '2023-08-30',
        status: 'Booked',
        customer: 'John Doe',
        ticket: 'T12345',
        phone: '123-456-7890',
        amount: '$100.00',
        gateway: 'PayPal',
      },
      {
        orderId: '123',
        orderDate: '2023-08-30',
        status: 'Booked',
        customer: 'John Doe',
        ticket: 'T12345',
        phone: '123-456-7890',
        amount: '$100.00',
        gateway: 'PayPal',
      },
    ];

    setData(sampleData);
  }, []);

  return (
    <div className="table-container">
      <h2>Recent Order</h2>
      <table className="data-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Order ID</th>
            <th>Order Date</th>
            <th>Status</th>
            <th>Customer</th>
            <th>Ticket</th>
            <th>Phone No.</th>
            <th>Amount</th>
            <th>Gateway</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.orderId}</td>
              <td>{item.orderDate}</td>
              <td>{item.status}</td>
              <td>{item.customer}</td>
              <td>{item.ticket}</td>
              <td>{item.phone}</td>
              <td>{item.amount}</td>
              <td>{item.gateway}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableComponent;
