import React, { useState } from "react";
import "./usercreation.css";
import { useSelector } from "react-redux";

const UserEditForm = ({ userData, onCancel }) => {
  const users = useSelector((state) => state.userAdmin.data);
  const [formData, setFormData] = useState({
    userName: userData.first_name + " " + userData.last_name,
    email: userData.email,
    phoneNumber: userData.phone,
    userType: "",
    event: "",
    department: "",
    checkboxes: {
      create_events: false,
      cash_vendor: false,
      scan_tickets: false,
      live_feeds: false,
      reserve_tickets: false,
      finance: false,
    },
    createEvent: false,
    numberOfEvents: "",
    timeLimit: "",
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]:
        type === "checkbox" ? { ...prevData[name], [value]: checked } : value,
    }));
  };

  const handleFormSubmit = () => {
    alert("User successfully added to the list"); // Display the alert
    setFormData({
      userName: "",
      email: "",
      phoneNumber: "",
      userType: "",
      event: "",
      department: "",
      checkboxes: {
        add: false,
        buyTicket: false,
        scanTicket: false,
        liveFeed: false,
        print: false,
        reserve: false,
        finance: false,
      },
      createEvent: false,
      numberOfEvents: "",
      timeLimit: "",
    });
  };

  return (
    <div>
      <div className="add__user_main_wrap">
        <h2 className="add__user_title_heading">Edit User</h2>
        <form className="add__user_form_field_form">
          <div className="add__user_form_field">
            <label>User Name</label>
            <input
              type="text"
              name="userName"
              value={formData.userName}
              onChange={handleInputChange}
            />
          </div>
          <div className="add__user_form_field">
            <label>Email</label>
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
            />
          </div>
          <div className="add__user_form_field">
            <label>Phone Number</label>
            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
            />
          </div>
          {/* <div className="add__user_form_field">
            <label>Select User Type</label>
            <select
              className="user-type form-select"
              name="userType"
              value={formData.userType}
              onChange={handleInputChange}
            >
              <option value="">User Type</option>
            </select>
          </div>
          <div className="add__user_form_field">
            <label>Select Event</label>
            <select
              className="event form-select"
              name="event"
              value={formData.event}
              onChange={handleInputChange}
            >
              <option value="">Event</option>
            </select>
          </div>
          <div className="add__user_form_field">
            <label>Department</label>
            <select
              className="department form-select"
              name="department"
              value={formData.department}
              onChange={handleInputChange}
            >
              <option value="">Department</option>
            </select>
          </div> */}
          <div className="add__user_title_heading">Role Assign</div>
          <div className="add__user_form_field_checkbox">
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
                {checkbox.replace("_", " ")}
              </label>
            ))}
          </div>
          <div className="add__user_form_field_checkbox_listing">
            <label>
              <input
                type="checkbox"
                className="create-event"
                name="createEvent"
                checked={formData.createEvent}
                onChange={handleInputChange}
              />
              Create Event
            </label>
            {formData.createEvent && (
              <div className="add__user_form_field_checkbox_condition">
                <input
                  type="text"
                  className="number-of-events"
                  name="numberOfEvents"
                  placeholder="Number of Events"
                  value={formData.numberOfEvents}
                  onChange={handleInputChange}
                />
                <select
                  className="time-limit form-select"
                  name="timeLimit"
                  value={formData.timeLimit}
                  onChange={handleInputChange}
                >
                  <option value="">Time Limit</option>
                  {/* Add time limit options here */}
                </select>
              </div>
            )}
          </div>
          <div className="add__user_form_field_button">
            <button
              type="button"
              onClick={handleFormSubmit}
              className="add__user_form_field_button_add_user"
            >
              Update User
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="add__user_form_field_button_cancel"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      <div className="edit__user_table_wrap">
        <h2 className="add__user_title_heading">Event Assigned</h2>
        <table className="userCreation__main_table_box">
          <thead>
            <tr>
              <th>#</th>
              <th>User Name</th>
              <th>Phone Number</th>
              <th>Email</th>
              {/* <th>User Type</th> */}
              {/* <th>Events</th> */}
              <th>Created At</th>
              {/* <th>Created By</th> */}
              <th>&nbsp;</th>
            </tr>
          </thead>
          <tbody>
            {users.map((rowData, index) => (
              <tr key={rowData.id}>
                <td>{index + 1}</td>
                <td>{rowData.first_name + " " + rowData.last_name}</td>
                <td>{rowData.phone}</td>
                <td>{rowData.email}</td>
                {/* <td>{rowData.userType}</td> */}
                {/* <td>{rowData.events}</td> */}
                <td>{rowData.created_at}</td>
                {/* <td>{rowData.createdBy}</td> */}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserEditForm;
