// ================= EVENTS DATA =================

const events = {
    "2026-07-15": {
        title: "Web Development Workshop",
        description:
            "Learn HTML, CSS, JavaScript and modern web development."
    },

    "2026-07-22": {
        title: "Artificial Intelligence Seminar",
        description:
            "Explore AI, Machine Learning and future technologies."
    },

    "2026-08-01": {
        title: "Hackathon 2026",
        description:
            "Participate in coding challenges and innovation projects."
    },

    "2026-08-10": {
        title: "Career Development Session",
        description:
            "Professional guidance for students and graduates."
    }
};

// ================= DOM ELEMENTS =================

const monthYear =
    document.getElementById("monthYear");

const calendarDays =
    document.getElementById("calendarDays");

const eventDetails =
    document.getElementById("eventDetails");

const prevMonth =
    document.getElementById("prevMonth");

const nextMonth =
    document.getElementById("nextMonth");

// ================= CURRENT DATE =================

let currentDate = new Date();

// ================= CALENDAR FUNCTION =================

function renderCalendar() {

    calendarDays.innerHTML = "";

    const year = currentDate.getFullYear();

    const month = currentDate.getMonth();

    const firstDay =
        new Date(year, month, 1).getDay();

    const lastDate =
        new Date(year, month + 1, 0).getDate();

    const monthNames = [

        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"

    ];

    monthYear.textContent =
        `${monthNames[month]} ${year}`;

    // Empty cells before first day

    for (let i = 0; i < firstDay; i++) {

        const emptyCell =
            document.createElement("div");

        calendarDays.appendChild(emptyCell);

    }

    // Generate days

    for (let day = 1; day <= lastDate; day++) {

        const dayElement =
            document.createElement("div");

        dayElement.classList.add("day");

        dayElement.textContent = day;

        const dateString =
            `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

        // Highlight event dates

        if (events[dateString]) {

            dayElement.classList.add("event-day");

            dayElement.addEventListener(
                "click",
                () => showEvent(dateString)
            );
        }

        calendarDays.appendChild(dayElement);

    }

}

// ================= SHOW EVENT =================

function showEvent(date) {

    const event = events[date];

    eventDetails.innerHTML = `

        <h3>${event.title}</h3>

        <p>
            <strong>Date:</strong>
            ${date}
        </p>

        <p>
            ${event.description}
        </p>

    `;
}

// ================= BUTTON EVENTS =================

prevMonth.addEventListener("click", () => {

    currentDate.setMonth(
        currentDate.getMonth() - 1
    );

    renderCalendar();

});

nextMonth.addEventListener("click", () => {

    currentDate.setMonth(
        currentDate.getMonth() + 1
    );

    renderCalendar();

});

// ================= INITIAL LOAD =================

renderCalendar();