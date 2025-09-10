import React, { useEffect, useState } from "react";
import Header from "../header/headerInner";
import "./Speakers.css";
import Sidebar from "../leftsidebar/sidebar";
import AddNewImg from "./images/add.svg";
import profileImage from "./images/profile.jpg";
import fbIcon from "./images/fb.png";
import inIcon from "./images/instagram.png";
import twtIcon from "./images/twitter.png";
import youtubeIcon from "./images/youtube.png";
import edIcon from "./images/edIcon.png";
import CreateUpdateSpeaker from "./component/createUpdateSpeaker/createUpdateSpeaker";
import { useSelector } from "react-redux";
import { getData } from "../../../services/data";
import { setSpeakers } from "../../../store/slices/speaker";

const Speakers = () => {
  const speakers = useSelector((state) => state.speaker.data);
  const [addNewsUpdatesBox, setAddNewsUpdatesBox] = useState(false);

  useEffect(() => {
    getData("speakers", setSpeakers);
  }, []);

  const addNewsUpdates = () => {
    setAddNewsUpdatesBox(!addNewsUpdatesBox);
  };

  const [editMenus, setEditMenus] = useState({});

  const toggleEditMenu = (speakerId) => {
    setEditMenus((prevEditMenus) => ({
      ...prevEditMenus,
      [speakerId]: !prevEditMenus[speakerId] || false,
    }));
  };

  return (
    <>
      <div>
        <Sidebar />
        <div className="">
          <Header />
          <div className="page__container_wrapper speakersPage">
            {addNewsUpdatesBox ? (
              <div className="speaker__page_create_update_wrap">
                <CreateUpdateSpeaker togglePage={addNewsUpdates} />
              </div>
            ) : (
              <div className="speaker__page_main_wrap">
                <div className="speaker__page_header">
                  <h2>Speakers</h2>{" "}
                  <span
                    className="addnew__newsUpdate_btn"
                    onClick={addNewsUpdates}
                  >
                    <img src={AddNewImg} alt="-" /> Add New
                  </span>{" "}
                </div>
                <div className="speaker__page_body">
                  {speakers?.map((speaker) => (
                    <div key={speaker.id} className="speaker-box">
                      <div className="speaker_box_edit_delete">
                        <img
                          src={edIcon}
                          onClick={() => toggleEditMenu(speaker.id)}
                          alt=""
                        />
                        {editMenus[speaker.id] && (
                          <>
                            <div className="speaker_box_edit_delete_menu">
                              <div
                                className="speaker_box_edit_delete_menu_edit"
                                onClick={addNewsUpdates}
                              >
                                Edit
                              </div>
                              <div className="speaker_box_edit_delete_menu_delete">
                                Delete
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                      <img
                        src={
                          process.env.REACT_APP_API_URL +
                          "/" +
                          speaker.profilePicture
                        }
                        alt={speaker.speakerName}
                        className="speaker-image"
                      />
                      <h3 className="speaker_box_speakerRole">
                        {speaker.category}
                      </h3>
                      <p className="speaker_box_speakerName">{speaker.name}</p>
                      <p className="speaker_box_speakerDesignation">
                        {speaker.designation}
                      </p>
                      <p className="speaker_box_speakerDescripttion">
                        {speaker.about}
                      </p>
                      <div className="speaker_box_social_icon_box">
                        {speaker.facebook && (
                          <a
                            href={speaker.facebook}
                            target="_blank"
                            className="social-media-button"
                            rel="noreferrer"
                          >
                            <img src={fbIcon} alt="" />
                          </a>
                        )}
                        {speaker.twitter && (
                          <a
                            href={speaker.twitter}
                            target="_blank"
                            className="social-media-button"
                            rel="noreferrer"
                          >
                            <img src={twtIcon} alt="" />
                          </a>
                        )}
                        {speaker.insta && (
                          <a
                            href={speaker.insta}
                            target="_blank"
                            className="social-media-button"
                            rel="noreferrer"
                          >
                            <img src={inIcon} alt="" />
                          </a>
                        )}
                        {speaker.youtube && (
                          <a
                            href={speaker.youtube}
                            target="_blank"
                            className="social-media-button"
                            rel="noreferrer"
                          >
                            <img src={youtubeIcon} alt="" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Speakers;
