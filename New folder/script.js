// USER ACCOUNT

    if (taskName === "") {
        alert("Please enter a task name.");
        return;
    }

    const taskList = document.getElementById("taskList");

    const li = document.createElement("li");
    li.innerHTML = `
        <div>
            <strong>${taskName}</strong><br>
            <small>${taskDescription}</small>
        </div>
        <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
    `;

    taskList.appendChild(li);

    document.getElementById("taskName").value = "";
    document.getElementById("taskDescription").value = "";
}

function deleteTask(button) {
    button.parentElement.remove();
}

// CALENDAR
function selectDate() {
    const selected = document.getElementById("calendarDate").value;

    document.getElementById("selectedDate").innerText =
        "Selected Date: " + selected;
}

// STUDY TIMER
let countdown;
let totalSeconds = 0;

function startTimer() {
    const minutes = document.getElementById("minutes").value;

    totalSeconds = minutes * 60;

    clearInterval(countdown);

    countdown = setInterval(() => {
        if (totalSeconds <= 0) {
            clearInterval(countdown);
            alert("Study Time Finished!");
            return;
        }

        totalSeconds--;

        let mins = Math.floor(totalSeconds / 60);
        let secs = totalSeconds % 60;

        mins = mins < 10 ? "0" + mins : mins;
        secs = secs < 10 ? "0" + secs : secs;

        document.getElementById("timerDisplay").innerText = `${mins}:${secs}`;
    }, 1000);
}

function stopTimer() {
    clearInterval(countdown);
}