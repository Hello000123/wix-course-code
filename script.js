const courses = {
  "Python Beginner Course": {
    price: "HKD 1200",
    centers: {
      "Lai Chi Kok": {
        "15 July 2026": ["10:00 AM - 12:00 PM", "2:00 PM - 4:00 PM"],
        "16 July 2026": ["11:00 AM - 1:00 PM"]
      },
      "Tseung Kwan O": {
        "17 July 2026": ["10:00 AM - 12:00 PM"],
        "18 July 2026": ["2:00 PM - 4:00 PM"]
      },
      "Causeway Bay": {
        "19 July 2026": ["11:00 AM - 1:00 PM"]
      }
    }
  },

  "Web Development Course": {
    price: "HKD 1500",
    centers: {
      "Lai Chi Kok": {
        "20 July 2026": ["10:00 AM - 12:00 PM", "3:00 PM - 5:00 PM"]
      },
      "Tseung Kwan O": {
        "21 July 2026": ["2:00 PM - 4:00 PM"]
      },
      "Causeway Bay": {
        "22 July 2026": ["10:00 AM - 12:00 PM"]
      }
    }
  },

  "AI and Robotics Course": {
    price: "HKD 1800",
    centers: {
      "Lai Chi Kok": {
        "25 July 2026": ["11:00 AM - 1:00 PM"]
      },
      "Tseung Kwan O": {
        "26 July 2026": ["10:00 AM - 12:00 PM"]
      },
      "Causeway Bay": {
        "27 July 2026": ["4:00 PM - 6:00 PM"]
      }
    }
  }
};

const studentNameInput = document.getElementById("studentName");
const phoneNumberInput = document.getElementById("phoneNumber");

const courseSelect = document.getElementById("courseSelect");
const centerSelect = document.getElementById("centerSelect");
const dateSelect = document.getElementById("dateSelect");
const timeSelect = document.getElementById("timeSelect");

const priceDisplay = document.getElementById("priceDisplay");
const confirmBtn = document.getElementById("confirmBtn");
const confirmationScreen = document.getElementById("confirmationScreen");

const confirmStudentName = document.getElementById("confirmStudentName");
const confirmPhoneNumber = document.getElementById("confirmPhoneNumber");
const confirmCourse = document.getElementById("confirmCourse");
const confirmCenter = document.getElementById("confirmCenter");
const confirmDate = document.getElementById("confirmDate");
const confirmTime = document.getElementById("confirmTime");
const confirmPrice = document.getElementById("confirmPrice");

const finalConfirmBtn = document.getElementById("finalConfirmBtn");

// Add course names into the course dropdown
for (let courseName in courses) {
  const option = document.createElement("option");
  option.value = courseName;
  option.textContent = courseName;
  courseSelect.appendChild(option);
}

// Student name: only allow English letters and spaces
studentNameInput.addEventListener("input", function () {
  studentNameInput.value = studentNameInput.value.replace(/[^A-Za-z ]/g, "");
  checkFormComplete();
});

// Phone number: only allow numbers, maximum 8 digits
phoneNumberInput.addEventListener("input", function () {
  phoneNumberInput.value = phoneNumberInput.value.replace(/[^0-9]/g, "");
  phoneNumberInput.value = phoneNumberInput.value.slice(0, 8);
  checkFormComplete();
});

// Course selected
courseSelect.addEventListener("change", function () {
  const selectedCourse = courseSelect.value;

  resetDropdown(centerSelect, "-- Select a Center --");
  resetDropdown(dateSelect, "-- Select a Date --");
  resetDropdown(timeSelect, "-- Select a Time --");

  centerSelect.disabled = true;
  dateSelect.disabled = true;
  timeSelect.disabled = true;

  priceDisplay.textContent = "Please complete the selection";
  confirmationScreen.hidden = true;

  if (selectedCourse === "") {
    checkFormComplete();
    return;
  }

  centerSelect.disabled = false;

  const centers = Object.keys(courses[selectedCourse].centers);

  centers.forEach(function (center) {
    const option = document.createElement("option");
    option.value = center;
    option.textContent = center;
    centerSelect.appendChild(option);
  });

  checkFormComplete();
});

// Center selected
centerSelect.addEventListener("change", function () {
  const selectedCourse = courseSelect.value;
  const selectedCenter = centerSelect.value;

  resetDropdown(dateSelect, "-- Select a Date --");
  resetDropdown(timeSelect, "-- Select a Time --");

  dateSelect.disabled = true;
  timeSelect.disabled = true;

  priceDisplay.textContent = "Please complete the selection";
  confirmationScreen.hidden = true;

  if (selectedCenter === "") {
    checkFormComplete();
    return;
  }

  dateSelect.disabled = false;

  const dates = Object.keys(courses[selectedCourse].centers[selectedCenter]);

  dates.forEach(function (date) {
    const option = document.createElement("option");
    option.value = date;
    option.textContent = date;
    dateSelect.appendChild(option);
  });

  checkFormComplete();
});

// Date selected
dateSelect.addEventListener("change", function () {
  const selectedCourse = courseSelect.value;
  const selectedCenter = centerSelect.value;
  const selectedDate = dateSelect.value;

  resetDropdown(timeSelect, "-- Select a Time --");

  timeSelect.disabled = true;
  priceDisplay.textContent = "Please complete the selection";
  confirmationScreen.hidden = true;

  if (selectedDate === "") {
    checkFormComplete();
    return;
  }

  timeSelect.disabled = false;

  const times = courses[selectedCourse].centers[selectedCenter][selectedDate];

  times.forEach(function (time) {
    const option = document.createElement("option");
    option.value = time;
    option.textContent = time;
    timeSelect.appendChild(option);
  });

  checkFormComplete();
});

// Time selected
timeSelect.addEventListener("change", function () {
  const selectedCourse = courseSelect.value;

  if (timeSelect.value !== "") {
    priceDisplay.textContent = courses[selectedCourse].price;
  } else {
    priceDisplay.textContent = "Please complete the selection";
  }

  confirmationScreen.hidden = true;
  checkFormComplete();
});

// Show confirmation screen
confirmBtn.addEventListener("click", function () {
  const selectedCourse = courseSelect.value;

  confirmStudentName.textContent = studentNameInput.value.trim();
  confirmPhoneNumber.textContent = phoneNumberInput.value.trim();
  confirmCourse.textContent = courseSelect.value;
  confirmCenter.textContent = centerSelect.value;
  confirmDate.textContent = dateSelect.value;
  confirmTime.textContent = timeSelect.value;
  confirmPrice.textContent = courses[selectedCourse].price;

  confirmationScreen.hidden = false;
});

// Final confirmation
finalConfirmBtn.addEventListener("click", function () {
  alert("Your course booking has been confirmed!");
});

// Reset dropdown
function resetDropdown(dropdown, defaultText) {
  dropdown.innerHTML = "";

  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = defaultText;

  dropdown.appendChild(defaultOption);
}

// Check whether all fields are completed correctly
function checkFormComplete() {
  const studentName = studentNameInput.value.trim();
  const phoneNumber = phoneNumberInput.value.trim();
  const course = courseSelect.value;
  const center = centerSelect.value;
  const date = dateSelect.value;
  const time = timeSelect.value;

  const isStudentNameValid = /^[A-Za-z ]+$/.test(studentName);
  const isPhoneNumberValid = /^[0-9]{8}$/.test(phoneNumber);

  if (
    isStudentNameValid &&
    isPhoneNumberValid &&
    course !== "" &&
    center !== "" &&
    date !== "" &&
    time !== ""
  ) {
    confirmBtn.disabled = false;
  } else {
    confirmBtn.disabled = true;
  }

  confirmationScreen.hidden = true;
}