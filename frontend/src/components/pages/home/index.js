import React from 'react';
import { useDispatch } from 'react-redux';
import { logout } from '../../../store/slices/user';
import { useNavigate } from 'react-router-dom';
import Header from '../dashboard/header';
import Horizontalchart from '../dashboard/chart';
import Horizontalchart2 from '../dashboard/chart2';
import Card from '../dashboard/card';
import TableComponent from '../table/table';
import Sidebar from '../leftsidebar/sidebar';
import CardNav from '../Cardbar/cardnav';
import Ticket from '../Ticket/ticket';

// Import images
import Icon13 from './../../../assets/media/icon-13.png';
import Icon14 from './../../../assets/media/icon-14.png';
import Icon15 from './../../../assets/media/icon-15.png';
import Icon16 from './../../../assets/media/icon-16.png';
import Icon17 from './../../../assets/media/icon-17.png';
import Icon18 from './../../../assets/media/icon-18.png';
import Icon19 from './../../../assets/media/icon-19.png';
import Icon21 from './../../../assets/media/icon-21.png';
import Icon22 from './../../../assets/media/icon-22.png';
import Icon23 from './../../../assets/media/icon-23.png';
import Icon24 from './../../../assets/media/icon-24.png';

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/'); // Navigate to the root or login page
  };

  return (
    <>
      <Sidebar />

      <div className="main" id="main" style={{backgroundColor: 'var(--tertiary-color)'}}>
        <Header />

        <div className="cards">
          <div className="card orange">
            <div className="card-image-box">
              <img className="card-image" src={Icon13} alt="Create Job" />
            </div>
            <label className="card-title">CREATE NEW JOB</label>
          </div>

          <div className="card green">
            <div className="card-image-box">
              <img className="card-image" src={Icon14} alt="Add Customer" />
            </div>
            <label className="card-title">ADD CUSTOMER</label>
          </div>

          <div className="card red">
            <div className="card-image-box">
              <img className="card-image" src={Icon15} alt="Quality Review" />
            </div>
            <label className="card-title">QUALITY REVIEW</label>
          </div>

          <div className="card purple">
            <div className="card-image-box">
              <img className="card-image" src={Icon16} alt="Configure Templates" />
            </div>
            <label className="card-title">CONFIGURE TEMPLATES</label>
          </div>
        </div>

        <div className="stats">
          <div className="stat">
            <div className="stat-head">
              <h2 className="stat-title">24</h2>
              <img className="stat-image" src={Icon17} alt="Active Jobs" />
            </div>
            <p>Active Jobs</p>
            <small className="neutral">+12% This Week</small>
            <div className="progress-bar">
              <div className="progress" style={{ width: '66%' }}></div>
            </div>
          </div>

          <div className="stat">
            <div className="stat-head">
              <h2 className="stat-title">48</h2>
              <img className="stat-image" src={Icon18} alt="Total Customers" />
            </div>
            <p>Total Customers</p>
            <small className="neutral">+3 New This Month</small>
            <div className="progress-bar">
              <div className="progress" style={{ width: '66%' }}></div>
            </div>
          </div>

          <div className="stat">
            <div className="stat-head">
              <h2 className="stat-title">10</h2>
              <img className="stat-image" src={Icon19} alt="Process Templates" />
            </div>
            <p>Process Templates</p>
            <small className="neutral">No Change</small>
            <div className="progress-bar">
              <div className="progress" style={{ width: '66%' }}></div>
            </div>
          </div>

          <div className="stat">
            <h2 className="stat-title-small">€15.2K</h2>
            <p>Monthly Revenue</p>
            <small className="neutral">+8% vs Last Month</small>
            <div className="progress-bar">
              <div className="progress" style={{ width: '66%' }}></div>
            </div>
          </div>
        </div>

        <div className="section">
          <div className="activity">
            <div className="activity-title">
              <span className="first-word">Recent </span>
              <span className="second-word">Activity</span>
            </div>
            <ul>
              <li>
                <img className="activity-image" src={Icon21} alt="New Job" />
                <div>
                  <p className="title status-yellow">New Job Created</p>
                  <p className="sub-title">Job #JB-2024-158 created for ACME Corp</p>
                  <p className="info">10 min ago</p>
                </div>
              </li>
              <li>
                <img className="activity-image" src={Icon22} alt="Quality Check" />
                <div>
                  <p className="title status-green">Quality Check Passed</p>
                  <p className="sub-title">Job #JB-2024-154 hardness test: 21 MPA</p>
                  <p className="info">18 min ago</p>
                </div>
              </li>
              <li>
                <img className="activity-image" src={Icon23} alt="Exception Alert" />
                <div>
                  <p className="title status-red">Exception Alert</p>
                  <p className="sub-title">Job #JB-2024-153 requires review</p>
                  <p className="info">1 hour ago</p>
                </div>
              </li>
              <li>
                <img className="activity-image" src={Icon24} alt="Template Updated" />
                <div>
                  <p className="title status-purple">Template Updated</p>
                  <p className="sub-title">Job process template modified</p>
                  <p className="info">3.5 hours ago</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="overview">
            <div className="overview-title">
              <span className="first-word">Job Processing </span>
              <span className="second-word">Overview</span>
            </div>
            <table>
              <thead>
                <tr>
                  <th className="status-yellow">Status</th>
                  <th className="status-green">Count</th>
                  <th className="status-red">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Completed</td>
                  <td>18</td>
                  <td>Jobs finished and meet quality standards</td>
                </tr>
                <tr>
                  <td>Requires Review</td>
                  <td>2</td>
                  <td>Jobs flagged due to quality deviation</td>
                </tr>
                <tr>
                  <td>In Progress</td>
                  <td>4</td>
                  <td>Jobs currently under processing</td>
                </tr>
                <tr>
                  <td>Template Update</td>
                  <td>1</td>
                  <td>Modification in standard processing steps</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
