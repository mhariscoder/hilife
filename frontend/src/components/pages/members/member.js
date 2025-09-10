

import React, { useState, useEffect } from 'react';
import Filters from './filter';
import Header from '../header/headerInner';
import Sidebar from '../leftsidebar/sidebar';
import './filter.css';
const Member = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const sampleData = [
      {
        member: 'Richard',
        phoneNo: '(987)345-3443',
        email: 'Richard.hug@gmail.com',
        location: 'Nassau',
        lastEventAttend: 'Junkanoo parade',
        registeredDate: '14 Sep 2022',
        totalPurchase: '$100',
     
      },
      {
        member: 'Richard',
        phoneNo: '(987)345-3443',
        email: 'Richard.hug@gmail.com',
        location: 'Nassau',
        lastEventAttend: 'Junkanoo parade',
        registeredDate: '14 Sep 2022',
        totalPurchase: '$100',
     
      }, {
        member: 'Richard',
        phoneNo: '(987)345-3443',
        email: 'Richard.hug@gmail.com',
        location: 'Nassau',
        lastEventAttend: 'Junkanoo parade',
        registeredDate: '14 Sep 2022',
        totalPurchase: '$100',
     
      }, {
        member: 'Richard',
        phoneNo: '(987)345-3443',
        email: 'Richard.hug@gmail.com',
        location: 'Nassau',
        lastEventAttend: 'Junkanoo parade',
        registeredDate: '14 Sep 2022',
        totalPurchase: '$100',
     
      }, {
        member: 'Richard',
        phoneNo: '(987)345-3443',
        email: 'Richard.hug@gmail.com',
        location: 'Nassau',
        lastEventAttend: 'Junkanoo parade',
        registeredDate: '14 Sep 2022',
        totalPurchase: '$100',
     
      }, {
        member: 'Richard',
        phoneNo: '(987)345-3443',
        email: 'Richard.hug@gmail.com',
        location: 'Nassau',
        lastEventAttend: 'Junkanoo parade',
        registeredDate: '14 Sep 2022',
        totalPurchase: '$100',
     
      }, {
        member: 'Richard',
        phoneNo: '(987)345-3443',
        email: 'Richard.hug@gmail.com',
        location: 'Nassau',
        lastEventAttend: 'Junkanoo parade',
        registeredDate: '14 Sep 2022',
        totalPurchase: '$100',
     
      }, {
        member: 'Richard',
        phoneNo: '(987)345-3443',
        email: 'Richard.hug@gmail.com',
        location: 'Nassau',
        lastEventAttend: 'Junkanoo parade',
        registeredDate: '14 Sep 2022',
        totalPurchase: '$100',
     
      }, {
        member: 'Richard',
        phoneNo: '(987)345-3443',
        email: 'Richard.hug@gmail.com',
        location: 'Nassau',
        lastEventAttend: 'Junkanoo parade',
        registeredDate: '14 Sep 2022',
        totalPurchase: '$100',
     
      },
      
      
    ];

    setData(sampleData);
  }, []);

  return (

    <div>


<Sidebar/>


<div className=''>
      <Header/>
     <div className='page__container_wrapper ticket__page'>
     <Filters/>

    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Members</th>
            <th>Phone No</th>
            <th>Email</th>
            <th>Location</th>
            <th>Last Event Attend</th>
            <th>Registered date</th>
            <th>Total Purchase</th>
            <th>&nbsp;</th>
      
          </tr>
        </thead>
        <tbody>
        {data.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.member}</td>
                <td>{item.phoneNo}</td>
                <td>{item.email}</td>
                <td>{item.location}</td>
                <td>{item.lastEventAttend}</td>
                <td>{item.registeredDate}</td>
                <td>{item.totalPurchase}</td>
       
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

export default Member;
