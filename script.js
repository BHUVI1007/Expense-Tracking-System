let user = localStorage.getItem("loggedInUser");

if (!user) {
    window.location.href = "index.html";
}

let expenses = JSON.parse(localStorage.getItem(user + "_expenses")) || [];

let chartInstance = null;

function addExpense() {
    let desc = document.getElementById("desc").value;
    let amount = document.getElementById("amount").value;
    let category = document.getElementById("category").value;

    if (!desc || !amount) {
        alert("Fill all fields");
        return;
    }

    expenses.push({ desc, amount, category });
    localStorage.setItem(user + "_expenses", JSON.stringify(expenses));

    display();
}

function display() {
    let table = document.getElementById("tableBody");
    table.innerHTML = "";

    let total = 0;

    expenses.forEach((exp, index) => {
        total += Number(exp.amount);

        table.innerHTML += `
        <tr>
            <td>${exp.desc}</td>
            <td>₹${exp.amount}</td>
            <td>${exp.category}</td>
            <td>
                <button onclick="editExpense(${index})">✏</button>
                <button onclick="deleteExpense(${index})">🗑</button>
            </td>
        </tr>`;
    });

    document.getElementById("total").innerText = total;

    drawChart();
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem(user + "_expenses", JSON.stringify(expenses));
    display();
}

function editExpense(index) {
    let newDesc = prompt("Edit description", expenses[index].desc);
    let newAmount = prompt("Edit amount", expenses[index].amount);

    if (newDesc && newAmount) {
        expenses[index] = {
            desc: newDesc,
            amount: newAmount,
            category: expenses[index].category
        };

        localStorage.setItem(user + "_expenses", JSON.stringify(expenses));
        display();
    }
}

function drawChart() {
    let data = {};

    expenses.forEach(e => {
        data[e.category] = (data[e.category] || 0) + Number(e.amount);
    });

    if (chartInstance) chartInstance.destroy();

    chartInstance = new Chart(document.getElementById("chart"), {
        type: "bar",
        data: {
            labels: Object.keys(data),
            datasets: [{
                label: "Expenses",
                data: Object.values(data)
            }]
        }
    });
}

display();