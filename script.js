// Goals are saved in this browser only.
let goals = [];
try { goals = JSON.parse(localStorage.getItem("goals")) || []; } catch (e) {}

function render() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";
    goals.forEach((goal, i) => {
        const li = document.createElement("li");
        const text = document.createElement("span");
        text.textContent = goal.text;
        if (goal.done) text.className = "done";

        const actions = document.createElement("div");
        const done = document.createElement("button");
        done.textContent = goal.done ? "Undo" : "Done";
        done.onclick = () => { goal.done = !goal.done; update(); };

        actions.append(done);
        li.append(text, actions);
        list.appendChild(li);
    });

    // Statistics (only on the main page)
    if (!document.getElementById("total")) return;
    const completed = goals.filter(g => g.done).length;
    const percent = goals.length ? Math.round(completed / goals.length * 100) : 0;
    document.getElementById("total").textContent = goals.length;
    document.getElementById("completed").textContent = completed;
    document.getElementById("progressPercent").textContent = percent + "%";
    document.getElementById("progressBar").style.width = percent + "%";
}

function update() {
    try { localStorage.setItem("goals", JSON.stringify(goals)); } catch (e) {}
    render();
}

function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();
    if (!text) return;
    goals.push({ text: text, done: false });
    input.value = "";
    update();
}

render();
