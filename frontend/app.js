const API = "http://localhost:5000/api/activities";

let activities = [];
let chart;

const list = document.getElementById("list");
const totalEl = document.getElementById("total");
const userInfo = document.getElementById("userInfo");
const insightEl = document.getElementById("insight");

const user = JSON.parse(localStorage.getItem("user"));
const token = localStorage.getItem("token");

// Protect page
if (!token) {
window.location.href = "index.html";
}

// Show user
userInfo.innerText = "Logged in as: " + user.username;

// LOAD
async function loadActivities() {
const res = await fetch(API, {
headers: { "Authorization": token }
});

```
activities = await res.json();
render();
```

}

// ADD
async function addActivity() {
const activity = document.getElementById("activity").value;
const co2 = document.getElementById("co2").value;
const category = document.getElementById("category").value;

```
await fetch(API, {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "Authorization": token
    },
    body: JSON.stringify({ activity, co2, category })
});

loadActivities();
```

}

// RENDER EVERYTHING
function render() {
list.innerHTML = "";
let total = 0;

```
const categories = {
    transport: 0,
    food: 0,
    energy: 0
};

activities.forEach(item => {
    total += Number(item.co2);
    categories[item.category] += Number(item.co2);

    const li = document.createElement("li");
    li.innerText = item.activity + " - " + item.co2 + "kg (" + item.category + ")";
    list.appendChild(li);
});

totalEl.innerText = total;

generateInsights(total);
renderChart(categories);
```

}

// INSIGHTS
function generateInsights(total) {
if (total < 50) {
insightEl.innerText = "🌱 Great job! Your carbon footprint is low.";
} else if (total < 150) {
insightEl.innerText = "⚖️ متوسط footprint. Try reducing transport emissions.";
} else {
insightEl.innerText = "🔥 High footprint! Consider greener habits.";
}
}

// CHART
function renderChart(categories) {
const ctx = document.getElementById("chart").getContext("2d");

```
if (chart) chart.destroy();

chart = new Chart(ctx, {
    type: "pie",
    data: {
        labels: ["Transport", "Food", "Energy"],
        datasets: [{
            data: [
                categories.transport,
                categories.food,
                categories.energy
            ]
        }]
    }
});
```

}

// LOGOUT
function logout() {
localStorage.clear();
window.location.href = "index.html";
}

// INIT
loadActivities();
