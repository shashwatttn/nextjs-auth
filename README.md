## NextAuth Google Login Assignment

This project is a small Next.js app that demonstrates Google OAuth using NextAuth, protected routing, a timed redirect for already logged‑in users, and a dashboard that fetches dummy user data from JSONPlaceholder with a simple UI.

The assignment requirements were:

- **Google login with NextAuth.js and Google provider**
- **Login page and dashboard page**
- **After login, navigate to dashboard**
- **If already logged in and on login page, show a live 5‑second countdown and then redirect to dashboard**
- **Store Google Client ID and Client Secret in `.env`**
- **Fetch users from `https://jsonplaceholder.typicode.com/users` on the dashboard and display them with good UI**
- **Show a logout button on the dashboard**

All of these are implemented in this project.

---

## Tech Stack

- **Framework**: Next.js **App Router** (`app` directory), version `16.1.6`
- **Auth**: `next-auth` v4 with **Google Provider**
- **UI**: React + Tailwind CSS 4 (via `@tailwindcss/postcss`) with a dark theme

---

## Project Structure (Relevant Parts)

- `app/layout.js` – wraps the entire app in `SessionProvider` from `next-auth/react`.
- `app/page.js` – **Login page** (renders `Login` component).
- `app/component/Login.js` – login view and "already logged in" timed redirect.
- `app/dashboard/page.jsx` – **Dashboard page**, protected route with user list and logout.
- `app/api/auth/[...nextauth]/route.js` – NextAuth route with Google provider configuration.
- `.env.local` (not committed) – contains Google credentials and NextAuth secret.

---

## Environment Variables

Create a file named `.env.local` in the project root and add:

```bash
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
NEXTAUTH_SECRET=some_long_random_secret_string
NEXTAUTH_URL=http://localhost:3000
```

**Notes:**

- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` come from your Google Cloud OAuth 2.0 credentials (Web application).
- `NEXTAUTH_SECRET` should be a long random string (for example, generated via `openssl rand -hex 32`).
- `NEXTAUTH_URL` should match where the app runs locally or in production.

Do **not** commit the `.env.local` file.

---

## How Authentication Works

- **Auth route**: `app/api/auth/[...nextauth]/route.js`
  - Configures NextAuth with the Google provider:
    - `clientId: process.env.GOOGLE_CLIENT_ID`
    - `clientSecret: process.env.GOOGLE_CLIENT_SECRET`
  - Uses `process.env.NEXTAUTH_SECRET` as the NextAuth secret.
- **Global session context**:
  - `app/layout.js` wraps `children` with `SessionProvider`, so `useSession`, `signIn`, and `signOut` work anywhere in the app.

---

## Features per Assignment Requirement

### 1. Google Login with NextAuth.js

- On the login page, clicking **"Continue with Google"** calls:
  - `signIn("google", { callbackUrl: "/dashboard" })`
- After a successful Google login, NextAuth redirects the user directly to `/dashboard`.

### 2. Login Page

- Implemented as the root route via `app/page.js`, which renders `Login`:
  - Shows:
    - App title
    - Description text
    - A styled button: **"Continue with Google"**
  - Handles errors if sign-in fails and displays them under the button.

### 3. Dashboard Page

- Implemented in `app/dashboard/page.jsx`.
- Uses:
  - `useSession` from `next-auth/react` to determine authentication status.
  - `useRouter` from `next/navigation` to redirect unauthenticated users.
- Behavior:
  - While session is loading: full-screen loader with "Checking your session...".
  - If unauthenticated: redirect to `/` (login page).
  - If authenticated: render the dashboard view.

### 4. Timed Redirect for Already Logged‑In Users

- Implemented in `app/component/Login.js`.
- Behavior:
  - If `status === "authenticated"`:
    - Shows text: **"Already logged in, Redirecting you in {seconds}"**
    - `seconds` counts down live from 5 → 0 using `setInterval`.
    - When the counter reaches 0, it automatically navigates to `/dashboard`.

### 5. Credentials in `.env`

- Google Client ID and Client Secret are **not hard-coded** anywhere.
- The NextAuth config uses `process.env.GOOGLE_CLIENT_ID` and `process.env.GOOGLE_CLIENT_SECRET`.
- Everything auth-related reads from environment variables only.

### 6. Dashboard – Users from JSONPlaceholder

- Once the session is authenticated, `app/dashboard/page.jsx`:
  - Fetches `https://jsonplaceholder.typicode.com/users` client-side.
  - Shows loading text while fetching.
  - Displays a friendly error message if the request fails.
  - Renders a responsive grid of user cards on success:
    - Name and username (as a handle).
    - Email.
    - City and street.
    - Phone and website.
  - Styled using Tailwind CSS for a clean dark UI.

### 7. Logout Button

- In the header of the dashboard, a **Logout** button calls:

```js
signOut({ callbackUrl: "/" })
```

- This clears the session and redirects the user back to the login page.

---

## Running the Project Locally

1. **Install dependencies**

```bash
npm install
```

2. **Configure environment variables**

- Create `.env.local` in the project root.
- Add the variables shown in the **Environment Variables** section above.

3. **Run the development server**

```bash
npm run dev
```

4. **Open the app**

- Visit `http://localhost:3000` in your browser.

---

## Assignment Walkthrough

1. **Open `http://localhost:3000`**  
   - You will see the login page with a **"Continue with Google"** button.
2. **Click "Continue with Google"**  
   - You’ll be redirected to the Google OAuth screen.  
   - After successful sign‑in, you’re redirected to `/dashboard`.
3. **See the Dashboard**  
   - Top section shows your email and a small overview.
   - Main section lists users fetched from JSONPlaceholder in a grid of cards.
4. **Use Logout**  
   - Click **Logout** in the top right to log out and go back to the login page.
5. **Visit `/` again while logged in**  
   - Instead of the login button, you’ll see the text  
     **"Already logged in, Redirecting you in {seconds}"**  
     with a live countdown from 5 to 0, then it navigates to `/dashboard` automatically.

---