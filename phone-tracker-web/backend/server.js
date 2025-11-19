const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, 'contacts.json');

app.use(cors());
app.use(bodyParser.json());

const readContacts = () => {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return [];
    }
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading contacts:', error);
    return [];
  }
};

const writeContacts = (contacts) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(contacts, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing contacts:', error);
    return false;
  }
};

app.get('/api/contacts', (req, res) => {
  const contacts = readContacts();
  res.json(contacts);
});

app.post('/api/contacts', (req, res) => {
  const { name, phone, lat, lng, address } = req.body;
  
  if (!name || !phone || !lat || !lng) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const contacts = readContacts();
  const newContact = {
    id: Date.now().toString(),
    name,
    phone,
    lat: parseFloat(lat),
    lng: parseFloat(lng),
    address: address || '',
    createdAt: new Date().toISOString()
  };

  contacts.push(newContact);
  
  if (writeContacts(contacts)) {
    res.status(201).json(newContact);
  } else {
    res.status(500).json({ error: 'Failed to save contact' });
  }
});

app.delete('/api/contacts/:id', (req, res) => {
  const { id } = req.params;
  const contacts = readContacts();
  const filteredContacts = contacts.filter(contact => contact.id !== id);
  
  if (contacts.length === filteredContacts.length) {
    return res.status(404).json({ error: 'Contact not found' });
  }

  if (writeContacts(filteredContacts)) {
    res.json({ message: 'Contact deleted successfully' });
  } else {
    res.status(500).json({ error: 'Failed to delete contact' });
  }
});

app.get('/api/contacts/:id', (req, res) => {
  const { id } = req.params;
  const contacts = readContacts();
  const contact = contacts.find(c => c.id === id);
  
  if (contact) {
    res.json(contact);
  } else {
    res.status(404).json({ error: 'Contact not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
