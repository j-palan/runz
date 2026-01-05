# Supabase Authentication Setup Guide

This guide will walk you through setting up Supabase authentication for your RUNZ app.

## Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in to your account
3. Click **"New Project"**
4. Fill in the project details:
   - **Name**: `runz` (or any name you prefer)
   - **Database Password**: Create a strong password (save this somewhere safe)
   - **Region**: Choose the region closest to your users
   - **Pricing Plan**: Free tier is fine for development
5. Click **"Create new project"**
6. Wait for the project to be set up (this takes 1-2 minutes)

## Step 2: Get Your API Keys

1. Once your project is ready, go to **Settings** (gear icon in the left sidebar)
2. Click on **"API"** in the settings menu
3. You'll see two important values:
   - **Project URL** (looks like: `https://xxxxxxxxxxxxx.supabase.co`)
   - **anon/public key** (a long string starting with `eyJ...`)

## Step 3: Configure Authentication

1. In your Supabase dashboard, go to **Authentication** (left sidebar)
2. Click on **"Providers"**
3. Enable **Email** provider (it should be enabled by default)
4. (Optional) Configure email templates:
   - Go to **Authentication** → **Email Templates**
   - Customize the confirmation and password reset emails if desired

## Step 4: Set Up Environment Variables

1. In your project root directory, create a file named `.env` (if it doesn't exist)
2. Add the following variables:

```env
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

**Example:**
```env
VITE_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYxNjIzOTAyMiwiZXhwIjoxOTMxODE1MDIyfQ.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

3. **Important**: Make sure `.env` is in your `.gitignore` file to keep your keys secure!

## Step 5: Test the Setup

1. **Start your development server**:
   ```bash
   npm run dev
   ```

2. **Navigate to the app** in your browser (usually `http://localhost:8080`)

3. **You should be redirected to the login page** if you're not authenticated

4. **Create a test account**:
   - Click "Sign up"
   - Enter your name, email, and password
   - Submit the form
   - Check your email for a confirmation link (if email confirmation is enabled)
   - Click the confirmation link
   - Try logging in

## Step 6: (Optional) Disable Email Confirmation for Development

If you want to skip email confirmation during development:

1. Go to **Authentication** → **Providers** in Supabase dashboard
2. Click on **Email** provider
3. Under **"Confirm email"**, toggle it **OFF**
4. Click **Save**

Now users can sign up and immediately log in without email confirmation.

## Step 7: (Optional) Configure Redirect URLs

For production deployment, you'll need to add your production URL:

1. Go to **Authentication** → **URL Configuration**
2. Add your production URL to **"Site URL"** (e.g., `https://your-app.vercel.app`)
3. Add your production URL to **"Redirect URLs"** if using OAuth providers

## Troubleshooting

### "Missing Supabase environment variables" error

- Make sure your `.env` file exists in the project root
- Check that the variable names are exactly `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- Restart your dev server after creating/updating `.env`
- Make sure there are no spaces around the `=` sign

### Can't sign up / sign in

- Check the browser console for error messages
- Verify your Supabase project is active (not paused)
- Make sure the Email provider is enabled in Supabase dashboard
- Check that your API keys are correct

### Email confirmation not working

- Check your spam folder
- Verify email templates are configured in Supabase
- Consider disabling email confirmation for development (see Step 6)

### Users can't access protected routes

- Make sure `AuthProvider` wraps your app in `App.tsx` (already done)
- Verify `ProtectedRoute` is used for routes that require authentication
- Check that the user is actually logged in (check browser console)

## Security Notes

⚠️ **Important Security Reminders:**

1. **Never commit `.env` files** to version control
2. The `anon` key is safe to use in client-side code (it's public)
3. For server-side operations, you'll need the `service_role` key (keep this secret!)
4. Always use HTTPS in production
5. Set up Row Level Security (RLS) policies in Supabase for database access

## Next Steps

Once authentication is working:

1. **Set up database tables** for storing queue entries, teams, etc.
2. **Configure Row Level Security (RLS)** policies
3. **Create API functions** to interact with your database
4. **Add user profiles** table if you need additional user data

## Need Help?

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Auth Helpers](https://supabase.com/docs/guides/auth)
- [Supabase Discord Community](https://discord.supabase.com)
