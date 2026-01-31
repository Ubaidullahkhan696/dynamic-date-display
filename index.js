const month = document.querySelector(".month-content");
const day = document.querySelector(".day-content");
const date = document.querySelector(".date-content");
const year = document.querySelector(".year-content");

const dateObj = new Date();

window.addEventListener("DOMContentLoaded", () => {
  month.textContent = dateObj.toLocaleDateString("en-us", { month: "long" });
  day.textContent = dateObj.toLocaleDateString("en-us", { weekday: "long" });
  date.textContent = dateObj.getDate();
  year.textContent = dateObj.getFullYear();
});
