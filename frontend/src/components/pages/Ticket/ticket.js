import React, { useState, useEffect } from 'react';
import Filters from './filter';
import Header from '../header/headerInner';
import Sidebar from '../leftsidebar/sidebar';
import './filter.css';
import { useSelector } from 'react-redux';
import { getData } from '../../../services/data';
import { setTickets } from '../../../store/slices/ticket';
const Ticket = () => {
  const [data, setData] = useState([]);
  const tickets = useSelector((state) => state.ticket.data);

  useEffect(() => {
    getData('tickets', setTickets);
    // Simulated data
    const sampleData = [
      {
        ticketNo: 'T12345',
        orderId: '123',
        purchaseDate: '2023-08-30',
        customer: 'John Doe',
        phoneNo: '123-456-7890',
        eventName: 'Example Event',
        ticketType: 'VIP',
        amountPaid: '$100.00',
        paymentType: 'PayPal',
        status: 'Processing',
      },
      {
        ticketNo: 'T12346',
        orderId: '124',
        purchaseDate: '2023-08-31',
        customer: 'Jane Smith',
        phoneNo: '987-654-3210',
        eventName: 'Another Event',
        ticketType: 'General Admission',
        amountPaid: '$75.00',
        paymentType: 'Credit Card',
        status: 'Booked',
      },
      {
        ticketNo: 'T12346',
        orderId: '124',
        purchaseDate: '2023-08-31',
        customer: 'Jane Smith',
        phoneNo: '987-654-3210',
        eventName: 'Another Event',
        ticketType: 'General Admission',
        amountPaid: '$75.00',
        paymentType: 'Credit Card',
        status: 'Booked',
      }, {
        ticketNo: 'T12346',
        orderId: '124',
        purchaseDate: '2023-08-31',
        customer: 'Jane Smith',
        phoneNo: '987-654-3210',
        eventName: 'Another Event',
        ticketType: 'General Admission',
        amountPaid: '$75.00',
        paymentType: 'Credit Card',
        status: 'Booked',
      }, {
        ticketNo: 'T12346',
        orderId: '124',
        purchaseDate: '2023-08-31',
        customer: 'Jane Smith',
        phoneNo: '987-654-3210',
        eventName: 'Another Event',
        ticketType: 'General Admission',
        amountPaid: '$75.00',
        paymentType: 'Credit Card',
        status: 'Booked',
      }, {
        ticketNo: 'T12346',
        orderId: '124',
        purchaseDate: '2023-08-31',
        customer: 'Jane Smith',
        phoneNo: '987-654-3210',
        eventName: 'Another Event',
        ticketType: 'General Admission',
        amountPaid: '$75.00',
        paymentType: 'Credit Card',
        status: 'Booked',
      }, {
        ticketNo: 'T12346',
        orderId: '124',
        purchaseDate: '2023-08-31',
        customer: 'Jane Smith',
        phoneNo: '987-654-3210',
        eventName: 'Another Event',
        ticketType: 'General Admission',
        amountPaid: '$75.00',
        paymentType: 'Credit Card',
        status: 'Booked',
      }, {
        ticketNo: 'T12346',
        orderId: '124',
        purchaseDate: '2023-08-31',
        customer: 'Jane Smith',
        phoneNo: '987-654-3210',
        eventName: 'Another Event',
        ticketType: 'General Admission',
        amountPaid: '$75.00',
        paymentType: 'Credit Card',
        status: 'Booked',
      }, {
        ticketNo: 'T12346',
        orderId: '124',
        purchaseDate: '2023-08-31',
        customer: 'Jane Smith',
        phoneNo: '987-654-3210',
        eventName: 'Another Event',
        ticketType: 'General Admission',
        amountPaid: '$75.00',
        paymentType: 'Credit Card',
        status: 'Booked',
      },
    ];

    setData(sampleData);
  }, []);

  return (

    <div>
      
      <Sidebar/>


    <div className=''>
      <Header/>
     <div className='page__container_wrapper ticket__page'>
     <Filters/>
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Ticket No</th>
            <th>Order ID</th>
            <th>Purchase Date</th>
            <th>Customer</th>
            <th>Phone No</th>
            <th>Event Name</th>
            <th>Ticket Type</th>
            <th>Amount Paid</th>
            <th>Payment Type</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
        {data.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.ticketNo}</td>
                <td>{item.orderId}</td>
                <td>{item.purchaseDate}</td>
                <td>{item.customer}</td>
                <td>{item.phoneNo}</td>
                <td>{item.eventName}</td>
                <td>{item.ticketType}</td>
                <td>{item.amountPaid}</td>
                <td>{item.paymentType}</td>
                <td>{item.status}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
     </div>
    </div>

    </div>
  );
};

export default Ticket;