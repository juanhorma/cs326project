# Contributors

| Name            | GitHub Username  |
| --------------- | ---------------- |
| Juan Hormaechea | juanhorma        |
| Amita Vellal    | avellal20        |
| Jingpei Wu      | Gingpui-Ng       |
| Hope Roundcount | hroundcountUMASS |

# Working Agreement

- Team communication is done through a Discord server. Here, each teammate will notify others of their work prior to pushing to repository. Coordination will be done here as well.
  - Communication is the most important for teamwork. Check the Discord team channel every day. Reply the message which @you in 24h. If meet any issue/problem always speak up to let the teammates know.
- A pull request is "done" when two conditions are met: the first condition being that the tests concerning the change pass (if applicable), the second condition being that at least one other team member reviews the proposed changes and verifies them.
- We will divide work evenly and make sure each team member has assigned responsibilities for every sprint before we start working. Individual tasks should be completed at least one day before the sprint deadline to leave enough time for reviews and last minute fixes.
- If we disagree on an idea or implementation, we will discuss possible options as a team and try to reach a consensus together.

# Project Domain

The project will consist of a web application that allows scuba divers and free divers record and save details about their dives, such as date, total dive time, equipment used, decompression time (if applicable), maximum depth...

Divers of all kinds, no matter if they free dive, scuba dive, fresh water dive or ocean dive will benefit from this application, which addresses a problem that has to do with the need for divers to be able to quickly record and save all details about their dives on a frictionless and easily accessible platform, avoiding having to write down on paper or deal with formatting concerns on text editors.

This project domain satisfies the Computing for the Common Good objectives, as it proposes the use of technologies within the field of computing to solve a real, tangible problem people face around the world. This project is not for us, but rather for a real, specific group of people whose safety and comfort will be improved through the use of this app. A potential diver will no longer have to deal with physical copies that get lost or troublesome, hard-to-use software to keep a record of their dives. This app is what gives the diving community a specific, tailor-made tool to improve their experience.

# What this app is exactly and how to use it

This is a web application designed for divers to be able to log information about their dives and access this information quickly and easily. It features a simple UI, with forms designed to record and save all details about your latest dive as well as a log page to keep basic information on your diving buddies. It also provides general statistics about your diving journey.

## Development Environment

DIVELOG was developed using the Gantry Dev Container provided for CS326. The environment includes Node.js, npm, and MongoDB development tools.

If you do not have Gantry installed, follow these steps:

1. Install the prerequisites:
   - **[Docker Desktop](https://www.docker.com/products/docker-desktop/)** (Windows users should enable WSL 2 if prompted).
   - **[Visual Studio Code](https://code.visualstudio.com/)**
   - **[Dev Containers Extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)**
2. Go to the **[Gantry Dev Container Releases](https://github.com/timdrichards/gantry/releases)** and download the latest `gantry-<version>.zip`. Choose the release ZIP under **Assets**, not the source code archive.
3. Extract the ZIP file into a folder on your computer.
4. Make sure Docker Desktop is running.
5. Open the extracted Gantry folder in VS Code.
6. Open the Command Palette (Ctrl+Shift+P on Windows/Linux or Cmd+Shift+P on macOS) and select **Dev Containers: Reopen in Container**.
7. Once the container is ready, open a terminal using **Terminal → New Terminal**.

Run the DIVELOG setup commands below inside this terminal.

**Note**: Gantry already includes Node.js and npm. The `dc-up mongo` and `mongo-dev` commands used below are specific to the Gantry environment.

Follow these steps to use it:

1. Open a terminal inside the Gantry Dev Container and navigate to the directory where you want to store the project. Clone the repository using:
   ```bash
   git clone https://github.com/juanhorma/cs326project.git
   ```
   By default, Git creates a folder named cs326project. If you prefer a different folder name, specify it at the end of the command. For example:
   ```bash
   git clone https://github.com/juanhorma/cs326project.git divelog
   ```
2. Navigate to the cloned project directory:
   ```bash
   cd cs326project
   ```
   If you used a different folder name, replace cs326project with that name. For example:
   ```bash
   cd divelog
   ```
3. Verify that Node.js and npm are installed in the Gantry Dev Container by running:

   ```bash
   node --version
   ```

   and

   ```bash
   npm --version
   ```

   Both commands should display a version number. Gantry already includes Node.js and npm, so no additional installation is required.

4. You should have npm installed now, and you should still be in your project directory. Run:
   ```bash
   npm install
   ```
   to install all the dependencies needed for this project. This includes Mongoose, which is used to connect the application to MongoDB.
5. Start MongoDB by running:

   ```bash
   dc-up mongo
   ```

6. Configure the environment variables.
   Copy `.env.example` to `.env` by running the following command in the project directory:

   ```bash
   cp .env.example .env
   ```

   The `.env.example` file already includes the MongoDB connection settings for the Gantry Dev Container.

   Open `.env` and replace the example `SESSION_SECRET` with a unique random value.

   **Do not commit `.env` to GitHub**, as it may contain sensitive information.

   6.5 (Optional) Load sample data by running:

   ```bash
   npm run seed
   ```

   This fills the database with two members and one admin, and also fills in dives and buddies associated with each account. All three accounts use the password `password123`. (Please note that the seed deletes all existing users, dives and buddies first, so you should skip this step if that will be an issue, i.e. if you have data you want to keep.)

   | Email | Role |
   | ----- | ---- |
   | `alice@example.com` | member |
   | `bob@example.com` | member |
   | `admin@example.com` | admin |

   

7. Then run
   ```bash
   npm start
   ```
   to start the server.
8. Then open http://localhost:3000 in your browser.
9. Navigate to `/signup` to create an account, then `/login` to log in.
10. Once logged in, visit `/dives` to manage dives or `/buddies` to manage dive buddies. Click logout in the navigation bar to end your session.

**Note**: If you want to actual see the data at the database, you can open a new terminal, go to this director, run

```bash
   mongo-dev
```

The default go to devdb. Our database name is divelog. To see the database list, run

```bash
   show dbs
```

then run

```bash
   use divelog
```

To see the collection

```bash
   show collections
```

Find the data

```bash
   db.dives.find()
   db.buddies.find()
```

# Features

## Dive Logging

Go to '/dives'. Fill in the form at the top of the page (date, dive time in minutes and maximum depth in metres are required; location, equipment, decompression time and notes are optional) and click "Add dive entry". The browser sends a 'POST /dives' request with a JSON body. If the server accepts it, the dive is saved to MongoDB and appears in the list straight away, without a page reload. Click an entry to expand it and see the optional details. Saved dives are still there after the server is restarted.
If the input is invalid (for example a missing date or a dive time of 0) the server answers '400' with a message, nothing is saved, and the message is shown under the form. If the server cannot be reached, the page says so. You can use the edit and delete buttons in the expanded view to edit the dive or delete it, where the edit form fields are subject to the same constraints.

## Dive Buddies (second slice since we have four people)

Go to '/buddies' (also linked from the top of the dive log page). Enter a buddy's name (required), certification and email (both optional) and click "Add buddy". The browser sends 'POST /buddies'; the server validates, saves the buddy to MongoDB, and the new buddy is appended to the list without reloading. Rules enforced by the server: the name must be present and at most 100 characters, the email (if given) must look like an email address (ie be in email address format), and names must be unique (case-insensitive). Bad input gets a '400', a duplicate name gets a '409', and for both of these cases nothing is saved (and the message is shown under the form). As with dive entries, you can also edit and delete a buddy by clicking on either button.

## Location Search

Users can search for existing dive logs on the /dives page using the Search Location form. Enter a location name and click Search. The form sends a GET request to /dives?location=xxx.
The server filters the saved dive logs by location and displays only the matching entries. The search is case-insensitive and supports partial matches. If no entries match, the page displays "No matching dives found."
Users can click Show all to clear the search and display all saved dive logs again.

# Sprint 3 Changes

## Tailwind restyle

All three pages (`/`, `/dives`, `/buddies`) are now styled with Tailwind CSS classes written in the EJS views. The hand-written `public/style.css` was deleted entirely; Tailwind's input file is `src/input.css`, and `npm run build:css` compiles it to `public/output.css` so that is what we are using and referencing in all files now.

The layout is responsive and changes shape and size. On phones, everything is in a vertical column. The title sits above the nav, the form is on top, the search buttons sit under the search box, dive and buddy cards stack, etc. On larger devices like computers, the form becomes a sticky sidebar on the left and the list fills the right column. The search box and its buttons line up in one row, each dive's summary shows date, time and depth across one row, and buddy cards show two per row.

Every form field ALSO now has a visible label. Also every page has a viewport meta tag so phones render at their real width.

Two client scripts changed so they keep working with the new styles. `public/buddies.js` gives buddies it adds to the page the same Tailwind classes as buddies the server renders, and `public/app.js` and `public/buddies.js` no longer set the error message's color inline, because that would override its Tailwind color, and I decided to go fully with Tailwind formatting for consistency.

### How to see it

1. Run `npm start` (builds the CSS first), or `npm run watch:css` in a second terminal while editing.
2. Open http://localhost:3000/dives at desktop width: you will know it is up to date if you see the form on the left, and the search and dive cards on the right.
3. In DevTools, you can sset the width to 375 px: everything stacks into one column with no sideways scrolling.
4. At both widths, add a dive, search by location, click Show all, and add a buddy on `/buddies`.
5. Run `node --experimental-vm-modules node_modules/jest/bin/jest.js __tests__/tailwind.test.js` to check the restyle.

## MongoDB Persistence

Dive log and dive buddies are now stored in MongoDB using Mongoose instead of JSON files. Both repositories support individual database operations (getAll, findById, create, updateById, and removeById). Routes such as `GET /dives`, `POST /dives`, `GET /buddies`, and `POST /buddies` now use MongoDB.

Mongo DB `_id` values are converted into string IDs through DTOs. The service layers were updated to work with the new repositories, and a new `GET /dives/:id` route and "View Dive" link were added to retrieve and display and individual dives JSON data using its MongoDB ID.

### How to Verify

1. Start MongoDB with `dc-up mongo`, then run npm start.
2. Visit /dives and /buddies, create records, and restart the server to confirm persistence.
3. Expand a dive entry and click "View Dive" to confirm that a separate page displays the correct dive's JSON data using its MongoDB ID.
4. Confirm that location search and existing form validation still work.
5. To see saved records directly in MongoDb, run `dev-db` in the terminal, then use `use divelog` and `show collections`. Run `db.dives.find()` ot `db.buddies.find()` to view stored records.

## HTMX interaction

Before the location search use the traditional GET form which reload the whole page. After implement the HTMX(hx-get), update only the dive log list without the full page reload. The divesCOntroller detects the request from HTMX and will render EJS partial(dive-list.ejs). Also can click the Show all which also use HTMX to restore all dive log without reloading.

### How to Verify

1. Visit /dives. Enter a location and click search.
2. The page won't reload and unchanged, only the dive list update.
3. Click Show All to restore all records and clear the search input.
4. ALso can press F12 open the Developer Tools -> Network to verify that the request is from HTMX

## Testing

### What changed

Full jest test suite for both dives and buddies routers added to `__tests__` directory.
Every service layer function used by controllers is tested on both failure and success scenarios.

### How to see it

Run `npm test`, all 21 tests should pass. Jest runs every test case within the `__tests__` directory.

# Sprint 4 Changes

## Health Check

- Added GET /health in server.js.
- It returns HTTP 200 with JSON containing status and uptime, without requiring login.

### Verification:

- Follow the previous guidance to run this program, then open a new terminal and navigate to the project directory and run

```bash
curl -i http://localhost:3000/health
```

## Accessibility Audit Fixes

### What changed

- After form submission within the /dives route, focus was move to the newly created entry.
- After form submission within the /buddies route, focus was returned to the first input field of the form.
- Wrapped page content in home page, dives and buddies routes in a dark scrim over the background to ensure minimum contrast ratio of 4.5:1
- Lightened placeholder text color across all form inputs to meet contrast requirements
- Update the location search form to move focus to the 'search all' button after submission

### How to see it

Use the keyboard to tab through the form in /dives and /buddies, filling in each required field. Then, click enter on keyboard to submit the form, the focus should now lie on the new dive log if located in the /dives route, or on the first form field if located in the /buddies route.

Open developer tools, move to the accessibility tab, on issues select contrast. If there are contrast issues, those will be shown indicating the element in question. Otherwise, no issues will be shown.

Use the keyboard to tab over to the search location form within the dives route. Click on search, the focus should automatically move to search all.

### Changes unrelated to accessibility

- Added a maximum date constraint to the dives creation form input element to prevent logging dives in the future.
- Added a validation rule to divesService to prevent creating a new dive with a date in the future with respect to the user's timezone.

## Session-Based Authentication

DiveLog now supports user authentication, allowing users to sign up, log in, and logout throughout the browser. Passwords are securely hashed using bcrypt, while `express-session` manages user sessions and `connect-mongo` stores them in MongoDB. This allows users to stay logged in across requests and server restarts while their sessions remain valid. User authentication routes, controllers, service, repository, and middleware were added to manage login sessions and identify the currently logged in user. User roles (member and admin) were also created, and the navigation section was updated to display the user's login status and an option to logout.

### How to verify:

1. Start MongoDB with dc-up mongo, then run npm start.
2. Visit /signup and create a new account using an email and password.
3. Navigate to /login and log in with the newly created account. Confirm that the navigation bar displays the logged-in user and logout option.
4. Refresh the page and navigate between /dives and /buddies to confirm that the user remains logged in.
5. Log out using the navigation bar and confirm that the login and signup options reappear.
6. Log in again, restart the server, and refresh the browser to verify that the MongoDB-backed session remains valid.
7. To inspect stored sessions, open MongoDB using `mongo-dev`, run `use divelog`, and use show collections to locate the session collection (typically sessions).

## Authorization

Each dive and buddy now is now controlled by the user who created it. Both have an `ownerId` field and the server fills it in from the user who is logged in (`req.user.id`) so that it can't be faked by sending a different `ownerId` in the form. You can only delete/update your own dives/buddies, unless you're an admin, who can delete anyone's.

We check that in two different places. `requireLogin` is at the route level and stops anyone who isn't logged in (401 or a redirect to `/login`). The ownership check is inside the services, `isOwnerOrAdmin` in `divesService.js` and `buddiesService.js`. `deleteDive`/`deleteBuddy` load the record first, return 404 if it doesn't exist, return 403 if you're not the owner or an admin, and only then delete it. Each dive and buddy card has a Delete button that uses htmx, so a successful delete removes the card without reloading the page.

- Members see only their own dives and buddies.
- Admins can see all records.
- Location Search and GET /dives/:id also enforce ownership rules.

### How to verify

1. Start the app (`npm start`) and sign up as user A. Add a dive and a buddy.
2. Click Delete on one of them; the card disappears, and it should still be gone after a refresh.
3. Add another dive as user A, then log out and sign up as user B.
4. As user B, you can try to access and delete user A's dives, but it will not be possible; after Jingpei's edits, the delete button won't even show up in the first place, and should there ever be a glitch causing the delete button to show up, delete access is still denied by non-owners/admins of the dive.
5. To check the admin rule, make an account an admin, log in as it, and delete A's dive: it succeeds. In the dev container you can promote an account with:
   `mongosh "mongodb://dev:devpassword@mongo:27017/divelog?authSource=admin" --eval 'db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } })'`
   (use the email you signed up with). The new role takes effect on the next request, since `attachUser` reloads the user each time.
6. Logged out, `curl -i -X DELETE http://localhost:3000/dives/<any id>` should return 401 and nothing is deleted.
7. Run `npm test` with MongoDB stopped: all tests pass, including `authorization.test.js`.

# Sprint 5 Changes

## Homepage Personal Diving Statistics

The homepage (`/`) now displays a summary of the currently logged-in user's diving statistics directly below the Dive log and Dive buddies links. A new controller (`controllers/homeController.js`) and service (`services/statsService.js`) were added and wired into `GET /` (wrapped in `asyncHandler`). `getStats` fetches the user's own dives and buddies and computes ten figures: total dives, total buddies, mean/maximum/minimum depth, mean/maximum/minimum dive time, and mean/maximum decompression time (with means rounded to the nearest whole integer). Statistics are strictly scoped to the logged-in user's own records. Any unavailable figure (for example, when a user has no dives or no recorded decompression times) renders as an em dash (`—`).

### How to verify

1. run `npm start`, and log in.
2. Visit `/` with an account that has no dives yet: `Total Dives` shows `0` and all depth, dive time, and decompression time boxes display `—`.
3. Add a few dives on `/dives` and a buddy on `/buddies`, then return to `/`: each box updates with the calculated figures for your account only.
4. Run `npm test` to verify `__tests__/statsService.test.js` passes without MongoDB running.

## Inline Editing for Dives and Dive Buddies

Users can now edit existing dive entries on `/dives` and buddy entries on `/buddies` directly in place without reloading the page using HTMX. Each dive and buddy card includes an `Edit` button that swaps the card into an inline edit form pre-filled with the entry's current values and visible field labels. Clicking `Save` sends a `PUT` request (`/dives/:id` or `/buddies/:id`), validates and persists the changes (enforcing the same owner/admin authorization rules), and swaps the updated card back in. Clicking `Cancel` sends a `GET` request (`/dives/:id` or `/buddies/:id`) to restore the original card unchanged. Focus is restored to the first input when opening an edit form and back to the entry when saving or cancelling.

### How to verify

1. Log in and visit `/dives`, expand a dive entry, and click `Edit`. Confirm the card turns into a pre-filled form and keyboard focus moves to the first field.
2. Change one or more fields and click `Save`: the card updates in place without a page reload, focus returns to the dive entry, and the changes persist after refreshing the page.
3. Click `Edit` again, modify a field, and click `Cancel`: the original values are restored without saving and focus returns to the entry.
4. Repeat steps 1–3 on `/buddies` to verify inline editing, validation (such as duplicate buddy names for the same user), and focus restoration for buddy cards.

# System Diagram

```mermaid
flowchart TD
    subgraph Browser["Browser (EJS + Tailwind + HTMX)"]
        Views["EJS Views (homepage, dives, buddies, login, signup, dive/buddy edit & saved partials)"]
        ClientJS["public/app.js & public/buddies.js (fetch JSON POSTs, HTMX focus restoration)"]
        HTMX["HTMX (location search, Show all, inline Edit/Save/Cancel, DELETE without reload)"]
    end

    subgraph Server["server.js (Express 5)"]
        MW["Middleware (static public/, JSON, urlencoded, express-session + MongoStore, attachUser)"]
        PublicRoutes["Public: GET /health (JSON)"]
        Guard["middleware/requireLogin.js + asyncHandler.js"]
        ErrMW["404 & Error-Handling Middleware"]
    end

    subgraph Routes["Routes"]
        AuthRoute["routes/auth.js (/signup, /login, /logout, /me)"]
        HomeRoute["GET / (homepage)"]
        DivesRoute["routes/dives.js (GET/POST /dives, GET/PUT/DELETE /dives/:id, GET /dives/:id/edit)"]
        BuddiesRoute["routes/buddies.js (GET/POST /buddies, GET/PUT/DELETE /buddies/:id, GET /buddies/:id/edit)"]
    end

    subgraph Controllers["Controllers"]
        AuthCtrl["authController.js"]
        HomeCtrl["homeController.js (renders homepage.ejs with stats)"]
        DivesCtrl["divesController.js (full EJS, HTMX dive-list/dive-edit/dive-saved partials, or JSON)"]
        BuddiesCtrl["buddiesController.js (full EJS, HTMX buddy-edit/buddy-saved/delete, or JSON)"]
    end

    subgraph Services["Services, DTOs & Result Helper"]
        Result["result.js (Ok / Err helpers)"]
        AuthSvc["authService.js (signup, login, bcrypt, userDto.js)"]
        StatsSvc["statsService.js (owner-only dive & buddy stats)"]
        DivesSvc["divesService.js (CRUD, getDiveForEdit, validation, isOwnerOrAdmin, diveDto.js)"]
        BuddiesSvc["buddiesService.js (CRUD, getBuddyForEdit, validation, per-owner uniqueness, isOwnerOrAdmin, buddyDto.js)"]
    end

    subgraph Repositories["Repositories & Models"]
        UsersRepo["usersRepository.js + models/userModel.js"]
        DivesRepo["divesRepository.js"]
        BuddiesRepo["buddiesRepository.js"]
    end

    subgraph MongoDB["MongoDB (divelog)"]
        UsersCol[("users")]
        SessionsCol[("sessions")]
        DivesCol[("dives")]
        BuddiesCol[("buddies")]
    end

    subgraph Tests["Jest Tests (__tests__/)"]
        DivesTest["divesService.test.js"]
        BuddiesTest["buddiesService.test.js"]
        StatsTest["statsService.test.js"]
        AuthTest["authService.test.js (auth & owner/admin authorization)"]
        TailwindTest["Tailwind.test.js (renders EJS views, no DB)"]
    end

    subgraph CSS["CSS Build"]
        InputCSS["src/input.css"] -->|"Tailwind CLI"| OutputCSS["public/output.css"]
    end

    Browser -->|"HTTP requests + session cookie"| MW
    MW --> PublicRoutes
    MW --> AuthRoute
    MW --> Guard
    Guard --> HomeRoute
    Guard --> DivesRoute
    Guard --> BuddiesRoute
    Guard -.->|"async rejections"| ErrMW

    AuthRoute --> AuthCtrl
    HomeRoute --> HomeCtrl
    DivesRoute --> DivesCtrl
    BuddiesRoute --> BuddiesCtrl

    AuthCtrl --> AuthSvc
    HomeCtrl --> StatsSvc
    DivesCtrl --> DivesSvc
    BuddiesCtrl --> BuddiesSvc

    AuthSvc -.-> Result
    DivesSvc -.-> Result
    BuddiesSvc -.-> Result

    AuthSvc --> UsersRepo
    StatsSvc --> DivesRepo
    StatsSvc --> BuddiesRepo
    DivesSvc --> DivesRepo
    BuddiesSvc --> BuddiesRepo

    MW --> SessionsCol
    UsersRepo --> UsersCol
    DivesRepo --> DivesCol
    BuddiesRepo --> BuddiesCol

    DivesTest --> DivesSvc
    BuddiesTest --> BuddiesSvc
    StatsTest --> StatsSvc
    AuthTest --> AuthSvc
    AuthTest --> DivesSvc
    AuthTest --> BuddiesSvc
    TailwindTest --> Views
    Tests -.->|"jest.unstable_mockModule"| Repositories
```

Errors: a service returns { ok: false, error: { status, message } } and the controller sends it as JSON (400, 409). Anything thrown or rejected in an async> handler goes through asyncHandler to the error-handling middleware at the end of server.js, which responds with JSON instead of crashing the server. In the browser, fetchJSON() checks response.ok and shows the error under the form.

# Design Decisions

## Juan

### sprint 2

I took Amita's work on the POST functionality and added GET functionality
by including logic within app.js that takes a form's input contents, and within its submit handler,
after making the POST request, dynammically constructs a new list entry and adds it to the DOM.
The alternative would have been to have the form naturally reload the page with a redirect, where the server builds
and hydrates the html once more and sends it back to the client. I didn't go down this path as it is slower and results
in a user experience that is not as smooth as the first option.

### sprint 3

One design decision I made in this sprint was using the 'experimental' jest unstable mock module to mock ESM imports.
This allowed me to mock the repository functions in order to test the business logic without actually spinning up a
mongodb instance. The alternative to this would have been to test all service functions with the database running, which would
have caused havoc when trying to do cleanup later, or in cases where the database is down, testing is impossible. Mocking the
repository modules isolates testing from the database and therefore doesn't rely on it, making maintenance trustworthy at all times.

### sprint 4

Three design decisions I made:

- Moving focus to the newly created dive entry after form submission
- Moving focus to the first input field of the buddies creation form after submission
- Moving focus to the 'search all' button upon initiating a location search for dives.

A credible alternative to the last decision:

- Moving focus to the first or last dive entry present in the updated list after a search

Why the shipped version is better:

- It doesn't assume which dive in the filtered list the user wants to see. Instead, it places the tab location one click away from moving into the first entry of the list. Otherwise, the user can just press enter to return to the full list of dives.

The alternative would have made possible false assumptions on the user's intention by placing focus on a dive they may not be interested in, making a decision that belongs to them. Also, additional logic would have had to be placed to handle the case where the filtered list is empty as no dives match a location so focus doesn't get lost.

### Sprint 5

A design decision I made on this sprint was to make use of htmx to handle the dives and buddies Edits. A credible alternative to this would have been to use a form handler to listen to the form submission and build the new DOM element if anything was updated after sending a PUT request.

The shipped version is better because it lets htmx handle the work of replacing the html, avoiding the complexity of building it from scratch using a script file. It also improves readability and upgradeability for backend work.

## Amita

### Sprint 2

One design decision I made was to validate the dive entry fields in the service layer rather than directly in the controller. The alternative option here would have been to check whether the required fields were provided inside the POST controller before saving the entry. I chose to put the validation in the service layer because it separates the business logic from handling HTTP requests and responses. This also will make validation easier to reuse if we add other ways to create or update dive entries in the future without having to repeat the same checks in multiple controllers.

### Sprint 3

A design decision I made was to use the existing DTOs and update them to convert MongoDB's `_id` values into string id values for dives and buddies. An alternative option here would have been to pass MongoDB's `_id` values directly through the repositories, services, and controllers to the frontend which would be ok for some smaller applications. The DTO approach felt like the better choice here because now DiveLog can consistently reference dives and buddies using just an id field without exposing any MongoDB specific details throughout other parts of the application. Now the new `GET /dives/:id` route and "View Dive" link can use a consistent ID format to retrieve individual dive records, whereas otherwise, the controllers and views would need to handle MongoDB's `_id` structure directly, requiring additional changes and making future database changes more difficult.

### Sprint 4

For Sprint 4, I chose to implement authentication using `express-session` with `connect-mongo` to manage user sessions and store them in MongoDB. This allows DiveLog to maintain login sessions across requests and server restarts. An alternative would’ve been to use Express’s default in-memory mechanism which would have been much easier to set up and wouldn’t require connecting session storage to MongoDB. Since DiveLog already uses MongoDB to store dives and buddies, using the same database for sessions was the more practical choice and allows for users to stay logged in even after the server restarts. The main tradeoff of doing this was that `connect-mongo` requires additional configuration and a working MongoDB connection. However choosing in-memory sessions would mean that all active sessions are lost whenever the server restarts, forcing users to log in again every time.

## Jingpei

### Sprint 2

I took Juan's work on the GET functionality and added the search inside by implementing the filter in the service layer and using the GET query parameters (dives?location=xxx). The alternative option here would be filtering in the client side using JavaScript in app.js to filter the existing dive logs loaded in the browser. The advantage of the server side filtering is fit the existing structure, easier to implement and allow the user easily bookmark or share URLs. If we do the client side filtering, the logic in the app.js is more complex and additional JavaScript logic to manage and update. However, the tradeoff is each search requires a new request and reloads the page, the client side filtering could update the result immediately without reload the page.

### Sprint 3

I decide to use HTMX to implement the location search and show all. HTMX replaces the traditional HTML GET Form which I implemented in Spring 2. The alternative option would keep using the previous one. The reason I switch to HTMX is the location search only needs the matched dive log and the other elements can remain unchanged, so there is no need to reload the whole page. The cost of continuing to use the HTML GET Form will reload the whole page for each search which will reload the content which no need to change.

### Sprint 4

I decided to make the `/health` health check public and accessible without login because this makes testing easier without login. The only purpose of the health check is to check if the server is up, so no login cookie or token needed. An alternative would be to place `/health` among routes protected by requireLogin. Tradeoff is while this restricts access for unauthorized users, it requires the Monitoring Tools to perform authentication first, increasing the complexity of the detection process.

## Hope

### Sprint 2

For the dive buddies slice I gave buddies their own route, controller, service, repository and JSON file (see buddies.json) instead of adding them as a nested list inside dives.json and extending the dives service. The alternative would have been less code, since one file and one repository would already exist, and a dive could point directly at its buddies. I chose the separate slice because each repository then can live independently of the other one; my goal was that changing what a buddy looks like, or later moving buddies to MongoDB, cannot break how dives are read or written, and a buddy can be added or validated without first loading every dive. The alternative would have made divesService responsible for two unrelated sets of rules (dive validation and buddy name uniqueness) and made every buddy save a rewrite of the whole dive log. The downside of my choice is some duplicated code (we have two near-identical repositories and fetch helpers) and no link yet between a dive and its buddies, which I accept for the scope of this sprint.

### Sprint 3

For the responsive layout on the Dive Log and Dive Buddies pages, I used a CSS grid that puts the form in a fixed-width sidebar next to the list from the `md:` breakpoint up (`md:grid-cols-[20rem_minmax(0,1fr)]`) and stacks them in one column on phones. The other alternative option was to keep the Sprint 2 layout, with the form on top and the list underneath at every width, and just center it with a max width. That would have needed fewer classes and no breakpoint logic. I chose the sidebar because on a desktop the stacked layout pushes the dive list below seven form fields, so you scroll past the form every time you want to see your dives, while side by side you can add a dive and watch the list update without leaving the form (the sidebar is also `md:sticky`, so it stays in view on a long list). The downside of my choice was extra work and one bug that I accidentally created. There was an extra closing div, and with two columns, every opening and closing tag has to be in the right column, and a stray `</div>` in the search form pushed the dive list out of the right column until Amita spotted it. Because of that I added a test that checks every view closes the tags it opens. The stacked alternative would have avoided that risk but wasted most of a 1280 px screen.

### Sprint 4

For authorization, I had `isOwnerOrAdmin` in `divesService.js` and `buddiesService.js` read the user's role straight from the logged-in user object (`actor.role`, which `attachUser` puts on `req.user`) instead of looking the user up again with `usersRepository.findById`, which is how the class code does it if I remember correctly. The class version was a reasonable alternative to my choice, since it always gets the role straight from the database. I went with `actor.role` because `attachUser` already loads the user from MongoDB on every request, so the role is just as fresh, and a second lookup would add an extra database query to every delete for no real reason. It also kept the services from depending on `usersRepository` at all, which mattered for us because I wrote the authorization code on Thursday before authentication was merged: if `divesService.js` had imported `usersRepository.js` before it existed, the whole service would have failed to load and every dive test would have broken. The class version would also mean mocking a second repository in `authorization.test.js` just to test an admin. The downside of my approach is that the services trust whatever role is on `req.user`, so if `attachUser` were ever changed to cache the user or read it from the session instead of the database, an admin who got demoted could keep admin powers until they logged out.
