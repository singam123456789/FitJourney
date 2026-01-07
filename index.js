let workouts = JSON.parse(localStorage.getItem("workouts")) || [];
let goal = localStorage.getItem("goalSteps") || "";

const workoutForm = document.getElementById("workoutForm");
const workoutList = document.getElementById("workoutList");
const goalDisplay = document.getElementById("goalDisplay");
workoutForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const workout = {
        activity: activity.value,
        steps: steps.value,
        calories: calories.value,
        duration: duration.value,
        weight: weight.value,
        date: new Date().toLocaleDateString()
    };

    workouts.push(workout);
    localStorage.setItem("workouts", JSON.stringify(workouts));

    workoutForm.reset();
    displayWorkouts();
    updateChart();
});
function displayWorkouts() {
    workoutList.innerHTML = "";
    workouts.forEach(w => {
        const li = document.createElement("li");
        li.textContent = `${w.date} – ${w.activity} | ${w.calories} cal | ${w.steps} steps`;
        workoutList.appendChild(li);
    });
}
function saveGoal() {
    const goalValue = document.getElementById("goalSteps").value;
    localStorage.setItem("goalSteps", goalValue);
    goalDisplay.textContent = "Daily Step Goal: " + goalValue;
}
const ctx = document.getElementById("calorieChart").getContext("2d");
let chart;

function updateChart() {
    const labels = workouts.map(w => w.date);
    const data = workouts.map(w => w.calories);

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "Calories Burned",
                data: data,
                borderColor: "#c33764",
                backgroundColor: "rgba(195,55,100,0.2)",
                tension: 0.3
            }]
        }
    });
}
displayWorkouts();
updateChart();
if (goal) goalDisplay.textContent = "Daily Step Goal: " + goal;
