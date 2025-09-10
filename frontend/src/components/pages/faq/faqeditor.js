import React, { useEffect, useState } from "react";
import "react-quill/dist/quill.snow.css";
import "./faqeditor.css";
import Sidebar from "../leftsidebar/sidebar";
import Header from "../header/headerInner";
import ReactQuill from "react-quill";
import { useSelector } from "react-redux";
import { getData, postData } from "../../../services/data";
import { setFaqs } from "../../../store/slices/faq";

const defaultFaqList = [
  {
    qs: "Today is Sunday.And the weather is warm",
    ans: "Default Answer 1",
  },
  {
    qs: "Today is Sunday.And the weather is warm",
    ans: "Default Answer 2",
  },
  {
    qs: "Today is Sunday.And the weather is warm",
    ans: "Default Answer 3",
  },
  {
    qs: "Today is Sunday.And the weather is warm",
    ans: "Default Answer 4",
  },
  {
    qs: "Today is Sunday.And the weather is warm",
    ans: "Default Answer 5",
  },
  {
    qs: "Today is Sunday.And the weather is warm",
    ans: "Default Answer 6",
  },
];

const FaqEditor = () => {
  const faqs = useSelector((state) => state.faq.data);
  const [editorState, setEditorState] = useState("");
  const [faqItems, setFaqItems] = useState(defaultFaqList);
  const [question, setQuestion] = useState(defaultFaqList[0].qs); // Set the initial question
  const [selectedFaqIndex, setSelectedFaqIndex] = useState(-1);

  useEffect(() => {
    getData("faqs", setFaqs);
  }, []);

  const handleEditorChange = (value) => {
    setEditorState(value);
  };

  const handleAddToFAQList = () => {
    if (editorState.trim() !== "") {
      if (selectedFaqIndex !== -1) {
        const updatedFaqItems = [...faqItems];
        updatedFaqItems[selectedFaqIndex] = { qs: question, ans: editorState };
        setFaqItems(updatedFaqItems);
        setSelectedFaqIndex(-1); // Clear the selected FAQ index
      } else {
        // Add a new FAQ item
        setFaqItems([...faqItems, { qs: question, ans: editorState }]);
      }
      setEditorState("");
      setQuestion(defaultFaqList[0].qs); // Reset the question to the initial value
    }
  };

  const toggleDropdown = (index) => {
    setSelectedFaqIndex(index === selectedFaqIndex ? -1 : index);
  };

  const handleSubmit = () => {
    postData("faqs", undefined, {
      question: question,
      answer: editorState,
    }).then(() => getData("faqs", setFaqs));
  };

  return (
    <div>
      <Sidebar />
      <div className="">
        <Header />
        <div className="page__container_wrapper faqPage">
          <div className="faq__page_main_wrap">
            <div className="faq__page_main_header">
              <h2>FAQs</h2>
            </div>

            <div className="faq__page_body">
              <div className="faq__page_left_col">
                <div className="qs-container">
                  <input
                    type="text"
                    placeholder="Qs"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                  />
                </div>

                <div className="editor-container-main">
                  <div>
                    <ReactQuill
                      value={editorState}
                      onChange={handleEditorChange}
                    />
                  </div>
                </div>

                <div>
                  <button className="add-to-list-button" onClick={handleSubmit}>
                    Add to List
                  </button>
                </div>
              </div>

              <div className="faq__page_right_col">
                <div className="faq__page_faq_list">
                  <h4>Published List:</h4>
                  {faqs.map((item, index) => (
                    <div key={index} className="faq-item">
                      <div className="faq-rectangle">Q:</div>
                      <div className="faq-text">
                        <div className="faq-header">
                          <strong></strong>
                          {item.question}
                          <div className="faq-dropdown">
                            <button
                              className="faq-dropdown-btn"
                              onClick={() => toggleDropdown(index)}
                            >
                              &#8942;
                            </button>
                            {selectedFaqIndex === index ? (
                              <div className="faq-dropdown-content">
                                <button>Edit</button>
                                <button>Delete</button>
                                <button>Draft</button>
                                <button>Inactive</button>
                                <button>Close for Public</button>
                              </div>
                            ) : null}
                          </div>
                        </div>
                        {selectedFaqIndex === index ? (
                          <div className="faq-item-ans">
                            <strong>A: </strong>
                            {item.answer}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="save-publish-button-container">
                <button className="save-publish-button">
                  Save and Publish
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FaqEditor;
