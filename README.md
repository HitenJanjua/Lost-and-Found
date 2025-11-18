# Lost & Found Website - MERN Stack

A minimalistic Lost and Found website for college students built with MongoDB, Express, React, and Node.js.

## Features

- Post lost or found items
- Browse items with filtering and search
- View detailed item information
- Mark items as claimed
- Responsive design with minimalistic UI
- Clean color palette

## Tech Stack

- **Frontend**: React, React Router, Axios
- **Backend**: Node.js, Express
- **Database**: MongoDB, Mongoose
- **Styling**: CSS3 with modern design principles

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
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

3. Create a `.env` file in the backend directory:
```
MONGODB_URI=mongodb://localhost:27017/lostandfound
PORT=5000
JWT_SECRET=super-secret-key
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Project Structure

```
LandF/
├── backend/
│   ├── models/
│   │   └── Item.js
│   ├── routes/
│   │   └── items.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## API Endpoints

- `GET /api/items` - Get all items (supports query params: status, category, search)
- `GET /api/items/:id` - Get single item
- `POST /api/items` - Create new item
- `PATCH /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item

## Color Palette

- Primary Blue: `#4A90E2`
- Success Green: `#27AE60`
- Error Red: `#E74C3C`
- Background: `#F5F7FA`
- Text Dark: `#2C3E50`
- Text Light: `#7F8C8D`
- White: `#FFFFFF`

## License

ISC

