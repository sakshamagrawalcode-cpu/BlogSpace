# BlogSpace

A simple blog application built using Node.js, Express and MongoDB. Users can create accounts and manage their blogs.

## Tech Stack

- **Backend:** Node.js, Express.js
- **Frontend:** HTML, CSS, JavaScript, EJS
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT, Cookies
- **Password Hashing:** bcrypt
- **Validation:** validator

## Implemented Features

- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Cookie-based session authentication
- Signup and login validation
- Protected routes
- User identification using JWT

## Upcoming Features

- Create blogs
- Display all blogs
- Read individual blogs
- Update existing blogs
- Delete blogs
- Optional blog images

## Installation

```bash
git clone https://github.com/sakshamagrawalcode-cpu/BlogSpace.git
cd BlogSpace
npm install
```

Create a `.env` file and configure:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## Run the Application

Development mode:

```bash
npm run dev
```

Normal mode:

```bash
npm start
```

## Project Status

🚧 Under development.

## License

MIT License