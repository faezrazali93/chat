# Phone Tracker - Google Maps Style Prototype

A web application for tracking and managing saved phone numbers with location data on an interactive map.

## Features

- 📍 Interactive map interface using Leaflet.js and OpenStreetMap
- 📱 Save contacts with phone numbers and location coordinates
- 🔍 Search and filter contacts by name or phone number
- 🗺️ Click markers on the map to view contact details
- 📊 View all saved contacts in a sidebar list
- 🌐 Get current location automatically
- 🗑️ Delete contacts easily

## Tech Stack

- **Frontend**: React + TypeScript + Tailwind CSS
- **Map Library**: Leaflet.js with React Leaflet
- **Backend**: Node.js + Express
- **Storage**: JSON file-based storage

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   npm start
   ```

   The server will run on `http://localhost:5000`

### Frontend Setup

1. In a new terminal, navigate to the project root:
   ```bash
   cd phone-tracker-web
   ```

2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   The app will open in your browser at `http://localhost:3000`

## Usage

1. **Add a Contact**: Click the "+ Add Contact" button in the header
2. **Fill in Details**: Enter name, phone number, and location coordinates
3. **Use Current Location**: Click "Use Current Location" to auto-fill coordinates
4. **View on Map**: Contacts appear as markers on the map
5. **Click Markers**: Click any marker to view contact details
6. **Search**: Use the search bar in the sidebar to filter contacts
7. **Delete**: Click the × button next to any contact to remove it

## API Endpoints

- `GET /api/contacts` - Get all contacts
- `POST /api/contacts` - Create a new contact
- `GET /api/contacts/:id` - Get a specific contact
- `DELETE /api/contacts/:id` - Delete a contact

## Project Structure

```
phone-tracker-web/
├── backend/
│   ├── server.js          # Express API server
│   ├── contacts.json      # Data storage
│   └── package.json
├── src/
│   ├── components/
│   │   ├── MapView.tsx    # Map component
│   │   ├── ContactList.tsx # Contact list sidebar
│   │   └── ContactForm.tsx # Add contact form
│   ├── types.ts           # TypeScript interfaces
│   ├── App.tsx            # Main application
│   └── index.css          # Tailwind styles
└── package.json
```

## Default Location

The map defaults to Jakarta, Indonesia coordinates:
- Latitude: -6.2088
- Longitude: 106.8456

You can change this in the `App.tsx` file.

## License

MIT
