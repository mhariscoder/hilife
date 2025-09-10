
import React, { useState } from 'react';
import './filter.css'; 

const Filters = () => {
  // State for filter options
  const [paymentTypeFilter, setPaymentTypeFilter] = useState('All');
  const [bookingStatusFilter, setBookingStatusFilter] = useState('All');
  const [eventNameFilter, setEventNameFilter] = useState('All'); 

  return (
    <div className="tickets-container">
      
      <div className="filter-options member_filter">
      <h2>App Members</h2>

      <div className='filter__option_col'>

      <h6>Location</h6>

        <select
          value={eventNameFilter}
          onChange={(e) => setEventNameFilter(e.target.value)}
          className='form-select'
        >
          <option value="All">All </option>
          <option value="Normal Event">Nassau</option>
          <option value="Junkanoo">cabo</option>
          <option value="Boxing Day">LA</option>
        </select>

      &nbsp;&nbsp;&nbsp;

        <h6>Date</h6>

        <input type="date" />
    </div>
      </div>
    </div>
  );
};

export default Filters;
