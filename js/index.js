
const body = document.querySelector("body");
const newFooter = document.createElement("footer");
body.appendChild(newFooter);

const today = new Date();
const thisYear = today.getFullYear();

const footer = document.querySelector("footer");
const copyright = document.createElement("p");

copyright.innerHTML = `© Katia Rosado ${thisYear}`;
footer.appendChild(copyright);

const skills = ["JavaScript", "HTML", "CSS", "Git", "GitHub", "Visual Studio Code"];

const skillsSection = document.getElementById("Skills");
const skillsList = skillsSection.querySelector("ul");

for (let i = 0; i < skills.length; i++) {
  const skill = document.createElement("li");
  skill.innerText = skills[i];
  skillsList.appendChild(skill);
}


const messageForm = document.querySelector('form[name="leave_message"]');

messageForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const usersName = event.target.usersName.value;
  const usersEmail = event.target.usersEmail.value;
  const usersMessage = event.target.usersMessage.value;

  console.log(usersName, usersEmail, usersMessage);

  const messageSection = document.getElementById("messages");
  const messageList = messageSection.querySelector("ul");

  const newMessage = document.createElement("li");
  newMessage.innerHTML = '<a></a><span></span>';

  const nameLink = newMessage.querySelector("a");
  nameLink.href = `mailto:${usersEmail}`;
  nameLink.textContent = usersName;

  const messageText = newMessage.querySelector("span");
  messageText.textContent = `: ${usersMessage}`;

  const removeButton = document.createElement("button");
  removeButton.innerText = "remove";
  removeButton.type = "button";

  removeButton.addEventListener("click", function() {
    const entry = removeButton.parentNode;
    entry.remove();
  });

  newMessage.appendChild(removeButton);
  messageList.appendChild(newMessage);

  messageForm.reset();
});

fetch("https://api.github.com/users/nicolexcodes/repos")
  .then(function(response) {
    if (!response.ok) {
      throw new Error("Unable to fetch repositories");
    }
    return response.json();
  })
  .then(function(data) {
    const repositories = data;
    console.log(repositories);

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