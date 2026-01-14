# Full-Stack Weather & Events Application

This project was created to learn **simple login/logout functionality** and how to work with **internal and external APIs**.  
It is a university project allowing users to search for any city and instantly view:

- 🌤️ **Current weather information**
- 🎫 **Upcoming events** happening in that city

The application integrates a **React frontend**, **Spring Boot backend**, **MongoDB database**, and uses **JWT authentication** for login/logout functionality.  
Weather data is fetched from **OpenWeather API**, and event data is retrieved from **Ticketmaster API**.



## Features
🔐 *Authentication*

- Simple login / logout

- Backend-validated JWT token

🔍 *City Search*

User enters a city name system fetches:

- Current temperature

- Weather description

- List of future events from Ticketmaster

🌤️ *Weather*

- Shows only current weather

- Data fetched in real time from the OpenWheather API

🎫 *Events*

- Displays upcoming events in the selected city

- Data fetched in real time from the Ticketmaster API

---

## Tech Stack
📱 ***Frontend***

- React (JavaScript)

- JWT stored client-side

⚙️ ***Backend***

- Spring Boot (Java)

- Spring Security with JWT authentication

- REST API endpoints for weather, events, and authentication

- Integration with external APIs

🗃️ ***Database***

- MongoDB

📈 ***External APIs***

- OpenWeather (weather)

- Ticketmaster (events)

📑 ***API Documentation***

- OpenAPI (Swagger)

---

## 🚀 Getting Started

To run this project locally, you need to set up the two main components: **Spring Boot backend** and **React frontend**.


### Prerequisites

Before starting, make sure you have installed:

- **Java 17+** (for Spring Boot)
- **Node.js & npm/yarn** (for React frontend)
- **MongoDB** (You can run this via Docker or install it locally)
- **.env file** containing:  
  - API keys (OpenWeather & Ticketmaster)  
  - JWT secret  
  - Database connection (MongoDB)

---

### 1️⃣ Backend Setup (Spring Boot)

1. Navigate to the Backend folder:

```bash
cd backend
```

2. Update application.properties with database and API keys:

```bash
spring.data.mongodb.uri=mongodb://localhost:27017/your-db

jwt.secret={JWT_SECRET_KEY}

openweather.api.key=${OPENWEATHER_API_KEY}
ticketmaster.api.key=${TICKETMASTER_API_KEY}

```
3. Run the Backend:

```bash
./mvnw spring-boot:run
```
### 2️⃣ Frontend Setup (React)

1. Navigate to the Backend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install

```
3. Run the frontend:

```bash
npm start
```

***

### 🐳 Docker Setup (Optional)

You can run the **entire project (frontend, backend, and MongoDB)** using Docker Compose.  

From the project root, run:

```bash
docker-compose up -d
```

***
### 📑 API Documentation

**Internal and External API's**

<img width="1899" height="811" alt="image" src="https://github.com/user-attachments/assets/7e4cc6ac-e7da-4dc9-84ce-dcbc1f9a82ed" />



### 🐞 Issues

- Some cities return no events due to Ticketmaster limitations

- Weather API returns only current weather (free tier)

- API rate limits may cause temporary errors
