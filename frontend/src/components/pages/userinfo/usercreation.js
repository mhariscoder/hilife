import React, { useState, useEffect } from "react";
import Filters from "./filter";
import Header from "../header/headerInner";
import Sidebar from "../leftsidebar/sidebar";
import UserCreationForm from "./usercreationform";
import "./usercreation.css";
import UserEditForm from "./usereditform";
import AddNewImg from "./add.svg";
import ViewCard from "./viewcard";
import { getData } from "../../../services/data";
import { setUserAdmin } from "../../../store/slices/user-admin";
import { useSelector } from "react-redux";

const Usercreation = () => {
  const users = useSelector((state) => state.userAdmin.data);

  const [showOptions, setShowOptions] = useState(false);
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  const [confirmationStatus, setConfirmationStatus] = useState(
    new Array(users.length).fill(false)
  );

  const [isEditFormVisible, setIsEditFormVisible] = useState(false);
  const [editedUserData, setEditedUserData] = useState(null);

  const [isCardAndTableVisible, setIsCardAndTableVisible] = useState(false);
  const [selectedUserData, setSelectedUserData] = useState(null);

  const [isCreationFormVisible, setIsCreationFormVisible] = useState(false);

  const toggleOptions = (index) => {
    setShowOptions(!showOptions);
    setSelectedRowIndex(index);
  };

  useEffect(() => {
    getData("users/get_admin_users", setUserAdmin);
  }, []);

  const openUserCreationTab = () => {
    setIsCreationFormVisible(true);
  };

  const closeUserCreationForm = () => {
    setIsCreationFormVisible(false);
  };

  const openEditForm = (userData) => {
    setIsEditFormVisible(true);
    setEditedUserData(userData);
  };

  const closeEditForm = () => {
    setIsEditFormVisible(false);
    setEditedUserData(null);
  };

  // const handleAddUser = (formData) => {
  //   setData((prevData) => [...prevData, formData]);
  // };

  const handleCancel = () => {
    window.close();
  };

  const confirmDelete = (index) => {
    setConfirmationStatus((prevStatus) => {
      const newStatus = [...prevStatus];
      newStatus[index] = true;
      return newStatus;
    });
  };

  const cancelDelete = (index) => {
    setConfirmationStatus((prevStatus) => {
      const newStatus = [...prevStatus];
      newStatus[index] = false;
      return newStatus;
    });
  };

  const handleDeleteUser = (index) => {
    setSelectedRowIndex(null);
    setShowOptions(false);
    // setData((prevData) => {
    //   const newData = [...prevData];
    //   newData.splice(index, 1);
    //   setConfirmationStatus(new Array(newData.length).fill(false));
    //   return newData;
    // });
  };

  const openCardAndTable = (userData) => {
    setSelectedUserData(userData);
    setIsCardAndTableVisible(true);
  };

  const closeCardAndTable = () => {
    setSelectedUserData(null);
    setIsCardAndTableVisible(false);
  };

  return (
    <div>
      <Sidebar />
      <div className="">
        <Header />
        <div className="page__container_wrapper userCreations__page">
          {!isCardAndTableVisible &&
            !isEditFormVisible &&
            !isCreationFormVisible && (
              <div className="userCreations__page_header">
                <h2>
                  User List{" "}
                  <span
                    className="addnew__newsUser_btn"
                    onClick={openUserCreationTab}
                  >
                    <img src={AddNewImg} alt="-" /> Add New
                  </span>
                </h2>
                <Filters />
              </div>
            )}

          <div className="userCreation__main_table_container">
            {isCardAndTableVisible ? (
              <div className="userCreation__main_edit_block">
                <div
                  onClick={closeCardAndTable}
                  className="userCreation__back_button"
                >
                  <i className="fa fa-long-arrow-left"></i>
                  User Details
                </div>
                <ViewCard />
              </div>
            ) : isEditFormVisible ? (
              <UserEditForm userData={editedUserData} onClose={closeEditForm} />
            ) : isCreationFormVisible ? (
              <UserCreationForm
                // onAddUser={handleAddUser}
                onCancel={closeUserCreationForm}
              />
            ) : (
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
                  {users.map((item, index) => (
                    <React.Fragment key={index}>
                      {confirmationStatus[index] ? (
                        <tr>
                          <td colSpan="9" className="confirmation-message">
                            <div className="delete-container">
                              Are you sure to delete?
                              <button onClick={() => handleDeleteUser(index)}>
                                Yes
                              </button>
                              <button onClick={() => cancelDelete(index)}>
                                No
                              </button>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        <tr>
                          <td>{index + 1}</td>
                          <td>{item.first_name + " " + item.last_name}</td>
                          <td>{item.phone}</td>
                          <td>{item.email}</td>
                          {/* <td>{item.userType}</td> */}
                          {/* <td>{item.events}</td> */}
                          <td>{item.created_at}</td>
                          {/* <td>{item.createdBy}</td> */}
                          <td>
                            <div className="userCreation__main_table_options">
                              <div
                                className="userCreation__main_table_options__button"
                                onClick={() => toggleOptions(index)}
                              >
                                <i className="fas fa-ellipsis-v"></i>
                              </div>
                              {showOptions && selectedRowIndex === index && (
                                <div className="userCreation__main_table_menu_dropdown">
                                  <ul className="userCreation__main_table_menu_options">
                                    <li onClick={() => openCardAndTable(item)}>
                                      View
                                    </li>
                                    <li onClick={() => openEditForm(item)}>
                                      Edit
                                    </li>
                                    <li onClick={() => confirmDelete(index)}>
                                      Delete
                                    </li>
                                    <li onClick={() => openCardAndTable(item)}>
                                      Transaction
                                    </li>
                                  </ul>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Usercreation;
