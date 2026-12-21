# BlogSpace

A simple blog application built using Node.js, Express.js, MongoDB and EJS. Users can create accounts, authenticate themselves and publish and manage their blogs.

## Tech Stack

- **Backend:** Node.js, Express.js
- **Frontend:** HTML, CSS, JavaScript, EJS
- **Styling:** Tailwind CSS, Flowbite
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT, Cookies
- **Password Hashing:** bcrypt
- **Validation:** validator

## Implemented Features

- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Cookie-based authentication
- Signup and login validation
- Protected routes using authentication middleware
- User identification using JWT
- Create and publish blogs
- Display all published blogs
- View personal blogs
- Edit existing blogs
- Delete blogs
- Blog author identification using Mongoose references
- Authorization checks to ensure users can edit or delete only their own blogs

## Installation

Clone the repository:

```bash
git clone https://github.com/sakshamagrawalcode-cpu/BlogSpace.git
cd BlogSpace
npm install
```

Create a `.env` file in the root directory:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## Run the Application

Start the development server:

```bash
npm run dev
```

Or start normally:

```bash
npm start
```

## Project Structure

```text
BlogSpace/
├── config/
├── controllers/
├── models/
├── routes/
├── utiles/
├── views/
├── public/
├── uploads/
├── index.js
├── package.json
└── .env
```

## Project Status

The core blog functionality (CRUD) and user authentication are implemented.

## License

This project is licensed under the MIT License.
