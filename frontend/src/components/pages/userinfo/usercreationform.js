
import React, { useState } from 'react';
import { postData } from '../../../services/data';
import { showSuccess } from '../../../helpers/toast';

const UserCreationForm = ({ onCancel }) => {
  const [formData, setFormData] = useState({
    userName: '',
    email: '',
    phoneNumber: '',
    userType: '',
    event: '',
    department: '',
    checkboxes: {
      create_events: false,
      cash_vendor: false,
      scan_tickets: false,
      live_feeds: false,
      reserve_tickets: false,
      finance: false,
    },
    createEvent: false,
    numberOfEvents: '',
    timeLimit: '',
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: type === 'checkbox' ? { ...prevData[name], [value]: checked } : value,
    }));
  };


  const handleFormSubmit = () => {
    postData('users/create_user', undefined, {
      first_name: formData.userName.split(' ').slice(0, -1).join(' '),
      last_name: formData.userName.split(' ').slice(-1)[0],
      email: formData.email,
      phone: formData.phoneNumber,
      roles: Object.keys(formData.checkboxes).filter(k => formData.checkboxes[k]).join(',')
    }).then((res) => {
      if (res.status === 201) {
        showSuccess('User created successfully');
      }
    });
    setFormData({
      userName: '',
      email: '',
      phoneNumber: '',
      userType: '',
      event: '',
      department: '',
      checkboxes: {
        create_events: false,
        cash_vendor: false,
        scan_tickets: false,
        live_feeds: false,
        reserve_tickets: false,
        finance: false,
      },
      createEvent: false,
      numberOfEvents: '',
      timeLimit: '',
    });
  };

  return (
    <div >


      <div className='add__user_main_wrap'>
        <h2 className='add__user_title_heading'>Add User</h2>
        <form className='add__user_form_field_form'>
          <div className='add__user_form_field'>
            <label >User Name</label>
            <input
              type="text"
              name="userName"
              value={formData.userName}
              onChange={handleInputChange}

            />
          </div>
          <div className='add__user_form_field'>
            <label >Email</label>
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleInputChange}

            />
          </div>
          <div className='add__user_form_field'>
            <label >Phone Number</label>
            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}

            />
          </div>
          {/* <div  className='add__user_form_field'>
          <label >Select User Type</label>
            <select
              className="user-type form-select form-select"
              name="userType"
              value={formData.userType}
              onChange={handleInputChange}
            >
              <option value="">User Type</option>
            </select>

            </div> */}
          {/* <div className='add__user_form_field' >
            <label >Select Event</label>
            <select
              className="event form-select form-select"
              name="event"
              value={formData.event}
              onChange={handleInputChange}
            >
              <option value="">Event</option>
            </select>
          </div> */}
          {/* <div  className='add__user_form_field'>
            <label >Department</label>
            <select
              className="department form-select "
              name="department"
              value={formData.department}
              onChange={handleInputChange}
            >
              <option value="">Department</option>
            </select>
          </div> */}
          <div className='add__user_title_heading'>
            Role Assign
          </div>
          <div className='add__user_form_field_checkbox'>
            {Object.keys(formData.checkboxes).map((checkbox) => (
              <label key={checkbox} className="checkbox-label">
                <input
                  type="checkbox"
                  className={`checkbox-${checkbox}`}
                  name="checkboxes"
                  value={checkbox}
                  checked={formData.checkboxes[checkbox]}
                  onChange={handleInputChange}
                />
                {checkbox.replace('_', ' ')}
              </label>
            ))}
          </div>
          <div className='add__user_form_field_checkbox_listing'>
            {formData.createEvent && (
              <div className='add__user_form_field_checkbox_condition'>
                <label>
                  Number of Events
                  <input
                    type="text"
                    className="number-of-events"
                    name="numberOfEvents"
                    value={formData.numberOfEvents}
                    onChange={handleInputChange}
                  />
                </label>
                <label>
                  Time Limit
                  <select
                    className="time-limit form-select"
                    name="timeLimit"
                    value={formData.timeLimit}
                    onChange={handleInputChange}
                  >
                    <option value="">Time Limit</option>
                  </select>
                </label>
              </div>
            )}
          </div>
          <div className='add__user_form_field_button'>
            <button
              type="button"
              onClick={handleFormSubmit}
              className='add__user_form_field_button_add_user'
            >
              Add User
            </button>
            <button
              type="button"
              onClick={onCancel}
              className='add__user_form_field_button_cancel'
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserCreationForm;