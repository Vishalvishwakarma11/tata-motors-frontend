import React, { useState, useEffect, useCallback } from "react";
import { GoogleMap, LoadScript, Marker, Circle } from "@react-google-maps/api";
import { useParams } from "react-router-dom";

const dummyDealerships = [
  {
    id: 1,
    name: "Allied Motors",
    phone: "+2304012900",
    email: "info@alliedmotors.co",
    position: { lat: -20.23333, lng: 57.423964 },
  },
];

const MapComponent = () => {
  const { productName } = useParams();
  const [distance, setDistance] = useState(76);
  const [zoom, setZoom] = useState(8);
  const [locationData, setLocationData] = useState([]);
  const [mapError, setMapError] = useState(null);

  const center = { lat: -20.23175, lng: 57.49903 };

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
        key={productName}
        googleMapsApiKey="AIzaSyBz-g8HzYh9ZULIINa7L9q2C3eAERqM8KY"
        onError={(error) => {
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
