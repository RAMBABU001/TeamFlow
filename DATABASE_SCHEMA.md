# Database Schema

## Overview

TeamFlow uses **MongoDB Atlas** as the primary database and **Mongoose** as the Object Data Modeling (ODM) library. The application stores data in multiple collections to manage users, projects, tasks, collaboration, notifications, and project analytics.

---

# Database Technology

- Database : MongoDB Atlas
- ODM : Mongoose
- Database Type : NoSQL Document Database

---

# Collections

## 1. Users

Stores all registered users.

| Field | Type | Description |
|--------|------|-------------|
| name | String | Full name of the user |
| email | String | Unique email address |
| password | String | Encrypted password using bcrypt |
| profileImage | String | Profile image URL |
| profilePublicId | String | Cloudinary Public ID |
| role | String | Admin / Project Manager / Developer / Tester |
| theme | String | Light or Dark mode |
| isVerified | Boolean | Email verification status |
| otp | String | OTP for verification |
| otpExpiry | Date | OTP expiration time |
| resetPasswordToken | String | Password reset token |
| resetPasswordExpiry | Date | Password reset token expiry |
| createdAt | Date | Record creation time |
| updatedAt | Date | Last update time |

---

## 2. Projects

Stores project information.

| Field | Type | Description |
|--------|------|-------------|
| title | String | Project title |
| description | String | Project description |
| status | String | Planning / In Progress / Completed |
| priority | String | Low / Medium / High |
| dueDate | Date | Project deadline |
| createdBy | ObjectId | Reference to User |
| members | Array<ObjectId> | Assigned members |
| createdAt | Date | Created date |
| updatedAt | Date | Updated date |

---

## 3. Tasks

Stores tasks under projects.

| Field | Type | Description |
|--------|------|-------------|
| title | String | Task title |
| description | String | Task description |
| project | ObjectId | Reference to Project |
| assignedTo | ObjectId | Assigned user |
| createdBy | ObjectId | Task creator |
| status | String | Todo / In Progress / Review / Done |
| priority | String | Low / Medium / High |
| dueDate | Date | Task due date |
| createdAt | Date | Created date |
| updatedAt | Date | Updated date |

---

## 4. Comments

Stores comments on tasks.

| Field | Type |
|--------|------|
| task | ObjectId |
| user | ObjectId |
| comment | String |
| createdAt | Date |

---

## 5. Attachments

Stores uploaded files.

| Field | Type |
|--------|------|
| task | ObjectId |
| uploadedBy | ObjectId |
| fileName | String |
| fileUrl | String |
| fileType | String |
| fileSize | Number |
| createdAt | Date |

---

## 6. Activities

Stores activity history.

| Field | Type |
|--------|------|
| task | ObjectId |
| user | ObjectId |
| action | String |
| description | String |
| createdAt | Date |

---

## 7. Notifications

Stores notifications.

| Field | Type |
|--------|------|
| user | ObjectId |
| title | String |
| message | String |
| isRead | Boolean |
| createdAt | Date |

---

## 8. Members

Stores project members.

| Field | Type |
|--------|------|
| project | ObjectId |
| user | ObjectId |
| role | String |
| joinedAt | Date |

---

## 9. Root Cause Analysis (RCA)

Stores RCA reports.

| Field | Type |
|--------|------|
| task | ObjectId |
| rootCause | String |
| impact | String |
| resolution | String |
| preventiveAction | String |
| status | String |
| reviewComment | String |

---

# Entity Relationships

```
User
 │
 ├── Creates ─────────► Projects
 │                          │
 │                          ├── Contains ─────► Tasks
 │                          │                        │
 │                          │                        ├── Comments
 │                          │                        ├── Attachments
 │                          │                        ├── Activities
 │                          │                        └── RCA
 │                          │
 │                          └── Members
 │
 └── Receives ───────► Notifications
```

---

# Data Relationships

- One User can create multiple Projects.
- One Project can contain multiple Tasks.
- One Task can have multiple Comments.
- One Task can have multiple Attachments.
- One Task can have multiple Activities.
- One User can receive multiple Notifications.
- One Project can have multiple Members.
- One Task can contain one Root Cause Analysis.

---

# Notes

The database follows a document-oriented design using MongoDB. Relationships between collections are maintained using MongoDB ObjectIds through Mongoose references. This approach provides flexibility, scalability, and efficient querying for project management workflows.