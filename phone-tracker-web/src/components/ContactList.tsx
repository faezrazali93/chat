import React, { useState } from 'react';
import { Contact } from '../types';

interface ContactListProps {
  contacts: Contact[];
  onContactClick: (contact: Contact) => void;
  onDeleteContact: (id: string) => void;
}

const ContactList: React.FC<ContactListProps> = ({
  contacts,
  onContactClick,
  onDeleteContact,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredContacts = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.phone.includes(searchTerm)
  );

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="p-4 border-b">
        <h2 className="text-xl font-bold text-gray-800 mb-3">Saved Contacts</h2>
        <input
          type="text"
          placeholder="Search by name or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex-1 overflow-y-auto">
        {filteredContacts.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            {searchTerm ? 'No contacts found' : 'No contacts saved yet'}
          </div>
        ) : (
          <div className="divide-y">
            {filteredContacts.map((contact) => (
              <div
                key={contact.id}
                className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div
                    onClick={() => onContactClick(contact)}
                    className="flex-1"
                  >
                    <h3 className="font-semibold text-gray-800">
                      {contact.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">{contact.phone}</p>
                    {contact.address && (
                      <p className="text-xs text-gray-500 mt-1">
                        {contact.address}
                      </p>
                    )}
                    <p className="text-xs text-gray-400 mt-2">
                      {new Date(contact.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (
                        window.confirm(
                          `Delete ${contact.name} from contacts?`
                        )
                      ) {
                        onDeleteContact(contact.id);
                      }
                    }}
                    className="ml-2 text-red-500 hover:text-red-700 text-xl"
                    title="Delete contact"
                  >
                    &times;
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="p-4 border-t bg-gray-50">
        <div className="text-sm text-gray-600">
          Total: {filteredContacts.length} contact{filteredContacts.length !== 1 ? 's' : ''}
        </div>
      </div>
    </div>
  );
};

export default ContactList;
