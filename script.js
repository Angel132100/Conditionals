// ===============================
// FEATURE 1 — Grade Calculator
// if / else chain
// ===============================

document.getElementById("gradeBtn").addEventListener("click", function () {

    let score = Number(document.getElementById("scoreInput").value);
    let output = document.getElementById("gradeOutput");

    let grade;

    if (score >= 90) {
        grade = "A";
    }
    else if (score >= 80) {
        grade = "B";
    }
    else if (score >= 70) {
        grade = "C";
    }
    else if (score >= 60) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    output.textContent = "Letter Grade: " + grade;
    output.classList.add("active");
});


// ===============================
// FEATURE 2 — Ticket Pricer
// comparison + logical operators
// ===============================

document.getElementById("ticketBtn").addEventListener("click", function () {

    let age = Number(document.getElementById("ageInput").value);
    let weekend = document.getElementById("weekendSelect").value;
    let output = document.getElementById("ticketOutput");

    let price;

    if (age < 12) {
        price = 5;
    }
    else if (age >= 12 && age < 65) {
        price = 10;
    }
    else {
        price = 6;
    }

    // Weekend surcharge
    if (weekend === "yes") {
        price += 2;
    }

    output.textContent = "Ticket Price: $" + price;
    output.classList.add("active");
});


// ===============================
// FEATURE 3 — Day Planner
// switch statement
// ===============================

document.getElementById("dayBtn").addEventListener("click", function () {

    let day = document.getElementById("daySelect").value;
    let output = document.getElementById("dayOutput");

    let plan;

    switch (day) {

        case "monday":
            plan = "Start the week strong 💪 — organize your tasks.";
            break;

        case "tuesday":
            plan = "Good day to study or practice coding.";
            break;

        case "wednesday":
            plan = "Midweek workout or walk!";
            break;

        case "thursday":
            plan = "Work on a project or hobby.";
            break;

        case "friday":
            plan = "Movie night 🍿";
            break;

        case "saturday":
            plan = "Hang out with friends.";
            break;

        case "sunday":
            plan = "Relax and prepare for the week.";
            break;

        default:
            plan = "Please select a day.";
    }

    output.textContent = plan;
    output.classList.add("active");
});


// ===============================
// FEATURE 4 — Temperature Advisor
// if / else + logical operators
// ===============================

document.getElementById("tempBtn").addEventListener("click", function () {

    let temp = Number(document.getElementById("tempInput").value);
    let rain = document.getElementById("rainSelect").value;
    let output = document.getElementById("tempOutput");

    let advice;

    if (temp >= 85) {
        advice = "It's hot ☀️ — wear shorts and stay hydrated.";
    }
    else if (temp >= 65 && temp < 85) {
        advice = "Nice weather — light clothing works.";
    }
    else if (temp >= 45 && temp < 65) {
        advice = "Bring a jacket.";
    }
    else {
        advice = "It's cold 🧥 — wear a coat.";
    }

    if (rain === "yes") {
        advice += " Also bring an umbrella ☔.";
    }

    output.textContent = advice;
    output.classList.add("active");
});
