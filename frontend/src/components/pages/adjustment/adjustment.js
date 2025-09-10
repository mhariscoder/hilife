import React, { useState, useEffect } from 'react';
import AdjustmentPopup from './AdjustmentPopup';
import Header from '../header/headerInner';
import Sidebar from '../leftsidebar/sidebar';
import "./adjustment.css";

const Adjustment = () => {
  const [data, setData] = useState([]);
  const [financeUser, setFinanceUser] = useState('All');
  const [showOptions, setShowOptions] = useState(false);
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const sampleData = [
        {
          orderId: '123',
          userName: 'Alice',
          phoneNumber: '987-654-3210',
          email: 'alice@example.com',
          openingBalance: '$500.00',
          ticketSales: '$8900.00',
          adjustment: '$700.00',
          balance: '$700.00',
        },
        {
            orderId: '1234',
            userName: 'Alice',
            phoneNumber: '987-654-3210',
            email: 'alice@example.com',
            openingBalance: '$500.00',
            ticketSales: '$8900.00',
            adjustment: '$700.00',
            balance: '$700.00',
          },
          {
            orderId: '1235',
            userName: 'Alice',
            phoneNumber: '987-654-3210',
            email: 'alice@example.com',
            openingBalance: '$500.00',
            ticketSales: '$8900.00',
            adjustment: '$700.00',
            balance: '$700.00',
          },
          {
            orderId: '1236',
            userName: 'Alice',
            phoneNumber: '987-654-3210',
            email: 'alice@example.com',
            openingBalance: '$500.00',
            ticketSales: '$8900.00',
            adjustment: '$700.00',
            balance: '$700.00',
          },
          {
            orderId: '1237',
            userName: 'Alice',
            phoneNumber: '987-654-3210',
            email: 'alice@example.com',
            openingBalance: '$500.00',
            ticketSales: '$8900.00',
            adjustment: '$700.00',
            balance: '$700.00',
          },
        
      ];
      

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
        <div className="tickets-container">
      
      <div className="filter-options">

        <h2>Adjustments</h2>

      <div className='filter__option_col_wrap'>
      <div className='filter__option_col'>
          <h6> User</h6>
          <select
            value={financeUser}
            onChange={(e) => setFinanceUser(e.target.value)}
            className='form-select'
          >
            <option value="All">All </option>
            <option value="Chad Lucas">Chad Lucas</option>
            <option value="Chris Porter">Chris Porter</option>
            <option value="Rose Banks">Rose Banks</option>
          </select>
       </div>
<div className='filter__option_col'>
        <h6>Date</h6>
        <input type="date" />
        </div>
      </div>

      </div>
    </div>
        <div className="table-container">
            
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Phone Number</th>
                  <th>Email</th>
                  <th>Opening Balance</th>
                  <th>Ticket Sales</th>
                  <th>Adjustment</th>
                  <th>Balance</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {data.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{item.userName}</td>
                    <td>{item.phoneNumber}</td>
                    <td>{item.email}</td>
                    <td>{item.openingBalance}</td>
                    <td>{item.ticketSales}</td>
                    <td>{item.adjustment}</td>
                    <td>{item.balance}</td>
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

          {showOrderDetails && (
        <AdjustmentPopup
          selectedOrder={selectedOrder}
          onClose={() => setShowOrderDetails(false)}
        />
      )}


        </div>
      </div>
    </div>
  );
  
};

export default Adjustment;
