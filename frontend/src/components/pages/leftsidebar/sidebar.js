import React from "react";
import Logo from '../../../assets/media/logo.svg';
import "./sidebar.css";
import { LinkContainer } from "react-router-bootstrap";
import Nav from "react-bootstrap/Nav";
import { Link, useNavigate } from "react-router-dom";
import Dashboard from "./images/chair.png";
import Chair from "./images/chair.png";
import Event from "./images/event.png";
import Tickets from "./images/ticket.png";
import Order from "./images/order.png";
import Member from "./images/member.png";
import Users from "./images/users.png";
import Speakers from "./images/mic.png";
import Reports from "./images/report.png";
import NewsUpdates from "./images/feedback.png";
import Discount from "./images/discount.png";
import Feedbacks from "./images/feedback.png";
import FAQs from "./images/faqs.png";
import Terms from "./images/terms.png";
import Privacy from "./images/privacy.png";
import Logout from "./images/privacy.png";
import { logout } from "../../../store/slices/user";
import { useDispatch } from "react-redux";
import { Button } from "react-bootstrap";

const Sidebar = () => {
  const dispatch = useDispatch();
  return (
    <header className="leftSidebar__logo_navigation">
      <div className="header__logo_main">
        <LinkContainer to="/home"><Nav.Link ><img className='logo' src={Logo} alt="" /></Nav.Link></LinkContainer>
      </div>
      <nav className="leftSidebarMenu__main_wrap" >

        <div className="leftMenu__main_wrap">
          <LinkContainer to="/home"><Nav.Link ><img src={Dashboard} alt="" /><span>Dashboard</span></Nav.Link></LinkContainer>
          <LinkContainer to="/eventcreation"><Nav.Link ><img src={Event} alt="" /><span>Events</span></Nav.Link></LinkContainer>
          <LinkContainer to="/ticket"><Nav.Link ><img src={Tickets} alt="" /><span>Tickets</span></Nav.Link></LinkContainer>
          <LinkContainer to="/order"><Nav.Link ><img src={Order} alt="" /><span>Orders</span></Nav.Link></LinkContainer>
          <LinkContainer to="/seating-template"><Nav.Link ><img src={Chair} alt="" /><span>Seating templates</span></Nav.Link></LinkContainer>
          <LinkContainer to="/members"><Nav.Link ><img src={Member} alt="" /><span>Members</span></Nav.Link></LinkContainer>
          <LinkContainer to="/userinfo"><Nav.Link ><img src={Users} alt="" /><span>Users</span></Nav.Link></LinkContainer>
          <LinkContainer to="/speakers"><Nav.Link ><img src={Speakers} alt="" /><span>Speakers</span></Nav.Link></LinkContainer>
          <LinkContainer to="/cash"><Nav.Link ><img src={Chair} alt="" /><span>Cash vendor</span></Nav.Link></LinkContainer>
          <LinkContainer to="/reserved"><Nav.Link ><img src={Discount} alt="" /><span>Reserved</span></Nav.Link></LinkContainer>
          <LinkContainer to="/report"><Nav.Link ><img src={Reports} alt="" /><span>Reports</span></Nav.Link></LinkContainer>
          <LinkContainer to="/newsupdate"><Nav.Link ><img src={NewsUpdates} alt="" /><span>News Updates</span></Nav.Link></LinkContainer>
          <LinkContainer to="/discountcode"><Nav.Link ><img src={Discount} alt="" /><span>Discount Codes</span></Nav.Link></LinkContainer>
          <LinkContainer to="/feedback"><Nav.Link ><img src={Feedbacks} alt="" /><span>Feedbacks</span></Nav.Link></LinkContainer>
          <LinkContainer to="/finance-track"><Nav.Link ><img src={Feedbacks} alt="" /><span>Finance Track</span></Nav.Link></LinkContainer>
          <LinkContainer to="/adjustment"><Nav.Link ><img src={Feedbacks} alt="" /><span>Adjustment</span></Nav.Link></LinkContainer>
          <LinkContainer to="/faq"><Nav.Link ><img src={FAQs} alt="" /><span>FAQs</span></Nav.Link></LinkContainer>
          <LinkContainer to="/termscondition"><Nav.Link ><img src={Terms} alt="" /><span>Terms & Condition</span></Nav.Link></LinkContainer>
          <LinkContainer to="/policyeditor"><Nav.Link ><img src={Privacy} alt="" /><span>Privacy Policy</span></Nav.Link></LinkContainer>
          <div onClick={() => dispatch(logout())}><Nav.Link ><img src={Logout} alt="" /><span>Logout</span></Nav.Link></div>
        </div>
      </nav>
    </header>
  );
};

export default Sidebar;
