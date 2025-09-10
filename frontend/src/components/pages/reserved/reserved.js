import React, { useState, useEffect } from 'react';

import Header from '../header/headerInner';
import Sidebar from '../leftsidebar/sidebar';
import "./reserved.css"


const Order = () => {
    const [data, setData] = useState([]);
    const [showOptions, setShowOptions] = useState(false);
    const [selectedRowIndex, setSelectedRowIndex] = useState(null);
    const [showOrderDetails, setShowOrderDetails] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [paymentTypeFilter, setPaymentTypeFilter] = useState('All');
    const [bookingStatusFilter, setBookingStatusFilter] = useState('All');
    const [eventNameFilter, setEventNameFilter] = useState('All');
    const [selectedCheckboxes, setSelectedCheckboxes] = useState({}); 
  


  useEffect(() => {
    
    const sampleData = [
        {
          id: '1',
          reservedId:'A-87609263',
          orderId: '123',
          orderDate: '2023-08-30',
          status: 'Processing',
          eventName: 'Event 1',
          ticketNo: 'A-87609263',
          type: 'Standard',
          section: 'A',
          seat: '21',
          row: '03',
          price: '$95.00',
        },
        {
          id: '2',
          reservedId:'D-87609263',
          orderId: '124',
          orderDate: '2023-08-31',
          status: 'Booked',
          eventName: 'Event 2',
          ticketNo: 'K-87609263',
          type: 'VIP',
          section: 'A',
          seat: 'A1',
          row: '1',
          price: '$95.00',
        },
        {
            id: '3',
            reservedId:'A-87609263',
            orderId: '123',
            orderDate: '2023-08-30',
            status: 'Processing',
            eventName: 'Event 1',
            ticketNo: 'A-87609263',
            type: 'Standard',
            section: 'A',
            seat: '21',
            row: '03',
            price: '$95.00',
          },
          {
            id: '4',
            reservedId:'D-87609263',
            orderId: '124',
            orderDate: '2023-08-31',
            status: 'Booked',
            eventName: 'Event 2',
            ticketNo: 'K-87609263',
            type: 'VIP',
            section: 'A',
            seat: 'A1',
            row: '1',
            price: '$95.00',
          },
          {
            id: '5',
            reservedId:'A-87609263',
            orderId: '123',
            orderDate: '2023-08-30',
            status: 'Processing',
            eventName: 'Event 1',
            ticketNo: 'A-87609263',
            type: 'Standard',
            section: 'A',
            seat: '21',
            row: '03',
            price: '$95.00',
          },
          {
            id: '6',
            reservedId:'D-87609263',
            orderId: '124',
            orderDate: '2023-08-31',
            status: 'Booked',
            eventName: 'Event 2',
            ticketNo: 'K-87609263',
            type: 'VIP',
            section: 'A',
            seat: 'A1',
            row: '1',
            price: '$95.00',
          },
        
      ];
  
      const initialSelectedCheckboxes = {};
      sampleData.forEach((item) => {
        initialSelectedCheckboxes[item.id] = false;
      });
      setSelectedCheckboxes(initialSelectedCheckboxes);
  
      setData(sampleData);
    }, []);


  const handleCheckboxChange = (id) => {
    setSelectedCheckboxes((prevSelectedCheckboxes) => ({
      ...prevSelectedCheckboxes,
      [id]: !prevSelectedCheckboxes[id],
    }));
  };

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
        <div className="table-container">
          <div className="tickets-container">
            <div className="filter-options">
              <h2>Reserved</h2>
              <div className='filter__right_box'>
                <div className='filter__option_col'>
                  <h6>Event Name</h6>
                  <select
                    value={bookingStatusFilter}
                    onChange={(e) => setBookingStatusFilter(e.target.value)}
                    className='form-select'
                  >
                    <option value="All">All</option>
                    <option value="Processing">Processing</option>
                    <option value="Booked">Booked</option>
                  </select>
                </div>
                <div className='filter__option_col'>
                  <h6>Date</h6>
                  <input type="date" />
                </div>
              </div>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Reserved ID</th>
                <th>Date</th>
                <th>Event Name</th>
                <th>Ticket No.</th>
                <th>Type</th>
                <th>Section</th>
                <th>Seat</th>
                <th>Row</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={item.id}>
              <td>
                <input
                  type="checkbox"
                  checked={selectedCheckboxes[item.id]}
                  onChange={() => handleCheckboxChange(item.id)}
                />
              </td>
                  <td>{item.reservedId}</td>
                  <td>{item.orderDate}</td>
                  <td>{item.eventName}</td>
                  <td>{item.ticketNo}</td>
                  <td>{item.type}</td>
                  <td>{item.section}</td>
                  <td>{item.seat}</td>
                  <td>{item.row}</td>
                  <td>{item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
<div className='footer__reserved_page'>
    <div className='btn_box_btn_buy_ticket'>Buy Tickets</div>
                <div className='btn_box_btn_ureserved'>Unreserve</div>
</div>
                
      


        </div>
      </div>
    </div>
  </div>
  );
};

export default Order;
