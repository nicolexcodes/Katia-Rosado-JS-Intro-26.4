
// Create the footer and display the current year
const body = document.querySelector("body");
const newFooter = document.createElement("footer");
body.appendChild(newFooter);

const today = new Date();
const thisYear = today.getFullYear();

const footer = document.querySelector("footer");
const copyright = document.createElement("p");

copyright.innerHTML = `© Katia Rosado ${thisYear}`;
footer.appendChild(copyright);

// Display skills using a JavaScript array
const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "Flexbox",
  "DOM Manipulation",
  "API Integration",
  "Git",
  "GitHub",
  "Visual Studio Code",
  "Debugging",
  "Problem-Solving"
];

const skillsSection = document.getElementById("Skills");
const skillsList = skillsSection.querySelector("ul");

for (let i = 0; i < skills.length; i++) {
  const skill = document.createElement("li");
  skill.innerText = skills[i];
  skillsList.appendChild(skill);
}

// Handle message form submissions
const messageForm = document.querySelector('form[name="leave_message"]');

messageForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const usersName = event.target.usersName.value;
  const usersEmail = event.target.usersEmail.value;
  const usersMessage = event.target.usersMessage.value;

  const messageSection = document.getElementById("messages");
  const messageList = messageSection.querySelector("ul");

  const newMessage = document.createElement("li");
  newMessage.innerHTML = '<a></a><span></span>';

  // Create a clickable email link for the message author
  const nameLink = newMessage.querySelector("a");
  nameLink.href = `mailto:${usersEmail}`;
  nameLink.textContent = usersName;

  const messageText = newMessage.querySelector("span");
  messageText.textContent = `: ${usersMessage}`;

  // Create a button to remove the message
  const removeButton = document.createElement("button");
  removeButton.innerText = "Remove";
  removeButton.type = "button";

  removeButton.addEventListener("click", function() {
    const entry = removeButton.parentNode;
    entry.remove();
  });

  newMessage.appendChild(removeButton);
  messageList.appendChild(newMessage);

  messageForm.reset();
});

// Fetch and display repositories from the GitHub API
fetch("https://api.github.com/users/nicolexcodes/repos")
  .then(function(response) {
    if (!response.ok) {
      throw new Error("Unable to fetch repositories");
    }
    return response.json();
  })
  .then(function(data) {
    const repositories = data;

    const projectSection = document.getElementById("Projects");
    const projectList = projectSection.querySelector("ul");

    for (let i = 0; i < repositories.length; i++) {
      const project = document.createElement("li");
      project.innerText = repositories[i].name;
      projectList.appendChild(project);
    }
  })
  .catch(function(error) {
    console.error(error);

    const projectSection = document.getElementById("Projects");
    const projectList = projectSection.querySelector("ul");
    const errorMessage = document.createElement("li");

    errorMessage.innerText = "Unable to load projects. Please try again later.";
    projectList.appendChild(errorMessage);
  });