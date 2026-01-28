# 🏙️ Smart City Reporter

Report and track civic issues in your community.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```

**Visit:** http://localhost:8080

---

## ⚙️ Setup (First Time Only)

### 1. Database Setup
Run these in **Supabase SQL Editor**:
- `supabase/migrations/001_initial_schema.sql`
- `supabase/migrations/002_insert_default_badges.sql`

**Link:** https://supabase.com/dashboard/project/gbbqktglazqpsbqyrvev/sql

### 2. Create Account
- Go to `/signup`
- Enter email, password, name
- Click "Create account"

### 3. Start Reporting!
- Dashboard opens automatically
- Fill form and submit
- Done! ✅

---

## 📱 Features

✅ User authentication  
✅ Issue reporting (title, description, category, location)  
✅ Location dropdown (18 locations)  
✅ Image upload support  
✅ Admin dashboard  
✅ Leaderboard & gamification  
✅ Real-time database integration  

---

## 🎯 How to Use

### Report an Issue:
1. Login → Dashboard opens
2. Fill form:
   - Title
   - Description
   - Category (dropdown)
   - Location (dropdown)
3. Submit → Saves to database

### View Issues:
- `/issues` - Browse all reports
- `/dashboard` - Your recent reports
- `/admin` - Admin panel (if admin)

### Leaderboard:
- `/leaderboard` - See top contributors

---

## 🔐 Admin Access

**URL:** http://localhost:8080/admin

**Make user admin:**
```sql
UPDATE user_profiles 
SET role = 'admin' 
WHERE email = 'your@email.com';
```

---

## 📸 Image Upload (Optional)

Create `issue-images` bucket in Supabase Storage:
1. Go to Supabase → Storage
2. Create new bucket: `issue-images`
3. Make it public
4. Done!

---

## 🛠️ Tech Stack

- React + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- Supabase (Auth + Database + Storage)

---

## 🆘 Troubleshooting

**Can't submit?** Make sure you're logged in and fill ALL fields

**Login fails?** Run database migrations first

**Errors?** Check console (F12) and clear storage: `localStorage.clear()`

---

## 📞 Support

Check `supabase/migrations/` for database setup files.

---

**Make your city better, one report at a time! 🚀**
