import React, { useState } from 'react';
import './header.css';
import { useNavigate } from 'react-router-dom';
import profileImage from './profile.jpg';
import LiveFeed from './livefeed'; // Import the LiveFeedPopup component
import User from './../../../assets/media/user.png';
import Toggle from './../../../assets/media/toggle.png';
import Icon11 from './../../../assets/media/icon-11.png';
import Icon12 from './../../../assets/media/icon-12.png';

const Header = () => {
  const [isLiveFeedOpen, setIsLiveFeedOpen] = useState(false);

  const handleLiveFeedClick = () => {
    setIsLiveFeedOpen(true);
  };

  const handleCloseLiveFeed = () => {
    setIsLiveFeedOpen(false);
  };

    const navigate = useNavigate();
  
    const goToProfilePage = () => {
      navigate('/profilesetting');
    };

  return (
    <div className="header">
      <div className="navigation">
          <button className="toggle-btn" id="toggle-btn">
          <img src={Toggle} alt="" />
          </button>
          <h1 className="page-title">Dashboard</h1>
      </div>
      <div className="header-bar">
        <a href="javascript:void(0);" title="">
        <img src={Icon11} alt="" />
        </a>
        <a href="javascript:void(0);" title="">
        <img src={Icon12} alt="" />
        </a>
        {/* <div className="user">
          <img className="user-image" src={User} alt="User" />
          <div className="user-title">
              <p className="user-name">Robert Alex</p>
              <p className="user-designation">ADMINISTRATOR</p>
          </div>
        </div> */}

        <div className="dropdown">
          <div
            className="user d-flex align-items-center dropdown-toggle"
            id="userDropdown"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            style={{ cursor: "pointer" }}
          >
            <img className="user-image" src={User} alt="User" />
            <div className="user-title ms-2">
              <p className="user-name mb-0">Robert Alex</p>
              <p className="user-designation mb-0">ADMINISTRATOR</p>
            </div>
          </div>

          <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
            <li><a className="dropdown-item" href="#profile">Profile</a></li>
            <li><a className="dropdown-item" href="#settings">Settings</a></li>
            <li><hr className="dropdown-divider" /></li>
            <li><a className="dropdown-item" href="#logout">Logout</a></li>
          </ul>
        </div>
      </div>
  </div>
  );
};

export default Header;
