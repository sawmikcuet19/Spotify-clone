# Musify - Music Streaming Platform

A full-featured music streaming application inspired by Spotify, built with Spring Boot and React. This project was created as a learning exercise to understand full-stack development.

![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5.11-brightgreen)
![Java](https://img.shields.io/badge/Java-21-orange)
![React](https://img.shields.io/badge/React-19-61DAFB)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)
![JWT](https://img.shields.io/badge/JWT-Security-000000)

## Features

- **Music Streaming**: Browse and play songs, albums, and playlists
- **User Authentication**: Secure JWT-based authentication with registration and login
- **Admin Dashboard**: Manage albums, songs, and user content through a dedicated admin interface
- **Cloud Storage**: Media files stored securely on Cloudinary
- **Search**: Find your favorite songs and albums quickly
- **Modern UI**: Responsive design built with Tailwind CSS

## Project Structure

```
musify/
├── musify/                 # Spring Boot Backend
│   ├── src/main/java/
│   │   └── com/musify/     # Java source files
│   ├── src/main/resources/
│   └── pom.xml             # Maven configuration
├── musify-app/             # React Frontend (User Application)
│   ├── src/
│   └── package.json
└── musify-admin-app/       # React Frontend (Admin Application)
    ├── src/
    └── package.json
```

## Technology Stack

### Backend
- **Spring Boot 3.5.11** - Application framework
- **Spring Security** - Authentication and authorization
- **JWT** - Token-based security
- **MongoDB** - NoSQL database for storing albums, songs, and user data
- **Cloudinary** - Cloud storage for audio and image files
- **Lombok** - Boilerplate code reduction

### Frontend
- **React 19** - UI library
- **Vite** - Build tool
- **Tailwind CSS 4** - Styling framework
- **React Router** - Navigation
- **Axios** - HTTP client
- **Lucide React** - Icons

## Prerequisites

- Java 21 or higher
- Maven 3.8+
- Node.js 20+
- MongoDB Atlas account
- Cloudinary account

## Environment Setup

### Backend Configuration

Create a `.env` file in the `musify/` directory with the following variables:

```
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/musify
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRATION=86400000
ADMIN_EMAIL=admin@musify.com
ADMIN_PASSWORD=admin_password
```

### Frontend Configuration

The frontend apps use the backend API. Update the API base URL in the respective `.env` files:

**musify-app/.env:**
```
VITE_API_BASE_URL=http://localhost:8080
```

**musify-admin-app/.env:**
```
VITE_API_BASE_URL=http://localhost:8080
```

## Running the Application

### Backend

```bash
cd musify
./mvnw spring-boot:run
```

Or on Windows:
```bash
cd musify
mvnw.cmd spring-boot:run
```

The backend will start on `http://localhost:8080`

### User Application

```bash
cd musify-app
npm install
npm run dev
```

The user app will start on `http://localhost:5173`

### Admin Application

```bash
cd musify-admin-app
npm install
npm run dev
```

The admin app will start on `http://localhost:5174`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Albums
- `GET /api/albums` - List all albums
- `GET /api/albums/{id}` - Get album details
- `POST /api/albums` - Create new album (Admin)
- `DELETE /api/albums/{id}` - Delete album (Admin)

### Songs
- `GET /api/songs` - List all songs
- `GET /api/songs/{id}` - Get song details
- `POST /api/songs` - Upload new song (Admin)
- `DELETE /api/songs/{id}` - Delete song (Admin)

## Admin Credentials

After starting the backend, you can log in to the admin panel using the credentials defined in your environment variables.

## Security

- Passwords are encrypted using BCrypt
- JWT tokens for stateless authentication
- Protected routes in both frontend applications
- CSRF protection enabled

## Screenshots

*Coming soon*

## Learning Journey

This project was built as a personal learning exercise to understand:
- Full-stack application architecture
- Spring Boot REST API development
- JWT authentication and Spring Security
- React frontend development with modern tooling
- Cloud storage integration
- MongoDB document database

## Acknowledgments

This project was created while learning full-stack development through tutorials and online resources. Special thanks to all the content creators who share their knowledge.

- [Spring Boot](https://spring.io/projects/spring-boot)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Cloudinary](https://cloudinary.com/)
- [MongoDB](https://www.mongodb.com/)

---

Built with passion while learning
