import React, { useState, useEffect } from 'react';
import Filters from './filter';
import Header from '../header/headerInner';
import Sidebar from '../leftsidebar/sidebar';
import OrderDetails from './OrderDetails'; 
import "./order.css";

const Order = () => {
  const [data, setData] = useState([]);
  const [showOptions, setShowOptions] = useState(false);
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    // Updated dummy data
    const sampleData = [
      {
        orderId: '123',
        orderDate: '2023-08-30',
        status: 'Processing',
        eventName: 'Event 1',
        customerName: 'John Doe',
        customerPhone: '123-456-7890',
        ticketType: 'VIP',
        discount: '$10.00',
        amountPaid: '$90.00',
        paymentGateway: 'PayPal',
        ticketsCounts: '05',        
         tickets: [
      {
        ticketNo: 'A-87609263',
        type: 'Standard',
        section: 'A',
        row: '03',
        seat: '21',
        subtotal: '$100.00',
        discount: '$10.00',
        vat: '$5.00',
        total: '$95.00',
      },{
        ticketNo: 'A-87609263',
        type: 'Standard',
        section: 'A',
        row: '03',
        seat: '21',
        subtotal: '$100.00',
        discount: '$10.00',
        vat: '$5.00',
        total: '$95.00',
      },{
        ticketNo: 'A-87609263',
        type: 'Standard',
        section: 'A',
        row: '03',
        seat: '21',
        subtotal: '$100.00',
        discount: '$10.00',
        vat: '$5.00',
        total: '$95.00',
      },{
        ticketNo: 'A-87609263',
        type: 'Standard',
        section: 'A',
        row: '03',
        seat: '21',
        subtotal: '$100.00',
        discount: '$10.00',
        vat: '$5.00',
        total: '$95.00',
      },{
        ticketNo: 'A-87609263',
        type: 'Standard',
        section: 'A',
        row: '03',
        seat: '21',
        subtotal: '$100.00',
        discount: '$10.00',
        vat: '$5.00',
        total: '$95.00',
      }]
      },
      {
        orderId: '124',
        orderDate: '2023-08-31',
        status: 'Booked',
        eventName: 'Event 2',
        customerName: 'Jane Smith',
        customerPhone: '987-654-3210',
        ticketType: 'General Admission',
        discount: '$5.00',
        amountPaid: '$70.00',
        paymentGateway: 'Credit Card',
        ticketsCounts: '20',  
         tickets: [
      {
        ticketNo: 'K-87609263',
        type: 'VIP',
        section: 'A',
        row: '1',
        seat: 'A1',
        subtotal: '$100.00',
        discount: '$10.00',
        vat: '$5.00',
        total: '$95.00',
      }]
      },
      {
        orderId: '124',
        orderDate: '2023-08-31',
        status: 'Booked',
        eventName: 'Event 2',
        customerName: 'Jane Smith',
        customerPhone: '987-654-3210',
        ticketType: 'General Admission',
        discount: '$5.00',
        amountPaid: '$70.00',
        paymentGateway: 'Credit Card',
        ticketsCounts: '15',  
         tickets: [
      {
        ticketNo: 'P-87609263',
        type: 'VIP',
        section: 'A',
        row: '1',
        seat: 'A1',
        subtotal: '$100.00',
        discount: '$10.00',
        vat: '$5.00',
        total: '$95.00',
      }]
      }, {
        orderId: '124',
        orderDate: '2023-08-31',
        status: 'Booked',
        eventName: 'Event 2',
        customerName: 'Jane Smith',
        customerPhone: '987-654-3210',
        ticketType: 'General Admission',
        discount: '$5.00',
        amountPaid: '$70.00',
        paymentGateway: 'Credit Card',
        ticketsCounts: '11',  
         tickets: [
      {
        ticketNo: 'N-87609263',
        type: 'VIP',
        section: 'A',
        row: '1',
        seat: 'A1',
        subtotal: '$100.00',
        discount: '$10.00',
        vat: '$5.00',
        total: '$95.00',
      }]
      }, {
        orderId: '124',
        orderDate: '2023-08-31',
        status: 'Booked',
        eventName: 'Event 2',
        customerName: 'Jane Smith',
        customerPhone: '987-654-3210',
        ticketType: 'General Admission',
        discount: '$5.00',
        amountPaid: '$70.00',
        paymentGateway: 'Credit Card',
        ticketsCounts: '09',  
         tickets: [
      {
        ticketNo: 'L-87609263',
        type: 'VIP',
        section: 'A',
        row: '1',
        seat: 'A1',
        subtotal: '$100.00',
        discount: '$10.00',
        vat: '$5.00',
        total: '$95.00',
      }]
      }, {
        orderId: '124',
        orderDate: '2023-08-31',
        status: 'Booked',
        eventName: 'Event 2',
        customerName: 'Jane Smith',
        customerPhone: '987-654-3210',
        ticketType: 'General Admission',
        discount: '$5.00',
        amountPaid: '$70.00',
        paymentGateway: 'Credit Card',
        ticketsCounts: '13',  
         tickets: [
      {
        ticketNo: 'C-87609263',
        type: 'VIP',
        section: 'A',
        row: '1',
        seat: 'A1',
        subtotal: '$100.00',
        discount: '$10.00',
        vat: '$5.00',
        total: '$95.00',
      }]
      }, {
        orderId: '124',
        orderDate: '2023-08-31',
        status: 'Booked',
        eventName: 'Event 2',
        customerName: 'Jane Smith',
        customerPhone: '987-654-3210',
        ticketType: 'General Admission',
        discount: '$5.00',
        amountPaid: '$70.00',
        paymentGateway: 'Credit Card',
        ticketsCounts: '16',  
         tickets: [
      {
        ticketNo: 'E-87609263',
        type: 'VIP',
        section: 'A',
        row: '1',
        seat: 'A1',
        subtotal: '$100.00',
        discount: '$10.00',
        vat: '$5.00',
        total: '$95.00',
      }]
      }, {
        orderId: '124',
        orderDate: '2023-08-31',
        status: 'Booked',
        eventName: 'Event 2',
        customerName: 'Jane Smith',
        customerPhone: '987-654-3210',
        ticketType: 'General Admission',
        discount: '$5.00',
        amountPaid: '$70.00',
        paymentGateway: 'Credit Card',
        ticketsCounts: '06',  
         tickets: [
      {
        ticketNo: 'M-87609263',
        type: 'VIP',
        section: 'A',
        row: '1',
        seat: 'A1',
        subtotal: '$100.00',
        discount: '$10.00',
        vat: '$5.00',
        total: '$95.00',
      }]
      }, {
        orderId: '124',
        orderDate: '2023-08-31',
        status: 'Booked',
        eventName: 'Event 2',
        customerName: 'Jane Smith',
        customerPhone: '987-654-3210',
        ticketType: 'General Admission',
        discount: '$5.00',
        amountPaid: '$70.00',
        paymentGateway: 'Credit Card',
        ticketsCounts: '04',  
         tickets: [
      {
        ticketNo: 'R-87609263',
        type: 'VIP',
        section: 'A',
        row: '1',
        seat: 'A1',
        subtotal: '$100.00',
        discount: '$10.00',
        vat: '$5.00',
        total: '$95.00',
      }]
      }, {
        orderId: '124',
        orderDate: '2023-08-31',
        status: 'Booked',
        eventName: 'Event 2',
        customerName: 'Jane Smith',
        customerPhone: '987-654-3210',
        ticketType: 'General Admission',
        discount: '$5.00',
        amountPaid: '$70.00',
        paymentGateway: 'Credit Card',
         tickets: [
      {
        ticketNo: 'DD-87609263',
        type: 'VIP',
        section: 'A',
        row: '1',
        seat: 'A1',
        subtotal: '$100.00',
        discount: '$10.00',
        vat: '$5.00',
        total: '$95.00',
      }]
      }, {
        orderId: '124',
        orderDate: '2023-08-31',
        status: 'Booked',
        eventName: 'Event 2',
        customerName: 'Jane Smith',
        customerPhone: '987-654-3210',
        ticketType: 'General Admission',
        discount: '$5.00',
        amountPaid: '$70.00',
        paymentGateway: 'Credit Card',
         tickets: [
      {
        ticketNo: 'SS-87609263',
        type: 'VIP',
        section: 'A',
        row: '1',
        seat: 'A1',
        subtotal: '$100.00',
        discount: '$10.00',
        vat: '$5.00',
        total: '$95.00',
      }]
      },    ];

    setData(sampleData);
  }, []);


  const toggleOptions = (index) => {
    setShowOptions(!showOptions);
    setSelectedRowIndex(index);
  };

  const toggleOrderDetails = (order) => {
    setSelectedOrder(order);
    setShowOrderDetails(!showOrderDetails);
    toggleOptions();
  };

  return (
    <div>

<Sidebar />

<div className=''>
<Header /> 
<div className='page__container_wrapper ticket__page'>
  
{showOrderDetails && selectedOrder ? (
        <OrderDetails order={selectedOrder} onClose={() => toggleOrderDetails(null)} />
      ):(
      <div className="table-container">
        <Filters />
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Order ID</th>
              <th>Order Date</th>
              <th>Status</th>
              <th>Event Name</th>
              <th>Customer </th>
              <th> Phone No.</th>
              <th>Ticket </th>
              <th>Discount</th>
              <th> Paid</th>
              <th> Gateway</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.orderId}</td>
                <td>{item.orderDate}</td>
                <td>{item.status}</td>
                <td>{item.eventName}</td>
                <td>{item.customerName}</td>
                <td>{item.customerPhone}</td>
                <td>{item.ticketType}</td>
                <td>{item.discount}</td>
                <td>{item.amountPaid}</td>
                <td>{item.paymentGateway}</td>
                <td>
                  <div className="userCreation__main_table_options">
                    <div className="userCreation__main_table_options__button" onClick={() => toggleOptions(index)}>
                      <i className="fas fa-ellipsis-v"></i>
                    </div>
                    {showOptions && selectedRowIndex === index && (
                      <div className="userCreation__main_table_menu_dropdown">
                        <ul className="userCreation__main_table_menu_options">
                          <li onClick={() => toggleOrderDetails(item)}>View</li>
                          <li >Delete</li>
                        </ul>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
)}
      
  </div>
  </div>
    </div>
  );
};

export default Order;
