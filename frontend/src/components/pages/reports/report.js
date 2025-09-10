import React, { useState } from "react";
import "./report.css";

import Header from '../header/headerInner';
import Sidebar from "../leftsidebar/sidebar";

function Report() {
  const [reportType, setReportType] = useState('');
  const [selectEvents, setSelectEvents] = useState('');
  const [selectEventsOrder, setSelectOrderEvents] = useState('');
  const [selectEventsTicket, setSelectTicketEvents] = useState('');
  const [paymentType, setPaymentType] = useState('');
  const [sellerDepartment, setSellerDepartment] = useState('');
  const [scanType, setScanType] = useState('');
  const [sellerPhoneNo, setSellerPhoneNo] = useState('');
  const [buyerPhoneNo, setBuyerPhoneNo] = useState('');

  const generateReport = () => {
    
  };



  const renderFormFields = () => {
    if (reportType === 'report1') { // Ticket Report
      return (
        
        <>
        
<div className="report__page_fieldset ticket_reporting">
  <label>Select Event</label>
          <select value={selectEventsTicket} onChange={(e) => setSelectTicketEvents(e.target.value)}>
            <option value="event1">All</option>
            <option value="event2">Junakanoo Event</option>
            <option value="event2">Boxing Day</option>
            <option value="event2">Hollywood Red Carpet</option>
          </select>
</div>
        
<div className="report__page_fieldset ticket_reporting">
  <label value="">Payment Type</label>
         <select value={paymentType} onChange={(e) => setPaymentType(e.target.value)}>
            <option value="payment1">All</option>
            <option value="payment2">Cash</option>
            <option value="payment2">Online</option>
          </select>
</div>
          

<div className="report__page_fieldset ticket_reporting">
 <label >Scan Type</label>
          <select value={scanType} onChange={(e) => setScanType(e.target.value)}>
            <option value="scan1">All</option>
            <option value="scan2">Scanned</option>
            <option value="scan2">Not Scanned</option>
          </select>
</div>    

<div className="report__page_fieldset ticket_reporting">
<label >Seller Department</label>
         <select value={sellerDepartment} onChange={(e) => setSellerDepartment(e.target.value)}>
            <option value="dept1">Department 1</option>
            <option value="dept2">Department 2</option>
          </select>
</div> 

<div className="report__page_fieldset ticket_reporting">
  <label>Seller PhoneNo</label>
        <input
            type="text"
            value={sellerPhoneNo}
            onChange={(e) => setSellerPhoneNo(e.target.value)}
          />
  </div>         
  
  <div className="report__page_fieldset ticket_reporting">
    <label>Buyer PhoneNo</label>
          <input
            type="text"
            value={buyerPhoneNo}
            onChange={(e) => setBuyerPhoneNo(e.target.value)}
          />
    </div>     

    <div className="report__page_fieldset ticket_reporting date__fields">
      <label>Date From</label>
          <input type="date" />
    </div>
          

    <div className="report__page_fieldset ticket_reporting date__fields">
      <label>Date To</label>
          <input type="date" />
      </div> 

        </>


      );
    } else if (reportType === 'report2') { // Order Report
      return (
        <>
        
      <div className="report__page_fieldset order_reporting">
  <label>Select Event</label>
          <select value={selectEventsOrder} onChange={(e) => setSelectOrderEvents(e.target.value)}>
            <option value="event1">All</option>
            <option value="event2">Junakanoo Event</option>
            <option value="event2">Boxing Day</option>
            <option value="event2">Hollywood Red Carpet</option>
          </select>
</div>

<div className="report__page_fieldset order_reporting">
  <label value="">Payment Type</label>
         <select value={paymentType} onChange={(e) => setPaymentType(e.target.value)}>
            <option value="payment1">All</option>
            <option value="payment2">Cash</option>
            <option value="payment2">Online</option>
          </select>
</div>

<div className="report__page_fieldset order_reporting">
    <label >Seller Department</label>
    <select value={sellerDepartment} onChange={(e) => setSellerDepartment(e.target.value)}>
      <option value="dept1">Department 1</option>
      <option value="dept2">Department 2</option>
    </select>
</div> 
<div className="report__page_fieldset order_reporting">
  <label>Seller PhoneNo</label>
        <input
            type="text"
            value={sellerPhoneNo}
            onChange={(e) => setSellerPhoneNo(e.target.value)}
          />
  </div>   
  <div className="report__page_fieldset order_reporting">
    <label>Buyer PhoneNo</label>
          <input
            type="text"
            value={buyerPhoneNo}
            onChange={(e) => setBuyerPhoneNo(e.target.value)}
          />
    </div>     

    <div className="report__page_fieldset order_reporting date__fields">
      <label>Date From</label>
          <input type="date" />
    </div>
          

    <div className="report__page_fieldset order_reporting date__fields">
      <label>Date To</label>
          <input type="date" />
      </div> 


        
        </>
      );
    } else if (reportType === 'report3') { // Finance Report
      return (
        <>
              <div className="report__page_fieldset finance_reporting">
  <label>Select Event</label>
          <select value={selectEvents} onChange={(e) => setSelectEvents(e.target.value)}>
            <option value="event1">All</option>
            <option value="event2">Junakanoo Event</option>
            <option value="event2">Boxing Day</option>
            <option value="event2">Hollywood Red Carpet</option>
          </select>
</div>

      <div className="report__page_fieldset finance_reporting">
    <label>Finance Phone Number</label>
          <input
            type="text"
            value={buyerPhoneNo}
            onChange={(e) => setBuyerPhoneNo(e.target.value)}
          />
    </div>     

    <div className="report__page_fieldset finance_reporting date__fields">
      <label>Date From</label>
          <input type="date" />
    </div>
          

    <div className="report__page_fieldset finance_reporting date__fields">
      <label>Date To</label>
          <input type="date" />
      </div> 

        
        </>
      );
    } else {
      return null; 
    }
  };




  return (
    <>
        <Sidebar />
        <Header />

<div className="page__container_wrapper report__page">

  <div className="report__page_header">
    <h2>Reports</h2>
  </div>

  <div className="report__page_bodyContain">

  <div className="report__page_fieldset">
  <label>Report Type</label>
  <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
      <option value="" disabled>Select</option>
    <option value="report1">Ticket Report</option>
    <option value="report2">Order Report</option>
    <option value="report3">Full Finance Report</option>
    <option value="report4">Finance Transaction Balance Summary Report</option>
  </select>
</div>
{renderFormFields()}



      <div className="report__page_fieldset_btn_submit">
         <button onClick={generateReport}>GENERATE</button>
      </div>
         
</div>
          

        </div>
        

    </>
  );
}

export default Report;

