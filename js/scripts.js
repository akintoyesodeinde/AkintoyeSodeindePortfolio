document.getElementById("year").textContent = new Date().getFullYear();
const GITHUB_PROFILE = "https://github.com/akintoyesodeinde";
document.getElementById("gh-profile").href = GITHUB_PROFILE;

// === Your 3 real projects (live URLs provided by user) ===
const projects = [
  {
    title: "Library Management Solution javafx",
    desc: "A desktop library management solution built using JavaFX. Features: book CRUD, borrower management, and reporting.",
    repoUrl: "https://github.com/akintoyesodeinde/library-management-solution-javafx",
    liveUrl: "https://LibraryManagementSolution.netlify.app",
    thumb: "img/LibraryManagementSolutionjavafx.png"
  },
  {
    title: "Library Management Application",
    desc: "A web-based library management application with REST APIs and a React frontend. Handles loans, returns, and search.",
    repoUrl: "https://github.com/akintoyesodeinde/LibraryManagementApp",
    liveUrl: "https://LibraryManagementApp.netlify.app",
    thumb: "img/LibraryManagementApp.png"
  },
  {
    title: "ToDoList Application",
    desc: "A responsive ToDoList application demonstrating CRUD operations, authentication flows, and frontend best practices.",
    repoUrl: "https://github.com/akintoyesodeinde/todo-app",
    liveUrl: "https://AkintoyeTodoApp.netlify.app",
    thumb: "img/TodoListApp.png"
  },
  {
    title: "E-SmartWallet Application",
    desc: "A E-SmartWallet Application",
    repoUrl: "https://github.com/akintoyesodeinde/E-SmartWallet",
    liveUrl: "https://AkintoyeSmartWallet.netlify.app",
    thumb: "img/SmartWallet.png"
  }
];

// ==== Populate project cards ====
const grid = document.getElementById("projects-grid");
projects.forEach((p, i) => {
  const card = document.createElement("div");
  card.className = "card reveal";
  card.innerHTML = `
    <img src="${p.thumb}" alt="${p.title}">
    <div class="card-body">
      <h4 class="card-title">${p.title}</h4>
      <p class="card-desc">${p.desc.substring(0,100)}...</p>
      <div class="card-buttons">
        <a href="${p.liveUrl}" target="_blank" class="btn" rel="noopener">Live Demo</a>
        <a href="${p.repoUrl}" target="_blank" class="btn-outline" rel="noopener">GitHub</a>
      </div>
    </div>`;
  // open modal when clicking card but not the buttons
  card.addEventListener("click", e=>{
    if(e.target && (e.target.tagName === "A" || e.target.closest("a"))) return;
    openModal(i);
  });
  grid.appendChild(card);
});

// ==== Modal logic ====
const modal = document.getElementById("caseModal");
const modalTitle = document.getElementById("modal-title");
const modalImg = document.getElementById("modal-img");
const modalDesc = document.getElementById("modal-desc");
const modalLive = document.getElementById("modal-live");
const modalRepo = document.getElementById("modal-repo");
const closeBtn = document.querySelector(".close-btn");

function openModal(i){
  const p = projects[i];
  modalTitle.textContent = p.title;
  modalImg.src = p.thumb;
  modalDesc.textContent = p.desc;
  modalLive.href = p.liveUrl;
  modalRepo.href = p.repoUrl;
  modal.style.display="flex";
  modal.setAttribute('aria-hidden','false');
}
closeBtn.addEventListener('click', ()=> { modal.style.display="none"; modal.setAttribute('aria-hidden','true'); });
window.addEventListener('click', e=>{ if(e.target===modal){ modal.style.display="none"; modal.setAttribute('aria-hidden','true'); } });

// ==== Scroll reveal ====
const reveals = () => document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("active");
      observer.unobserve(entry.target);
    }
  });
},{threshold:0.12});
document.addEventListener('DOMContentLoaded', ()=>{
  reveals().forEach(r=>observer.observe(r));
});










