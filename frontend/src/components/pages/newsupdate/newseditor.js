import React, { useState, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import axios from "axios";
import Header from "../header/headerInner";
import Sidebar from "../leftsidebar/sidebar";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import "./newseditor.css";
import EditImage from "./edit.svg";
import DeleteImg from "./delete.svg";
import AddNewImg from "./add.svg";
import EventImage from "./eventImg.png";
import { useSelector } from "react-redux";
import { getData, postData } from "../../../services/data";
import { setNews } from "../../../store/slices/news";

const NewsList = () => {
  const news = useSelector((state) => state.news.data);
  const user = useSelector((state) => state.user.data);
  const [filterNews, setFilterNews] = useState("All");
  const [filterType, setFilterType] = useState("All");
  const [filterDate, setFilterDate] = useState(null);
  const [addNewsUpdatesBox, setAddNewsUpdatesBox] = useState(0);

  const [policyContent, setPolicyContent] = useState("");

  useEffect(() => {
    getData("news", setNews);
  }, []);

  const handlePolicyChange = (content) => {
    setPolicyContent(content);
  };

  const handleSubmit = () => {
    const formData = new FormData();
    formData.append("newsType", text1);
    formData.append("newsTitle", text2);
    formData.append("created_by", user.id);
    formData.append("description", policyContent);
    uploadedImage.forEach((img) => {
      formData.append("images", img);
    });
    postData("news", undefined, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }).then(() => {
      getData("news", setNews);
      setAddNewsUpdatesBox(0);
    });
  };

  // Filtered data based on selected filter values
  const filteredData = news.filter((filter) => {
    // Apply News filter
    if (filterNews === "Published" && filter.status === "Published") {
      return false;
    }
    if (filterNews === "Archive" && filter.status !== "Published") {
      return false;
    }

    // Apply Type filter
    if (filterType !== "All" && filter.category !== filterType) {
      return false;
    }

    // Apply Date filter
    if (filterDate && filterDate !== filter.status) {
      return false;
    }

    return true;
  });

  const addNewsUpdates = () => {
    setAddNewsUpdatesBox(1);
  };

  // Function to handle filter changes
  const handleNewsFilterChange = (event) => {
    setFilterNews(event.target.value);
  };

  const handleTypeFilterChange = (event) => {
    setFilterType(event.target.value);
  };

  const handleDateFilterChange = (event) => {
    setFilterDate(event.target.value);
  };

  const [text1, setText1] = useState("");
  const [text2, setText2] = useState("");
  const [uploadedImage, setUploadedImage] = useState(null);

  const onDrop = (acceptedFiles) => {
    // Handle the uploaded image file here
    setUploadedImage(acceptedFiles);
  };

  const { getRootProps, getInputProps } = useDropzone({
    accept: "image/*",
    onDrop,
  });

  const removeImage = () => {
    // Remove the uploaded image
    setUploadedImage(null);
  };

  return (
    <div>
      <Sidebar />
      <div className="">
        <Header />
        <div className="page__container_wrapper news__events">
          {addNewsUpdatesBox === 0 && (
            <>
              <div className="newslist__header">
                <h2>
                  News and Updates{" "}
                  <span
                    className="addnew__newsUpdate_btn"
                    onClick={addNewsUpdates}
                  >
                    <img src={AddNewImg} alt="-" /> Add New
                  </span>
                </h2>
                <div className="newsfilter__main_wrap">
                  <div className="newsfilter__filter_fields">
                    <label htmlFor="newsFilter">News</label>
                    <select
                      id="newsFilter"
                      value={filterNews}
                      onChange={handleNewsFilterChange}
                      className="form-select"
                    >
                      <option value="All">All</option>
                      <option value="Published">Published</option>
                      <option value="Archive">Archive</option>
                    </select>
                  </div>

                  <div className="newsfilter__filter_fields">
                    <label htmlFor="typeFilter">Types</label>
                    <select
                      id="typeFilter"
                      value={filterType}
                      onChange={handleTypeFilterChange}
                      className="form-select"
                    >
                      <option value="All">All</option>
                    </select>
                  </div>
                  <div className="newsfilter__filter_fields">
                    <label htmlFor="datePicker">Date :</label>
                    <input
                      type="date"
                      id="datePicker"
                      value={filterDate || ""}
                      onChange={handleDateFilterChange}
                    />
                  </div>
                </div>
              </div>

              <div className="newsandupdate__list_main">
                <ul className="card__newsUpdated_wrap">
                  {filteredData.map((filter) => (
                    <li key={filter.id}>
                      <img
                        src={
                          process.env.REACT_APP_API_URL +
                          "/" +
                          filter?.images[0]?.file_name
                        }
                        alt="-"
                      />
                      <div className="content__box_main_wrap">
                        <div className="content__box_category_name">
                          {filter?.newsType}
                        </div>
                        <div className="content__box_category_title">
                          {filter?.newsTitle}
                        </div>
                        <div className="content__box_category_description">
                          {filter?.description}
                        </div>
                        <div className="content__box_footer">
                          <div className="content__box_auther">
                            By {filter?.created_by}
                          </div>
                          <div className="content__box_time_actionbtns">
                            <div className="content__box_time_col">
                              {filter?.created_at}
                            </div>
                            <div className="content__box_actionbtns">
                              <button>
                                <img src={DeleteImg} alt="-" />
                              </button>
                              <button>
                                <img src={EditImage} alt="-" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {addNewsUpdatesBox === 1 && (
            <div className="addnewsupdates__main_wrapper">
              <div className="addnewsupdates__header_wrap">
                <h2>Add News and Updates</h2>
              </div>
              <div className="addnewsupdates__body_wrap">
                <div className="addnewsupdates__left__fields_box">
                  <div className="addnewsupdates__left__fields_box_col">
                    <div className="addnewsupdates__NewsType">
                      <label>News Type</label>
                      <input
                        type="text"
                        value={text1}
                        onChange={(e) => setText1(e.target.value)}
                      />
                    </div>
                    <div className="addnewsupdates__title_field">
                      <label>Title</label>
                      <input
                        type="text"
                        value={text2}
                        onChange={(e) => setText2(e.target.value)}
                      />
                    </div>
                    <div className="addnewsupdates__image_upload">
                      <label>Upload Photo/Video</label>
                      <div
                        {...getRootProps()}
                        className={
                          uploadedImage
                            ? " dropzone haveImage"
                            : "dropzone noImage"
                        }
                      >
                        <input {...getInputProps()} />
                        {uploadedImage ? (
                          uploadedImage.map((img) => (
                            <>
                              <img
                                src={URL.createObjectURL(img)}
                                alt="Uploaded"
                                className="uploaded-image"
                              />
                              <button onClick={removeImage}>+</button>
                            </>
                          ))
                        ) : (
                          <p className="empty__image">
                            <span>+</span>upload
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="addnewsupdates__right_description_box">
                  <label>Description</label>
                  <ReactQuill
                    value={policyContent}
                    onChange={handlePolicyChange}
                    modules={{
                      toolbar: [
                        [{ header: "1" }, { header: "2" }],
                        ["bold", "italic", "underline", "strike"],
                        [{ list: "ordered" }, { list: "bullet" }],
                        ["link", "image"],
                        ["clean"],
                      ],
                    }}
                  />
                </div>
              </div>
              <div className="addnewsupdates__footer_wrap">
                <div className="addnewsupdates__footer_savDraft_btn">
                  Save in Draft
                </div>
                <div className="addnewsupdates__footer_cancel_publish_box">
                  <div className="addnewsupdates__footer_cancel_btn">
                    Cancel
                  </div>
                  <div
                    className="addnewsupdates__footer_publish_btn"
                    onClick={handleSubmit}
                  >
                    Publish
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsList;
