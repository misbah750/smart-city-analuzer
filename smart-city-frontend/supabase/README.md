# Supabase Database Setup

This directory contains SQL migration files for setting up the Smart City Analyzer database schema.

## Setup Instructions

### Option 1: Using Supabase Dashboard (Recommended)

1. Go to your Supabase project dashboard: https://gbbqktglazqpsbqyrvev.supabase.co
2. Navigate to **SQL Editor** in the left sidebar
3. Copy and paste the contents of `001_initial_schema.sql` into the SQL editor
4. Click **Run** to execute the migration
5. Repeat for `002_insert_default_badges.sql`

### Option 2: Using Supabase CLI

If you have Supabase CLI installed:

```bash
# Link to your project
supabase link --project-ref gbbqktglazqpsbqyrvev

# Run migrations
supabase db push
```

## Database Schema

### Tables Created

1. **user_profiles** - Extended user information (points, badges, role)
2. **badges** - Available badges in the system
3. **user_badges** - Junction table linking users to badges they've earned
4. **issues** - Reported city issues
5. **comments** - Comments on issues
6. **issue_verifications** - Track who verified which issues
7. **activities** - Activity feed for user actions

### Key Features

- **Row Level Security (RLS)** enabled on all tables
- **Automatic profile creation** when a user signs up
- **Automatic timestamp updates** for updated_at fields
- **Verification count** automatically updated when verifications are added/removed
- **Indexes** for optimized queries

## Testing the Setup

After running the migrations, you can test by:

1. Creating a new user account through the app
2. Checking the `user_profiles` table to see if a profile was automatically created
3. Verifying that badges were inserted in the `badges` table

## Notes

- The `handle_new_user()` function automatically creates a user profile when someone signs up
- Users can only update their own profiles (unless they're admins)
- All tables have appropriate RLS policies for security
- The schema supports the gamification features (points, badges, leaderboard)
