/* Parts 2, 3, 6: Variables, arrays, loops, events, DOM updates and validation (Lab 7). */
const menuButton = document.getElementById("menuButton");
const nav = document.getElementById("site-nav");
const themeButton = document.getElementById("themeButton");
const gallery = document.getElementById("projectGallery");
const form = document.getElementById("contactForm");
const feedback = document.getElementById("feedback");
let darkMode = false;

/* Part 6G: Three project objects used to generate the gallery. */
const projects = [
  {
    title: "Web Page Design Class",
    description: "A webpage using HTML, CSS, forms, tables, and JavaScript interactions.",
    image: "images/project1.jpg",
    alt: "Screenshot of the Web Page Design Class website"
  },
  {
    title: "PantherShield Cybersecurity Proposal",
    description: "A university cybersecurity proposal focused on improving digital safety.",
    image: "images/project2.jpg",
    alt: "Screenshot of the PantherShield cybersecurity proposal"
  },
  {
    title: "VPN Setup Manual",
    description: "A technical guide that explains VPN concepts and setup in simple language.",
    image: "images/project3.jpg",
    alt: "Screenshot of the VPN setup manual"
  }
];

/* Parts 6G–6H: JSON conversion, a loop, and DOM-created project cards. */
function renderProjects(items) {
  items.forEach(function(project) {
    const card = document.createElement("article");
    card.className = "card";

    const image = document.createElement("img");
    image.src = project.image;
    image.alt = project.alt;
    image.width = 960;
    image.height = 600;
    image.loading = "lazy";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(description);
    gallery.appendChild(card);
  });
}

const projectJSON = JSON.stringify(projects);
const restoredProjects = JSON.parse(projectJSON);
renderProjects(restoredProjects);

/* Parts 2–4: Mobile navigation works with a real button. */
menuButton.addEventListener("click", function() {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
  menuButton.textContent = isOpen ? "Close Menu" : "Menu";
});

nav.querySelectorAll("a").forEach(function(link) {
  link.addEventListener("click", function() {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "Menu";
  });
});

/* Part 6E: Light/dark mode interaction. */
themeButton.addEventListener("click", function() {
  darkMode = !darkMode;
  document.body.classList.toggle("dark-mode");
  themeButton.textContent = darkMode ? "Light Mode" : "Dark Mode";
  themeButton.setAttribute("aria-pressed", darkMode ? "true" : "false");
});

/* Parts 5 and 6F: On-page form validation and feedback; nothing is sent. */
function showFeedback(text, type) {
  feedback.textContent = text;
  feedback.className = type;
}

form.addEventListener("invalid", function() {
  showFeedback("Please complete the required fields and correct any invalid entries.", "error");
}, true);

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();
  const topic = document.getElementById("topic").value;

  if (!form.checkValidity() || name.length < 3 || message.length < 10) {
    showFeedback("Please enter a valid name and message, and complete all required fields.", "error");
    form.reportValidity();
    return;
  }

  showFeedback("Thank you, " + name + ". Your message about " + topic + " is ready. No information was sent or saved.", "success");
});

form.addEventListener("reset", function() {
  showFeedback("", "");
});
