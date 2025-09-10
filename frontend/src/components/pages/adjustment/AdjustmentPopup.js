import React, { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";

const AdjustmentPopup = ({ selectedOrder, onClose }) => {
  const [reference, setReference] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [uploadedImages, setUploadedImages] = useState([]);
  const { getRootProps, getInputProps } = useDropzone({
    accept: "image/*",
    onDrop: (acceptedFiles) => {
      // Append the new image to the existing array of uploaded images
      setUploadedImages([...uploadedImages, ...acceptedFiles]);
    },
  });


  if (!selectedOrder) {
    return null;
  }


    const removeImage = (index) => {
        const updatedImages = [...uploadedImages];
        updatedImages.splice(index, 1);
        setUploadedImages(updatedImages);
      };
    
      const onSubmit = () => {
        onClose()
      };

  return (
    <div className="adjustment-popup" >
        <div className="adjustment-popup-overlay" onClick={onClose}></div>
      <div className="adjustment-popup-content">
        <div className="adjustment-popup-header">Adjustment Payment</div>

        <div className="adjustment-popup-body">

          <div className="adjustment-popup-field-wrap referNumber">
            <label>
              <span>Ref Number</span>
              <input
                type="text"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
              />
            </label>
          </div>

          <div className="adjustment-popup-field-wrap amount">
            <label>
              <span>Amount <em>Balance: {selectedOrder.balance}</em></span>
              <input
                type="text"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </label>
          </div>

          <div className="adjustment-popup-field-wrap description__field">
            <label>
              <span>Note <em>Max 200 limit</em></span>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
              ></textarea>
            </label>
          </div>

          <div className="adjustment-popup-field-upload">
            <div className="dropzone" {...getRootProps()}>
              {uploadedImages.length > 0 && (
                <div className="uploaded-images">
                  {uploadedImages.map((image, index) => (
                    <div key={index} className="uploaded-image">
                      <img
                        src={URL.createObjectURL(image)}
                        alt={`Uploaded ${index + 1}`}
                      />
                      <button onClick={() => removeImage(index)}>+</button>
                    </div>
                  ))}
                </div>
              )}
              <div className="event__creation__eventphoto_upload_file">
                <input {...getInputProps()} />
              </div>
            </div>
          </div>

          <div className="adjustment-popup-footer">
            <button onClick={onClose} className="adjustment-popup-cancel">
              Cancel
            </button>
            <button onClick={onSubmit} className="adjustment-popup-submit">
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );


};

export default AdjustmentPopup;
