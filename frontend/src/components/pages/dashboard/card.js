import React from 'react';
import ticketIcon from './images/ticket.png';
import Footfall from './images/footfall.png';
import TotalSale from './images/dollarIcon.png';
import Appmember from './images/member.png';
import DottedLine from './images/dottedlines.png';
import './card.css'; 

const Card = () => {
    return (
        <div>
            <div className='card__dashboard_header'>
                <h2 className='header__main_overview'>Over View</h2>
                <select  className='form-select'>
                  <option value="Category1">All Events</option>
                  <option value="Category2">Event 1</option>
                </select>
            </div>
        <div className="button-container list_dasboard_buttons">
            <button className="button ticket-sales">
                <span className='main__box_icon'>Tickets Sold
                <span className="count">302k</span></span>
                <img src={DottedLine} className='icon__image_DottedLine' alt=''/>
                <img src={ticketIcon} className='icon__image_buttons' alt=''/>
            </button>
            <button className="button footfall">
            <span className='main__box_icon'>Footfall
                <span className="count">103k</span></span>
                <img src={DottedLine} className='icon__image_DottedLine' alt=''/>
                <img src={Footfall} className='icon__image_buttons' alt=''/>
            </button>
            <button className="button total-sales">
            <span className='main__box_icon'>Total Sales
                <span className="count">$890k</span></span>
                <img src={DottedLine} className='icon__image_DottedLine' alt=''/>
                <img src={TotalSale} className='icon__image_buttons' alt=''/>
            </button>
            <button className="button app-members">
            <span className='main__box_icon'>App Members
                <span className="count">910k</span></span>
                <img src={DottedLine} className='icon__image_DottedLine' alt=''/>
                <img src={Appmember} className='icon__image_buttons' alt=''/>
            </button>
            </div>  </div>
    );
}

export default Card;
