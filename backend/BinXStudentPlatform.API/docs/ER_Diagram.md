# BinX Student Platform - ER Diagram

```mermaid
erDiagram
    UNIVERSITY ||--o{ USER : "has"
    UNIVERSITY ||--o{ COURSE : "offers"
    UNIVERSITY ||--o{ EVENT : "hosts"
    USER ||--o{ SUMMARY : "uploads"
    USER ||--o{ STUDYGROUP : "creates"
    USER ||--o{ GROUPMEMBER : "joins"
    COURSE ||--o{ SUMMARY : "has"
    COURSE ||--o{ STUDYGROUP : "has"
    STUDYGROUP ||--o{ GROUPMEMBER : "contains"

    UNIVERSITY {
        int UniversityId PK
        string Name
    }
    USER {
        int UserId PK
        string FullName
        string Email UK
        string PasswordHash
        int UniversityId FK
        string Role
    }
    COURSE {
        int CourseId PK
        string Name
        string CourseCode
        int UniversityId FK
    }
    EVENT {
        int EventId PK
        string Title
        string Description
        string Location
        datetime EventDate
        int UniversityId FK
    }
    SUMMARY {
        int SummaryId PK
        string Title
        string FileUrl
        datetime UploadDate
        int UserId FK
        int CourseId FK
    }
    STUDYGROUP {
        int GroupId PK
        string Name
        string Description
        int CreatorId FK
        int CourseId FK
    }
    GROUPMEMBER {
        int GroupId PK, FK
        int UserId PK, FK
        datetime JoinedAt
    }
```
