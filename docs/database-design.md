# SAWERA Database Design
## Day 3 — Entity Relationship Diagram and Core Entities

**Project:** SAWERA Agricultural Residue Management Platform
**Owner:** Himanshu — Backend, Database and AI/ML
**Status:** Initial database design
**Database approach:** SQLite for local development; PostgreSQL for shared staging/production.

---

## 1. Design Objectives

The database is designed to support:

- Farmer, Buyer, Contractor, Fire Officer and Admin portals.
- Farmer profiles and land parcel management.
- Agricultural residue listings.
- Contractor service bookings.
- Fire incident reporting and evidence management.
- Payment records and transaction tracking.
- Role-based access control.
- Audit history for important activities.

The design should support future features without unnecessarily coupling unrelated modules.

## 2. Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ USER_ROLES : assigned
    ROLES ||--o{ USER_ROLES : contains

    USERS ||--o| FARMERS : has
    USERS ||--o| BUYERS : has
    USERS ||--o| CONTRACTORS : has

    FARMERS ||--o{ LAND : owns
    FARMERS ||--o{ LISTINGS : creates
    LAND ||--o{ LISTINGS : associated_with

    LISTINGS ||--o{ BOOKINGS : receives
    BUYERS ||--o{ BOOKINGS : creates
    USERS ||--o{ BOOKINGS : submits
    CONTRACTORS o|--o{ BOOKINGS : handles

    USERS ||--o{ INCIDENTS : reports
    INCIDENTS ||--o{ EVIDENCE : contains

    BOOKINGS ||--o{ PAYMENTS : has

    USERS ||--o{ AUDIT_LOGS : performs
```

## 3. Core Entities

### 3.1 USERS

Stores common account and authentication information.

| Field | Description |
|---|---|
| id | Primary key |
| full_name | User's full name |
| email | Unique email address |
| phone | Contact number |
| password_hash | Securely hashed password |
| is_active | Account active status |
| is_verified | Account verification status |
| created_at | Account creation timestamp |
| updated_at | Last update timestamp |

**Relationship:** One user can have multiple roles and may have a Farmer, Buyer or Contractor profile.

### 3.2 ROLES

Stores the available platform roles.

| Field | Description |
|---|---|
| id | Primary key |
| name | Unique role name |
| description | Role description |

Initial roles:

- farmer
- contractor
- buyer
- fire_officer
- admin

### 3.3 USER_ROLES

Junction table connecting users and roles.

| Field | Description |
|---|---|
| id | Primary key |
| user_id | Foreign key → USERS.id |
| role_id | Foreign key → ROLES.id |
| assigned_at | Assignment timestamp |

**Constraint:** Unique combination of user_id and role_id.

This allows one account to have multiple roles.

### 3.4 FARMERS

Stores farmer-specific profile information.

| Field | Description |
|---|---|
| id | Primary key |
| user_id | Foreign key → USERS.id, unique |
| village | Village |
| district | District |
| state | State |
| preferred_language | Language preference |
| created_at | Creation timestamp |
| updated_at | Update timestamp |

### 3.5 LAND

Stores farmer land parcel information.

| Field | Description |
|---|---|
| id | Primary key |
| farmer_id | Foreign key → FARMERS.id |
| parcel_name | Land parcel name |
| area_value | Numeric land area |
| area_unit | Acre, hectare or other supported unit |
| crop_type | Crop grown |
| season | Crop season |
| latitude | Optional GPS latitude |
| longitude | Optional GPS longitude |
| created_at | Creation timestamp |
| updated_at | Update timestamp |

**Relationship:** One farmer can own multiple land parcels.

### 3.6 LISTINGS

Stores agricultural residue listings created by farmers.

| Field | Description |
|---|---|
| id | Primary key |
| farmer_id | Foreign key → FARMERS.id |
| land_id | Foreign key → LAND.id |
| residue_type | Type of agricultural residue |
| quantity | Available quantity |
| quantity_unit | Quantity unit |
| quality | Quality description |
| moisture_percentage | Optional moisture value |
| asking_price | Optional asking price |
| status | Draft, active, reserved, completed or cancelled |
| created_at | Creation timestamp |
| updated_at | Update timestamp |

**Business rule:** A listing's land parcel must belong to the farmer who created that listing.

### 3.7 BUYERS

Stores buyer or industry organization profile information.

| Field | Description |
|---|---|
| id | Primary key |
| user_id | Foreign key → USERS.id, unique |
| organization_name | Company or organization name |
| organization_type | Industry category |
| registration_number | Optional registration reference |
| verification_status | Pending, verified or rejected |
| created_at | Creation timestamp |
| updated_at | Update timestamp |

### 3.8 CONTRACTORS

Stores service provider information.

| Field | Description |
|---|---|
| id | Primary key |
| user_id | Foreign key → USERS.id, unique |
| service_category | Service type |
| experience_years | Experience |
| service_area | General service coverage |
| verification_status | Verification status |
| availability_status | Availability |
| created_at | Creation timestamp |
| updated_at | Update timestamp |

### 3.9 BOOKINGS

Stores booking requests associated with residue listings and contractor services.

| Field | Description |
|---|---|
| id | Primary key |
| buyer_id | Required foreign key → BUYERS.id |
| listing_id | Required foreign key → LISTINGS.id |
| contractor_id | Foreign key → CONTRACTORS.id, nullable until assignment |
| requested_by_user_id | Required foreign key → USERS.id; identifies the submitting user |
| booking_type | Service or collection booking type |
| scheduled_date | Requested date |
| status | Requested, accepted, rejected, completed or cancelled |
| notes | Additional booking details |
| created_at | Creation timestamp |
| updated_at | Update timestamp |

**Business rules:** Every booking must belong to one buyer and one listing. `requested_by_user_id` identifies the user who submitted the booking and must be authorized to act for that buyer. `contractor_id` remains optional until a contractor is assigned. `booking_type` identifies whether the booking is for a service or collection. Booking status changes must follow an approved workflow, and a contractor must not accept a booking without the required authorization.

### 3.10 INCIDENTS

Stores reported fire-related incidents.

| Field | Description |
|---|---|
| id | Primary key |
| reported_by_user_id | Foreign key → USERS.id |
| title | Incident title |
| description | Incident description |
| latitude | Incident latitude |
| longitude | Incident longitude |
| severity | Reported severity |
| status | Unverified, under_review, verified, rejected or closed |
| reported_at | Report timestamp |
| created_at | Record creation timestamp |
| updated_at | Last update timestamp |

**Important:** A public report is unverified by default. Only authorized officers can verify an incident.

### 3.11 EVIDENCE

Stores metadata for files associated with incidents.

| Field | Description |
|---|---|
| id | Primary key |
| incident_id | Foreign key → INCIDENTS.id |
| uploaded_by_user_id | Foreign key → USERS.id |
| file_name | Original file name |
| storage_path | Private storage reference |
| file_type | MIME type |
| file_size | File size in bytes |
| uploaded_at | Upload timestamp |

**Security rule:** Evidence files must not be publicly accessible through unrestricted URLs.

### 3.12 PAYMENTS

Stores payment attempts and transaction records related to bookings.

| Field | Description |
|---|---|
| id | Primary key |
| booking_id | Foreign key → BOOKINGS.id |
| amount | Transaction amount |
| currency | Currency code |
| payment_method | Payment method |
| provider_reference | External provider reference |
| status | Pending, success, failed or refunded |
| created_at | Creation timestamp |
| updated_at | Update timestamp |

**Business rule:** Payment success must only be recorded after a trusted provider confirmation or an explicitly labelled sandbox response.

### 3.13 AUDIT_LOGS

Stores important user and system activities.

| Field | Description |
|---|---|
| id | Primary key |
| actor_user_id | Foreign key → USERS.id, nullable for system events |
| action | Activity performed |
| entity_type | Affected entity type |
| entity_id | Affected record identifier |
| details | Structured activity metadata |
| ip_address | Optional request IP |
| created_at | Activity timestamp |

**Security rule:** Audit records should not expose passwords, tokens or unnecessary personal information.

---

## 4. Relationship Summary

| Relationship | Cardinality |
|---|---|
| USERS → USER_ROLES | One-to-many |
| ROLES → USER_ROLES | One-to-many |
| USERS → FARMERS | One-to-zero-or-one |
| USERS → BUYERS | One-to-zero-or-one |
| USERS → CONTRACTORS | One-to-zero-or-one |
| FARMERS → LAND | One-to-many |
| FARMERS → LISTINGS | One-to-many |
| LAND → LISTINGS | One-to-many |
| BUYERS → BOOKINGS | One-to-many |
| USERS → BOOKINGS | One-to-many |
| LISTINGS → BOOKINGS | One-to-many |
| CONTRACTORS → BOOKINGS | One-to-many |
| USERS → INCIDENTS | One-to-many |
| INCIDENTS → EVIDENCE | One-to-many |
| BOOKINGS → PAYMENTS | One-to-many |
| USERS → AUDIT_LOGS | One-to-many |

---

## 5. Database Constraints and Rules

1. User email must be unique.
2. Role names must be unique.
3. A user-role combination must not be duplicated.
4. Farmer, Buyer and Contractor profiles must reference valid users.
5. A listing must reference a valid farmer and land parcel.
6. A listing's land parcel must belong to the same farmer.
7. Quantity and payment amounts must not be negative.
8. Moisture percentage must remain within 0–100.
9. Latitude must remain within -90 to 90.
10. Longitude must remain within -180 to 180.
11. Booking and incident status values must follow defined workflows.
12. Evidence storage must use controlled access.
13. Important account, payment and verification actions must be auditable.
14. Foreign key constraints and appropriate indexes must be added during implementation.

## 6. Security and Privacy

- Store password hashes, never plain-text passwords.
- Enforce permissions on the backend.
- Do not expose precise farmer coordinates to unrelated users.
- Keep evidence files in private storage.
- Protect payment references and transaction information.
- Record important administrative and verification activities.
- Use environment variables for database credentials and secrets.

## 7. API Contract Planning

Initial API resource names:

| Resource | Planned API path |
|---|---|
| Users | /api/v1/users |
| Roles | /api/v1/roles |
| Farmer profiles | /api/v1/farmers |
| Land parcels | /api/v1/land |
| Listings | /api/v1/listings |
| Buyers | /api/v1/buyers |
| Contractors | /api/v1/contractors |
| Bookings | /api/v1/bookings |
| Incidents | /api/v1/incidents |
| Evidence | /api/v1/incidents/{incident_id}/evidence |
| Payments | /api/v1/payments |
| Audit logs | /api/v1/audit-logs |

These are planned resource paths, not implemented endpoints.

## 8. Implementation Boundary

**Day 3:** Database design, entity definitions, relationships and API contract planning.

**Day 4:** SQLAlchemy models, database engine/session, Alembic migrations and initial seed strategy.

**Day 5:** API versioning, exception handling, request logging and pytest baseline.

No database migration or production database connection is claimed as completed in this document.

---

**Document owner:** Himanshu
**Project:** SAWERA
**Milestone:** Day 3 — Database ERD and Core Entities
