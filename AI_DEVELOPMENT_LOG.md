# AI Development Log

## Task Understanding

The main objective of this project was to develop a web-based application using React and Firebase. The application allows users to register, log in, and manage their personal notes securely. It also includes institutional email validation to ensure that only users with valid `@ac.bd` email addresses can register.

## AI Assistance Used

Initial project scaffolding and code were generated with the help of an AI assistant. After that, I reviewed the generated code, customized the UI, adjusted the design, configured Firebase integration, and made changes according to the project requirements. I also used AI assistance to understand errors, debug issues, and improve my implementation.

## Implementation Decisions

- Used Firebase Web SDK v10 for authentication and backend services.
- Used Firestore with a single `notes` collection.
- Stored the note type as the first line of the note content.
- Implemented `@ac.bd` institutional email validation in the UI.
- Used a separate service layer to organize Firebase operations.
- Configured Firestore security rules to protect user data.

## Testing Performed

- Tested user registration and login functionality.
- Checked institutional email validation.
- Tested Firebase Authentication and Firestore connectivity.
- Tested creating, saving, and retrieving notes.
- Verified that users could access their own data.
- Tested the application after deployment to ensure that the production version worked correctly.

## One Error Investigated and Fixed

Initially, I faced an error while connecting Firebase to my project because I made a mistake during the Firebase configuration process. I investigated the issue, learned how Firebase configuration and environment variables work, and corrected the connection settings. After fixing the configuration, Firebase Authentication and Firestore started working properly.

## Personal Reflection

This project was a valuable learning experience for me. I learned how to use Firebase as a backend service, work with Firebase Authentication and Cloud Firestore, and manage data through the Firebase Web SDK.

I also gained practical experience with GitHub and Vercel deployment. I learned how to push project updates to GitHub, deploy a React application using Vercel, configure environment variables in Vercel, and understand the differences between local development and production environments.

Most importantly, I learned how to investigate and fix configuration errors instead of simply relying on generated code. This project improved my understanding of frontend development, backend integration, deployment, and real-world development workflows.
