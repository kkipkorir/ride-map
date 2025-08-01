// InfoPanel.jsx
import React from 'react';

const InfoPanel = ({ location, demandStats }) => {
  return (
    <div style={{
      position: 'absolute',
      top: 20,
      left: 20,
      background: 'white',
      padding: '1rem',
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
      zIndex: 1000,
      width: '250px',
    }}>
      <h3>Rider Zone Info</h3>
      {location ? (
        <>
          <p><strong>Latitude:</strong> {location.lat.toFixed(5)}</p>
          <p><strong>Longitude:</strong> {location.lng.toFixed(5)}</p>
        </>
      ) : (
        <p>Locating...</p>
      )}

      {demandStats ? (
        <>
          <p><strong>Nearby Requests:</strong> {demandStats.nearbyCount}</p>
          <p><strong>Highest Demand Score:</strong> {demandStats.highestScore}</p>
        </>
      ) : (
        <p>No demand data</p>
      )}
    </div>
  );
};

export default InfoPanel;
