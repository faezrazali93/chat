import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Contact } from '../types';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapViewProps {
  contacts: Contact[];
  onMarkerClick: (contact: Contact) => void;
  center?: [number, number];
}

const MapUpdater: React.FC<{ center: [number, number] }> = ({ center }) => {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  
  return null;
};

const MapView: React.FC<MapViewProps> = ({ contacts, onMarkerClick, center }) => {
  const defaultCenter: [number, number] = [-6.2088, 106.8456];
  const mapCenter = center || defaultCenter;

  return (
    <div className="h-full w-full">
      <MapContainer
        center={mapCenter}
        zoom={13}
        className="h-full w-full"
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapUpdater center={mapCenter} />
        {contacts.map((contact) => (
          <Marker
            key={contact.id}
            position={[contact.lat, contact.lng]}
            eventHandlers={{
              click: () => onMarkerClick(contact),
            }}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-lg">{contact.name}</h3>
                <p className="text-sm text-gray-600">{contact.phone}</p>
                {contact.address && (
                  <p className="text-xs text-gray-500 mt-1">{contact.address}</p>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapView;
