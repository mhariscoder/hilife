import React, { useState } from 'react';
import './livefeed.css';

const LiveFeed = ({ onClose }) => {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [location, setLocation] = useState('');
  const [thumbnail, setThumbnail] = useState(null);
  const [isLive, setIsLive] = useState(false);

  const handleThumbnailChange = (event) => {
    const file = event.target.files[0];
    setThumbnail(file);
  };

  const handleGoLiveClick = () => {
    if (isLive) {
      console.log('Stopping the live feed...');
    } else {
      console.log('Going live with the following data:');
      console.log('Title:', title);
      console.log('URL:', url);
      console.log('Location:', location);
      console.log('Thumbnail:', thumbnail);
    }

    setIsLive(!isLive);
  };

  return (
    <div className="popup-background">
      <div className="popup-content">
        <h2>Live Feed</h2>

        <div className="input-row">
          <label>Title:</label>
          <input
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="input-row">
          <label>URL:</label>
          <input
            type="text"
            placeholder="Enter URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>

        <div className="input-row">
          <label>Location:</label>
          <input
            type="text"
            placeholder="Enter location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <div className="input-row">
          <label>Video Thumbnail:</label>
          <input type="file" onChange={handleThumbnailChange} accept="image/*" />
          {thumbnail && <img src={URL.createObjectURL(thumbnail)} alt="Thumbnail" />}
        </div>

        <div className="button-row">
        <button className="cancel-button" onClick={onClose}>Cancel</button>

          <button
            onClick={handleGoLiveClick}
            style={{ backgroundColor: isLive ? 'orange' : '#007bff' }}
          >
            {isLive ? 'Stop' : 'Go Live'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LiveFeed;
