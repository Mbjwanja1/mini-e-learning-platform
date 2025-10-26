// Sample course data
const courses = [
  {
    id: 1,
    title: "HTML & CSS Basics",
    description: "Learn how to structure and style web pages.",
    lessons: ["Introduction to HTML", "Styling with CSS", "Responsive Design"]
  },
  {
    id: 2,
    title: "JavaScript for Beginners",
    description: "Understand the basics of programming with JavaScript.",
    lessons: ["Variables & Data Types", "Functions", "DOM Manipulation"]
  },
  {
    id: 3,
    title: "Intro to Python",
    description: "Start coding with one of the most popular programming languages.",
    lessons: ["Syntax & Variables", "Control Structures", "Functions & Loops"]
  }
];

const courseList = document.getElementById("course-list");
const courseDetails = document.getElementById("course-details");
const coursesContainer = document.getElementById("courses-container");
const courseContent = document.getElementById("course-content");
const backBtn = document.getElementById("back-btn");

// Load course cards
courses.forEach(course => {
  const card = document.createElement("div");
  card.classList.add("course-card");
  card.innerHTML = `
    <h3>${course.title}</h3>
    <p>${course.description}</p>
    <button class="btn" onclick="viewCourse(${course.id})">View Details</button>
  `;
  coursesContainer.appendChild(card);
});

function viewCourse(id) {
  const course = courses.find(c => c.id === id);
  if (!course) return;

  courseList.classList.add("hidden");
  courseDetails.classList.remove("hidden");

  const lessonsHTML = course.lessons.map(l => `<li>${l}</li>`).join("");
  const completed = localStorage.getItem(`course_${id}_completed`) === "true";

  courseContent.innerHTML = `
    <h2>${course.title}</h2>
    <p>${course.description}</p>
    <h3>Lessons:</h3>
    <ul>${lessonsHTML}</ul>
    <button class="btn" onclick="markCompleted(${id})">
      ${completed ? "✅ Completed" : "Mark as Completed"}
    </button>
  `;
}

function markCompleted(id) {
  localStorage.setItem(`course_${id}_completed`, "true");
  alert("🎉 Course marked as completed!");
  viewCourse(id); // Refresh page state
}

backBtn.addEventListener("click", () => {
  courseDetails.classList.add("hidden");
  courseList.classList.remove("hidden");
});
