import React, { useState, useEffect } from 'react';
import './filter.css'; 

const Filters = ({ data, setData }) => {
  const [selectedDate, setSelectedDate] = useState('');

  useEffect(() => {
    // Initial data loading or whenever selectedDate changes
    filterAndSortData();
  }, [selectedDate]);

  const filterAndSortData = () => {
    // Apply filters
    let filteredData = data;
  
    if (selectedDate) {
      filteredData = filteredData.filter(item => item.dateCreated === selectedDate);
    }
  
    // Sort data by date
    filteredData.sort((a, b) => {
      const dateA = new Date(a.dateCreated);
      const dateB = new Date(b.dateCreated);
      return dateA - dateB;
    });
  
    // Update the filtered and sorted data using the setData prop
    setData([...filteredData]);
  };

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
  };

  return (
   
        <div className='date-container'>
          <h6>Date</h6>
          <input type="date" value={selectedDate} onChange={handleDateChange} />
        </div>
    
  );
};

export default Filters;
