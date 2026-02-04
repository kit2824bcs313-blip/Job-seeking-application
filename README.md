# Job Seeking Website

## Setup

1.  **Install Dependencies**
    ```bash
    npm install
    cd server && npm install
    cd client && npm install
    ```

2.  **Database**
    -   Ensure MongoDB is running locally on `mongodb://localhost:27017`.
    -   Seed the database (Optional):
        ```bash
        npm run seed
        ```

3.  **Run Application**
    ```bash
    npm run dev
    ```
    -   Frontend: http://localhost:3000
    -   Backend: http://localhost:5000

## Features
-   **Job Seekers**: Register/Login, Profile, Search Jobs, Apply.
-   **Employers**: Post Jobs, View Applicants, Dashboard.
-   **Tech**: React, Node.js, Express, MongoDB, TailwindCSS.

## Credentials (Seed Data)
-   **Seeker**: `john@example.com` / `password123`
-   **Employer**: `hr@techcorp.com` / `password123`
