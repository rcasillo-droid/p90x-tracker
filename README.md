# P90X Workout Tracker - Installation Guide

## 🎯 What You Get

A mobile-friendly web app to track your P90X Classic workouts including:
- ✅ All 13 P90X workout routines with complete exercise lists
- ✅ 90-day Classic schedule built-in
- ✅ Log reps and weights for each exercise
- ✅ Track your progress over 90 days
- ✅ Workout history and statistics
- ✅ Beautiful mobile interface
- ✅ Works offline (after first visit)
- ✅ Installable on your phone's home screen

## 📱 How to Use

### Option 1: Host Online (Recommended)

1. **Upload to a web hosting service:**
   - GitHub Pages (free)
   - Netlify (free)
   - Vercel (free)
   - Your own web hosting

2. **For GitHub Pages (easiest):**
   - Create a new repository on GitHub
   - Upload all files (index.html, app.js, manifest.json)
   - Go to Settings > Pages
   - Enable GitHub Pages
   - Access via: `https://yourusername.github.io/repository-name`

3. **Install as app on your phone:**
   - Open the URL in your phone's browser
   - **iPhone**: Tap Share button → "Add to Home Screen"
   - **Android**: Tap menu (⋮) → "Add to Home Screen" or "Install App"

### Option 2: Run Locally

If you have a computer, you can run it locally and access from phone on same WiFi:

```bash
# Navigate to the folder
cd p90x-tracker

# Start a simple web server (Python)
python3 -m http.server 8080

# Or using PHP
php -S 0.0.0.0:8080

# Or using Node.js (if you have it)
npx http-server -p 8080
```

Then on your phone, visit: `http://YOUR_COMPUTER_IP:8080`

### Option 3: Use Directly (For Testing)

You can open `index.html` directly in your phone's browser, but some features may not work without a proper web server.

## 🏋️ Features

### Home Screen
- Quick stats showing current day and total workouts
- Progress bar for 90-day program
- Select any workout to start
- Automatic workout recommendations based on Classic schedule

### Workout Screen
- Complete exercise list for selected workout
- Log reps and weight for each exercise
- Visual feedback when exercises are completed
- Quick complete or cancel options

### Progress Screen
- Overview of your journey
- Total workouts completed
- Full workout history with details
- Day counter

## 📊 P90X Classic Schedule Included

The app includes the full 90-day Classic schedule:

**Phase 1 (Weeks 1-3):**
- Chest & Back
- Plyometrics
- Shoulders & Arms
- Yoga X
- Legs & Back
- Kenpo X
- X Stretch / Rest

**Week 4:** Recovery Week

**Phase 2 (Weeks 5-7):**
- Chest, Shoulders & Triceps
- Cardio X
- Back & Biceps
- Yoga X
- Legs & Back
- Kenpo X
- X Stretch / Rest

**Week 8:** Recovery Week

**Phase 3 (Weeks 9-12+):** Repeat Phase 1 & 2 patterns

## 💪 Included Workouts

1. **Chest & Back** - 12 exercises
2. **Plyometrics** - 25 exercises
3. **Shoulders & Arms** - 15 exercises
4. **Yoga X** - 18 poses
5. **Legs & Back** - 20 exercises
6. **Kenpo X** - 15 moves
7. **Core Synergistics** - 15 exercises
8. **Chest, Shoulders & Triceps** - 18 exercises
9. **Back & Biceps** - 17 exercises
10. **Cardio X** - 10 exercises
11. **X Stretch** - 12 stretches
12. **Ab Ripper X** - 11 exercises

## 🔒 Privacy

- All data is stored locally on your device
- No data is sent to any server
- Your workout logs stay on your phone
- No account or login required

## 💡 Tips

1. **Start on Day 1:** The app automatically sets today as Day 1
2. **Log as you go:** Enter reps/weights during your workout
3. **Recovery weeks:** The schedule includes recovery weeks (weeks 4, 8, 12)
4. **Ab Ripper X:** Do this after resistance workouts (not included in schedule)
5. **Bring the pain!** 🔥

## 🐛 Troubleshooting

**App not saving data?**
- Make sure you're not in private/incognito mode
- Check if browser has localStorage enabled

**Workout not showing?**
- Make sure you selected a workout before clicking "Start Workout"

**Can't install on home screen?**
- Try using Chrome (Android) or Safari (iPhone)
- Make sure you're accessing via HTTPS (if hosted online)

## 📱 Requirements

- Any modern smartphone (Android 5.0+ or iOS 11+)
- Web browser (Chrome, Safari, Firefox, Edge)
- Internet connection (only for first visit if hosted online)

---

**Bring it! Let's get started with P90X!** 💪🔥