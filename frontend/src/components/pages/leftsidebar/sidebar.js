import React, { useState } from "react";
import { logout } from "../../../store/slices/user";
import { useDispatch } from "react-redux";

// Import images
import Logo from "./../../../assets/media/logo.png";
import Icon1 from "./../../../assets/media/icon-1.png";
import Icon2 from "./../../../assets/media/icon-2.png";
import Icon3 from "./../../../assets/media/icon-3.png";
import Icon4 from "./../../../assets/media/icon-4.png";
import Icon5 from "./../../../assets/media/icon-5.png";
import Icon6 from "./../../../assets/media/icon-6.png";
import Icon7 from "./../../../assets/media/icon-7.png";
import Icon8 from "./../../../assets/media/icon-8.png";
import Icon9 from "./../../../assets/media/icon-9.png";
import Icon10 from "./../../../assets/media/icon-10.png";
import Icon11 from "./../../../assets/media/icon-11.png";
import ChevronDown from "./../../../assets/media/chevron-down.png";
import Logout from "./../../../assets/media/logout.png";

const Accordion = ({ id, label, children, isOpen, onToggle }) => {
  return (
    <div className="accordion" id={id}>
      <div
        className={`accordion-header ${isOpen ? "active" : ""}`}
        role="button"
        tabIndex={0}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggle();
          }
        }}
      >
        <span className="label">{label}</span>
        <span
          className="arrow"
          style={{
            display: "inline-block",
            transition: "transform 0.3s",
            transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
          }}
        >
          <img src={ChevronDown} alt="Expand" />
        </span>
      </div>
      <div
        className="accordion-content"
        style={{
          maxHeight: isOpen ? "500px" : "0px",
          overflow: "hidden",
          transition: "max-height 0.3s ease",
        }}
      >
        {children}
      </div>
    </div>
  );
};

const Sidebar = () => {
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (id) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  const dispatch = useDispatch();

  return (
    <div className="sidebar" id="sidebar">
      <div className="sidebar-logo">
        <img className="sidebar-logo-image" src={Logo} alt="App Logo" />
        <h2 className="sidebar-logo-title">AWESOME APP</h2>
      </div>

      <div className="sidebar-inner">
        <ul>
          <li className="active">
            <i className="sidebar-icon">
              <img src={Icon1} alt="Dashboard" />
            </i>
            <label className="sidebar-text">Dashboard</label>
          </li>
          <li>
            <i className="sidebar-icon">
              <img src={Icon2} alt="Menu 2" />
            </i>
            <label className="sidebar-text">
              Notifications
              <span
                style={{
                  marginLeft: "auto",
                  opacity: 0.6,
                  fontSize: "12px",
                }}
              >
                4
              </span>
            </label>
          </li>
        </ul>

        {/* Accordions */}
        <Accordion
          id="acc-management"
          label="Management"
          isOpen={openAccordion === "management"}
          onToggle={() => toggleAccordion("management")}
        >
          <ul>
            <li>
              <i className="sidebar-icon">
                <img src={Icon3} alt="Jobs" />
              </i>
              <label className="sidebar-text">Jobs</label>
            </li>
            <li>
              <i className="sidebar-icon">
                <img src={Icon4} alt="Customers" />
              </i>
              <label className="sidebar-text">Customers</label>
            </li>
            <li>
              <i className="sidebar-icon">
                <img src={Icon5} alt="Users" />
              </i>
              <label className="sidebar-text">Users</label>
            </li>
          </ul>
        </Accordion>

        <Accordion
          id="acc-configuration"
          label="Configuration"
          isOpen={openAccordion === "configuration"}
          onToggle={() => toggleAccordion("configuration")}
        >
          <ul>
            <li>
              <i className="sidebar-icon">
                <img src={Icon6} alt="Process Templates" />
              </i>
              <label className="sidebar-text">Process Templates</label>
            </li>
            <li>
              <i className="sidebar-icon">
                <img src={Icon7} alt="Materials" />
              </i>
              <label className="sidebar-text">Materials</label>
            </li>
            <li>
              <i className="sidebar-icon">
                <img src={Icon8} alt="Quality Control" />
              </i>
              <label className="sidebar-text">Quality Control</label>
            </li>
          </ul>
        </Accordion>

        <Accordion
          id="acc-reports"
          label="Reports"
          isOpen={openAccordion === "reports"}
          onToggle={() => toggleAccordion("reports")}
        >
          <ul>
            <li>
              <i className="sidebar-icon">
                <img src={Icon9} alt="Analytics" />
              </i>
              <label className="sidebar-text">Analytics</label>
            </li>
            <li>
              <i className="sidebar-icon">
                <img src={Icon10} alt="Historical Data" />
              </i>
              <label className="sidebar-text">Historical Data</label>
            </li>
            <li>
              <i className="sidebar-icon">
                <img src={Icon11} alt="Export Data" />
              </i>
              <label className="sidebar-text">Export Data</label>
            </li>
          </ul>
        </Accordion>

        <ul>
          <li onClick={() => dispatch(logout())}>
            <i className="sidebar-icon">
              <img src={Logout} alt="Dashboard" />
            </i>
            <label className="sidebar-text">Logout</label>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
