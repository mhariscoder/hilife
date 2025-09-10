import React from 'react';
import './cardnav.css';
import eventImage from './images/event.png';
import Calendar from './images/calendar.png';
import { useNavigate } from "react-router-dom";

const CardNav = () => {
  const navigate = useNavigate();
  const redirection = () => {
    navigate({
      pathname: '/eventcreation'
    });
  };

  return (
    <div className="cardnav-wrapper ">
      <div className="create-event">
        <div className="createvent__btn" onClick={() => redirection()}>
          <i className="fa-solid fa-plus"></i>
          <span>Create Event</span>
        </div>
      </div>

      <h5 className="event-heading">Upcoming Events</h5>

      <div className="eventCard__main_wrap">
        <div className="eventCard__card_col">
          <div className='eventCard__card_image'>
            {eventImage ? (
              <img src={eventImage} className="card-img-top image" alt="..." />
            ) : ''}
          </div>
          <div className='eventCard__card_body'>
            <h5 className="eventCard__card_event_cat">Christmas</h5>
            <p className="eventCard__card_event_title">Junkanoo event & Cultural Festival let’s celebrate 2022!</p>
            <div className='card_event_date_location_wrap'>
              <div className='card_event_date_col'>
                <img src={Calendar} alt='-' />
                <div className='card_event_date_details'>
                  <span className='card_event_date_details_day'>Saturday</span>
                  <span className='card_event_date_details_date'>Dec 25, 2022</span>
                </div>
              </div>
              <div className='card_event_location_col'>
                <img src={Calendar} alt='-' />
                <div className='card_event_location_details'>
                  <span className='card_event_location_title'>Location</span>
                  <span className='card_event_location_vanue'>Nassau</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="eventCard__card_col">
          <div className='eventCard__card_image'>
            {eventImage ? (
              <img src={eventImage} className="card-img-top image" alt="..." />
            ) : ''}
          </div>
          <div className='eventCard__card_body'>
            <h5 className="eventCard__card_event_cat">Christmas</h5>
            <p className="eventCard__card_event_title">Junkanoo event & Cultural Festival let’s celebrate 2022!</p>
            <div className='card_event_date_location_wrap'>
              <div className='card_event_date_col'>
                <img src={Calendar} alt='-' />
                <div className='card_event_date_details'>
                  <span className='card_event_date_details_day'>Saturday</span>
                  <span className='card_event_date_details_date'>Dec 25, 2022</span>
                </div>
              </div>
              <div className='card_event_location_col'>
                <img src={Calendar} alt='-' />
                <div className='card_event_location_details'>
                  <span className='card_event_location_title'>Location</span>
                  <span className='card_event_location_vanue'>Nassau</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default CardNav;
