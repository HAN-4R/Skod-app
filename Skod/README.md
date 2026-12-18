# Skod frontend

The Skod client includes the Home screen, account entry screens, and the Student, Parent, Teacher, Nurse, Director of Studies, and Headteacher portals.

## Run locally

Serve this folder through a local web server and open `index.html`. The account and school data services are connected during backend integration.

## API contracts for backend integration

- `POST /api/auth/login` — authenticate an account and establish a secure session.
- `GET /api/nurse/students` — return registered students available to the signed-in nurse's school.
- `GET /api/nurse/sickbay` — return sickbay treatment records for that school.
- `POST /api/teacher/lesson-scans` — validate a live QR payload, authenticated teacher, school geofence, timetable, lesson, and start/end action on the server.
- `GET /api/dos/lesson-status` — return server-verified lesson status for the DOS Teachers section.

## Security and data boundary

The backend must enforce authentication, school-level data isolation, role permissions, input validation, audit logging, and rate limits. Browser storage is not a secure or cross-device database. The backend is the authority for school records, account recovery, QR lesson validation, and permissions. The frontend must never be treated as the security boundary.
