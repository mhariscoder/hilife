import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import profileImage from './profile.jpg';
import speakerPhotCamera from "./speakerPhotCamera.png";
import './profilesetting.css';
import Sidebar from '../leftsidebar/sidebar';
import Header from './headerInner';

const ProfileSetting = () => {
  const [uploadedImage, setUploadedImage] = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    setUploadedImage(URL.createObjectURL(file));
  }, []);

  const { getRootProps, getInputProps } = useDropzone({ onDrop });


  return (
    <div>
        <Sidebar/>
        <Header/>


    

    <div className="page__container_wrapper profile__main_wrap_settings">
      <div className='profile__header_main'>
      <h2>Your Profile</h2>
      </div>
     


<div className='profile__content_wrap_main'>
  <div className="profile__left_col">
    <div {...getRootProps()} className="profile__dropzone">
      <input {...getInputProps()} />
      {uploadedImage ? (
        <img
          className="profile__picture"
          src={uploadedImage}
          alt="Your Profile Picture"
        />
      ) : (
        <img
          className="profile__picture"
          src={profileImage}
          alt="Your Profile Picture"
        />
      )}
      <div className="profile__form_UploadprofileImage">
        <img src={speakerPhotCamera} alt="" />
      </div>
    </div>
    <h5>
      Register from <span>12-08-2022</span>
    </h5>
  </div>
  <div className='profile__right_col'>
  <div className="profile__input_row">
<div className='profile__form_form_field'>
  <label>Username</label>
        <input type="text"  />
</div>
        
<div className='profile__form_form_field'>
  <label>Email</label>
        <input type="text"  />
</div>
        
<div className='profile__form_form_field'>
  <label>Phone</label>
        <input type="text" />
</div>
        

      </div>
      <div className="profile__checkbox_row">
        <div className='profile__form_form_field__checkbox_header'>
            <h3>Roles</h3>
        </div>
      <div className='profile__form_form_field__checkbox_row'>
        <label>
          <span>✓</span>AddEditDeleteEvent
        </label>
      </div>
        
        <div className='profile__form_form_field__checkbox_row'>
          <label>
          <span>✓</span>Buy Ticket
        </label>
        </div>
        
        <div className='profile__form_form_field__checkbox_row'>
          <label>
          <span>✓</span>Scan Ticket
        </label>
        </div>
        
        <div className='profile__form_form_field__checkbox_row'>
          <label>
          <span>✓</span>Live Feed
        </label>
        </div>
        

      </div>
      <h3 className='profile__change_pass_heading'>Change Password</h3>
      <div className="profile__input-row">
      <div className='profile__form_form_field'>
        <label>Old Password</label>
        <input type="password" />
      </div>
        
        <div className='profile__form_form_field'>
          <label>New Password</label>
        <input type="password" />
        </div>
        
        <div className='profile__form_form_field'>
          <label>New Password</label>
        <input type="password" />
        </div>
        

      </div>
      <button className='profile__form_form_submit'>Save Changes</button>
  </div>
</div>

    </div>
    </div>

  );
};

export default ProfileSetting;
