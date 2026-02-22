// P90X Workout Data
const workoutData = {
    "Chest & Back": [
        "Standard Push-ups",
        "Wide Front Pull-ups",
        "Military Push-ups",
        "Reverse Grip Chin-ups",
        "Wide Fly Push-ups",
        "Closed Grip Overhand Pull-ups",
        "Decline Push-ups",
        "Heavy Pants",
        "Diamond Push-ups",
        "Lawnmowers",
        "Dive Bomber Push-ups",
        "Back Flys"
    ],
    "Plyometrics": [
        "Jump Squats",
        "Run Stance Squat Switch Pick Up",
        "Airborne Heisman",
        "Swing Kicks",
        "Soccer Throw",
        "Jump Knee Tuck",
        "Mary Katherine Lunges",
        "Leapfrog Squats",
        "Twist Combo",
        "Rock Star Hops",
        "Gap Jumps",
        "Squat Reach Jumps",
        "Run Squat 180 Jump Switch",
        "Lateral Leapfrog Squats",
        "Monster Truck Tires",
        "Hot Foot",
        "Pitch & Catch",
        "Jump Shots",
        "Football Hero",
        "One Legged Jumps",
        "Swing Kicks 2",
        "Pitch & Catch 2",
        "Jump Knee Tuck 2",
        "Mary Katherine Lunges 2",
        "Circle Run"
    ],
    "Shoulders & Arms": [
        "Alternating Shoulder Presses",
        "In & Out Bicep Curls",
        "Two-arm Tricep Kickbacks",
        "Deep Swimmer's Presses",
        "Full Supination Concentration Curls",
        "Chair Dips",
        "Upright Rows",
        "Static Arm Curls",
        "Flip Grip Twist Tricep Kickbacks",
        "Seated Two-angle Shoulder Flys",
        "Crouching Cohen Curls",
        "Lying Down Tricep Extensions",
        "In & Out Straight Arm Shoulder Flys",
        "Congdon Curls",
        "Side Tri-Rises"
    ],
    "Yoga X": [
        "Runner's Pose",
        "Runner's Warrior",
        "Reverse Warrior",
        "Triangle Pose",
        "Twisting Triangle",
        "Chair Pose",
        "Right Angle Pose",
        "Royal Dancer",
        "Standing Splits",
        "Tree Pose",
        "Plank to Chaturanga",
        "Upward Dog",
        "Downward Dog",
        "Wheel Pose",
        "Boat Pose",
        "Frog Pose",
        "Half Moon",
        "Warrior 3"
    ],
    "Legs & Back": [
        "Balanced Lunges",
        "Calf Raise Squats",
        "Reverse Grip Chin-ups",
        "Super Skaters",
        "Wall Squat",
        "Wide Front Pull-ups",
        "Step Back Lunges",
        "Alternating Side Lunges",
        "Closed Grip Overhand Pull-ups",
        "Single Leg Wall Squat",
        "Deadlift Squats",
        "Switch Grip Pull-ups",
        "Three Way Lunges",
        "Sneaky Lunges",
        "Reverse Grip Chin-ups 2",
        "Chair Salutations",
        "Toe Roll Iso Lunges",
        "Wide Front Pull-ups 2",
        "Groucho Walk",
        "Calf Raises"
    ],
    "Kenpo X": [
        "Jab-Cross-Hook-Uppercut",
        "Jab-Cross-Switch",
        "Knee Kicks",
        "Ball Kicks",
        "Side Kicks",
        "Back Kicks",
        "Sword Hammer",
        "Claw-Elbow-Knee",
        "High Sword Low Hammer",
        "Step Drag Kick",
        "Punch Kick Combo",
        "Star Block-High Punch",
        "Block Kick-Back Knuckle",
        "Vertical Kicks",
        "Wax On-Wax Off"
    ],
    "Core Synergistics": [
        "Banana Rolls",
        "Leaning Crescent Lunges",
        "Squat Runs",
        "Sphinx Push-ups",
        "Bow to Boat",
        "Hop Squat Lunge",
        "Chataranga Run",
        "Plank to Chaturanga",
        "Dreya Roll",
        "Plank to Chaturanga Iso",
        "Lunge & Reach Crescent",
        "Squat X Press Balance",
        "Standing Side Bend",
        "Super Skaters",
        "Walking Push-ups"
    ],
    "Chest, Shoulders & Triceps": [
        "Slow motion 3-in-1 Push-ups",
        "In & Out Shoulder Flys",
        "Chair Dips",
        "Plange Push-ups",
        "Pike Presses",
        "Side Tri-Rises",
        "Floor Flys",
        "Scarecrows",
        "Overhead Tricep Extensions",
        "Two-twitch Speed Push-ups",
        "Y-Presses",
        "Lying Tricep Extensions",
        "Side-to-Side Push-ups",
        "Pour Flys",
        "Side-leaning Tricep Extensions",
        "One-arm Push-ups",
        "Weighted Circles",
        "Throw the Bomb"
    ],
    "Back & Biceps": [
        "Wide Front Pull-ups",
        "Lawnmowers",
        "Twenty ones",
        "One-arm Cross-body Curls",
        "Switch Grip Pull-ups",
        "Elbows-out Lawnmowers",
        "Standing Bicep Curls",
        "One-arm Concentration Curls",
        "Corn Cob Pull-ups",
        "Reverse Grip Bent-over Rows",
        "Open Arm Curls",
        "Static Arm Curls",
        "Towel Pull-ups",
        "Congdon Curls",
        "Max Rep Pull-ups",
        "Hammer Curls",
        "In & Out Hammer Curls"
    ],
    "Cardio X": [
        "Jumping Jacks",
        "Jump Rope",
        "Twist & Pivot",
        "Kenpo Kicks",
        "Run Squats",
        "Wacky Jacks",
        "Side-to-side Lunges",
        "Yoga Moves",
        "Groucho Walk",
        "Jump Knee Tuck"
    ],
    "X Stretch": [
        "Seated Spinal Stretch",
        "Cat Stretch",
        "Frog Stretch",
        "Head Rolls",
        "Shoulder Rolls",
        "Arm Circles",
        "Toe Rolls",
        "Hip Circles",
        "Runner's Stretch",
        "Half Moon",
        "Standing Splits",
        "Camel"
    ],
    "Ab Ripper X": [
        "In & Outs",
        "Bicycles",
        "Crunchy Frog",
        "Cross-leg/Wide Leg Sit-ups",
        "Fifer Scissors",
        "Hip Rock & Raise",
        "Pulse Ups",
        "V-up Roll-ups",
        "Oblique V-ups",
        "Leg Climbs",
        "Mason Twists"
    ]
};

// P90X Classic Schedule (90 days)
const p90xSchedule = [
    // Week 1
    ["Chest & Back", "Plyometrics", "Shoulders & Arms", "Yoga X", "Legs & Back", "Kenpo X", "X Stretch"],
    // Week 2
    ["Chest & Back", "Plyometrics", "Shoulders & Arms", "Yoga X", "Legs & Back", "Kenpo X", "X Stretch"],
    // Week 3
    ["Chest & Back", "Plyometrics", "Shoulders & Arms", "Yoga X", "Legs & Back", "Kenpo X", "X Stretch"],
    // Week 4 - Recovery
    ["Yoga X", "Core Synergistics", "Kenpo X", "X Stretch", "Core Synergistics", "Yoga X", "X Stretch"],
    // Week 5
    ["Chest, Shoulders & Triceps", "Cardio X", "Back & Biceps", "Yoga X", "Legs & Back", "Kenpo X", "X Stretch"],
    // Week 6
    ["Chest, Shoulders & Triceps", "Cardio X", "Back & Biceps", "Yoga X", "Legs & Back", "Kenpo X", "X Stretch"],
    // Week 7
    ["Chest, Shoulders & Triceps", "Cardio X", "Back & Biceps", "Yoga X", "Legs & Back", "Kenpo X", "X Stretch"],
    // Week 8 - Recovery
    ["Yoga X", "Core Synergistics", "Kenpo X", "X Stretch", "Core Synergistics", "Yoga X", "X Stretch"],
    // Week 9
    ["Chest & Back", "Plyometrics", "Shoulders & Arms", "Yoga X", "Legs & Back", "Kenpo X", "X Stretch"],
    // Week 10
    ["Chest & Back", "Plyometrics", "Shoulders & Arms", "Yoga X", "Legs & Back", "Kenpo X", "X Stretch"],
    // Week 11
    ["Chest & Back", "Plyometrics", "Shoulders & Arms", "Yoga X", "Legs & Back", "Kenpo X", "X Stretch"],
    // Week 12 - Recovery
    ["Yoga X", "Core Synergistics", "Kenpo X", "X Stretch", "Core Synergistics", "Yoga X", "X Stretch"],
    // Week 13 (Final Week)
    ["X Stretch", "X Stretch", "X Stretch", "X Stretch", "X Stretch", "X Stretch", "X Stretch"]
];

// Storage keys
const STORAGE_KEYS = {
    workouts: 'p90x_workouts',
    currentDay: 'p90x_current_day',
    startDate: 'p90x_start_date'
};

// Initialize app
function initApp() {
    loadWorkoutOptions();
    updateStats();
    updateProgress();
    updateHistory();
}

// Load workout options
function loadWorkoutOptions() {
    const select = document.getElementById('workout-select');
    Object.keys(workoutData).forEach(workout => {
        const option = document.createElement('option');
        option.value = workout;
        option.textContent = workout;
        select.appendChild(option);
    });

    // Set recommended workout based on current day
    const currentDay = getCurrentDay();
    const recommendedWorkout = getRecommendedWorkout(currentDay);
    if (recommendedWorkout) {
        select.value = recommendedWorkout;
    }
}

// Get current day
function getCurrentDay() {
    const startDate = localStorage.getItem(STORAGE_KEYS.startDate);
    if (!startDate) {
        const today = new Date().toISOString().split('T')[0];
        localStorage.setItem(STORAGE_KEYS.startDate, today);
        return 1;
    }
    
    const start = new Date(startDate);
    const today = new Date();
    const diffTime = Math.abs(today - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.min(diffDays + 1, 90);
}

// Get recommended workout for current day
function getRecommendedWorkout(day) {
    const weekIndex = Math.floor((day - 1) / 7);
    const dayIndex = (day - 1) % 7;
    
    if (weekIndex < p90xSchedule.length) {
        return p90xSchedule[weekIndex][dayIndex];
    }
    return null;
}

// Show screen
function showScreen(screenName) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(`screen-${screenName}`).classList.add('active');

    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    event.target.closest('.nav-item').classList.add('active');

    if (screenName === 'progress') {
        updateProgress();
        updateHistory();
    }
}

// Start workout
function startWorkout() {
    const select = document.getElementById('workout-select');
    const workoutName = select.value;
    
    if (!workoutName) {
        alert('Please select a workout first!');
        return;
    }

    const exercises = workoutData[workoutName];
    if (!exercises) {
        alert('Workout data not found!');
        return;
    }

    // Set workout title
    document.getElementById('workout-title').textContent = workoutName;

    // Create exercise list
    const container = document.getElementById('exercises-container');
    container.innerHTML = '';

    exercises.forEach((exercise, index) => {
        const item = document.createElement('div');
        item.className = 'exercise-item';
        item.innerHTML = `
            <div class="exercise-name">${index + 1}. ${exercise}</div>
            <div class="exercise-inputs">
                <div class="input-group">
                    <label>Reps</label>
                    <input type="number" id="reps-${index}" placeholder="0" min="0">
                </div>
                <div class="input-group">
                    <label>Weight (lbs)</label>
                    <input type="number" id="weight-${index}" placeholder="0" min="0">
                </div>
            </div>
        `;
        container.appendChild(item);

        // Add change listener to mark as completed
        const repsInput = item.querySelector(`#reps-${index}`);
        const weightInput = item.querySelector(`#weight-${index}`);
        
        const markCompleted = () => {
            if (repsInput.value || weightInput.value) {
                item.classList.add('completed');
            } else {
                item.classList.remove('completed');
            }
        };

        repsInput.addEventListener('input', markCompleted);
        weightInput.addEventListener('input', markCompleted);
    });

    // Show workout screen
    showScreen('workout');
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    document.querySelectorAll('.nav-item')[1].classList.add('active');
}

// Complete workout
function completeWorkout() {
    const workoutName = document.getElementById('workout-title').textContent;
    const exercises = workoutData[workoutName];
    
    // Collect exercise data
    const workoutLog = {
        date: new Date().toISOString(),
        workout: workoutName,
        exercises: []
    };

    let hasData = false;
    exercises.forEach((exercise, index) => {
        const reps = document.getElementById(`reps-${index}`).value;
        const weight = document.getElementById(`weight-${index}`).value;
        
        if (reps || weight) {
            hasData = true;
        }

        workoutLog.exercises.push({
            name: exercise,
            reps: parseInt(reps) || 0,
            weight: parseFloat(weight) || 0
        });
    });

    if (!hasData) {
        if (!confirm('No exercise data entered. Mark workout as complete anyway?')) {
            return;
        }
    }

    // Save workout
    const workouts = getWorkouts();
    workouts.push(workoutLog);
    localStorage.setItem(STORAGE_KEYS.workouts, JSON.stringify(workouts));

    // Show summary
    const summary = document.getElementById('workout-summary');
    summary.classList.remove('hidden');
    summary.querySelector('.summary-text').textContent = 
        `✅ Workout completed! Great job on ${workoutName}!`;

    // Update stats
    updateStats();

    // Reset form after 2 seconds
    setTimeout(() => {
        summary.classList.add('hidden');
        showScreen('home');
        document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
        document.querySelectorAll('.nav-item')[0].classList.add('active');
    }, 2000);
}

// Cancel workout
function cancelWorkout() {
    if (confirm('Are you sure you want to cancel this workout?')) {
        showScreen('home');
        document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
        document.querySelectorAll('.nav-item')[0].classList.add('active');
    }
}

// Get workouts from storage
function getWorkouts() {
    const data = localStorage.getItem(STORAGE_KEYS.workouts);
    return data ? JSON.parse(data) : [];
}

// Update stats
function updateStats() {
    const currentDay = getCurrentDay();
    const workouts = getWorkouts();
    
    document.getElementById('current-day').textContent = currentDay;
    document.getElementById('total-workouts').textContent = workouts.length;
    
    const progress = Math.round((currentDay / 90) * 100);
    const progressBar = document.getElementById('program-progress');
    progressBar.style.width = `${progress}%`;
    progressBar.textContent = `${progress}% Complete`;
}

// Update progress screen
function updateProgress() {
    const currentDay = getCurrentDay();
    const workouts = getWorkouts();
    
    document.getElementById('progress-day').textContent = currentDay;
    document.getElementById('progress-workouts').textContent = workouts.length;
    
    const progress = Math.round((currentDay / 90) * 100);
    const progressBar = document.getElementById('progress-bar-fill');
    progressBar.style.width = `${progress}%`;
    progressBar.textContent = `${progress}%`;
}

// Update history
function updateHistory() {
    const workouts = getWorkouts();
    const container = document.getElementById('history-container');
    
    if (workouts.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #7f8c8d;">No workouts logged yet. Start your first workout!</p>';
        return;
    }

    container.innerHTML = '';
    
    // Show last 10 workouts
    const recentWorkouts = workouts.slice(-10).reverse();
    
    recentWorkouts.forEach(workout => {
        const date = new Date(workout.date);
        const dateStr = date.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric',
            year: 'numeric'
        });
        
        const item = document.createElement('div');
        item.className = 'history-item';
        
        const totalReps = workout.exercises.reduce((sum, ex) => sum + ex.reps, 0);
        const totalWeight = workout.exercises.reduce((sum, ex) => sum + ex.weight, 0);
        
        item.innerHTML = `
            <div class="history-date">${dateStr}</div>
            <div class="history-workout">${workout.workout}</div>
            <div class="history-workout" style="font-size: 12px; margin-top: 5px;">
                ${totalReps} reps • ${totalWeight} lbs total
            </div>
        `;
        
        container.appendChild(item);
    });
}

// Initialize app when page loads
document.addEventListener('DOMContentLoaded', initApp);
