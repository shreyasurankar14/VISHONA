// =================================
// VISIONA - MAIN APPLICATION
// =================================

const heroSection = document.querySelector(".hero");
const navbar = document.querySelector(".navbar");
const onboardingSection = document.getElementById("onboarding-section");
const dashboardSection = document.getElementById("dashboard-section");
const goalsSection = document.getElementById("goals-section");
const timetableSection = document.getElementById("timetable-section");
const visionBoardSection = document.getElementById("vision-board-section");

function readStoredArray(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return Array.isArray(value) ? value : [];
    } catch (error) {
        console.error(`Could not load saved ${key}:`, error);
        return [];
    }
}

let visionaGoals = readStoredArray("visionaGoals");
let activities = readStoredArray("visionaActivities");

// =================================
// NAVIGATION
// =================================

function openVisionaPage(section) {
    [dashboardSection, goalsSection, timetableSection, visionBoardSection]
        .forEach(page => page?.classList.add("hidden"));
    section?.classList.remove("hidden");
}

function openDashboard() {
    openVisionaPage(dashboardSection);
    updateDashboardStats();
}

document.getElementById("start-btn")?.addEventListener("click", function () {
    heroSection?.classList.add("hidden");
    navbar?.classList.add("hidden");
    onboardingSection?.classList.remove("hidden");
    if (typeof showQuestion === "function") showQuestion();
});

document.getElementById("customize-btn")?.addEventListener("click", function () {
    alert("Your Personalization Studio is coming next!");
});

document.getElementById("nav-home")?.addEventListener("click", openDashboard);
document.getElementById("nav-goals")?.addEventListener("click", function () {
    openVisionaPage(goalsSection);
    displayGoals();
});
document.getElementById("open-goals")?.addEventListener("click", function () {
    openVisionaPage(goalsSection);
    displayGoals();
});
document.getElementById("nav-timetable")?.addEventListener("click", function () {
    openVisionaPage(timetableSection);
    displayActivities();
});
document.getElementById("open-timetable")?.addEventListener("click", function () {
    openVisionaPage(timetableSection);
    displayActivities();
});
document.getElementById("open-timetable-card")?.addEventListener("click", function () {
    openVisionaPage(timetableSection);
    displayActivities();
});
document.getElementById("nav-vision")?.addEventListener("click", function () {
    openVisionaPage(visionBoardSection);
    displayVisionBoard();
});
document.getElementById("open-vision")?.addEventListener("click", function () {
    openVisionaPage(visionBoardSection);
    displayVisionBoard();
});
document.getElementById("back-from-vision")?.addEventListener("click", openDashboard);
document.getElementById("back-dashboard-btn")?.addEventListener("click", openDashboard);
document.getElementById("back-from-timetable")?.addEventListener("click", openDashboard);

// =================================
// ONBOARDING / PERSONALIZATION
// =================================

function showDashboard(answers) {
    localStorage.setItem("visionaAnswers", JSON.stringify(answers));
    heroSection?.classList.add("hidden");
    navbar?.classList.add("hidden");
    onboardingSection?.classList.add("hidden");
    openVisionaPage(dashboardSection);
    updateDashboardStats();
}

// =================================
// GOALS PLANNER
// =================================

const addGoalBtn = document.getElementById("add-goal-btn");
const goalInput = document.getElementById("goal-input");
const goalCategory = document.getElementById("goal-category");
const goalDate = document.getElementById("goal-date");
const goalsList = document.getElementById("goals-list");

function saveGoals() {
    localStorage.setItem("visionaGoals", JSON.stringify(visionaGoals));
}

function displayGoals() {
    if (!goalsList) return;
    goalsList.innerHTML = "";

    if (visionaGoals.length === 0) {
        goalsList.textContent = "No goals yet. Add your first goal!";
        return;
    }

    visionaGoals.forEach(goal => {
        const item = document.createElement("div");
        item.className = "goal-item";
        if (goal.completed) item.classList.add("goal-completed");

        const details = document.createElement("div");
        const title = document.createElement("h3");
        const description = document.createElement("p");
        title.textContent = goal.name;
        description.textContent = `${goal.category} | Target: ${goal.date || "Not set"}`;
        details.append(title, description);

        const actions = document.createElement("div");
        actions.className = "goal-actions";

        const completeButton = document.createElement("button");
        completeButton.textContent = goal.completed ? "Undo" : "Complete";
        completeButton.className = "complete-goal-btn";
        completeButton.addEventListener("click", function () {
            goal.completed = !goal.completed;
            saveGoals();
            displayGoals();
            updateDashboardStats();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-goal-btn";
        deleteButton.addEventListener("click", function () {
            visionaGoals = visionaGoals.filter(itemGoal => itemGoal.id !== goal.id);
            saveGoals();
            displayGoals();
            updateDashboardStats();
        });

        actions.append(completeButton, deleteButton);
        item.append(details, actions);
        goalsList.appendChild(item);
    });
}

if (addGoalBtn && goalInput && goalCategory && goalDate) {
    addGoalBtn.addEventListener("click", function () {
        const goalName = goalInput.value.trim();
        if (!goalName) {
            alert("Please enter a goal.");
            return;
        }

        visionaGoals.push({
            id: Date.now(),
            name: goalName,
            category: goalCategory.value,
            date: goalDate.value,
            completed: false
        });

        saveGoals();
        displayGoals();
        updateDashboardStats();
        goalInput.value = "";
        goalDate.value = "";
    });
}

// =================================
// TIMETABLE MAKER
// =================================

const activityName = document.getElementById("activity-name");
const activityTime = document.getElementById("activity-time");
const addActivityBtn = document.getElementById("add-activity-btn");
const timetableList = document.getElementById("timetable-list");

function displayActivities() {
    if (!timetableList) return;
    timetableList.innerHTML = "";

    if (activities.length === 0) {
        timetableList.textContent = "No activities added yet.";
        return;
    }

    [...activities]
        .sort((a, b) => String(a.time).localeCompare(String(b.time)))
        .forEach(activity => {
            const item = document.createElement("div");
            item.className = "activity-item";

            const details = document.createElement("span");
            details.textContent = `${activity.time} — ${activity.name}`;

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", function () {
                activities = activities.filter(itemActivity => itemActivity.id !== activity.id);
                localStorage.setItem("visionaActivities", JSON.stringify(activities));
                displayActivities();
                updateDashboardStats();
            });

            item.append(details, deleteButton);
            timetableList.appendChild(item);
        });
}

if (addActivityBtn && activityName && activityTime) {
    addActivityBtn.addEventListener("click", function () {
        const name = activityName.value.trim();
        const time = activityTime.value;
        if (!name || !time) {
            alert("Please enter an activity and time.");
            return;
        }

        activities.push({ id: Date.now(), name, time });
        localStorage.setItem("visionaActivities", JSON.stringify(activities));
        activityName.value = "";
        activityTime.value = "";
        displayActivities();
        updateDashboardStats();
    });
}

// =================================
// DASHBOARD PROGRESS
// =================================

function updateDashboardStats() {
    const totalGoals = visionaGoals.length;
    const completedGoals = visionaGoals.filter(goal => goal.completed).length;
    const percentage = totalGoals === 0
        ? 0
        : Math.round((completedGoals / totalGoals) * 100);

    const progressText = document.getElementById("goal-progress-text");
    const progressBar = document.getElementById("goal-progress-bar");
    const goalCount = document.getElementById("goal-count");
    const activityCount = document.getElementById("activity-count");

    if (progressText) progressText.textContent = `${percentage}%`;
    if (progressBar) progressBar.style.width = `${percentage}%`;
    if (goalCount) {
        goalCount.textContent = `${completedGoals} of ${totalGoals} goals completed`;
    }
    if (activityCount) activityCount.textContent = String(activities.length);

    displayDashboardTimetable();
}

function displayDashboardTimetable() {
    const preview = document.getElementById("dashboard-timetable-preview");
    if (!preview) return;
    preview.innerHTML = "";

    if (activities.length === 0) {
        preview.textContent = "No activities scheduled yet.";
        return;
    }

    [...activities]
        .sort((a, b) => String(a.time).localeCompare(String(b.time)))
        .forEach(activity => {
            const row = document.createElement("div");
            row.className = "preview-activity";

            const name = document.createElement("span");
            name.textContent = activity.name;
            const time = document.createElement("span");
            time.textContent = activity.time;

            row.append(name, time);
            preview.appendChild(row);
        });
}

// =================================
// PERSONALIZED VISION BOARD
// =================================

function displayVisionBoard() {
    const board = document.getElementById("vision-board-grid");
    if (!board) return;
    board.innerHTML = "";

    let answers = [];
    try {
        answers = JSON.parse(localStorage.getItem("visionaAnswers") || "[]");
        if (!Array.isArray(answers)) answers = [];
    } catch (error) {
        console.error("Could not load vision board answers:", error);
    }

    const interests = Array.isArray(answers[1]) ? answers[1] : [];
    const boardItems = [
        { icon: "✦", title: "My Biggest Dreams", description: "Give your dreams a direction and take one step at a time." },
        { icon: "🎯", title: "My Goals", description: "Turn your ambitions into achievable milestones." },
        { icon: "🌱", title: "Personal Growth", description: "Build skills, confidence and positive routines." },
        ...interests.map(interest => ({
            icon: "✨",
            title: interest,
            description: "A part of the future you want to create."
        }))
    ];

    boardItems.forEach(item => {
        const card = document.createElement("div");
        card.className = "vision-card";

        const icon = document.createElement("div");
        icon.className = "vision-icon";
        icon.textContent = item.icon;

        const title = document.createElement("h2");
        title.textContent = item.title;

        const description = document.createElement("p");
        description.textContent = item.description;

        card.append(icon, title, description);
        board.appendChild(card);
    });
}

displayGoals();
displayActivities();
updateDashboardStats();

console.log("VISIONA application loaded successfully.");
