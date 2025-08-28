# School Management API

A Node.js REST API for managing school data with proximity-based search functionality.

## Features

- Add new schools to the database
- List schools sorted by proximity to user location  
- Input validation using Joi
- Geographic distance calculation using Haversine formula
- MySQL database with connection pooling
- SSL support for cloud databases
- Comprehensive error handling
- CORS enabled for cross-origin requests

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL
- **Validation:** Joi
- **Distance Calculation:** Haversine Formula

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/AkaDeepanshu/educase-assignment.git
cd educase-assignment
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Update the `.env` file with your database credentials:
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=school_management
```

5. Start the server:
```bash
npm start
```

The server will automatically:
- Create the database and tables if they don't exist
- Insert sample data for testing
- Start listening on the specified port (default: 8000)

## API Endpoints

### 1. Health Check
```
GET /api/health
```
**Response:**
```json
{
  "success": true,
  "message": "School Management API is running",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0"
}
```

### 2. Add School
```
POST /api/schools/addSchool
```

**Request Body:**
```json
{
  "name": "Example School",
  "address": "123 Main St, City",
  "latitude": 40.7128,
  "longitude": -74.0060
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "School added successfully",
  "data": {
    "id": 1,
    "name": "Example School",
    "address": "123 Main St, City",
    "latitude": 40.7128,
    "longitude": -74.0060,
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

**Validation Rules:**
- `name`: Required, non-empty string
- `address`: Required, non-empty string  
- `latitude`: Required, number between -90 and 90
- `longitude`: Required, number between -180 and 180

### 3. List Schools by Proximity
```
GET /api/schools/listSchools?latitude=40.7128&longitude=-74.0060
```

**Query Parameters:**
- `latitude` (required): User's latitude (-90 to 90)
- `longitude` (required): User's longitude (-180 to 180)

**Response:**
```json
{
  "success": true,
  "message": "Found 5 schools sorted by proximity",
  "data": [
    {
      "id": 1,
      "name": "Central High School",
      "address": "123 Main St, Downtown",
      "latitude": 40.7128,
      "longitude": -74.0060,
      "distance_km": 0,
      "created_at": "2024-01-01T00:00:00.000Z"
    },
    {
      "id": 2,
      "name": "Riverside Elementary", 
      "address": "456 Oak Ave, Riverside",
      "latitude": 40.7589,
      "longitude": -73.9851,
      "distance_km": 5.12,
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  ],
  "user_location": {
    "latitude": 40.7128,
    "longitude": -74.0060
  }
}
```

### 4. Get School by ID
```
GET /api/schools/:id
```

**Response:**
```json
{
  "success": true,
  "message": "School retrieved successfully",
  "data": {
    "id": 1,
    "name": "Central High School",
    "address": "123 Main St, Downtown", 
    "latitude": 40.7128,
    "longitude": -74.0060,
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
```

## Error Responses

All errors follow a consistent format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Specific error details"] // Only for validation errors
}
```

**Common HTTP Status Codes:**
- `400`: Bad Request (validation errors)
- `404`: Not Found
- `409`: Conflict (duplicate school)
- `500`: Internal Server Error

## Database Schema

### Schools Table
```sql
CREATE TABLE schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  address TEXT NOT NULL,
  latitude FLOAT(10, 8) NOT NULL,
  longitude FLOAT(11, 8) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_location (latitude, longitude),
  UNIQUE KEY unique_school_location (name, latitude, longitude)
);
```

## Testing with Postman

1. Import the provided Postman collection
2. Set the base URL to `http://localhost:8000` (or your deployed URL)
3. Test the endpoints:
   - Health check
   - Add a new school
   - List schools with your location coordinates

## Distance Calculation

The API uses the Haversine formula to calculate the great-circle distance between two points on Earth's surface. This provides accurate distance calculations for proximity-based sorting.

## Deployment

### Environment Variables for Production:
```env
NODE_ENV=production
PORT=8000
DB_HOST=your-production-host
DB_PORT=3306
DB_USER=your-production-user
DB_PASSWORD=your-production-password
DB_NAME=school_management
DB_CA_CERT_PATH=./certs/ca.pem  # For SSL connections
```

### Docker Support (Optional)
The application can be containerized using Docker for consistent deployment across environments.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the ISC License.
