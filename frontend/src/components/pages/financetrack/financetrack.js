import React, { useState, useEffect } from 'react';
import Header from '../header/headerInner';
import Sidebar from '../leftsidebar/sidebar';
import "./financetrack.css"

const FinanceTrack = () => {
  const [data, setData] = useState([]);
  const [financeUser, setFinanceUser] = useState('All');

  useEffect(() => {
    // Updated dummy data
    const sampleData = [
        {
          orderId: '123',
                financeUser: 'Alice',
          phoneNumber: '987-654-3210',
          email: 'alice@example.com',
          openingBalance: '$500.00',
          numberOfTransactions: 10,
          amountApproved: '$700.00',
        },
        {
            orderId: '123',
                  financeUser: 'Alice',
            phoneNumber: '987-654-3210',
            email: 'alice@example.com',
            openingBalance: '$500.00',
            numberOfTransactions: 10,
            amountApproved: '$700.00',
          },
          {
            orderId: '123',
                  financeUser: 'Alice',
            phoneNumber: '987-654-3210',
            email: 'alice@example.com',
            openingBalance: '$500.00',
            numberOfTransactions: 10,
            amountApproved: '$700.00',
          },
          {
            orderId: '123',
                  financeUser: 'Alice',
            phoneNumber: '987-654-3210',
            email: 'alice@example.com',
            openingBalance: '$500.00',
            numberOfTransactions: 10,
            amountApproved: '$700.00',
          },
          {
            orderId: '123',
                  financeUser: 'Alice',
            phoneNumber: '987-654-3210',
            email: 'alice@example.com',
            openingBalance: '$500.00',
            numberOfTransactions: 10,
            amountApproved: '$700.00',
          },
          {
            orderId: '123',
                  financeUser: 'Alice',
            phoneNumber: '987-654-3210',
            email: 'alice@example.com',
            openingBalance: '$500.00',
            numberOfTransactions: 10,
            amountApproved: '$700.00',
          },
          {
            orderId: '123',
                  financeUser: 'Alice',
            phoneNumber: '987-654-3210',
            email: 'alice@example.com',
            openingBalance: '$500.00',
            numberOfTransactions: 10,
            amountApproved: '$700.00',
          },
          {
            orderId: '123',
                  financeUser: 'Alice',
            phoneNumber: '987-654-3210',
            email: 'alice@example.com',
            openingBalance: '$500.00',
            numberOfTransactions: 10,
            amountApproved: '$700.00',
          },
      ];
      

    setData(sampleData);
  }, []);



  return (
    <div>
      <Sidebar />
      <div className=''>
        <Header />
        <div className='page__container_wrapper ticket__page'>
        <div className="tickets-container">
      
      <div className="filter-options">

        <h2>Finance Track</h2>

      <div className='filter__option_col_wrap'>
      <div className='filter__option_col'>
          <h6>Finance User</h6>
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
                  <th>Finance User</th>
                  <th>Phone Number</th>
                  <th>Email</th>
                  <th>Opening Balance</th>
                  <th>No. Of Transactions</th>
                  <th>Amount Approved</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {data.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{item.financeUser}</td>
                    <td>{item.phoneNumber}</td>
                    <td>{item.email}</td>
                    <td>{item.openingBalance}</td>
                    <td>{item.numberOfTransactions}</td>
                    <td>{item.amountApproved}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
  
};

export default FinanceTrack;
