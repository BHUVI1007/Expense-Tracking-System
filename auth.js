function register() {
    let user = document.getElementById("newUser").value.trim();
    let pass = document.getElementById("newPass").value.trim();

    if (!user || !pass) {
        alert("Enter details");
        return;
    }

    localStorage.setItem(user, pass);
    alert("Registered!");

    window.location.href = "index.html";
}

function login() {
    let user = document.getElementById("username").value.trim();
    let pass = document.getElementById("password").value.trim();

    let stored = localStorage.getItem(user);

    if (stored === pass) {
        localStorage.setItem("loggedInUser", user);
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid login");
    }
}

function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
}