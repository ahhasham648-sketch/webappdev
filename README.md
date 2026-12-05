# Full Stack Portfolio – COMP229 Assignments 3 & 4

A full stack portfolio built with **MongoDB, Express, React and Node.js**.
The React frontend talks to the Express API, all data is stored in MongoDB,
and users sign in with JWT authentication and one of two roles:

| Role  | Can do                                                                 |
| ----- | ---------------------------------------------------------------------- |
| Admin | Create, read, update and delete Education, Projects and Contact messages |
| User  | Sign up, sign in and view (read only) the portfolio content             |

Visitors who are not signed in can still view the portfolio and send a message from the Contact page.

## Project structure

```
portfolio/
├── server.js                 # Starts Express after connecting to MongoDB
├── config/config.js          # Port, MongoDB URI, JWT secret, admin account
├── server/
│   ├── express.js            # Middleware + routes + error handler
│   ├── seed.js               # Creates the admin account and starter content
│   ├── models/               # User, Contact, Project, Qualification
│   ├── controllers/          # auth, user and generic CRUD controllers
│   └── routes/               # /auth/* and /api/* routes
└── client/                   # React + Vite frontend
    ├── MainRouter.jsx        # Page routes (Sign in, Sign up, Messages …)
    ├── components/           # Layout (nav with sign in/out) and Home
    └── src/
        ├── auth/             # AuthContext (global auth state) + AdminRoute
        ├── forms/            # Controlled forms: Contact, Project, Qualification
        ├── lib/              # API client and useCollection state hook
        ├── signin.jsx, signup.jsx, education.jsx, project.jsx,
        └── contact.jsx, messages.jsx
```

## Running it

Requirements: Node.js 20+ and MongoDB running locally (or a MongoDB Atlas URI).

```bash
npm install                 # backend dependencies
npm --prefix client install # frontend dependencies
cp .env.example .env        # optional: change the settings
npm run dev                 # starts the API (port 5000) and React (port 5173)
```

Open http://localhost:5173. In development Vite forwards `/api` and `/auth`
requests to the Express server on port 5000.

On first start the server creates the **admin account** in MongoDB and adds
the starter Education and Project records if those collections are empty.
You can also run this on its own with `npm run seed`, which also adds any
starter project that is missing from an existing database.

### Admin credentials (hardcoded in the database)

The admin's email and password come from `ADMIN_EMAIL` and `ADMIN_PASSWORD`
in `.env`. If you don't set them, `config/config.js` uses its built-in
defaults. Everyone else signs up from the **Sign up** page and gets the
`user` role. A sign-up request can never create an admin.

## API routes

| Method | URL                         | Access          | Action                     |
| ------ | --------------------------- | --------------- | -------------------------- |
| POST   | /auth/signin                | Public          | Sign in, returns JWT       |
| GET    | /auth/signout               | Public          | Sign out (clears cookie)   |
| POST   | /api/users                  | Public          | Sign up                    |
| GET    | /api/users                  | Admin           | List users                 |
| GET/PUT/DELETE | /api/users/:userId  | Owner or admin  | Read / update / delete     |
| GET    | /api/qualifications(/:id)   | Public          | Read education             |
| POST/PUT/DELETE | /api/qualifications(/:id) | Admin     | Create / update / delete   |
| GET    | /api/projects(/:id)         | Public          | Read projects              |
| POST/PUT/DELETE | /api/projects(/:id) | Admin           | Create / update / delete   |
| POST   | /api/contacts               | Public          | Send contact message       |
| GET/PUT/DELETE | /api/contacts(/:id) | Admin           | Read / update / delete     |

Protected routes need the header `Authorization: Bearer <token>`. They return
**401** without a valid token and **403** when the signed-in user is not an admin.

## Testing (Assignment 4)

### Unit tests – Vitest + React Testing Library

```bash
npm test                      # or: cd client && npm test
npm --prefix client run test:ui   # the Vitest dashboard in the browser
```

22 tests in `client/**/*.test.{js,jsx}` cover the API client, date helpers,
the Sign In / Sign Up pages, the navigation for visitors, users and the admin,
the protected `AdminRoute`, and the Project, Qualification and Contact forms.

### End-to-end tests – Cypress

Start the full app, then run Cypress (it records a video in `cypress/videos`):

```bash
npm run build && npm start    # app on http://localhost:5000
npm run e2e                   # headless run with video
npm run e2e:open              # interactive Cypress window
```

`cypress/e2e/portfolio.cy.js` tests a visitor browsing and sending a contact
message, a wrong password, sign up as a read-only user, and the admin creating,
updating and deleting a qualification, a project and a contact message.

## Performance (Assignment 4)

Lighthouse (mobile), before → after:

| Page | Performance | Largest Contentful Paint | Page weight |
| ---- | ----------- | ------------------------ | ----------- |
| Home | 80 → 100 | 5.4 s → 1.5 s | 894 KiB → 85 KiB |
| Projects | 75 → 98 | 9.2 s → 2.3 s | 1,829 KiB → 203 KiB |

What changed: images resized and converted to WebP (`client/public/images`),
`width`/`height` on images, lazy loading below the fold, route-based code
splitting with `React.lazy`, long cache headers for hashed assets, a meta
description and `robots.txt`, and a darker grey for links to pass colour contrast.

## Deployment (Assignment 4)

The app deploys as **one Node web service**: Express serves the API and the
built React app from `client/dist`. The database is **MongoDB Atlas**.

1. **MongoDB Atlas** – create a free M0 cluster, add a database user, allow
   network access from `0.0.0.0/0`, and copy the connection string
   (`mongodb+srv://…/Portfolio`).
2. **Render** – New → **Blueprint** → pick this GitHub repo. `render.yaml` sets
   the build (`npm ci && npm run build`) and start (`npm start`) commands.
   Enter `MONGODB_URI`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` when asked
   (`JWT_SECRET` is generated for you).
3. Open the `onrender.com` URL. The admin account and starter content are created
   on the first start.

### CI/CD

- **CI:** `.github/workflows/ci.yml` runs lint, unit tests, the build and the
  Cypress tests on every push and pull request.
- **CD:** Render redeploys automatically whenever `main` changes (for example
  after merging a pull request).

## Screenshots to include in the Word document

1. Sign Up page, then the Home page showing "Welcome … Your account was created"
2. Sign In page, signed in as the admin (the nav shows the **Admin** badge)
3. Education page as admin: the Add form, a new record, Edit and Delete
4. Projects page as admin: Add / Edit / Delete
5. Contact form submitted, then the admin **Messages** page with the message
6. Projects page as a normal user: no admin buttons. `/messages` shows "Admin access required"
7. MongoDB Compass (or `mongosh`) showing the `users`, `projects`, `qualifications` and `contacts` collections
8. Postman / Thunder Client: `POST /auth/signin`, a protected route returning 401/403, then succeeding with the admin token
