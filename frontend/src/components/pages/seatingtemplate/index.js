import React, { useState, useEffect, useRef } from "react";
import Filters from "./filter";
import Sidebar from "../leftsidebar/sidebar";
import NoSeatingObject from "./noseatingobject";
import {
  Row,
  Col,
  FormSelect,
  FormLabel,
  FormGroup,
  Button,
} from "react-bootstrap";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
import { CirclePicker } from "react-color";
import { useNavigate, useLocation } from "react-router-dom";
import Header from "../header/headerInner";
import Accordion from "./components/seatingTemplate";
import "./filter.css";
import "./seatingtemplate.css";
import { getData, postData } from "../../../services/data";
import { setSeating } from "../../../store/slices/seating";
import { useSelector } from "react-redux";

const sampleObj = {
  title: "New section name...",
  symbol: "Symbol",
  color: "#4dc978",
  tickets: [
    {
      id: 0,
      type: "Hello",
      numberOfTickets: "98",
      from: "1",
      to: "10",
    },
    {
      id: 1,
      type: "Test",
      numberOfTickets: "311",
      from: "1",
      to: "10",
    },
    {
      id: 2,
      type: "1",
      numberOfTickets: "1",
      from: "1",
      to: "1",
    },
  ],
};

const SeatingTemplate = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const stateData = location.state;

  const [tab, setTab] = useState(true);
  const [canvasZoom, setCanvasZoom] = useState("1");
  const [canvasZoomList, setCanvasZoomList] = useState([
    { name: "10%", value: "0.1" },
    { name: "20%", value: "0.2" },
    { name: "30%", value: "0.3" },
    { name: "40%", value: "0.4" },
    { name: "50%", value: "0.5" },
    { name: "60%", value: "0.6" },
    { name: "70%", value: "0.7" },
    { name: "80%", value: "0.8" },
    { name: "90%", value: "0.9" },
    { name: "100%", value: "1" },
    { name: "110%", value: "1.1" },
    { name: "120%", value: "1.2" },
    { name: "130%", value: "1.3" },
    { name: "140%", value: "1.4" },
    { name: "150%", value: "1.5" },
    { name: "160%", value: "1.6" },
    { name: "170%", value: "1.7" },
    { name: "180%", value: "1.8" },
    { name: "190%", value: "1.9" },
    { name: "200%", value: "2" },
  ]);
  const [panels, setPanels] = useState([
    true, // create template
    false, // noseating
  ]);
  const [templates, setTemplates] = useState([
    { name: "seating", active: false },
    { name: "no-seating", active: false },
  ]);
  const [eventStyle, seteventStyle] = useState("seating");
  const [templateName, setTemplateName] = useState("New template");
  const [canvas, setCanvas] = useState("single");
  const [disableCanvas, setDisableCanvas] = useState(false);
  const [inputTicketType, setInputTicketType] = useState([
    { id: 0, type: "", numberOfTickets: "100", from: "", to: "" },
  ]);
  const [cropImage, setCropImage] = useState(true);
  const [noSeatingText, setNoSeatingText] = useState("New section name...");
  const [noSeatingSymbol, setNoSeatingSymbol] = useState("Symbol");
  const [numberOfTickets, setNumberOfTickets] = useState(0);
  const [fromToText, setFromToText] = useState("");
  const [selectedColor, setSelectedColor] = useState("#4dc978");
  const [shapeStyle, setShapeStyle] = useState("square");
  const [isNoSeatingSection, setIsNoSeatingSection] = useState(false);
  const [pageTitle, setPageTitle] = useState("");

  const { editor, onReady, fabric } = useFabricJSEditor();

  const seatings = useSelector((state) => state.seating.data);

  useEffect(() => {
    getData("seating_template", setSeating);
  }, []);

  const handleShapeStyle = (event) => {
    setShapeStyle(event.target.value);
  };

  const createCustomObject = () => {
    if (editor) {
      // Create a custom object (a simple rectangle)
      const rect = new window.fabric.Rect({
        // Use window.fabric.Rect
        left: 0,
        top: 0,
        width: 800,
        height: 450,
        borderRadius: 350,
        rx: 30,
        ry: 30,
        fill: selectedColor,
      });

      // Create an IText object (editable text)
      const _noSeatingText = new window.fabric.IText(noSeatingText, {
        left: rect?.left + 100,
        top: rect?.top + 100,
        fill: "white", // Text color
        fontSize: 36, // Text font size
      });

      _noSeatingText.on("mousedown", (event) => {
        if (event.target === _noSeatingText) {
          _noSeatingText.enterEditing();
          _noSeatingText.selectAll();
          editor.canvas.renderAll();
        }
      });

      // Create a text object
      const _noSeatingSymbol = new window.fabric.Text(noSeatingSymbol, {
        left: _noSeatingText?.width + _noSeatingText?.left + 5,
        top: _noSeatingText?.top,
        fill: "white", // Text color
        fontSize: 36, // Text font size
      });

      let sumOfTickets = 0;
      let fromToText = "";
      inputTicketType.forEach(function (value, index) {
        if (value.numberOfTickets.length > 0)
          sumOfTickets += parseInt(value.numberOfTickets);
        fromToText += "From " + value.from + "-" + " To " + value.to + "\n";
      });

      // Create a text object
      const _noSeatingNumberOfTickets = new window.fabric.Text(
        sumOfTickets + " Tickets \n" + fromToText,
        {
          left: rect?.left + 100,
          top: rect?.top + 150,
          fill: "white", // Text color
          fontSize: 36, // Text font size
          useNative: true,
        }
      );

      let obj = [
        rect,
        _noSeatingText,
        _noSeatingSymbol,
        _noSeatingNumberOfTickets,
      ];

      // Add the custom object to the canvas
      editor.canvas.add(...obj);

      // Render the canvas
      editor.canvas.requestRenderAll();
    }
  };

  const removeSelectedObject = () => {
    editor.canvas.remove(editor.canvas.getActiveObject());
  };

  const handleCanvasZoom = (event) => {
    // editor.canvas.setZoom(event.target.value);
    setCanvasZoom(event.target.value);
  };

  const handleCanvasZoomIn = () => {
    let findIndex = canvasZoomList.findIndex((x) => x.value === canvasZoom);
    let zoomInObj = canvasZoomList[findIndex + 1];

    if (zoomInObj != undefined) {
      // editor.canvas.setZoom(zoomInObj?.value);
      setCanvasZoom(zoomInObj?.value);
    }
  };

  const handleCanvasZoomOut = () => {
    let findIndex = canvasZoomList.findIndex((x) => x.value === canvasZoom);
    let zoomOutObj = canvasZoomList[findIndex - 1];

    if (zoomOutObj != undefined) {
      // editor.canvas.setZoom(zoomOutObj?.value);
      setCanvasZoom(zoomOutObj?.value);
    }
  };

  const handleEventStyle = (event) => {
    let value = event.target.value;

    setDisableCanvas(false);
    if (value === "no-seating") {
      setDisableCanvas(true);
    }

    seteventStyle(value);
  };

  const handleTicketType = (event, object, field) => {
    let _inputTicketType = [...inputTicketType];
    let findInputTicketTypeIndex = _inputTicketType.findIndex(
      (x) => x.id === object.id
    );

    if (findInputTicketTypeIndex !== -1) {
      _inputTicketType[findInputTicketTypeIndex][field] = event.target.value;

      setInputTicketType(_inputTicketType);
    }
  };

  useEffect(() => {
    let totalTickets = 0;
    let totalTicketText = "";

    inputTicketType.forEach((o, i) => {
      if (o.numberOfTickets?.length > 0)
        totalTickets += parseInt(o.numberOfTickets);

      if (o.from?.length > 0 && o.to?.length > 0)
        totalTicketText +=
          "Ticket Type " +
          o.type +
          "<br/>" +
          "From " +
          o.from +
          " -" +
          " To " +
          o.to +
          "<br/><br/>";
    });
    setNumberOfTickets(totalTickets);
    setFromToText(totalTicketText);
  }, [inputTicketType]);

  const handleColorChange = (color) => {
    setSelectedColor(color.hex); // Store the selected color in state
  };

  const disabledAllPanels = () => {
    const updatedPanels = panels?.map(() => false);
    setPanels(updatedPanels);

    return updatedPanels;
  };

  const init = () => {
    // reset panels
    let _panels = panels?.map(() => false);
    _panels[0] = true;
    setPanels(_panels);

    // reset all fields
    seteventStyle("seating");
    setDisableCanvas(false);
    setIsNoSeatingSection(false);
    setPageTitle("");
  };

  const handleCreateTemplate = async () => {
    let templateType = eventStyle;

    const updatedTemplates = [...templates];

    const templateIndex = updatedTemplates.findIndex(
      (template) => template.name === templateType
    );

    if (templateIndex !== -1) {
      for (let i = 0; i < updatedTemplates.length; i++) {
        if (i === templateIndex) {
          updatedTemplates[i].active = true;
        } else {
          updatedTemplates[i].active = false;
        }
      }

      setTemplates(updatedTemplates);
    }

    // wait for 'disabledAllPanels' to complete
    await disabledAllPanels();

    if (eventStyle === "no-seating") {
      setPageTitle("No Seating Template");
      setPanels([false, true]);
    } else if (eventStyle === "seating" && canvas === "single") {
      navigate("/seating-template/single", {
        state: {
          templateName: templateName,
        },
      });
    } else if (eventStyle === "seating" && canvas === "multiple") {
      navigate("/seating-template/multiple", {
        state: {
          templateName: templateName,
        },
      });
    }
  };

  const addInputTicketType = () => {
    setInputTicketType([
      ...inputTicketType,
      {
        id: inputTicketType?.length,
        type: "",
        numberOfTickets: "",
        from: "",
        to: "",
      },
    ]);
  };

  const removeInputTicketType = (inputId) => {
    const updatedInputTicketType = [...inputTicketType];
    let filteredInputTicketType = updatedInputTicketType.filter(
      (x) => x.id !== inputId
    );

    setInputTicketType(filteredInputTicketType);
  };

  const publishNow = async () => {
    console.log("PUBLISH NOW");
    const noSeatingObj = {
      title: noSeatingText,
      symbol: noSeatingSymbol,
      color: selectedColor,
      tickets: inputTicketType,
    };
    // const seats_json = noSeatingObj.tickets.forEach(t=>{

    // })
    // postData("seating_template", undefined, {
    //   event_style: "no seating",
    //   name: noSeatingObj.title,
    //   template_json: JSON.parse(noSeatingObj),
    //   seats_json: JSON.parse(noSeatingObj),
    // });
    console.log("noSeatingObj", noSeatingObj);
  };

  const loadData = async (obj) => {
    await setNoSeatingText(obj.title);
    await setNoSeatingSymbol(obj.symbol);
    await setSelectedColor(obj.color);
    await setInputTicketType(obj.tickets);
    await setIsNoSeatingSection(true);
  };
  const handleEdit = (seating) => {
    if (seating.event_style === "no seating") {
      loadData(seating.template_json);
      seteventStyle(seating.event_style);
      setTemplateName(seating.name);
      panels[1] = true;
      //load canvas
    } else {
      if (seating.canvase === "single") {
      } else if (seating.canvase === "multiple") {
      }
    }
    console.log("Edit clicked");
  };

  const handleDelete = () => {
    // Add your delete logic here
    console.log("Delete clicked");
  };

  useEffect(() => {
    // if no-seating
    if (panels[1] === true) loadData(sampleObj);
  }, [panels]);

  useEffect(() => {
    init();
  }, [tab]);

  useEffect(() => {
    if (!isNoSeatingSection) init();
  }, [isNoSeatingSection]);

  return (
    <div>
      <Sidebar />
      <div className="">
        <Header />

        <div className="page__container_wrapper ticket__page">
          <Filters pageTitle={pageTitle} />

          <div className="seatingtemplate__main_wrap">
            <div className="tab-header">
              <a
                className={"nav-link " + (tab && "active")}
                onClick={() => setTab(true)}
              >
                Templates
              </a>
              <a
                className={"nav-link " + (!tab && "active")}
                onClick={() => setTab(false)}
              >
                Create New
              </a>
            </div>
            <div className="tab-body">
              {tab && (
                <div className="templates">
                  <div className="form__main_template_content">
                    <div className="create__template_form">
                      {seatings?.map((s) => (
                        <Accordion
                          title={s.name}
                          onEdit={handleEdit}
                          onDelete={handleDelete}
                        />
                      ))}
                    </div>

                    <div className="canvas__wrapper">
                      <div className="canvas__navigation">
                        <Row>
                          <Col lg={3}>
                            <div className="canvas__container__custom">
                              <div className="canvas__zoom">
                                <button className="fa fa-search-plus"></button>
                                <FormSelect
                                  className="canvas__zoomselect"
                                  onChange={handleCanvasZoom}
                                  value={canvasZoom}
                                >
                                  <option value="100%">100%</option>
                                  <option value="125%">125%</option>
                                  <option value="150%">150%</option>
                                  <option value="175%">175%</option>
                                </FormSelect>
                                <button className="fa fa-search-minus"></button>
                              </div>
                            </div>
                          </Col>
                          <Col lg={9}>
                            <Row className="flex-row-reverse">
                              <Col lg={3}></Col>
                            </Row>
                          </Col>
                        </Row>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {!tab && (
                <div className="create-new">
                  <Row>
                    <Col lg={2}>
                      {panels[0] && (
                        <div className="create-template">
                          <FormGroup className="mb-4">
                            <FormLabel>Event Style</FormLabel>
                            <FormSelect
                              onChange={handleEventStyle}
                              value={eventStyle}
                            >
                              <option value="seating">Seating</option>
                              <option value="no-seating">No Seating</option>
                            </FormSelect>
                          </FormGroup>

                          <FormGroup className="mb-4">
                            <FormLabel>Canvas</FormLabel>
                            <FormSelect
                              disabled={disableCanvas && true}
                              onChange={(event) =>
                                setCanvas(event.target.value)
                              }
                              value={canvas}
                            >
                              <option value="single">Single</option>
                              <option value="multiple">Multiple</option>
                            </FormSelect>
                          </FormGroup>

                          <FormGroup className="mb-4">
                            <FormLabel>Template Name</FormLabel>
                            <input
                              type="text"
                              placeholder=""
                              className="form-control"
                              value={templateName}
                              onChange={(event) =>
                                setTemplateName(event.target.value)
                              }
                            />
                          </FormGroup>

                          <FormGroup>
                            <Button
                              className="btn btn-theme"
                              onClick={handleCreateTemplate}
                            >
                              Create Template
                            </Button>
                          </FormGroup>
                        </div>
                      )}

                      {panels[1] && (
                        <div className="add-area">
                          <FormGroup className="mb-4">
                            <FormLabel>Section Name</FormLabel>
                            <input
                              type="text"
                              placeholder=""
                              className="form-control"
                              value={noSeatingText}
                              onChange={(event) =>
                                setNoSeatingText(event.target.value)
                              }
                            />
                          </FormGroup>

                          <FormGroup className="mb-4">
                            <FormLabel>Symbol</FormLabel>
                            <input
                              type="text"
                              placeholder=""
                              className="form-control"
                              value={noSeatingSymbol}
                              onChange={(event) =>
                                setNoSeatingSymbol(event.target.value)
                              }
                            />
                          </FormGroup>

                          <div className="tickettype__container">
                            {inputTicketType?.map((object, index) => {
                              return (
                                <div
                                  className="tickettype"
                                  key={object.id}
                                  id={object.id}
                                >
                                  {object.id != 0 && (
                                    <div className="seperator mb-4"></div>
                                  )}

                                  <FormGroup className="mb-4">
                                    <div className="d-flex">
                                      <FormLabel>Number of Tickets</FormLabel>
                                      {object.id != 0 && (
                                        <a
                                          href="#"
                                          title=""
                                          className="text-danger ms-auto text-decoration-none"
                                          onClick={() =>
                                            removeInputTicketType(object.id)
                                          }
                                        >
                                          Delete
                                        </a>
                                      )}
                                    </div>
                                    {/* <FormSelect 
                                          onChange={(event) => handleTicketType(event, object, 'numberOfTickets')} 
                                          value={object.numberOfTickets}
                                        >
                                          {numberOfTickets.map((val) => (
                                            <option key={val} value={val}>
                                              {val}
                                            </option>
                                          ))}
                                      </FormSelect> */}

                                    <input
                                      type="number"
                                      placeholder=""
                                      className="form-control"
                                      value={object.numberOfTickets}
                                      onChange={(event) =>
                                        handleTicketType(
                                          event,
                                          object,
                                          "numberOfTickets"
                                        )
                                      }
                                    />
                                  </FormGroup>

                                  <FormGroup className="mb-4">
                                    <FormLabel>Ticket Type</FormLabel>
                                    <input
                                      type="text"
                                      placeholder=""
                                      className="form-control"
                                      value={object.type}
                                      onChange={(event) =>
                                        handleTicketType(event, object, "type")
                                      }
                                    />
                                  </FormGroup>

                                  <Row>
                                    <Col lg={6}>
                                      <FormGroup className="mb-4">
                                        <FormLabel>From</FormLabel>
                                        <input
                                          type="number"
                                          placeholder=""
                                          className="form-control"
                                          value={object.from}
                                          onChange={(event) =>
                                            handleTicketType(
                                              event,
                                              object,
                                              "from"
                                            )
                                          }
                                        />
                                      </FormGroup>
                                    </Col>

                                    <Col lg={6}>
                                      <FormGroup className="mb-4">
                                        <FormLabel>To</FormLabel>
                                        <input
                                          type="number"
                                          placeholder=""
                                          className="form-control"
                                          value={object.to}
                                          onChange={(event) =>
                                            handleTicketType(
                                              event,
                                              object,
                                              "to"
                                            )
                                          }
                                        />
                                      </FormGroup>
                                    </Col>
                                  </Row>
                                </div>
                              );
                            })}
                          </div>

                          <button
                            type="button"
                            className="addmore mb-4"
                            onClick={addInputTicketType}
                          >
                            + Add more ticket type
                          </button>

                          <FormGroup className="mb-4">
                            <FormLabel>Color</FormLabel>
                            <CirclePicker
                              colors={[
                                "#ffc627",
                                "#00b3e3",
                                "#9b27ff",
                                "#4949d6",
                                "#4dc978",
                                "#d89e42",
                              ]}
                              onChange={handleColorChange}
                            />
                          </FormGroup>

                          <FormGroup className="d-flex align-items-center">
                            <Button
                              className="btn btn-theme px-4"
                              onClick={() => setIsNoSeatingSection(true)}
                            >
                              Add Area
                            </Button>
                            {isNoSeatingSection && (
                              <a
                                href="#"
                                title=""
                                className="text-danger ms-4 text-decoration-none"
                                onClick={() => setIsNoSeatingSection(false)}
                              >
                                Delete
                              </a>
                            )}
                          </FormGroup>
                        </div>
                      )}
                    </Col>

                    {/* <Col lg={1}></Col> */}

                    <Col lg={10}>
                      <div
                        className="canvas__wrapper"
                        style={{
                          borderRadius: "25px",
                        }}
                      >
                        <div className="canvas__navigation ms-0 ps-0">
                          <Row>
                            <Col lg={3}>
                              <div className="canvas__container__custom">
                                <div className="canvas__zoom">
                                  <button
                                    className="fa fa-search-plus"
                                    onClick={handleCanvasZoomIn}
                                  ></button>
                                  <FormSelect
                                    className="canvas__zoomselect"
                                    onChange={handleCanvasZoom}
                                    value={canvasZoom}
                                  >
                                    {canvasZoomList?.map((event) => (
                                      <option
                                        key={event.value}
                                        value={event.value}
                                      >
                                        {event.name}
                                      </option>
                                    ))}
                                  </FormSelect>
                                  <button
                                    className="fa fa-search-minus"
                                    onClick={handleCanvasZoomOut}
                                  ></button>
                                </div>
                              </div>
                            </Col>
                            {/* <Col lg={9}>
                              <Row className='flex-row-reverse'>
                                <Col lg={3}>
                                  <FormGroup className='mb-4'>
                                    <FormSelect onChange={handleShapeStyle} value={shapeStyle}>
                                      <option value="square">Square</option>
                                      <option value="circle">Circle</option>
                                      <option value="rectangle">Rectangle</option>
                                    </FormSelect>
                                  </FormGroup>
                                </Col>
                              </Row>
                            </Col> */}
                          </Row>
                        </div>

                        {/* <div className='my-4'> */}
                        {/* <button onClick={createCustomObject}>createCustomObject</button> */}
                        {/* <button onClick={removeSelectedObject} disabled={!cropImage}>Delete</button> */}
                        {/* </div> */}

                        {/* <FabricJSCanvas className="sample-canvas" onReady={onReady} /> */}

                        <div className="canvas__panel">
                          {isNoSeatingSection && (
                            <NoSeatingObject
                              shapeStyle={shapeStyle}
                              selectedColor={selectedColor}
                              canvasZoom={canvasZoom}
                              noSeatingText={noSeatingText}
                              noSeatingSymbol={noSeatingSymbol}
                              numberOfTickets={numberOfTickets}
                              fromToText={fromToText}
                            />
                          )}
                        </div>
                      </div>
                    </Col>
                  </Row>
                </div>
              )}

              {!tab && panels[1] && (
                <>
                  <div>
                    <div className="seperator my-4"></div>
                  </div>

                  <Row>
                    <Col lg={2}></Col>
                    <Col lg={10}>
                      <FormGroup className="d-flex align-items-center justify-content-end">
                        <Button
                          className="btn btn-theme px-4"
                          onClick={publishNow}
                        >
                          Publish Now
                        </Button>
                      </FormGroup>
                    </Col>
                  </Row>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatingTemplate;
