# 📝 BlogSpace

A simple blog application where users can create accounts, publish blogs, view posts, and manage their own blogs.

## 🚀 Tech Stack & Dependencies

- 🟢 **Node.js** (`node`) – JavaScript runtime.
- 🚂 **Express.js** (`express`) – Backend framework for routing and middleware.
- 🍃 **MongoDB** (`mongoose`) – Database for storing users and blogs.
- 🎨 **EJS** (`ejs`) – Dynamic HTML rendering.
- 💨 **Tailwind CSS** (`tailwindcss`, `@tailwindcss/cli`) – Utility-first CSS framework.
- 🧩 **Flowbite** (`flowbite`) – Prebuilt UI components.
- 🅱️ **Bootstrap** (`bootstrap`)
- 🔐 **JWT** (`jsonwebtoken`) – Token-based authentication.
- 🍪 **Cookie Parser** (`cookie-parser`) – Cookie handling.
- 🔒 **bcrypt** (`bcrypt`) – Password hashing.
- ✅ **Validator** (`validator`) – User input validation.

## ✨ Features

- 👤 **User Authentication** – Signup and login.
- 🔐 **Password Security** – Passwords are hashed using bcrypt.
- 🍪 **Session Authentication** – JWT tokens stored in cookies.
- 📝 **Create Blogs** – Publish blog posts.
- 📖 **View Blogs** – Browse published blogs.
- 📚 **My Blogs** – View your own blog posts.
- ✏️ **Edit Blogs** – Update your own posts.
- 🗑️ **Delete Blogs** – Delete your own posts.
- 🛡️ **Authorization** – Middleware and author checks prevent unauthorized access.

## ⚙️ Installation

**1. Clone the repository**

\`\`\`bash
git clone https://github.com/sakshamagrawalcode-cpu/BlogSpace.git
cd BlogSpace
\`\`\`

**2. Install dependencies**

\`\`\`bash
npm install
\`\`\`

**3. Configure environment variables**

Create a `.env` file in the root directory:

\`\`\`env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
\`\`\`

**4. Generate Tailwind CSS**

\`\`\`bash
npx @tailwindcss/cli -i ./public/css/input.css -o ./public/css/output.css --watch
\`\`\`

**5. Start the server**

\`\`\`bash
npm start
\`\`\`

For development:

\`\`\`bash
npm run dev
\`\`\`

**6. Open in browser**

\`\`\`text
http://localhost:8000
\`\`\`

## 📂 Project Structure

\`\`\`text
BlogSpace/
├── config/
├── models/
├── routes/
├── utiles/
├── views/
├── public/
├── uploads/
├── index.js
├── package.json
└── .env
\`\`\`

## 📜 License

MIT License
