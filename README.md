# Mini Blog App - MERN Stack

A full-stack blog application built with MongoDB, Express, React, and Node.js (MERN stack). This application allows users to create, view, search, and delete blog posts with optional JWT-based authentication.

## 🚀 Features

### Core Features
- ✅ Create blog posts with title, content, username, and tags
- ✅ View all blog posts with pagination (5 posts per page)
- ✅ Delete blog posts
- ✅ Search posts by title or tags
- ✅ Responsive design with modern UI

### Bonus Features
- ✅ JWT-based user authentication (signup/login)
- ✅ Authorization - only post creators can delete their posts
- ✅ Dark/Light mode toggle with theme persistence
- ✅ Optimistic UI updates on delete
- ✅ Loading and error states
- ✅ Form validation and automatic clearing after submit
- ✅ Environment variable configuration

## 📁 Project Structure

```
mini-blog/
├── client/                # React frontend
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── PostForm.jsx
│   │   │   ├── PostList.jsx
│   │   │   └── PostItem.jsx
│   │   ├── pages/        # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── context/      # React Context
│   │   │   ├── AuthContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── .env
│   └── package.json
│
└── server/               # Node/Express backend
    ├── controllers/
    │   ├── postController.js
    │   └── authController.js
    ├── models/
    │   ├── Post.js
    │   └── User.js
    ├── routes/
    │   ├── postRoutes.js
    │   └── authRoutes.js
    ├── config/
    │   └── db.js
    ├── middleware/
    │   ├── authMiddleware.js
    │   └── errorHandler.js
    ├── .env
    ├── server.js
    └── package.json
```

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management

## 📋 Prerequisites

Before running this application, make sure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

## 🚀 Installation & Setup

### 1. Clone the repository
```bash
git clone <repository-url>
cd mini_blog_task
```

### 2. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file (already created, but verify the values)
# Edit server/.env with your configuration:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mini-blog
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development

# Start MongoDB (if running locally)
# On macOS:
brew services start mongodb-community

# On Windows:
net start MongoDB

# On Linux:
sudo systemctl start mongod

# Start the server
npm run dev
# or
npm start
```

The backend server will start on `http://localhost:5000`

### 3. Frontend Setup

```bash
# Open a new terminal and navigate to client directory
cd client

# Install dependencies
npm install

# Create .env file (already created, but verify)
# Edit client/.env:
VITE_API_BASE_URL=http://localhost:5000/api

# Start the development server
npm run dev
```

The frontend will start on `http://localhost:5173` (or another port if 5173 is busy)

## 🔌 API Endpoints

### Posts
- `GET /api/posts` - Get all posts (with pagination and search)
  - Query params: `page`, `limit`, `search`
- `POST /api/posts` - Create a new post
- `DELETE /api/posts/:id` - Delete a post by ID

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)

## 📱 Usage

### Without Authentication (Guest Mode)
1. Open `http://localhost:5173` in your browser
2. Fill out the form to create a blog post:
   - Enter title, content, username, and optional tags (comma-separated)
3. View all posts in the list below
4. Use the search bar to filter posts by title or tags
5. Navigate through pages using pagination buttons
6. Delete any post using the delete button (✕)
7. Toggle dark/light mode using the theme button in the navbar

### With Authentication
1. Click "Sign Up" in the navbar
2. Register with username, email, and password
3. Once logged in, create posts (they will be linked to your account)
4. You can only delete your own posts
5. Click "Logout" to sign out

## 🎨 Features Demonstration

### Search Functionality
- Type keywords in the search bar to filter posts by title or tags
- Click "Clear" to reset the search

### Pagination
- Navigate through posts 5 at a time
- Use "Previous" and "Next" buttons

### Dark/Light Mode
- Click the sun/moon icon in the navbar
- Theme preference is saved in localStorage

### Form Validation
- All required fields must be filled
- Password must be at least 6 characters
- Passwords must match during signup
- Form clears automatically after successful submission

### Optimistic UI Updates
- Posts are immediately removed from the UI when deleted
- If deletion fails, the post reappears

## 🔒 Security Features

- Passwords are hashed using bcryptjs
- JWT tokens for authentication
- Protected routes for authenticated users
- Authorization checks for post deletion
- Environment variables for sensitive data

## 🧪 Testing the Application

### Test User Authentication
```bash
# Using curl or Postman
# Register a new user
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"test123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

### Test Post Creation
```bash
# Create a post (without auth)
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Post","content":"This is a test","username":"testuser","tags":["test","demo"]}'

# Create a post (with auth)
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"title":"Test Post","content":"This is a test","username":"testuser","tags":["test","demo"]}'
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongosh` or `mongo`
- Check the MONGODB_URI in server/.env
- For MongoDB Atlas, ensure your IP is whitelisted

### Port Already in Use
- Backend: Change PORT in server/.env
- Frontend: Vite will automatically suggest another port

### CORS Errors
- Ensure the backend is running
- Check that VITE_API_BASE_URL in client/.env matches your backend URL

## 📝 Environment Variables

### Backend (server/.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mini-blog
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

### Frontend (client/.env)
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## 🚀 Deployment

### Backend Deployment (Heroku/Railway/Render)
1. Set environment variables on the platform
2. Ensure MongoDB URI points to MongoDB Atlas
3. Set NODE_ENV to "production"

### Frontend Deployment (Vercel/Netlify)
1. Set VITE_API_BASE_URL to your deployed backend URL
2. Build the project: `npm run build`
3. Deploy the `dist` folder

## 📄 License

This project is created as an assignment for learning purposes.

## 👨‍💻 Author

Built with ❤️ using the MERN stack

---

## 🎯 Assignment Checklist

### Core Requirements
- ✅ POST /api/posts - Create blog post
- ✅ GET /api/posts - Fetch all posts
- ✅ DELETE /api/posts/:id - Delete post
- ✅ GET /api/posts?search=term - Search functionality
- ✅ GET /api/posts?page=1 - Pagination (5 per page)
- ✅ Mongoose schema with required fields
- ✅ Proper project structure (controllers, models, routes, config, middleware)
- ✅ React frontend with form and post list
- ✅ useState and useEffect hooks
- ✅ Environment variables

### Bonus Features
- ✅ JWT authentication (signup/login)
- ✅ User authorization for post deletion
- ✅ Dark/Light mode toggle
- ✅ Optimistic UI updates
- ✅ Loading and error states
- ✅ Form validation and clearing
