
// Age Calculator

const birthDate = document.getElementById("birthDate");
const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");

const result = document.getElementById("result");
const yearsElement = document.getElementById("years");
const monthsElement = document.getElementById("months");
const daysElement = document.getElementById("days");
const birthdayMessage = document.getElementById("birthdayMessage");
const message = document.getElementById("message");

// Calculate Age
calculateBtn.addEventListener("click", () => {

    const dobValue = birthDate.value;

    message.textContent = "";
    result.hidden = true;

    if (!dobValue) {
        message.textContent = "Please select your date of birth!";
        return;
    }

    const [year, month, day] = dobValue.split("-").map(Number);

    const dob = new Date(year, month - 1, day);
    const today = new Date();

    // Validate Date
    if (
        dob.getFullYear() !== year ||
        dob.getMonth() !== month - 1 ||
        dob.getDate() !== day
    ) {
        message.textContent = "Please enter a valid date!";
        return;
    }

    if (dob > today) {
        message.textContent = "Date of birth cannot be in the future!";
        return;
    }

    // Calculate Years, Months and Days
    let years = today.getFullYear() - year;
    let months = today.getMonth() - (month - 1);
    let days = today.getDate() - day;

    if (days < 0) {
        months--;

        const previousMonthDays = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        ).getDate();

        days += previousMonthDays;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    // Display Age
    yearsElement.textContent = years;
    monthsElement.textContent = months;
    daysElement.textContent = days;

    // Calculate Next Birthday
    const todayDate = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    let nextBirthday = new Date(
        today.getFullYear(),
        month - 1,
        day
    );

    // Handle February 29 birthdays in non-leap years
    if (
        nextBirthday.getMonth() !== month - 1
    ) {
        nextBirthday = new Date(
            today.getFullYear(),
            month,
            0
        );
    }

    if (nextBirthday < todayDate) {
        nextBirthday = new Date(
            today.getFullYear() + 1,
            month - 1,
            day
        );

        if (nextBirthday.getMonth() !== month - 1) {
            nextBirthday = new Date(
                today.getFullYear() + 1,
                month,
                0
            );
        }
    }

    const timeDifference = nextBirthday - todayDate;

    const remainingDays = Math.round(
        timeDifference / (1000 * 60 * 60 * 24)
    );

    birthdayMessage.textContent =
        `Your next birthday is in ${remainingDays} days!`;

    result.hidden = false;

    message.textContent = "Age calculated successfully!";
    message.style.color = "#078673";

});

// Reset Calculator
resetBtn.addEventListener("click", () => {

    birthDate.value = "";

    yearsElement.textContent = "0";
    monthsElement.textContent = "0";
    daysElement.textContent = "0";

    birthdayMessage.textContent = "";
    message.textContent = "";

    result.hidden = true;

});
