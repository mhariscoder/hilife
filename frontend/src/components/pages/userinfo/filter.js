import React, { useState } from 'react';
import './filter.css'; 

const Filters = () => {
  // State for filter options
  const [paymentTypeFilter, setPaymentTypeFilter] = useState('All');
  const [bookingStatusFilter, setBookingStatusFilter] = useState('All');
  const [eventNameFilter, setEventNameFilter] = useState('All');

  return (
      <div className='filter__option_col'>
        <h6>Date</h6>
        <input type="date" />
      </div>
  );
};

export default Filters;
