import './App.css'
import MapView from './components/MapView';
import { useState } from 'react';

function App() {
  const [userLocation, setUserLocation] = useState([-1.286389, 36.817223]); // Default to Nairobi CBDn

const generateDummyDemandData = () => {
    if (!userLocation) return [];
    // Generate dummy demand near the userLocation
    const [lat, lng] = userLocation;
    const dummyData = [];

    for (let i = 0; i < 30; i++) {
      const latOffset = (Math.random() - 0.5) * 0.01;
      const lngOffset = (Math.random() - 0.5) * 0.01;
      dummyData.push({
        loc: [lat + latOffset, lng + lngOffset],
        demand: Math.floor(Math.random() * 120),
      });
    }

    return dummyData;
  };


  return (
    <div className="App">
      <MapView
        userLocation={userLocation}
        setUserLocation={setUserLocation}
        generateDummyDemandData={generateDummyDemandData}
      />
    </div>
  );
}

export default App;
