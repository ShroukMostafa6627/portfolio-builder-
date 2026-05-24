const nameInput = document.getElementById("name");
const bioInput = document.getElementById("bio");
const skillsInput = document.getElementById("skills");
const projectsInput = document.getElementById("projects");
const themeInput = document.getElementById("theme");

const previewCard = document.getElementById("portfolioPreview");
const previewName = document.getElementById("previewName");
const previewBio = document.getElementById("previewBio");
const previewSkills = document.getElementById("previewSkills");
const previewProjects = document.getElementById("previewProjects");
const previewPhoto = document.getElementById("previewPhoto");

const saveBtn = document.getElementById("saveBtn");
const exportBtn = document.getElementById("exportBtn");

/* PHOTO */

let uploadedPhoto = "https://via.placeholder.com/160";

const photoUploader = document.createElement("input");
photoUploader.type = "file";
photoUploader.accept = "image/*";
photoUploader.style.marginBottom = "20px";

document.querySelector(".builder-panel").prepend(photoUploader);

photoUploader.addEventListener("change", function () {
  const file = this.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = function (e) {
      uploadedPhoto = e.target.result;
      previewPhoto.src = uploadedPhoto;
    };

    reader.readAsDataURL(file);
  }
});

/* LIVE PREVIEW */

function updatePreview() {
  previewName.textContent = nameInput.value || "Your Name";

  previewBio.textContent =
    bioInput.value || "Your bio will appear here.";

  previewPhoto.src = uploadedPhoto;

  previewSkills.innerHTML = "";

  const skills = skillsInput.value
    .split(",")
    .map(skill => skill.trim())
    .filter(Boolean);

  skills.forEach(skill => {
    const badge = document.createElement("span");

    badge.className = "skill-badge";
    badge.textContent = skill;

    previewSkills.appendChild(badge);
  });

  previewProjects.innerHTML = "";

  const projects = projectsInput.value
    .split("\n")
    .map(project => project.trim())
    .filter(Boolean);

  projects.forEach(project => {
    const li = document.createElement("li");

    li.textContent = project;

    previewProjects.appendChild(li);
  });

  previewCard.className = `portfolio-card ${themeInput.value}`;
}

/* SAVE */

function savePortfolio() {
  const portfolioData = {
    name: nameInput.value,
    bio: bioInput.value,
    skills: skillsInput.value,
    projects: projectsInput.value,
    theme: themeInput.value,
    photo: uploadedPhoto
  };

  localStorage.setItem(
    "portfolioData",
    JSON.stringify(portfolioData)
  );

  alert("Portfolio saved successfully!");
}

/* LOAD */

function loadPortfolio() {
  const savedData = JSON.parse(
    localStorage.getItem("portfolioData")
  );

  if (!savedData) return;

  nameInput.value = savedData.name || "";
  bioInput.value = savedData.bio || "";
  skillsInput.value = savedData.skills || "";
  projectsInput.value = savedData.projects || "";
  themeInput.value = savedData.theme || "dark";

  uploadedPhoto =
    savedData.photo || "https://via.placeholder.com/160";

  previewPhoto.src = uploadedPhoto;

  updatePreview();
}

/* EXPORT */

function exportPortfolio() {
  const theme = themeInput.value;

  let background = "#111827";

  if (theme === "light") {
    background = "#ffffff";
  }

  if (theme === "colorful") {
    background =
      "linear-gradient(135deg,#f43f5e,#8b5cf6,#06b6d4)";
  }

  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>${previewName.textContent} Portfolio</title>

<style>

*{
margin:0;
padding:0;
box-sizing:border-box;
}

body{
font-family:Arial,sans-serif;
background:#0f172a;
padding:50px 20px;
display:flex;
justify-content:center;
align-items:center;
min-height:100vh;
}

.portfolio{
width:100%;
max-width:800px;
background:${background};
color:white;
padding:50px;
border-radius:30px;
box-shadow:0 20px 50px rgba(0,0,0,0.4);
text-align:center;
}

img{
width:180px;
height:180px;
border-radius:50%;
object-fit:cover;
margin-bottom:25px;
border:5px solid rgba(255,255,255,0.3);
}

h1{
font-size:42px;
margin-bottom:15px;
}

.bio{
font-size:18px;
margin-bottom:30px;
line-height:1.7;
}

.section-title{
margin-top:35px;
margin-bottom:20px;
font-size:28px;
}

.skills{
display:flex;
justify-content:center;
flex-wrap:wrap;
gap:12px;
}

.skill{
background:rgba(255,255,255,0.15);
padding:10px 18px;
border-radius:999px;
font-weight:bold;
}

.projects{
margin-top:20px;
text-align:left;
}

.projects li{
margin:10px 0;
padding:15px;
border-radius:14px;
background:rgba(255,255,255,0.1);
list-style:none;
}

</style>
</head>

<body>

<div class="portfolio">

<img src="${uploadedPhoto}">

<h1>${previewName.textContent}</h1>

<p class="bio">${previewBio.textContent}</p>

<h2 class="section-title">Skills</h2>

<div class="skills">
${previewSkills.innerHTML}
</div>

<h2 class="section-title">Projects</h2>

<ul class="projects">
${previewProjects.innerHTML}
</ul>

</div>

</body>
</html>
`;

  const blob = new Blob([htmlContent], {
    type: "text/html"
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "my-portfolio.html";

  link.click();

  URL.revokeObjectURL(url);
}

/* EVENTS */

[
  nameInput,
  bioInput,
  skillsInput,
  projectsInput,
  themeInput
].forEach(input => {
  input.addEventListener("input", updatePreview);

  input.addEventListener("change", updatePreview);
});

saveBtn.addEventListener("click", savePortfolio);

exportBtn.addEventListener("click", exportPortfolio);

loadPortfolio();

updatePreview();