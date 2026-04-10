const API_URL = "http://localhost:5000/api/auth";

// Always get msg INSIDE functions (prevents null error)

// ================= REGISTER =================
async function register() {
const msg = document.getElementById("msg");

```
const username = document.getElementById("regUsername").value.trim();
const email = document.getElementById("regEmail").value.trim();
const password = document.getElementById("regPassword").value.trim();

if (!username || !email || !password) {
    msg.innerText = "Please fill in all fields";
    return;
}

try {
    const res = await fetch(API_URL + "/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, email, password })
    });

    const data = await res.json();

    if (res.ok) {
        msg.innerText = "✅ Account created! You can now login.";
    } else {
        msg.innerText = data.message || "Registration failed";
    }

} catch (err) {
    msg.innerText = "❌ Cannot connect to server";
    console.error(err);
}
```

}

// ================= LOGIN =================
async function login() {
const msg = document.getElementById("msg");

```
const email = document.getElementById("loginEmail").value.trim();
const password = document.getElementById("loginPassword").value.trim();

if (!email || !password) {
    msg.innerText = "Please enter email and password";
    return;
}

try {
    const res = await fetch(API_URL + "/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok && data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        msg.innerText = "✅ Login successful...";

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 800);

    } else {
        msg.innerText = data.message || "Invalid credentials";
    }

} catch (err) {
    msg.innerText = "❌ Server error. Is backend running?";
    console.error(err);
}
```

}
