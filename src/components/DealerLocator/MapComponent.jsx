import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import axios from "axios";
import { LocateFixed } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";

const dummyDealerships = [
  {
    id: 1,
    name: "Allied Motors",
    phone: "+2304012900",
    email: "info@alliedmotors.co",
    address: "Allied Motors, Audi Zentrum, State House Ave, Moka, Mauritius",
  },
  {
    id: 2,
    name: "Allied Motors",
    phone: "+2304012900",
    email: "info@alliedmotors.co",
    address: "339 State House Ave, Moka, Mauritius",
  },
];

const MapComponent = () => {
  const { productName } = useParams();
  const [mapError, setMapError] = useState(null);
  const mapRef = useRef(null);
  const [userLocation, setUserLocation] = useState(null);
  const [dealerLocation, setDealerLocation] = useState(null);

  const zoom = 15;

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          };
          setUserLocation(coords);
          window.userLocation = coords;
        },
        (err) => {
          console.warn("User denied or error in geolocation:", err);
          window.userLocation = null;
        }
      );
    } else {
      console.warn("Geolocation not supported.");
    }
  }, []);

  const fetchDealerLocation = async () => {
    try {
      const res = await axios.get(
        "https://maps.googleapis.com/maps/api/geocode/json",
        {
          params: {
            address: dummyDealerships[1].address,
            key: "AIzaSyBz-g8HzYh9ZULIINa7L9q2C3eAERqM8KY",
          },
        }
      );

      if (res.data.results.length > 0) {
        const location = res.data.results[0].geometry.location;
        setDealerLocation(location);
      } else {
        setMapError("Dealer address not found on map.");
      }
    } catch (error) {
      console.error("Error fetching geocode:", error);
      setMapError("Failed to load dealership location.");
    }
  };

  useEffect(() => {
    fetchDealerLocation();
  }, []);

  const handleMapLoad = useCallback((map) => {
    mapRef.current = map;
  }, []);

  const handleRecenter = () => {
    if (mapRef.current && dealerLocation) {
      mapRef.current.panTo(dealerLocation);
      mapRef.current.setZoom(zoom);
    }
  };

  const mapOptions = {
    disableDefaultUI: true,
    clickableIcons: false,
    fullscreenControl: true,
    zoomControl: true,
    zoomControlOptions: {
      position: window.google?.maps?.ControlPosition?.RIGHT_TOP,
    },
    fullscreenControlOptions: {
      position: window.google?.maps?.ControlPosition?.RIGHT_TOP,
    },
  };

  return (
    <div className="relative w-full h-[600px] overflow-hidden">
      <LoadScript
        key={productName}
        googleMapsApiKey="AIzaSyBz-g8HzYh9ZULIINa7L9q2C3eAERqM8KY"
        onError={() =>
          setMapError("Failed to load Google Maps. Please check your API key.")
        }
      >
        {mapError ? (
          <div className="w-full h-full flex items-center justify-center bg-gray-200 text-red-600">
            {mapError}
          </div>
        ) : dealerLocation ? (
          <>
            <GoogleMap
              mapContainerStyle={{ width: "100%", height: "100%" }}
              center={dealerLocation}
              zoom={zoom}
              options={mapOptions}
              onLoad={handleMapLoad}
            >
              <Marker
                position={dealerLocation}
                label={{
                  text: "1",
                  color: "white",
                  fontWeight: "bold",
                }}
                title={dummyDealerships[0].name}
              />
            </GoogleMap>

            <button
              onClick={handleRecenter}
              className="absolute top-2 left-4 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition"
              title="Recenter Map"
            >
              <LocateFixed className="w-5 h-5 text-gray-700" />
            </button>
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-600">
            Loading dealership location...
          </div>
        )}
      </LoadScript>
    </div>
  );
};

export default MapComponent;
