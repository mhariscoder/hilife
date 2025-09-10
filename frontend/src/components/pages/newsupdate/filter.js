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
      <h2>News and Updates</h2>

        <h6>News</h6>
        <select
          value={paymentTypeFilter}
          onChange={(e) => setPaymentTypeFilter(e.target.value)}
          className='form-select'
        >
          <option value="All">Archive </option>
          <option value="Cash">lates</option>
          <option value="Online">Old</option>
        </select>
        <h6>Types</h6>

        <select
          value={bookingStatusFilter}
          onChange={(e) => setBookingStatusFilter(e.target.value)}
          className='form-select'
        >
          <option value="All">All </option>
          <option value="Processing">lates</option>
          <option value="Booked">Old</option>
        </select>
        
        <h6>Date</h6>

        <input type="date" />

      </div>
    </div>
  );
};

export default Filters;
