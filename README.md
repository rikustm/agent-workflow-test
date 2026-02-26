# Agent Workflow Test

Test repository for multi-agent GitHub workflow with Vue 3 + Express stack.

## Stack

- **Frontend:** Vue 3 (Composition API) + Vite + Tailwind CSS + Pinia
- **Backend:** Node.js + Express + MongoDB + Mongoose
- **Validation:** Joi

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js:** Version 18.x or higher ([Download](https://nodejs.org/))
- **npm:** Version 9.x or higher (comes with Node.js)
- **MongoDB:** Version 6.x or higher ([Installation Guide](https://www.mongodb.com/docs/manual/installation/))
  - MongoDB must be running locally on port 27017, or update the `MONGODB_URI` in `.env`
- **Git:** For version control

Verify installations:
```bash
node --version
npm --version
mongod --version
```

## Installation

Follow these steps to set up the project locally:

### 1. Clone the Repository

```bash
git clone https://github.com/rikustm/agent-workflow-test.git
cd agent-workflow-test
```

### 2. Install Dependencies

Install all dependencies for root, client, and server:

```bash
npm run install-all
```

This command will:
- Install root dependencies (concurrently)
- Install client dependencies (Vue, Vite, Tailwind, Pinia, etc.)
- Install server dependencies (Express, Mongoose, Joi, etc.)

### 3. Configure Environment Variables

The `.env` file is already included in the repository with default values:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/agent-test
NODE_ENV=development
```

**Important:** If you need to customize these values:
- `PORT`: The port where the Express server will run (default: 3000)
- `MONGODB_URI`: MongoDB connection string (default: local MongoDB)
- `NODE_ENV`: Environment mode (development/production)

### 4. Start MongoDB

Ensure MongoDB is running before starting the application:

```bash
# macOS (with Homebrew)
brew services start mongodb-community

# Linux (systemd)
sudo systemctl start mongod

# Windows
# Start MongoDB as a service or run mongod.exe
```

### 5. Run the Application

Start both client and server in development mode:

```bash
npm run dev
```

The application will be available at:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3000

## Available Scripts

- `npm run install-all` - Install all dependencies (root, client, server)
- `npm run dev` - Run both client and server concurrently
- `npm run dev:client` - Run client only (Vite dev server)
- `npm run dev:server` - Run server only (Express with nodemon)
- `npm run build` - Build client for production

## Project Structure

```
agent-workflow-test/
├── .env                      # Environment variables
├── .gitignore
├── package.json              # Root package with workspace scripts
├── README.md
├── client/                   # Vue 3 frontend
│   ├── src/
│   │   ├── components/       # Reusable Vue components
│   │   ├── views/            # Page containers
│   │   ├── stores/           # Pinia stores
│   │   ├── router/           # Vue Router config
│   │   ├── App.vue           # Root component
│   │   ├── main.js           # Application entry
│   │   └── style.css         # Tailwind imports
│   ├── public/               # Static assets
│   ├── index.html
│   ├── vite.config.js        # Vite configuration with API proxy
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
└── server/                   # Express backend
    ├── src/
    │   ├── models/           # Mongoose models
    │   ├── routes/           # API routes
    │   ├── middleware/       # Custom middleware (validation, etc.)
    │   ├── config/           # Configuration files (database, etc.)
    │   └── server.js         # Express app entry
    └── package.json
```

## Development Workflow

### Making Changes

1. Create a new branch for your feature/fix:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes following the project conventions:
   - **Vue components:** Use Composition API with `<script setup>`
   - **Styling:** Use Tailwind CSS utility classes
   - **State management:** Use Pinia stores
   - **API endpoints:** Add validation middleware using Joi

3. Test your changes locally:
   ```bash
   npm run dev
   ```

4. Commit and push:
   ```bash
   git add .
   git commit -m "feat: your feature description"
   git push origin feature/your-feature-name
   ```

### API Development

When adding new API endpoints:

1. Create route in `server/src/routes/`
2. Add Joi validation middleware
3. Implement controller logic
4. Test endpoint using curl or Postman

Example:
```bash
curl -X GET http://localhost:3000/api/health
```

### Frontend Development

The Vite dev server includes hot module replacement (HMR) for instant updates. The `vite.config.js` proxies API requests to the Express server automatically.

## Troubleshooting

### MongoDB Connection Issues

**Problem:** `MongooseServerSelectionError: connect ECONNREFUSED`

**Solution:**
- Ensure MongoDB is running: `brew services list` (macOS) or `sudo systemctl status mongod` (Linux)
- Check the `MONGODB_URI` in `.env` matches your MongoDB configuration
- Verify MongoDB is listening on port 27017: `lsof -i :27017`

### Port Already in Use

**Problem:** `Error: listen EADDRINUSE: address already in use :::3000`

**Solution:**
- Kill the process using the port: `lsof -ti:3000 | xargs kill -9`
- Or change the `PORT` in `.env` to a different value

### Client Build Errors

**Problem:** Vite build fails or shows module errors

**Solution:**
- Clear node_modules and reinstall: `rm -rf client/node_modules && cd client && npm install`
- Clear Vite cache: `rm -rf client/node_modules/.vite`
- Ensure Node.js version is 18.x or higher

### Dependencies Not Installing

**Problem:** `npm run install-all` fails

**Solution:**
- Check your npm version: `npm --version` (should be 9.x+)
- Clear npm cache: `npm cache clean --force`
- Delete all node_modules: `rm -rf node_modules client/node_modules server/node_modules`
- Run `npm run install-all` again

### API Requests Failing (CORS)

**Problem:** Frontend can't reach backend API

**Solution:**
- Verify both client and server are running: `npm run dev`
- Check Vite proxy configuration in `client/vite.config.js`
- Ensure server CORS is properly configured in `server/src/server.js`

### Environment Variables Not Loading

**Problem:** Server can't read `.env` variables

**Solution:**
- Ensure `.env` file exists in the project root
- Check that `dotenv` is properly configured in `server/src/server.js`
- Restart the server after changing `.env` values

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is for testing purposes.
