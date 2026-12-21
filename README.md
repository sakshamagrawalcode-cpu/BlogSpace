# BlogSpace 📝

A simple full-stack blog application built with **Node.js, Express.js, MongoDB and EJS**. Users can create an account, sign in, publish blogs, view published posts, and manage their own blogs.

## Features

### Authentication
- User registration and login.
- Password hashing with bcrypt.
- JWT-based authentication.
- Token storage and handling with cookies.
- Protected routes using authentication middleware.
- Input validation for signup and login.

### Blog management
- Create and publish a blog.
- View published blogs.
- View blogs created by the logged-in user.
- Edit an existing blog.
- Delete a blog.
- Associate each blog with its author.
- Check blog ownership before allowing edit or delete operations.

## Tech stack

| Technology | Role |
|---|---|
| Node.js | Runs JavaScript on the server |
| Express.js | Handles routes, HTTP requests and middleware |
| MongoDB | Stores user and blog data |
| Mongoose | Defines schemas and communicates with MongoDB |
| EJS | Renders dynamic HTML on the server |
| HTML, CSS and JavaScript | Builds the user interface |
| Tailwind CSS v4 | Utility-first CSS styling |
| Flowbite | Ready-made UI components and interactive elements |
| Bootstrap | Additional frontend styling/components |
| JWT (jsonwebtoken) | Creates and verifies authentication tokens |
| bcrypt | Hashes and compares passwords |
| validator | Validates user input |
| dotenv | Loads environment variables |
| cookie-parser | Reads cookies from incoming requests |

## npm packages

### Dependencies

These packages are listed in the project's `package.json`.

| Package | Purpose |
|---|---|
| `bcrypt` | Password hashing and password comparison |
| `bootstrap` | Frontend styling and components |
| `cookie-parser` | Access cookies through `req.cookies` |
| `dotenv` | Loads values from the `.env` file |
| `ejs` | Server-side HTML templating |
| `express` | Web server, routing and middleware |
| `flowbite` | UI components and JavaScript interactions |
| `jsonwebtoken` | JWT creation and verification |
| `mongoose` | MongoDB schemas, models and queries |
| `validator` | Input validation |

### Development dependencies

| Package | Purpose |
|---|---|
| `tailwindcss` | Tailwind CSS framework |
| `@tailwindcss/cli` | Compiles the Tailwind CSS input file into the output stylesheet |

## Project setup

### 1. Clone the repository

```bash
git clone https://github.com/sakshamagrawalcode-cpu/BlogSpace.git
```

### 2. Open the project folder

```bash
cd BlogSpace
```

### 3. Install Node.js dependencies

Make sure Node.js and npm are installed, then run:

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

- `MONGO_URI`: MongoDB connection string used by Mongoose.
- `JWT_SECRET`: Secret used to sign and verify authentication tokens.

Keep your real `.env` file private. Do not commit it to GitHub. The repository's `.gitignore` excludes environment files.

### 5. Build the Tailwind CSS stylesheet

The project uses Tailwind CSS v4 and the Tailwind CLI. Keep a source CSS file (for example, `public/css/input.css`) containing the Tailwind and Flowbite setup:

```css
@import "tailwindcss";
@plugin "flowbite/plugin";

/* Adjust these paths relative to this CSS file. */
@source "../../views/**/*.ejs";
@source "../../public/js/**/*.js";
@source "../../node_modules/flowbite/**/*.js";
```

Generate the output stylesheet:

```bash
npx @tailwindcss/cli -i ./public/css/input.css -o ./public/css/output.css --watch
```

Keep this command running during development so Tailwind can rebuild the output when your templates or source files change.

Make sure the generated stylesheet path matches the stylesheet link in your EJS layout, for example:

```html
<link rel="stylesheet" href="/css/output.css">
```

The generated `output.css` file is ignored by Git. Generate it locally after cloning the project.

### 6. Flowbite setup

Flowbite is installed as an npm dependency. Its Tailwind plugin and source files are included in the CSS setup above.

If your EJS pages use Flowbite's JavaScript components, make sure the Flowbite JavaScript bundle is also loaded by the page. If you reference a local file such as `/js/flowbite.min.js`, that file must be present under the Express static `public` directory. Installing the npm package alone does not automatically create that public file.

### 7. Start the application

Start the server:

```bash
npm start
```

The project also defines a development script:

```bash
npm run dev
```

The development script uses Nodemon, so Nodemon must be available in your environment.

### 8. Open the application

Visit:

```text
http://localhost:8000
```

## Project structure

The main project directories are:

```text
BlogSpace/
├── config/       # Database connection
├── models/       # Mongoose models
├── routes/       # Authentication and blog routes
├── utiles/       # Validation and authentication middleware
├── views/        # EJS templates
├── public/       # Static CSS, JavaScript and other assets
├── uploads/      # Upload-related directory
├── index.js      # Express application entry point
├── package.json  # Dependencies and npm scripts
├── package-lock.json
└── .env          # Local environment variables (not committed)
```

## Application flow

1. A user registers or logs in through the EJS interface.
2. Signup input is validated and the password is hashed with bcrypt.
3. After successful authentication, a JWT is created and stored in a cookie.
4. Authentication middleware verifies the token and identifies the user on protected routes.
5. Users can create, view and manage blogs.
6. Each blog stores its author's MongoDB ObjectId. Ownership is checked for edit and delete operations.

## Git commands

To save and push local changes:

```bash
git add .
git commit -m "Describe your changes"
git push origin main
```

## Project status

The project includes user authentication and the core blog CRUD functionality: create, read, update and delete.

## License

This project is licensed under the MIT License.
