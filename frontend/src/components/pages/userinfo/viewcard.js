import React from 'react';
import './usercreation.css';
import Filters from '../order/filter';
import profileImage from './profile.jpg'; 
import tickImage from './tick.png'; 

const ViewCard = () => {

  const tableData = [
    { id: 1,
         orderId: '12345', 
         orderDate: '2023-09-18',
          status: 'Booked',
          eventname:'Junakoo Boxing',
           customer: 'John Doe', 
           phoneNo: '123-456-7890',
           ticket: 'VIP', 
            discount: '$100', 
            paid: '$100', 
            gateway: 'Cash' },
            { id: 2,
                orderId: '12345', 
                orderDate: '2023-09-18',
                 status: 'Booked',
                 eventname:'Junakoo Boxing',
                  customer: 'John Doe', 
                  phoneNo: '123-456-7890',
                  ticket: 'VIP', 
                   discount: '$100', 
                   paid: '$100', 
                   gateway: 'Cash' },
  ];

  return (
    <div className='userDetails_main_wrap'>

<div className='userDetails_edit_main_container'>
<div className='userDetails_edit_profile_action'>
  <img className="userDetails_edit_profile_picture" src={profileImage} alt="pic" />
  <div className='userDetails_edit_action_btn'>
    <button className='userDetails_action_dlt_btn'>Delete</button>
    <span className='userDetails_action_sep'> | </span>
    <button className='userDetails_action_edit_btn'>Edit</button>
  </div>
</div>

<div className='userInfo_details_box'>
    <h3>John Doe</h3>
    <p>patrik@gmail.com</p>
    <p>098-454</p>
    <p>Rregister <span>form:12-08-2022</span></p>
</div>

<div className='userInfo__box_roles'>
    <h3>Role Assign</h3>
    <p><img src={tickImage} alt=''/> Add/Edit/Delete Event</p>
    <p><img src={tickImage} alt=''/> Buy Ticket</p>
</div>

</div>

      

      <div className="userInfo__button_container ">
        <div className="userInfo__ticket_solds">
          <span className='main__box_icon'>Total Tickets Sold
            <span className="count">259</span>
          </span>
          
        </div>
        <div className="userInfo__ticket_aount_raised">
          <span className='main__box_icon'>Total amount raise
            <span className="count">$4810</span>
          </span>
          
        </div>
        <div className="userInfo__ticket_total_ticket_reserved">
          <span className='main__box_icon'>Total Ticket Reserved
            <span className="count">249</span>
          </span>
        
        </div>
        <div className="userInfo__ticket_total_amount_receivable">
          <span className='main__box_icon'>Total Amount Receivable
            <span className="count">$4810</span>
          </span>
          
        </div>
        <div className="userInfo__ticket_current_balance_amount">
          <span className='main__box_icon'>Current Balance Amount
            <span className="count">$810</span>
          </span>
         
        </div>
      </div>
      <div>
        <div className='userCreation__main_edit_filters'>

        <div className="userCreation__main_filteroption">
      
      <div className="userCreation__main_filteroption_wrap">

        <h2>Orders</h2>

    <div className='userCreation__main_filteroption_fields'>
      

    <div className='filter__option_col'>
        <h6>Booking Status</h6>
        <select className='form-select'>
          <option value="All">All </option>
          <option value="Processing">Processing</option>
          <option value="Booked">Booked</option>
        </select>
      </div>
      <div className='filter__option_col'>
        <h6>Event Name</h6>
        <select className='form-select'>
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
    </div>





        </div>
      </div>

      <table className="userCreation__main_table_box">
        <thead>
          <tr>
            <th>#</th>
            <th>Order ID</th>
            <th>Order Date</th>
            <th>Status</th>
            <th>Event Name</th>
            <th>Customer</th>
            <th>Phone No.</th>
            <th>Tickets</th>
            <th>Discount</th>
            <th>Paid</th>
            <th>Gateaway</th>

          </tr>
        </thead>
        <tbody>
          {tableData.map((row) => (
            <tr key={row.id}>
              <td>{row.id}</td>
              <td>{row.orderId}</td>
              <td>{row.orderDate}</td>
              <td>{row.status}</td>
              <td>{row.eventname}</td>
              <td>{row.customer}</td>
              <td>{row.phoneNo}</td>
              <td>{row.ticket}</td>
              <td>{row.discount}</td>
              <td>{row.paid}</td>
              <td>{row.gateway}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewCard;
