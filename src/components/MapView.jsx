
import "../App.css";
import 'leaflet/dist/leaflet.css';
import { useEffect, useState, useRef } from "react";
import markerIcon from '../assets/marker-icon.png'
import { MapContainer, Marker, TileLayer, Popup, useMap } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import { divIcon, Icon, Routing } from "leaflet";
import "leaflet-routing-machine";
import L from "leaflet";


const MapView = ({ generateDummyDemandData, userLocation, setUserLocation }) => {
  const [position, setPosition] = useState([-1.286389, 36.817223]); // Nairobi CBD
  const mapRef = useRef();
  const routingControlRef = useRef(null);
  const [isMapReady, setIsMapReady] = useState(false);




  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setPosition([latitude, longitude]);
          setUserLocation([latitude, longitude]);
        },
        (err) => {
          console.warn("Geolocation failed or denied, using default location.");
        }
      );
    }
  }, []);


  const createRoute = (from, to) => {
    if (!isMapReady || !mapRef.current) {
      console.error("Map not ready yet");
      return;
    }

    const map = mapRef.current;

    // Remove existing routing control
    if (routingControlRef.current) {
      map.removeControl(routingControlRef.current);
    }

    routingControlRef.current = L.Routing.control({
      waypoints: [L.latLng(...from), L.latLng(...to)],
      routeWhileDragging: false,
      addWaypoints: false,
      show: false,
      lineOptions: {
        styles: [{ color: 'blue', weight: 5 }],
      },
      createMarker: () => null,
    }).addTo(map);
  };






  const customIcon = new Icon({
    iconUrl: markerIcon,
    iconSize: [38, 38] // size of the icon
  });

  const customUserIcon = new Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/149/149059.png',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });

  const createClusterIconFunc = (cluster) => {
    const markers = cluster.getAllChildMarkers();

    // Sum all demand values from marker.options.demand
    const totalDemand = markers.reduce((sum, marker) => sum + (marker.options.demand || 0), 0);

    // Determine background color
    let color = 'green';
    if (totalDemand > 100) color = 'red';
    else if (totalDemand > 50) color = 'orange';

    console.log(markers.map(m => m.options.demand));
    return divIcon({
      html: `<div class="cluster-icon" style="background-color: ${color}">${markers.length}</div>`,
      className: 'marker-cluster',
      iconSize: [40, 40],
    });
  };



  const MapUpdater = ({ position }) => {
    const map = useMap();

    useEffect(() => {
      if (position) {
        map.setView(position, 16); // you can adjust zoom level
      }
    }, [position, map]);

    return null;
  };


  return (
    <>
      <MapContainer center={position} zoom={20} scrollWheelZoom={true} whenCreated={(mapInstance) => {
        mapRef.current = mapInstance;
        setIsMapReady(true);
      }}>
        <MapUpdater position={userLocation} />
        <TileLayer
          attribution="&copy; <a href='http://osm.org/copyright'>OpenStreetMap</a> contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {userLocation && (
          <Marker position={userLocation} icon={customUserIcon}>
            <Popup>
              <b>Your Location</b>
            </Popup>
          </Marker>
        )}


        <MarkerClusterGroup
          chunkedLoading
          iconCreateFunction={createClusterIconFunc}
        >
          {generateDummyDemandData().map((data, i) => (
            <Marker
              key={i}
              position={data.loc}
              icon={customIcon}
              options={{ demand: data.demand }}
            >
              <Popup>
                <div className="popup-card">
                  <h3 className="popup-title">Demand Hotspot</h3>
                  <p><strong>Location:</strong> {data.loc[0].toFixed(5)}, {data.loc[1].toFixed(5)}</p>
                  <p><strong>Demand Level:</strong> {data.demand}</p>
                  <button
                    className="popup-button"
                    disabled={!isMapReady}
                    onClick={() => {
                      if (userLocation) {
                        createRoute(userLocation, [data.loc[0], data.loc[1]]);
                      } else {
                        alert("User location not available");
                      }
                    }}
                  >
                    Direction
                  </button>

                  <button onClick={() => {
                    if (routingControlRef.current) {
                      mapRef.current.removeControl(routingControlRef.current);
                      routingControlRef.current = null;
                    }
                  }}>
                    Clear Route
                  </button>

                </div>
              </Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>
      </MapContainer>
    </>
  )
}

export default MapView;