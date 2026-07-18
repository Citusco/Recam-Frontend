# Recam Frontend

Recam is a real estate media workflow application for photography companies and property agents. This frontend provides public landing/authentication flows and role-based Admin and Agent interfaces for managing listing cases, media review, and final selections.

This repository is built as a modern React SPA with TypeScript, Redux Toolkit, React Router, Axios, Vite, and Tailwind CSS.

## Highlights

- Built responsive Admin and Agent interfaces with React, TypeScript, Redux Toolkit, React Router, Axios, Tailwind CSS, and HTML.
- Implemented secure cross-origin authentication using HttpOnly JWT cookies, credentialed CORS, centralized Axios API services, Redux Toolkit auth state, and role-based route protection.
- Added role-driven navigation so Admin and Agent users see different feature entry points from the same shared navbar.
- Structured the app with reusable layouts, typed API boundaries, shared UI components, and route-level access control.
- Converted Figma-inspired branding into reusable Tailwind theme tokens and consistent UI components.

## Tech Stack

| Area | Technology |
|---|---|
| Framework | React, TypeScript, Vite |
| State Management | Redux Toolkit, React Redux |
| Routing | React Router |
| API Layer | Axios |
| Styling | Tailwind CSS |
| Authentication | HttpOnly JWT cookies, credentialed CORS |
| Tooling | ESLint, Prettier, npm |

## Current Features

### Public Experience

- Landing page with Recam branding and workflow overview.
- Shared public layout and navigation.
- Login route: `/auth/login`.
- Agent sign-up route: `/auth/register`.
- Legacy redirects from `/login` and `/register`.

### Authentication

- Login and agent registration through typed API service functions.
- Axios instance configured with `withCredentials` for cookie-based auth.
- Redux auth slice stores non-sensitive UI auth state such as role and login status.
- JWT is not stored in frontend JavaScript-accessible storage.
- Logout calls the backend logout endpoint and clears frontend auth state.

### Role-Based UX

- Admin users are redirected to `/admin`.
- Agent users are redirected to `/agent`.
- Navbar feature links are generated from a role-based navigation config.
- `RoleRoute` protects Admin and Agent pages from unauthorized client-side access.
- `RootRoute` routes logged-in users from `/` to their role dashboard.

## Architecture Overview

```text
src/
+-- components/          # Reusable UI components
+-- config/              # Environment and navigation configuration
+-- hooks/               # Typed Redux hooks
+-- layouts/             # Shared route layouts
+-- pages/               # Route-level pages
+-- routes/              # AppRouter, RootRoute, RoleRoute
+-- services/            # Axios instance and API service functions
+-- store/               # Redux Toolkit store and slices
+-- types/               # Shared TypeScript API/domain types
```

## Authentication Flow

```text
User submits login form
  ->
authService.login()
  ->
axiosInstance.post('/api/auth/login')
  ->
ASP.NET Core backend validates credentials
  ->
Backend sets HttpOnly JWT cookie
  ->
Frontend receives non-sensitive auth response
  ->
Redux stores role and UI auth state
  ->
React Router redirects to Admin or Agent dashboard
```

For subsequent API requests, the browser sends the HttpOnly cookie automatically when Axios makes credentialed requests. The backend validates the JWT and applies server-side authorization.

## Important Security Notes

- The JWT is stored in an HttpOnly cookie, not `localStorage`.
- Frontend route guards improve UX but are not the security boundary.
- Server-side authorization must remain enforced by the ASP.NET Core API.
- Cross-origin cookie authentication requires both frontend `withCredentials` and backend credentialed CORS configuration.

## Getting Started

### Prerequisites

- Node.js
- npm
- Recam backend API running locally
- Trusted ASP.NET Core HTTPS development certificate

### Install Dependencies

```bash
npm install
```

### Configure Environment

Create or update `.env.local`:

```env
VITE_API_BASE_URL=https://localhost:7106
```

The backend should be started with the HTTPS launch profile:

```powershell
dotnet run --project D:\distinctioncoding\Recam\Remp.API\Remp.API.csproj --launch-profile https
```

If the browser rejects the local HTTPS certificate, trust the .NET development certificate:

```powershell
dotnet dev-certs https --trust
```

### Run Development Server

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## Project Status

Implemented:

- React/Vite/TypeScript project setup
- Tailwind brand tokens
- Axios API client
- Login and agent sign-up pages
- HttpOnly cookie-based auth integration
- Redux Toolkit auth state
- Role-based navbar
- Root route redirect behavior
- Admin and Agent placeholder pages
- Role-based client route guard

Planned next:

- `AuthInitializer` to restore Redux auth state from `/api/auth/me` after browser refresh
- Full Admin and Agent dashboard screens
- Listing case workflows
- Media upload/review flows
- Loading, empty, and error states for domain pages
- End-to-end authentication tests

## Related Backend

This frontend integrates with the Recam ASP.NET Core backend API, which provides JWT authentication, role-based authorization, listing case management, media asset workflows, and agent/company management endpoints.
