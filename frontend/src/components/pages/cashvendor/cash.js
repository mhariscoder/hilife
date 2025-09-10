import React, { useEffect, useState } from "react";
import Flags from "react-flags-select";
import Header from "../cashheader/headerInner";
import Sidebar from "../leftsidebar/sidebar";
import "./cash.css";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
import { getData } from "../../../services/data";
import { setEvents } from "../../../store/slices/event";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  calculateTotalAfterAction,
  removeFromCart,
  setCustomer,
  setEventId,
} from "../../../store/slices/cart";
import sampleChairs from './sampleChairs.json';
import sampleJson from './sampleJson.json';

const countryLabels = { US: "+1", PK: "+92", IN: "+91" };
const countryCodes = Object.keys(countryLabels);

const Cash = () => {
  const [countryCode, setCountryCode] = useState("PK");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [locationType, setLocationType] = useState("");
  const [showZoomIcon, setshowZoomIcon] = useState(true);
  const [canvasItem, setCanvasItem] = useState(0);
  const [canvasZoom, setCanvasZoom] = useState("1");
  const [usersSearch, setUsersSearch] = useState([]);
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
  const [json, setJson] = useState(sampleJson);
  const [chairs, setChairs] = useState(sampleChairs);

  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const { editor, onReady, fabric } = useFabricJSEditor();

  const events = useSelector((state) => state.event.data);
  const totalAmount = useSelector(state => state.cart.subTotal) + useSelector(state => state.cart.vat) - useSelector(state => state.cart.discount_amount);
  const currency = useSelector(state => state.cart.currency);
  const totalTickets = useSelector(state => state.cart.items).length;
  const customer = useSelector(state => state.cart.customer);
  const eventId = useSelector(state => state.cart.eventId);

  useEffect(() => {
    if (eventId && events)
      getData("event_seating_map/byEvent/" + eventId).then((res) => {
        setJson(res.data.template_json);
      });
  }, [eventId, events]);

  useEffect(() => {
    getData("events", setEvents);
  }, []);

  const loadCanvasJson = async (_json, _canvasItemNo) => {
    if (editor?.canvas) {
      await editor.canvas.loadFromJSON(_json, () => {
        editor.canvas.renderAll();
        setCanvasItem(_canvasItemNo);
      });
    }
  };

  const handleCanvasZoomIn = () => {
    let findIndex = canvasZoomList.findIndex((x) => x.value === canvasZoom);
    let zoomInObj = canvasZoomList[findIndex + 1];

    if (zoomInObj != undefined) {
      editor.canvas.setZoom(zoomInObj?.value);
      setCanvasZoom(zoomInObj?.value);
    }
  };

  const handleCanvasZoomOut = () => {
    let findIndex = canvasZoomList.findIndex((x) => x.value === canvasZoom);
    let zoomOutObj = canvasZoomList[findIndex - 1];

    if (zoomOutObj != undefined) {
      editor.canvas.setZoom(zoomOutObj?.value);
      setCanvasZoom(zoomOutObj?.value);
    }
  };

  const doubleClickEvent = async (event) => {
    if (event?.target && event?.target?.objType === "section") {
      // if parent screen
      if (canvasItem === 1) {
        const json = json?.find((x) => x.id === event?.target?.id)?.json;
        console.log("json", json);
        loadCanvasJson(json, 2);
      }
    }
  };

  const handleDoubleClick = () => {
    if (editor && editor.canvas) {
      editor.canvas.on("mouse:dblclick", doubleClickEvent);
    }
  };

  const handleDisableDoubleClick = () => {
    if (editor && editor.canvas) {
      // Remove the event listener to prevent memory leaks
      editor.canvas.off("mouse:dblclick", doubleClickEvent);
    }
  };

  const handleBackward = () => {
    if (canvasItem === 2) {
      const _json = json?.find((x) => x.id === null)?.json;

      loadCanvasJson(_json, 1);
    }
  };

  // Function to handle the dropdown change
  const handleSelectChange = (e) => {
    dispatch(setEventId(e.target.value));
  };

  const falseAllActionsFromObject = (object = null) => {
    if(object !== null) {
      object?.set({ isBooked: false, isReserved: false, isDisabled: false });
    }
  };

  const handleBooking = async (booking = true) => {
    var activeObject = editor?.canvas?.getActiveObject();

    if(activeObject && activeObject.type === 'group' && activeObject?.objType === 'chair') {

      // Iterate through the objects in the group to find the child object you want to change the color of
      activeObject.forEachObject(function (childObject) {
          // Assuming you have some condition to identify the child object you want to change the color of, e.g., by its type or name
          if (childObject.type === 'rect') {
            if(booking && (activeObject?.isBooked === false || activeObject?.isBooked === undefined)) {
              // origin fill
              // if(activeObject?.isBooked === undefined) childObject.set({ initFill: childObject.fill });

              // Change the color of the child object
              childObject.set({ prevFill: childObject.fill  });
              childObject.set({ fill: 'grey' });
            }
            // else if(!booking && activeObject?.isBooked !== undefined) {
            //   // childObject.set({ fill: childObject.prevFill  });
            //   childObject.set({ fill: childObject.initFill  });
              
            //   console.log('childObject', childObject)
            // }

          }
      });

      await falseAllActionsFromObject(activeObject);

      if(booking && !activeObject?.isBooked) activeObject.set({ isBooked: true });
      // else if(!booking && activeObject?.isBooked && activeObject?.isBooked !== undefined) activeObject.set({ isBooked: false });

      // Call setCoords() on the group to update its coordinates
      activeObject.setCoords();

      // Update the canvas to reflect the changes
      editor.canvas.renderAll();
      
      console.log('activeObject', activeObject)
      console.log('id', activeObject.id)
      console.log('price', activeObject.data?.price[0])
    }
  };

  const handleReserve = async(reserve = true) => {
    var activeObject = editor?.canvas?.getActiveObject();

    if(activeObject && activeObject.type === 'group' && activeObject?.objType === 'chair') {

      // Iterate through the objects in the group to find the child object you want to change the color of
      activeObject.forEachObject(function (childObject) {
          // Assuming you have some condition to identify the child object you want to change the color of, e.g., by its type or name
          if (childObject.type === 'rect') {
            if(reserve && (activeObject?.isReserved === false || activeObject?.isReserved === undefined)) {
              // origin fill
              // if(activeObject?.isReserved === undefined) childObject.set({ initFill: childObject.fill });

              // Change the color of the child object
              childObject.set({ prevFill: childObject.fill  });
              childObject.set({ fill: '#606060' });
            }
            // else if(!reserve && activeObject?.isReserved !== undefined) {
            //   // childObject.set({ fill: childObject.prevFill  });
            //   childObject.set({ fill: childObject.initFill  });
            // }

          }
      });

      await falseAllActionsFromObject(activeObject);

      if(reserve && !activeObject?.isReserved) activeObject.set({ isReserved: true });
      // else if(!reserve && activeObject?.isReserved && activeObject?.isReserved !== undefined) activeObject.set({ isReserved: false });

      // Call setCoords() on the group to update its coordinates
      activeObject.setCoords();

      // Update the canvas to reflect the changes
      editor.canvas.renderAll();
      
      console.log('activeObject', activeObject)
      console.log('id', activeObject.id)
      console.log('price', activeObject.data?.price[0])
    }
  };

  const handleDisable = async (disable = true) => {
    var activeObject = editor?.canvas?.getActiveObject();

    if(activeObject && activeObject.type === 'group' && activeObject?.objType === 'chair') {

      // Iterate through the objects in the group to find the child object you want to change the color of
      activeObject.forEachObject(function (childObject) {
          // Assuming you have some condition to identify the child object you want to change the color of, e.g., by its type or name
          if (childObject.type === 'rect') {
            if(disable && (activeObject?.isDisabled === false || activeObject?.isDisabled === undefined)) {
              // origin fill
              // if(activeObject?.isDisabled === undefined) childObject.set({ initFill: childObject.fill });

              // Change the color of the child object
              childObject.set({ prevFill: childObject.fill  });
              childObject.set({ fill: 'lightgray' });
            }
            // else if(!disable && activeObject?.isDisabled !== undefined) {
            //   // childObject.set({ fill: childObject.prevFill  });
            //   childObject.set({ fill: childObject.initFill  });
            // }

          }
      });

      await falseAllActionsFromObject(activeObject);

      if(disable && !activeObject?.isDisabled) activeObject.set({ isDisabled: true });
      // else if(!disable && activeObject?.isDisabled && activeObject?.isDisabled !== undefined) activeObject.set({ isDisabled: false });

      // Call setCoords() on the group to update its coordinates
      activeObject.setCoords();

      // Update the canvas to reflect the changes
      editor.canvas.renderAll();
      
      console.log('activeObject', activeObject)
      console.log('id', activeObject.id)
      console.log('price', activeObject.data?.price[0])
    }
  };

  const handleFalseAllActions = () => {
    var activeObject = editor?.canvas?.getActiveObject();
    console.log('activeObject', activeObject)

    activeObject.forEachObject(function (childObject) {
      if (childObject.type === 'rect' && childObject.initFill !== undefined) {
        childObject.set({ fill: childObject.initFill  });
      }
    });

    activeObject.set({
      isBooked: false,
      isReserved: false,
      isDisabled: false,
    });

    // Call setCoords() on the group to update its coordinates
    activeObject.setCoords();

    // Update the canvas to reflect the changes
    editor.canvas.renderAll();
  };

  useEffect(() => {
    const _json = json?.find(x => x.id === null)?.json;

    console.log('_json', _json)
    
    json.forEach((o, i) => {
      chairs.forEach((_co, _ci) => {
        let findObject = o?.json?.objects?.find(x => x.id === _co?.id);
        if(findObject !== undefined) {
          if( _co?.isBooked ) findObject.isBooked = _co?.isBooked;
          if( _co?.isReserved ) findObject.isReserved = _co?.isReserved;
          if( _co?.isDisabled ) findObject.isDisabled = _co?.isDisabled;

          findObject?.objects?.forEach(async (_o) => {
            if (_o.type === 'rect') {
              // _o.prevFill = await JSON.parse(JSON.stringify(_o.fill));
              if( _co?.isBooked ) _o.fill = 'grey';
              else if( _co?.isReserved ) _o.fill = '#606060';
              else if( _co?.isDisabled ) _o.fill = 'lightgray';
            }
          });
        }
      });
      editor?.canvas.renderAll();
    });
  }, [cartItems, editor]);

  useEffect(() => {
    const _json = json?.find((x) => x.id === null)?.json;
    loadCanvasJson(_json, 1);
  }, [editor?.canvas, json]);

  useEffect(() => {
    editor?.canvas.getObjects().forEach((object) => {
      object.hoverCursor = "pointer";
      object.selectable = false;
      object.off("mousedown");
      if (object.isBooked) {
        object.forEachObject(function (childObject) {
          if (childObject.type === "rect") {
            childObject.set({ prevFill: childObject.fill });
            childObject.set({ fill: "#58677d" });
          }
        });
      } else if (object.isReserved) {
        object.forEachObject(function (childObject) {
          if (childObject.type === "rect") {
            childObject.set({ prevFill: childObject.fill });
            childObject.set({ fill: "#606060" });
          }
        });
      } else if (object.isDisabled) {
        object.forEachObject(function (childObject) {
          if (childObject.type === "rect") {
            childObject.set({ prevFill: childObject.fill });
            childObject.set({ fill: "lightgray" });
          }
        });
      } else {
        object.on("mousedown", ({ e, target }) => {
          if (!target?.isSelected) {
            target.set({ isSelected: true });
            target.forEachObject(function (childObject) {
              if (childObject.type === "rect") {
                childObject.set({ prevFill: childObject.fill });
                childObject.set({ fill: "grey" });
              }
            });
            dispatch(
              calculateTotalAfterAction({
                action: addToCart,
                data: {
                  ticket: target?.id,
                  section: target.parentId ?? "-",
                  row: target.data.title[0].substring(0, 1),
                  seat: target.data.title[0].substring(1),
                  price: target.data.price[0],
                  quantity: 1,
                  eventId: eventId,
                  eventVat: events.filter((x) => x.id == eventId)[0]?.vat ?? 0,
                  currency:
                    events.filter((x) => x.id == eventId)[0]?.currency?.length > 0 ? events.filter((x) => x.id == eventId)[0]?.currency : "$",
                },
              })
            );
          } else if (target?.isSelected) {
            target.forEachObject(function (childObject) {
              if (childObject.type === "rect") {
                childObject.set({ fill: childObject.prevFill });
              }
            });
            dispatch(
              calculateTotalAfterAction({
                action: removeFromCart,
                data: target.id,
              })
            );
            target.set({ isSelected: false });
          }
          editor.canvas.renderAll();
        });
      }

    });
    editor?.canvas.renderAll();
  }, [editor]);

  useEffect(() => {
    if (cartItems?.length === 0) {
      editor?.canvas.getObjects().forEach((object) => {
        object.set({ isSelected: false });
        object.forEachObject(function (childObject) {
          if (childObject.type === "rect" && childObject.prevFill) {
            childObject.set({ fill: childObject.prevFill });
          }
        });
      });
      editor?.canvas.renderAll();
    } else {
      editor?.canvas.getObjects().forEach((object) => {
        if (
          cartItems?.filter((item) => item.ticket === object.id).length > 0 &&
          (!object.isSelected || object.isSelected === undefined)
        ) {
          object.set({ isSelected: true });
          object.forEachObject(function (childObject) {
            if (childObject.type === "rect") {
              childObject.set({ prevFill: childObject.fill });
              childObject.set({ fill: "grey" });
            }
          });
        } else if (
          cartItems.filter((item) => item.ticket === object.id).length === 0 &&
          object.isSelected
        ) {
          object.set({ isSelected: false });
          object.forEachObject(function (childObject) {
            if (childObject.type === "rect") {
              childObject.set({ fill: childObject.prevFill });
            }
          });
        }
      });
      editor?.canvas.renderAll();
    }
    editor?.canvas.renderAll();
  }, [cartItems, editor]);

  useEffect(() => {
    if (canvasItem === 1) {
      handleDoubleClick();
    }
    return () => {
      handleDisableDoubleClick();
    };
  }, [canvasItem, editor?.canvas]);


  // const countryLabels = { data1: "090078601", data2: "0311292482224", data3: "1215455212121" };

  // const countryCodes = Object.keys(countryLabels);

  const [suggestions, setSuggestions] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const handlePhoneNumberChange = (e) => {
    const value = e.target.value;
    setInputValue(value);

    if (value.length > 4) {
      getData('users/' + countryLabels[countryCode].slice(1) + value).then((res) => {
        if (res.data && res.data.length > 0) {
          setSuggestions(res.data);
        }
      });
    }
  };

  const handleSuggestionSelect = (suggestion) => {
    setInputValue(suggestion.phone.slice(2));
    dispatch(setCustomer(suggestion));
    setSuggestions([]);
  };

  return (
    <div className="cash__vander_main">
      <Header />
      <Sidebar />
      <div className="content-container drawer-container"></div>
      <div className="page__container_wrapper">
        <div className="heading-container">
          <h2 className="cash-heading">Cash Vendor</h2>
          <select
            className="select-container form-select"
            value={eventId ?? ""}
            onChange={handleSelectChange}
          >
            <option disabled value={""}>
              Select Event
            </option>
            {events.map((e, i) => (
              <option key={e.id.toString() + i} value={e.id}>
                {e.name}
              </option>
            ))}
          </select>
        </div>
        <div className="cash-form">
          <h3 className="cash__form_title">Buyers Detail</h3>

          <div className="cash__form_left_fields">
            <div className="country-container inputformPhone">
              <label htmlFor="phone">Phone:</label>
              <Flags
                id="phone"
                selected={countryCode}
                onSelect={(code) => setCountryCode(code)}
                countries={countryCodes}
                customLabels={countryLabels}
              />
              <input
                type="text"
                placeholder="Enter Phone Number"
                value={customer.phone}
                onChange={handlePhoneNumberChange}
              />
              {inputValue && suggestions.length > 0 && (
                <ul className="suggestions">
                  {suggestions.map((suggestion) => (
                    <li
                      key={suggestion.phone}
                      onClick={() => handleSuggestionSelect(suggestion)}
                    >
                      {suggestion.phone}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="input-element">
              <label htmlFor="Name">Name:</label>
              <input
                type="text"
                id="Name"
                placeholder="Enter Name"
                disabled
                value={customer.first_name + " " + customer.last_name}
              />
              <label htmlFor="Email">Email:</label>
              <input
                type="text"
                id="Email"
                placeholder="Enter Email"
                value={customer.email}
                disabled
              />
              <label htmlFor="locationType">Location:</label>
              <input
                id="locationType"
                type="text"
                placeholder="Enter Location Type"
                value={locationType}
                onChange={(e) => setLocationType(e.target.value)}
              />
            </div>
          </div>
          <div className="cash__form_right_seatField">
            <button type="button" onClick={handleBackward}>
              Backward
            </button>

            {showZoomIcon && (
              <div className="zoom__main_box">
                <i
                  onClick={handleCanvasZoomIn}
                  className="fas fa-search-plus zoom-icon"
                  aria-hidden="true"
                ></i>
                <i
                  onClick={handleCanvasZoomOut}
                  className="fas fa-search-minus zoom-icon"
                  aria-hidden="true"
                ></i>
              </div>
            )}

            <div
              className="canvas__wrapper"
              style={{
                minHeight: "650px",
              }}
            >
              <FabricJSCanvas className="sample-canvas" onReady={onReady} />
            </div>
          </div>
        </div>
        <div className="total-container">
          <p>
            Total Ticket: <span>{totalTickets}</span>
          </p>
          <p>
            Total Amount:<span> {currency}{parseFloat(totalAmount).toFixed(2)}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cash;
