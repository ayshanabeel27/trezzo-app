import { useEffect, useRef, useState } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import { Restaurant } from '../lib/mockData';

interface GoogleMapComponentProps {
  restaurants: Restaurant[];
  onRestaurantClick: (restaurant: Restaurant) => void;
  userLocation?: { lat: number; lng: number };
}

const mapContainerStyle = {
  width: '100%',
  height: '400px'
};

// Default center (you can update this based on user location)
const defaultCenter = {
  lat: 9.9816, // Kochi, Kerala coordinates
  lng: 76.2999
};

export function GoogleMapComponent({ 
  restaurants, 
  onRestaurantClick,
  userLocation 
}: GoogleMapComponentProps) {
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [mapCenter, setMapCenter] = useState(userLocation || defaultCenter);
  
  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation && !userLocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setMapCenter({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error("Error getting location:", error);
        }
      );
    }
  }, [userLocation]);

  // Mock restaurant locations (in real app, these would come from your data)
  const getRestaurantPosition = (restaurant: Restaurant, index: number) => {
    // Generate positions around the center
    const offset = 0.01;
    return {
      lat: mapCenter.lat + (Math.random() - 0.5) * offset * 2,
      lng: mapCenter.lng + (Math.random() - 0.5) * offset * 2
    };
  };

  return (
    <LoadScript googleMapsApiKey="AIzaSyB90rjX3L_O1U2jkV7Im717YCrwIYp928Q">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        zoom={14}
        center={mapCenter}
        options={{
          zoomControl: true,
          streetViewControl: false,
          mapTypeControl: false,
          fullscreenControl: true,
        }}
      >
        {/* User location marker */}
        <Marker
          position={mapCenter}
          icon={{
            url: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png'
          }}
        />

        {/* Restaurant markers */}
        {restaurants.map((restaurant, index) => {
          const position = getRestaurantPosition(restaurant, index);
          return (
            <Marker
              key={restaurant.id}
              position={position}
              onClick={() => setSelectedRestaurant(restaurant)}
              icon={{
                url: 'http://maps.google.com/mapfiles/ms/icons/red-dot.png'
              }}
            />
          );
        })}

        {/* Info window for selected restaurant */}
        {selectedRestaurant && (
          <InfoWindow
            position={getRestaurantPosition(selectedRestaurant, 0)}
            onCloseClick={() => setSelectedRestaurant(null)}
          >
            <div className="p-2">
              <h3 className="font-semibold">{selectedRestaurant.name}</h3>
              <p className="text-sm text-gray-600">{selectedRestaurant.cuisine}</p>
              <p className="text-sm">Rating: {selectedRestaurant.rating} ⭐</p>
              <button
                onClick={() => {
                  onRestaurantClick(selectedRestaurant);
                  setSelectedRestaurant(null);
                }}
                className="mt-2 text-sm text-blue-600 hover:underline"
              >
                View Details
              </button>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </LoadScript>
  );
}