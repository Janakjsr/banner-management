# Banner Management System

This repository contains three connected applications that share one PostgreSQL database through a Node/Express API.

## Applications

- `website`: Public React website that fetches and displays active banners ordered by `display_order`.
- `admin`: React admin panel for creating, editing, deleting, activating, deactivating, and reordering banners.
- `backend`: Express REST API with PostgreSQL persistence and image upload handling.
- `database`: PostgreSQL schema for the banner table, indexes, and timestamp trigger.

## Requirements

- Node.js 18 or newer
- PostgreSQL 14 or newer
- npm

## Database Setup

Create the database and schema:

```bash
psql -U postgres -f database/schema.sql
```

If the `banner_management` database already exists, connect to it and run the table section of `database/schema.sql`.

## Environment Setup

Create backend environment file:

```bash
cp backend/.env.example backend/.env
```

Update `backend/.env` if your PostgreSQL credentials are different:

```env
PORT=5000
DATABASE_URL=postgres://postgres:postgres@localhost:5432/banner_management
CLIENT_ORIGINS=http://localhost:5173,http://localhost:5174
UPLOAD_DIR=uploads
```

Create frontend environment files:

```bash
cp website/.env.example website/.env
cp admin/.env.example admin/.env
```

## Install Dependencies

```bash
npm run install:all
```

## Run the Applications

Start the backend:

```bash
npm run dev:backend
```

Start the public website:

```bash
npm run dev:website
```

Start the admin panel:

```bash
npm run dev:admin
```

Default local URLs:

- Backend API: `http://localhost:5000`
- Public website: `http://localhost:5173`
- Admin panel: `http://localhost:5174`

## API Endpoints

### Public Website

`GET /api/banners/active`

Returns active banners sorted by `display_order ASC`.

### Admin Panel

`GET /api/banners`

Returns all banners.

`GET /api/banners/:id`

Returns one banner.

`POST /api/banners`

Creates a banner. Send `multipart/form-data` with:

- `title`
- `description`
- `link_url`
- `status`
- `display_order`
- `image`

`PUT /api/banners/:id`

Updates a banner. Send `multipart/form-data` with the same fields. The `image` field is optional when the banner already has an image.

`DELETE /api/banners/:id`

Deletes a banner record.

## End-to-End Flow

1. Admin creates a banner with an uploaded image.
2. Backend stores the image path and banner data in PostgreSQL.
3. Website fetches `/api/banners/active`.
4. Active banners appear on the website in display order.
5. Admin edits, disables, reorders, or deletes a banner.
6. After refreshing the website, it fetches the latest backend data and reflects the change.

## Project Structure

```text
project/
├── website/
├── admin/
├── backend/
└── database/
```
