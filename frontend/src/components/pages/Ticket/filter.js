import React, { useState } from 'react';
import './filter.css'; 

const Filters = () => {
  // State for filter options
  const [paymentTypeFilter, setPaymentTypeFilter] = useState('All');
  const [bookingStatusFilter, setBookingStatusFilter] = useState('All');
  const [eventNameFilter, setEventNameFilter] = useState('All');

  return (
    <div className="tickets-container">
      
      <div className="filter-options">

        <h2>Tickets</h2>

       <div className='filter__option_col'>
          <h6>Payment Type</h6>
          <select
            value={paymentTypeFilter}
            onChange={(e) => setPaymentTypeFilter(e.target.value)}
            className='form-select'
          >
            <option value="All">All </option>
            <option value="Cash">Cash</option>
            <option value="Online">Online</option>
          </select>
       </div>

       <div className='filter__option_col'>
        <h6>Bokking Status</h6>
        <select
          value={bookingStatusFilter}
          onChange={(e) => setBookingStatusFilter(e.target.value)}
          className='form-select'
        >
          <option value="All">All </option>
          <option value="Processing">Processing</option>
          <option value="Booked">Booked</option>
        </select>
      </div>
      <div className='filter__option_col'>
        <h6>Event Names</h6>
        <select
          value={eventNameFilter}
          onChange={(e) => setEventNameFilter(e.target.value)}
          className='form-select'
        >
          <option value="All">All </option>
          <option value="Normal Event">Normal Event</option>
          <option value="Junkanoo">Junkanoo</option>
          <option value="Boxing Day">Boxing Day</option>
        </select>
</div>
<div className='filter__option_col'>
        <h6>Date</h6>
        <input type="date" />
        </div>

      </div>
    </div>
  );
};

export default Filters;
