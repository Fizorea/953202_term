# Game Shop API Documentation

The server is running on `http://localhost:3000`

## API Endpoints

### 1. Get All Games
**GET** `/api/games`

Returns all games in the database.

**Response:**
```json
{
  "success": true,
  "data": [
    { "name": "Space Wars 2077", "price": 39.99, "image": "/images/space.jpg" },
    ...
  ],
  "count": 7
}
```

---

### 2. Get Single Game
**GET** `/api/games/:id`

Get a specific game by ID (0-based index).

**Example:** `GET /api/games/0`

**Response:**
```json
{
  "success": true,
  "data": { "name": "Space Wars 2077", "price": 39.99, "image": "/images/space.jpg" }
}
```

---

### 3. Create New Game
**POST** `/api/games`

Add a new game to the collection.

**Request Body:**
```json
{
  "name": "New Game",
  "price": 49.99,
  "image": "/images/newgame.jpg"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Game created successfully",
  "data": { "name": "New Game", "price": 49.99, "image": "/images/newgame.jpg" }
}
```

---

### 4. Update Game
**PUT** `/api/games/:id`

Update an existing game by ID.

**Example:** `PUT /api/games/0`

**Request Body:** (all fields optional)
```json
{
  "name": "Updated Name",
  "price": 59.99,
  "image": "/images/updated.jpg"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Game updated successfully",
  "data": { "name": "Updated Name", "price": 59.99, "image": "/images/updated.jpg" }
}
```

---

### 5. Delete Game
**DELETE** `/api/games/:id`

Remove a game from the collection.

**Example:** `DELETE /api/games/0`

**Response:**
```json
{
  "success": true,
  "message": "Game deleted successfully",
  "data": { "name": "Space Wars 2077", "price": 39.99, "image": "/images/space.jpg" }
}
```

---

### 6. Search Games
**GET** `/api/search?q=searchterm`

Search for games by name.

**Example:** `GET /api/search?q=cyber`

**Response:**
```json
{
  "success": true,
  "data": [
    { "name": "Cyber Adventure", "price": 29.99, "image": "/images/cyber.jpg" }
  ],
  "count": 1
}
```

---

## Testing Commands

### Using cURL:

```bash
# Get all games
curl http://localhost:3000/api/games

# Get game by ID
curl http://localhost:3000/api/games/0

# Create new game
curl -X POST http://localhost:3000/api/games \
  -H "Content-Type: application/json" \
  -d '{"name":"New Game","price":49.99,"image":"/images/newgame.jpg"}'

# Update game
curl -X PUT http://localhost:3000/api/games/0 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name","price":59.99}'

# Delete game
curl -X DELETE http://localhost:3000/api/games/0

# Search games
curl "http://localhost:3000/api/search?q=cyber"
```

### Using Postman:

1. Import the endpoints above
2. Set request type (GET, POST, PUT, DELETE)
3. Add body as JSON for POST/PUT requests
4. Send request

---

## Project Structure

```
src/
├── controllers/
│   └── gameController.js    (API logic)
├── routes/
│   └── api.js               (API endpoints)
└── data/
    └── games.json           (Game database)
```

## Server Features

✅ GET all games  
✅ GET single game by ID  
✅ CREATE new game (POST)  
✅ UPDATE game (PUT)  
✅ DELETE game (DELETE)  
✅ SEARCH games by name  
✅ JSON response format  
✅ Error handling  

**Server:** http://localhost:3000  
**API Base:** http://localhost:3000/api
