# PublicEye — Civic Issue Reporting Platform

PublicEye is a MERN-stack application for submitting, tracking, and managing civic complaints. It is designed around separate roles for citizens, officers, and administrators.

## Key capabilities

- Citizen registration and login
- JWT-based authentication
- Role-based access for Citizens, Officers, and Admins
- Civic issue submission and tracking
- Officer assignment and issue-status management
- REST API communication between frontend and backend

## Technology stack

- **Frontend:** React, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JSON Web Tokens (JWT)

## Run locally

Clone the repository:

```bash
git clone https://github.com/Aryanp-789/Civicreslove.git
cd Civicreslove
```

Install dependencies in the frontend and backend folders, then use the scripts in each folder's `package.json` to start the application.

## Environment configuration

Configure the backend environment locally. The application may require values such as:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

Use your own credentials and never commit secrets or `.env` files.

## Suggested quality checks

- Verify registration and login for each supported role.
- Test authorization for citizen, officer, and admin routes.
- Check issue creation, assignment, and status transitions.
- Validate API success and error responses.
- Test form validation and responsive layouts.

## Future improvements

- Add screenshots and a verified live demo link.
- Document API endpoints and role permissions.
- Add automated API and UI tests.

## Author

**Aryan Patil** · [GitHub](https://github.com/Aryanp-789)
