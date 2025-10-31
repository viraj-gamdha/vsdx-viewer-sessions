[x] Project folder structure with basic docker setup

[x] Upgrade backend with Typescript

[x] Using .env (backend, frontend)
[x] Optimize/Update Dockerfiles (create separate docker files for .dev and .prod) with .dockerignore, docker-compose (backend, frontend)

[x] Setup Database: MongoDB
[x] Adding DB_URI env in .env (backend)

[x] Try to run docker compose in dev mode (with watching the changes)
- docker compose up -w

[x] Setup ErrorHandler class

[x] Create types, schema / model in MongoDB for user 
[x] Create Controllers for auth, user (/login, /signup, /refresh_token, /logout, /update-profile, /delete-user) 
[x] Add Routes for auth and user and register in index.ts also

[x] Test each using Thunder client extension or Postman

[x] Setup middleware for verifyAuth

[] Frontend setup with styling, folders etc. Create header to show profile logo and logout button.
[] Create BrowserRouter for different pages along with MainLayout (/login, /signup, /home (for list of files and upload option), /view/:id (for viewing the individual file rendered as html)) also create empty pages for each page. For login and signup we can create single reusable component and use it conditionally.
[] Install and setup RTK Query for interacting with Apis and Zod for schema and form validations.
[] Develop Auth Page & Integrate Api slices with it for login and signup

[] In backend create types, model / schema for vsdx file metadata
[] Setup Controllers for that (POST /upload, GET /files, GET /files/:id, DELETE /files/:id, GET /download)
[] Setup routes for that and register in index.ts
[] Test each with Thunder client

[] Setup RTK Query slices for those Apis

[] Create frontend ui for home page - will have heading, upload button and below that list of files and integrate RTK Query with it. It will have button for deleting the file also.
[] Similar way develop UI for public page for individual page to show converted .vsdx file it will have also delete button but shown to only owner of that project.

[] Setup volumes to persist data of uploaded files (docker compose)

[] Test the app.

[] Deploy the app on VPS.