document.addEventListener("DOMContentLoaded", () => {
    let selectedAppointmentDate = null;
    let selectedHospitalName = null;

    const confirmAppointmentButton = document.getElementById("confirm-appointment-btn");
    const selectedHospitalDisplay = document.getElementById("selected-hospital");

    // Date Selection
    function handleDateClick(event) {
        console.log("Date clicked:", event.currentTarget.textContent.trim()); // Log the clicked date
        const dateElement = event.currentTarget;

        // Clear previous selection
        document.querySelectorAll(".date").forEach(d => d.style.backgroundColor = "");
        dateElement.style.backgroundColor = "#d4af37";  // Highlight selected date
        selectedAppointmentDate = dateElement.textContent.trim(); // Get selected date
        updateConfirmButtonState();
    }

    // Update Confirm Button State
    function updateConfirmButtonState() {
        console.log("Updating button state with:", selectedAppointmentDate, selectedHospitalName);
        if (selectedAppointmentDate && selectedHospitalName) {
            confirmAppointmentButton.disabled = false;
            confirmAppointmentButton.style.backgroundColor = "#1a2dad";
        } else {
            confirmAppointmentButton.style.backgroundColor = "#333";
            confirmAppointmentButton.disabled = true;
        }
    }

    // Hospital Selection
    document.querySelectorAll(".select-hospital-btn").forEach(hospitalButton => {
        hospitalButton.addEventListener("click", () => {
            selectedHospitalName = hospitalButton.getAttribute("data-hospital");
            selectedHospitalDisplay.textContent = selectedHospitalName;

            // Reset other buttons and highlight selected
            document.querySelectorAll(".select-hospital-btn").forEach(btn => {
                btn.textContent = "Select";
                btn.style.backgroundColor = "";
                btn.style.color = "";
            });
            hospitalButton.textContent = "Selected";
            hospitalButton.style.backgroundColor = "#d4af37";
            hospitalButton.style.color = "#000";
            updateConfirmButtonState();
        });
    });

    // Confirm Appointment Button
    confirmAppointmentButton.addEventListener("click", () => {
        if (selectedAppointmentDate && selectedHospitalName) {
            console.log("Confirming appointment for date:", selectedAppointmentDate, "hospital:", selectedHospitalName);
            window.location.href = `/confirm-appointment?doctorId=${doctorId}&date=${selectedAppointmentDate}&hospital=${encodeURIComponent(selectedHospitalName)}`;
        }
    });

    // Calendar Setup and Restrictions
    const monthYearElement = document.getElementById('monthYear');
    const datesElement = document.getElementById('dates');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    let currentDate = new Date();

    // Define November of this year and January of next year
    const minMonth = new Date(currentDate.getFullYear(), 10); // November
    const maxMonth = new Date(currentDate.getFullYear() + 1, 0); // January

    // Function to update the calendar based on the currentDate
    const updateCalendar = () => {
        const currentYear = currentDate.getFullYear();
        const currentMonth = currentDate.getMonth();

        // Update the month and year in the header
        const monthYearString = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
        monthYearElement.textContent = monthYearString;

        // Calculate dates
        const firstDay = new Date(currentYear, currentMonth, 1).getDay();
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

        // Generate the dates for the calendar
        let datesHTML = '';
        for (let i = 0; i < firstDay; i++) {
            const prevDate = new Date(currentYear,currentMonth,0-i+1);
            datesHTML += `<div class="date inactive">${prevDate.getDate()}</div>`;
        }

        // Current month dates
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(currentYear, currentMonth, day);
            const isSelectable = date >= minMonth && date <= maxMonth;
            const activeClass = isSelectable ? '' : 'inactive';
            datesHTML += `<div class="date ${activeClass}" ${isSelectable ? 'style="cursor: pointer;"' : ''}>${day}</div>`;
        }

        // Update dates container and attach listeners
        datesElement.innerHTML = datesHTML;
        document.querySelectorAll('.date:not(.inactive)').forEach(date => {
            date.addEventListener("click", handleDateClick);
        });

        // Enable or disable month navigation
        prevBtn.disabled = currentMonth <= minMonth.getMonth() && currentYear <= minMonth.getFullYear();
        nextBtn.disabled = currentMonth >= maxMonth.getMonth() && currentYear >= maxMonth.getFullYear();
    };

    // Event listeners for previous and next buttons
    prevBtn.addEventListener('click', () => {
        if (currentDate > minMonth) {
            currentDate.setMonth(currentDate.getMonth() - 1);
            updateCalendar();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentDate < maxMonth) {
            currentDate.setMonth(currentDate.getMonth() + 1);
            updateCalendar();
        }
    });

    // Initial calendar setup
    updateCalendar();
});



