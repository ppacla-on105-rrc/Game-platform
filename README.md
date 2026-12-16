# Game Platform

## Project Team

**Team Name:** CTRL ALT API

### Team Members

- Philip Pacla-On
- Ivan Henrich Banal
- Abhinaya Machiraju

## Project General Description

 Game Platform is an application inspired by platforms such as Steam, EpicGames, and others. Users will be able to 
 browse games, view game reviews, and manage games in their personal library. The project will start with static 
 sample data and gain more functionality in future sprints.

 ### High-Level User Stories

 - As a user, I want to browse available games so that I can discover games that interest me.
 - As a user, I want to view and leave game reviews so that I can share opinions and learn about other players' 
 experiences. 
 - As a user, I want to manage my personal game library so that I can keep track of my games.

 ## Sprint 1 Contributions

 ### Philip Pacla-On

 - Created and configured the GitHub repository.
 - Initialized the React and TypeScript project using Vite.
 - Configured the main and develop branches and branch-protection rules.
 - Connected and deployed the project through Vercel.
 - Created the Games component using static sample data.

 ### Ivan Henrich Banal

 - Created the Game Reviews component.
 - Created data, pages, and types folders for modularity. 
 - Created static sample review data for all games. 
 - Added usernames, ratings, and comments for each game review.
 - Contributed to the project README and style guide documentation.

 ### Abhinaya Machiraju
 - Created the Game Library component using React and TypeScript.
 - Added static sample game library data using a typed `LibraryGame` interface.
 - Rendered the game data iteratively using `.map()`.
 - Used unique game IDs as React keys.
 - Organized the component with semantic HTML elements for accessibility.
 - Tested the component using `npm run lint` and `npm run build`.

## Sprint 2 Contributions

 ### Philip Pacla-On
 - Created the Games feature page.
 - Added functionality to add and remove games.
 - Added a game form with title, genre, and description fields.
 - Added validation to prevent empty fields from being submitted.
 - Changed the static game list into React state.
 - Tested validation, adding games, removing games, navigation, and the production build.

 ### Ivan Henrich Banal
 - Created the GameReviews feature page.
 - Adding functionality to create/add new reviews and removing reviews.
 - Added Review Form for adding game name, username, rating, and comment fields with validations.
 - Added React Router and created routes for /games, /game-reviews, and /game-library.
 - Created shared Layout.
 - Added navigation interface for links to Games, Game Reviews, and Game Library.
 - Added CSS styling for centered links, spacing between the links, and removing the underline of links.

 ### Abhinaya Machiraju
 - Created the Game Library feature page.
 - Added functionality to add and remove games from the library.
 - Added a Game Library form with title, genre, and status fields.
 - Added validation to prevent empty title or genre fields from being submitted.
 - Added a live game title preview that updates while the user types.
 - Changed the static Game Library list into React state so the page updates immediately.
 - Created a reusable LibraryGame type for the Game Library components.
 - Connected the Game Library feature to the /game-library page.
 - Tested validation, adding games, removing games, navigation, linting, and the production build.

## Sprint 3 Contributions

 ### Philip Pacla-On
 - Created a GitHub Issues checklist outlining my individual Games requirements for Sprint 3
 - Created the Game TypeScript type and added ten sample Game objects for test data
 - Created a Games repository containing the create, read, update, and delete methods used to access and modify the game data
 - Created gameservice.ts to manage game validation, ID generation, and other business logic
 - Created a custom usegames hook to manage the Games list, error state, and the add and remove actions used by the page.
 - Refactored the Games component to use the hook service repository architecture
 - Added an architecture comment explaining how the Games component uses the hook, service, and repository
 - Created doc/artchitecture-pp.md  to explain the responsibilities, design decisions, and usage of the Games architecture
 - Tested the Games page by viewing, adding, and removing games and confirmed the application builds successfully

 ### Ivan Henrich Banal
 - Created a GitHub Issues checklist outlining the team's Sprint 3 requirements and my individual Game Reviews 
 requirements.
 - Created a custom useGameReviews hook to manage access to the shared review list and review actions.
 - Created a custom useReviewForm hook to separate form state and submission handling from the form component.
 - Created reviewService.ts to centralize review validation, ID generation, and CRUD business logic.
 - Created reviewRepository.ts to centralize review data access using the existing sample data.
 - Refactored the Game Reviews page and related components to use the Hook-Service-Repository architecture.
 - Added architecture comments explaining how the components use the hooks, service, and repository.
 - Created docs/architecture-ivan-banal.md to explain the responsibilities, design decisions, and usage of the new 
 architecture.

 ### Abhinaya Machiraju
 - Created a separate GitHub feature branch for my Sprint 3 Game Library work.
 - Created `libraryGames.ts` containing ten sample games using the existing `LibraryGame` TypeScript type.
 - Created `gameLibraryRepo.ts` with CRUD methods to add, retrieve, update, and remove games from the library.
 - Created `gameLibraryService.ts` to manage business logic, including form validation, duplicate game checking, ID generation, and    updating game statuses.
 - Created a custom `useGameLibrary` hook to manage the shared game list, feedback messages, and add, remove, and update actions.
 - Refactored `GameLibraryPage.tsx` to use the custom hook instead of managing the game list directly with local React state.
 - Updated `GameLibraryForm.tsx` to use the hook's add-game functionality while keeping the existing form fields, validation feedback, and live game title preview.
 - Refactored `GameLibrary.tsx` to use the custom hook for displaying and removing games without passing the game list through props.
 - Added architecture comments explaining how the Game Library components use the hook, service, and repository.
 - Created `docs/architecture-am.md` to document the responsibilities, design decisions, and usage of the Game Library architecture.
 - Tested the Game Library page, including adding games, removing games, and preventing duplicate game entries. Confirmed that `npm run build` and `npm run lint` completed successfully.
 - Organized my Git changes into individual commits for each created or modified file.

## Sprint 4 Contributions
 ### Philip Pacla-On
 ### Ivan Henrich Banal
 - Converted the Game Reviews feature from front-end only storage to a full-stack implementation.
 - Created an Express back-end API using TypeScript.
 - Integrated PostgreSQL using Docker Compose.
 - Configured Prisma ORM and database migrations.
 - Created the Review database model and table.
 - Implemented back-end routes, controllers, services, repositories, and validation.
 - Connected the React front-end to the back-end API for Create, Read, Update, and Delete operations.
 - Tested API functionality, database persistence, and front-end integration. 
 ### Abhinaya Machiraju
 - Configured CORS to allow communication between the frontend and backend.
 - Converted the Game Library into a full-stack feature using Express, TypeScript, Prisma, and PostgreSQL.
 - Created the LibraryEntry database model and its relationship with the Game model.
 - Created a Prisma migration for the Game Library table.
 - Implemented API endpoints to retrieve, add, update, and remove library games.
 - Added backend validation for game details, IDs, and installation status.
 - Connected the frontend Game Library repository to the backend API.
 - Maintained the existing Hook-Service-Repository architecture and added database persistence.

 ## Sprint 5 Contributions
 ### Philip Pacla-On
 - Integrated Clerk authentication into the Games feature while keeping the public games list available to guests.
 - Added game ownership with Prisma and PostgreSQL. Existing games remain visible in All Games without needing an owner.
 - Added a My Games view that shows only the games created by the signed-in user.
 - Added backend ownership checks so only a game's owner can update or delete it.
 - Tested locally as the owner, as a guest, and with a second account. Verified that the game persisted after refresh and that the second account did not see it in My Games or get a Remove button for it.
 ### Ivan Henrich Banal
 - Integrated Clerk authentication into the frontend and backend.
 - Implemented login, registration, and logout functionality.
 - Added user associated reviews using Prisma and PostgreSQL.
 - Protected revied CRUD operations and implemented ownership checks.
 - Updated Game Reviews to support authenticated users and guests.
 - Updated README with local setup instructions and created GitHub requirement checklists.
 ### Abhinaya Machiraju
 - Integrated Clerk authentication into the Game Library feature.
 - Updated the Prisma schema to associate library entries with individual users.
 - Created and applied a migration for user-specific library entries.
 - Updated the backend service to retrieve only the signed-in user's library and prevent duplicate entries for that user.
 - Protected Game Library API endpoints using Clerk middleware.
 - Added ownership checks to prevent users from updating or deleting another user's library entries.
 - Updated the frontend hook, service, and repository to pass Clerk session tokens.
 - Added sign-in and registration prompts for guests and separate library state for each user.
 - Tested Game Library functionality and authentication locally, including access without signing in and ownership checks using two accounts.
 - Verified that frontend and backend builds and ESLint checks passed.

## Sprint 5 - Local Setup Instructions

### Requirements 

Before running the project install:

- Node.js and npm
- Docker Desktop
- Git

### Project Structure

The project is organized into two applications:

- `frontend` contains the React and TypeScript application.
- `backend` contains the Express and TypeScript API.
- PostgreSQL runs in Docker using Docker Compose.
- Prisma manages the database schema and migrations.

Both application are managed using npm workspaces. Run the root npm commands from the main project folder.

### Install Dependencies

From the project root, install the dependencies:

```bash
npm install
```

### Configure Environment Variables

The frontend and backend each require their own environment file.

**Backend: `backend/.env`**

Create a `.env` file inside the `backend` folder:

```env
DATABASE_URL="postgresql://gameuser:gamepassword@localhost:5432/gameplatform?schema=public"
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
```
- `DATABASE_URL` connects Prisma to the local PostgreSQL database.
- `CLERK_PUBLISHABLE_KEY` identifies the Clerk application.
- `CLERK_SECRET_KEY` allows the backend to use Clerk authentication/

**Frontend: `frontend/.env`**

Create a `.env` file inside the `frontend` folder:

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_API_BASE_URL=http://localhost:3000
```

Use the same Clerk Publishable Key in both applications.

Never commit your `.env` files or expose your Clerk Secret Key.

### Start the PostgreSQL Database

From the project root, run:

```bash
docker compose up -d
```

This starts the PostgreSQL 17 database container.

If port 5432 is already being used by a local PostgreSQL installation, change the port mapping in your local `docker-compose.yml` to `"5433:5432"` and update `DATABASE_URL` in `backend/.env` to use port 5433. Recreate the container with `docker compose up -d --force-recreate`. Keep this machine-specific change local and do not remove the database volume.

To check whether the container is running:

```bash
docker compose ps
```

### Run Prisma Migrations

Open a terminal and navigate to the backend folder:

```bash
cd backend
```

Apply the existing database migrations:

```bash
npx prisma migrate deploy
npx prisma generate
```

These commands apply the existing migrations to the database and generate the Prisma Client.

Return to the project root when finished:

```bash
cd ..
```

### Run the Backend

From the project root, run:

```bash
npm run dev:backend
```

The backend runs at:

```text
http://localhost:3000
```

To check whether the backend is running, open:

```text
http://localhost:3000/health
```

### Run the Frontend

Open another terminal at the project root and run:

```bash
npm run dev:frontend
```

The frontend is usually available at:

```text
http://localhost:5173
```

To build both applications, run from the project root:

```bash
npm run build
```

To run the frontend lint checks:

```bash
npm run lint
```