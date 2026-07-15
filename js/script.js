// ==========================================
// TO-DO LIST LIFE DASHBOARD
// ==========================================

// ---------- GREETING & CLOCK ----------

const greeting = document.getElementById("greeting");
const time = document.getElementById("time");
const date = document.getElementById("date");

function updateClock(){

    const now = new Date();

    time.innerHTML = now.toLocaleTimeString();

    date.innerHTML = now.toLocaleDateString("en-US",{
        weekday:"long",
        day:"numeric",
        month:"long",
        year:"numeric"
    });

    let hour = now.getHours();

    if(hour < 12){

        greeting.innerHTML="Good Morning";

    }else if(hour < 17){

        greeting.innerHTML="Good Afternoon";

    }else if(hour < 20){

        greeting.innerHTML="Good Evening";

    }else{

        greeting.innerHTML="Good Night";

    }

}

updateClock();

setInterval(updateClock,1000);

// ==========================================
// CUSTOM NAME
// ==========================================

const username=document.getElementById("username");

const displayName=document.getElementById("displayName");

const saveName=document.getElementById("saveName");

if(localStorage.getItem("username")){

    displayName.innerHTML="Welcome, "+localStorage.getItem("username");

}

saveName.onclick=function(){

    if(username.value.trim()!=""){

        localStorage.setItem("username",username.value);

        displayName.innerHTML="Welcome, "+username.value;

        username.value="";

    }

}

// ==========================================
// DARK MODE
// ==========================================

const themeBtn=document.getElementById("themeBtn");

if(localStorage.getItem("theme")=="dark"){

    document.body.classList.add("dark");

}

themeBtn.onclick=function(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

    }else{

        localStorage.setItem("theme","light");

    }

}
// ==========================================
// TODO LIST
// ==========================================

const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        const text = document.createElement("span");
        text.className = "task-text";
        text.textContent = task.text;

        if (task.done) {
            text.classList.add("completed");
        }

        const actions = document.createElement("div");
        actions.className = "task-actions";

        // Tombol Done
        const doneBtn = document.createElement("button");
        doneBtn.textContent = "✓";
        doneBtn.onclick = function () {
            tasks[index].done = !tasks[index].done;
            saveTasks();
            renderTasks();
        };

        // Tombol Edit
        const editBtn = document.createElement("button");
        editBtn.textContent = "✏";

        editBtn.onclick = function () {

            const newTask = prompt("Edit task:", task.text);

            if (newTask && newTask.trim() !== "") {

                // Cegah duplikat
                const duplicate = tasks.some((t, i) =>
                    i !== index &&
                    t.text.toLowerCase() === newTask.trim().toLowerCase()
                );

                if (duplicate) {
                    alert("Task already exists!");
                    return;
                }

                tasks[index].text = newTask.trim();

                saveTasks();
                renderTasks();

            }

        };

        // Tombol Delete
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑";

        deleteBtn.onclick = function () {

            if (confirm("Delete this task?")) {

                tasks.splice(index, 1);

                saveTasks();

                renderTasks();

            }

        };

        actions.appendChild(doneBtn);
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(text);
        li.appendChild(actions);

        taskList.appendChild(li);

    });

}

// Tambah Task
addTask.onclick = function () {

    const value = taskInput.value.trim();

    if (value === "") {
        alert("Task cannot be empty!");
        return;
    }

    // Prevent Duplicate Task
    const duplicate = tasks.some(
        task => task.text.toLowerCase() === value.toLowerCase()
    );

    if (duplicate) {
        alert("Task already exists!");
        return;
    }

    tasks.push({
        text: value,
        done: false
    });

    saveTasks();

    renderTasks();

    taskInput.value = "";

};

// Render pertama
renderTasks();
// ==========================================
// FOCUS TIMER (25 MENIT)
// ==========================================

const timer = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

let totalSeconds = 25 * 60;
let timerInterval = null;

function updateTimerDisplay() {

    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;

    timer.textContent =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");

}

updateTimerDisplay();

startBtn.onclick = function () {

    if (timerInterval) return;

    timerInterval = setInterval(function () {

        if (totalSeconds > 0) {

            totalSeconds--;

            updateTimerDisplay();

        } else {

            clearInterval(timerInterval);

            timerInterval = null;

            alert("🎉 Focus session completed!");

        }

    }, 1000);

};

stopBtn.onclick = function () {

    clearInterval(timerInterval);

    timerInterval = null;

};

resetBtn.onclick = function () {

    clearInterval(timerInterval);

    timerInterval = null;

    totalSeconds = 25 * 60;

    updateTimerDisplay();

};

// ==========================================
// QUICK LINKS
// ==========================================

const linkName = document.getElementById("linkName");
const linkUrl = document.getElementById("linkUrl");
const saveLink = document.getElementById("saveLink");
const links = document.getElementById("links");

let quickLinks =
    JSON.parse(localStorage.getItem("quickLinks")) || [];

function saveQuickLinks() {

    localStorage.setItem(
        "quickLinks",
        JSON.stringify(quickLinks)
    );

}

function renderLinks() {

    links.innerHTML = "";

    quickLinks.forEach(function (link, index) {

        const a = document.createElement("a");

        a.href = link.url;

        a.target = "_blank";

        a.textContent = link.name;

        const del = document.createElement("button");

        del.textContent = "✖";

        del.style.marginLeft = "5px";

        del.onclick = function () {

            quickLinks.splice(index, 1);

            saveQuickLinks();

            renderLinks();

        };

        const box = document.createElement("div");

        box.appendChild(a);

        box.appendChild(del);

        links.appendChild(box);

    });

}

saveLink.onclick = function () {

    const name = linkName.value.trim();
    const url = linkUrl.value.trim();

    if (name === "" || url === "") {

        alert("Please complete all fields.");

        return;

    }

    quickLinks.push({
        name: name,
        url: url
    });

    saveQuickLinks();

    renderLinks();

    linkName.value = "";
    linkUrl.value = "";

};

renderLinks();