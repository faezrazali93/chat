import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MapView from './components/MapView';
import ContactList from './components/ContactList';
import ContactForm from './components/ContactForm';
import { Contact } from './types';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>([-6.2088, 106.8456]);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await axios.get<Contact[]>(`${API_URL}/contacts`);
      setContacts(response.data);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    }
  };

  const handleAddContact = async (contactData: {
    name: string;
    phone: string;
    lat: number;
    lng: number;
    address: string;
  }) => {
    try {
      const response = await axios.post<Contact>(`${API_URL}/contacts`, contactData);
      setContacts([...contacts, response.data]);
      setShowForm(false);
      setMapCenter([contactData.lat, contactData.lng]);
    } catch (error) {
      console.error('Error adding contact:', error);
      alert('Failed to add contact');
    }
  };

  const handleDeleteContact = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/contacts/${id}`);
      setContacts(contacts.filter((c) => c.id !== id));
      if (selectedContact?.id === id) {
        setSelectedContact(null);
      }
    } catch (error) {
      console.error('Error deleting contact:', error);
      alert('Failed to delete contact');
    }
  };

  const handleContactClick = (contact: Contact) => {
    setSelectedContact(contact);
    setMapCenter([contact.lat, contact.lng]);
  };

  return (
    <div className="h-screen flex flex-col">
      <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-blue-600 text-xl font-bold">📍</span>
            </div>
            <h1 className="text-2xl font-bold">Phone Tracker</h1>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-md"
          >
            + Add Contact
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-80 border-r shadow-lg overflow-hidden">
          <ContactList
            contacts={contacts}
            onContactClick={handleContactClick}
            onDeleteContact={handleDeleteContact}
          />
        </aside>

        <main className="flex-1 relative">
          <MapView
            contacts={contacts}
            onMarkerClick={handleContactClick}
            center={mapCenter}
          />
          
          {selectedContact && (
            <div className="absolute top-4 right-4 bg-white rounded-lg shadow-xl p-4 max-w-sm z-[1000]">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-gray-800">
                  {selectedContact.name}
                </h3>
                <button
                  onClick={() => setSelectedContact(null)}
                  className="text-gray-500 hover:text-gray-700 text-xl"
                >
                  &times;
                </button>
              </div>
              <p className="text-blue-600 font-semibold mb-1">
                {selectedContact.phone}
              </p>
              {selectedContact.address && (
                <p className="text-sm text-gray-600 mb-2">
                  {selectedContact.address}
                </p>
              )}
              <div className="text-xs text-gray-500 border-t pt-2 mt-2">
                <p>Lat: {selectedContact.lat.toFixed(6)}</p>
                <p>Lng: {selectedContact.lng.toFixed(6)}</p>
                <p className="mt-1">
                  Added: {new Date(selectedContact.createdAt).toLocaleString()}
                </p>
              </div>
            </div>
          )}
        </main>
      </div>

      {showForm && (
        <ContactForm
          onSubmit={handleAddContact}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

export default App;
