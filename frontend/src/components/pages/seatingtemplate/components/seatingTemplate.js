import React, { useState } from 'react';

const Accordion = ({ title, onEdit, onDelete }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleAccordion = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="accordion">
      <div className={`accordion-header ${isExpanded ? 'expanded' : ''}`} onClick={toggleAccordion}>
        {title}
        <div className="arrow">{isExpanded ? <i className="fa-solid fa-chevron-down"></i> : <i className="fa-solid fa-chevron-right"></i>}</div>
      </div>
      {isExpanded && (
        <div className="accordion-body">
          <button onClick={onEdit} className='template__accor_edit'>Edit Template</button>
          <button onClick={onDelete} className='template__accor_delete'>Delete</button>
        </div>
      )}
    </div>
  );
};

export default Accordion;
