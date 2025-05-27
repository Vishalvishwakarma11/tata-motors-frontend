import React, { useState, useEffect, useCallback } from "react";
import { GoogleMap, LoadScript, Marker, Circle } from "@react-google-maps/api";

const dummyDealerships = [
  {
    id: 1,
    name: "TSB Motors Pvt Ltd",
    phone: "9414169966",
    email: "contact@tsbmotors.com",
    position: { lat: 30.3748, lng: 76.1445 },
  },
  {
    id: 2,
    name: "Chambal Motocorp Llp",
    phone: "8291192895",
    email: "info@chambalmotocorp.com",
    position: { lat: 30.3648, lng: 76.1345 },
  },
  {
    id: 3,
    name: "Punjab Auto Hub",
    phone: "9876543210",
    email: "punjabauto@hub.com",
    position: { lat: 30.3848, lng: 76.1545 },
  },
  {
    id: 4,
    name: "Nabha Wheels",
    phone: "9123456789",
    email: "nabhawheels@email.com",
    position: { lat: 30.3548, lng: 76.1645 },
  },
  {
    id: 5,
    name: "Star Motors",
    phone: "9988776655",
    email: "starmotors@email.com",
    position: { lat: 30.3948, lng: 76.1245 },
  },
  {
    id: 6,
    name: "City Drive Motors",
    phone: "9871234567",
    email: "citydrive@motors.com",
    position: { lat: 30.3448, lng: 76.1845 },
  },
  {
    id: 7,
    name: "Highway Motors",
    phone: "9765432109",
    email: "highway@motors.com",
    position: { lat: 30.4048, lng: 76.1045 },
  },
  {
    id: 8,
    name: "Patiala Auto",
    phone: "9654321098",
    email: "patiala@auto.com",
    position: { lat: 30.3392, lng: 76.3866 },
  },
  {
    id: 9,
    name: "Malerkotla Motors",
    phone: "9543210987",
    email: "malerkotla@motors.com",
    position: { lat: 30.5167, lng: 75.8833 },
  },
  {
    id: 10,
    name: "Ludhiana Wheels",
    phone: "9432109876",
    email: "ludhiana@wheels.com",
    position: { lat: 30.901, lng: 75.8573 },
  },
];

const MapComponent = () => {
  const [distance, setDistance] = useState(76);
  const [zoom, setZoom] = useState(8);
  const [locationData, setLocationData] = useState([]);
  const [mapError, setMapError] = useState(null);

  const center = { lat: 30.3748, lng: 76.1445 };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) *
        Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const getZoomFromDistance = (dist) => {
    if (dist <= 5) return 14;
    if (dist <= 10) return 13;
    if (dist <= 20) return 12;
    if (dist <= 50) return 11;
    return 8;
  };

  const fetchLocationData = useCallback(() => {
    const filteredDealerships = dummyDealerships.filter((dealer) => {
      const dist = calculateDistance(
        center.lat,
        center.lng,
        dealer.position.lat,
        dealer.position.lng
      );
      return dist <= distance;
    });
    setLocationData(filteredDealerships);
  }, [distance]);

  useEffect(() => {
    setZoom(getZoomFromDistance(distance));
    fetchLocationData();
  }, [distance, fetchLocationData]);

  const handleDistanceChange = (e) => {
    const value = Number(e.target.value);
    setDistance(value);
  };

  const mapOptions = {
    disableDefaultUI: false,
    zoomControl: true,
  };

  const circleOptions = {
    strokeColor: "#0000FF",
    strokeOpacity: 0.8,
    strokeWeight: 2,
    fillColor: "#0000FF",
    fillOpacity: 0.1,
    radius: distance * 1000,
  };

  return (
    <div className="relative w-full h-[600px] overflow-hidden">
      <LoadScript
        googleMapsApiKey="AIzaSyB2rUJVOT2fDwAQJU2oYFERU-cCUHnGKTY"
        onError={(error) => {
          console.error("Google Maps API failed to load:", error);
          setMapError(
            "Failed to load Google Maps. Please check your API key and network connection."
          );
        }}
      >
        {mapError ? (
          <div className="w-full h-full flex items-center justify-center bg-gray-200 text-red-600">
            {mapError}
          </div>
        ) : (
          <GoogleMap
            mapContainerStyle={{ width: "100%", height: "100%" }}
            center={center}
            zoom={zoom}
            options={mapOptions}
          >
            {locationData.map((dealer, index) => (
              <Marker
                key={dealer.id}
                position={dealer.position}
                label={{
                  text: (index + 1).toString(),
                  color: "white",
                  fontWeight: "bold",
                }}
                title={dealer.name}
              />
            ))}
            <Circle center={center} options={circleOptions} />
          </GoogleMap>
        )}
      </LoadScript>

      <div className="absolute top-4 right-4 bg-white bg-opacity-80 p-4 flex flex-col items-center gap-4 shadow-md">
        <div className="text-sm font-medium text-gray-800">
          Filtering Distance
        </div>
        <div className="w-[140px] text-center">
          <input
            type="range"
            min="2"
            max="100"
            value={distance}
            onChange={handleDistanceChange}
            className="w-full accent-blue-600"
            aria-label="Distance range"
          />
          <div className="flex justify-between text-xs text-gray-600 mt-1">
            <span>2 km</span>
            <span>100 km</span>
          </div>
          <div className="text-sm mt-1 font-medium text-gray-700">
            {distance} km
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapComponent;
