# BinX Student Platform - API Documentation

## Base URLs

- HTTPS: `https://localhost:7168`
- HTTP: `http://localhost:5233`
- Swagger UI: `https://localhost:7168/swagger`
- OpenAPI JSON: `https://localhost:7168/swagger/v1/swagger.json`

## Test Accounts

| Role    | Email             | Password    |
| ------- | ----------------- | ----------- |
| Admin   | admin@example.com | Admin123!   |
| Student | test@example.com  | Passw0rd123 |

## Endpoints Summary

| Group        | Method | Endpoint                               | Auth | Role                 |
| ------------ | ------ | -------------------------------------- | ---- | -------------------- |
| Auth         | POST   | `/api/v1/Auth/register`                | No   | -                    |
| Auth         | POST   | `/api/v1/Auth/login`                   | No   | -                    |
| Auth         | GET    | `/api/v1/Auth/me`                      | Yes  | Any                  |
| Auth         | GET    | `/api/v1/Auth/admin-check`             | Yes  | Admin                |
| Universities | GET    | `/api/v1/universities`                 | No   | -                    |
| Universities | GET    | `/api/v1/universities/{uniId}/courses` | No   | -                    |
| Universities | GET    | `/api/v1/universities/{uniId}/events`  | No   | -                    |
| Users        | GET    | `/api/v1/users/me`                     | Yes  | Any                  |
| Users        | PUT    | `/api/v1/users/me`                     | Yes  | Any                  |
| Users        | POST   | `/api/v1/users/me/change-password`     | Yes  | Any                  |
| Users        | GET    | `/api/v1/users`                        | Yes  | Admin                |
| Summaries    | GET    | `/api/v1/summaries`                    | Yes  | Any                  |
| Summaries    | GET    | `/api/v1/summaries/{id}`               | Yes  | Any                  |
| Summaries    | POST   | `/api/v1/summaries`                    | Yes  | Any                  |
| Summaries    | PUT    | `/api/v1/summaries/{id}`               | Yes  | Owner / Admin        |
| Summaries    | DELETE | `/api/v1/summaries/{id}`               | Yes  | Owner / Admin        |
| StudyGroups  | GET    | `/api/v1/study-groups`                 | Yes  | Any                  |
| StudyGroups  | GET    | `/api/v1/study-groups/{id}`            | Yes  | Any                  |
| StudyGroups  | POST   | `/api/v1/study-groups`                 | Yes  | Any                  |
| StudyGroups  | PUT    | `/api/v1/study-groups/{id}`            | Yes  | Creator / Admin      |
| StudyGroups  | DELETE | `/api/v1/study-groups/{id}`            | Yes  | Creator / Admin      |
| StudyGroups  | POST   | `/api/v1/study-groups/{id}/join`       | Yes  | Any                  |
| StudyGroups  | DELETE | `/api/v1/study-groups/{id}/leave`      | Yes  | Member (not Creator) |

## Running the Project

```powershell
dotnet run --launch-profile https
```
