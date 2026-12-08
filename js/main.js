"use strict";

const header = document.querySelector(".site-header");
const menuButton = document.querySelector("#menu");
const navigation = document.querySelector("#navigation");
const topButton = document.querySelector("#back-top");
const themeButton = document.querySelector("#theme");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const desktopMenu = window.matchMedia("(min-width: 768px)");

const setMenuExpanded = (expanded) => {
  menuButton.setAttribute("aria-expanded", String(expanded));
};

const closeMenu = () => {
  navigation.classList.remove("active");
  setMenuExpanded(false);
};

menuButton.addEventListener("click", () => {
  setMenuExpanded(navigation.classList.toggle("active"));
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    closeMenu();
    if (!desktopMenu.matches) {
      const section = document.querySelector(link.hash);
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("active")) {
    closeMenu();
    menuButton.focus();
  }
});

desktopMenu.addEventListener("change", closeMenu);

const renderScroll = () => {
  header.classList.toggle("scrolled", window.scrollY >= 60);
  topButton.hidden = window.scrollY < 300;
};
window.addEventListener("scroll", renderScroll, { passive: true });
window.addEventListener("pageshow", renderScroll);
renderScroll();

topButton.addEventListener("click", () => {
  document.querySelector(".logo").focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
});

const themeKey = "codenote-theme";
let theme;
try {
  theme = localStorage.getItem(themeKey);
} catch {
  // Browsers can block access to storage.
}

const renderTheme = () => {
  const dark = theme ? theme === "dark" : systemTheme.matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.textContent = dark ? "☀" : "☾";
};

themeButton.addEventListener("click", () => {
  theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(themeKey, theme);
  } catch {
    // The selected theme still applies for this page view.
  }
  renderTheme();
});
systemTheme.addEventListener("change", renderTheme);
renderTheme();

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (isIntersecting) {
        target.classList.add("revealed");
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll("main section .eyebrow").forEach((heading) => {
    observer.observe(heading.parentElement);
  });
}

const configuredUser = document.querySelector("#projects").dataset.githubUser.trim();
const githubUser = configuredUser || "octocat";
const projectStatus = document.querySelector("#project-status");
const projectGrid = document.querySelector("#project-grid");
const retryButton = document.querySelector("#retry");
const githubLink = document.querySelector("#github-link");
const projectState = { status: "loading", repositories: [] };
githubLink.href = `https://github.com/${encodeURIComponent(githubUser)}`;

if (!configuredUser) {
  document.querySelector("#projects h2 + p").textContent =
    "GitHub 예시 계정 octocat의 공개 저장소입니다. 계정을 설정하면 내 프로젝트가 표시됩니다.";
}

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

const repositoryCard = ({ owner, name, description, language, stargazers_count }) => {
  const repoUrl = `https://github.com/${encodeURIComponent(owner.login)}/${encodeURIComponent(name)}`;
  return `
    <article class="project-card">
      <h3><a href="${repoUrl}">${escapeHtml(name)}</a></h3>
      <p>${escapeHtml(description || "저장소 설명이 없습니다.")}</p>
      <small>${escapeHtml(language || "언어 미지정")} · 별 ${escapeHtml(stargazers_count)}</small>
    </article>`;
};

const renderProjects = () => {
  const { status, repositories } = projectState;
  const messages = {
    loading: "프로젝트를 불러오는 중…",
    success: `프로젝트 ${repositories.length}개`,
    empty: "표시할 프로젝트가 없습니다.",
    error: "프로젝트를 불러올 수 없습니다."
  };
  projectStatus.textContent = messages[status];
  retryButton.hidden = status !== "error";
  projectGrid.setAttribute("aria-busy", String(status === "loading"));
  projectGrid.innerHTML = status === "success" ? repositories.map(repositoryCard).join("") : "";
};

const loadProjects = async () => {
  projectState.status = "loading";
  projectState.repositories = [];
  renderProjects();

  try {
    const endpoint = `https://api.github.com/users/${encodeURIComponent(githubUser)}/repos?sort=updated&direction=desc&per_page=12`;
    const response = await fetch(endpoint, {
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(10000)
    });
    if (!response.ok) {
      throw new Error(`GitHub API: ${response.status}`);
    }
    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Expected an array of repositories");
    }
    projectState.repositories = repositories;
    projectState.status = repositories.length ? "success" : "empty";
    renderProjects();
  } catch {
    projectState.status = "error";
    renderProjects();
  }
};

retryButton.addEventListener("click", () => {
  projectStatus.tabIndex = -1;
  projectStatus.focus({ preventScroll: true });
  loadProjects();
});
loadProjects();

const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const fields = [...form.querySelectorAll("input, textarea")];
const fieldErrors = new Map();

const validateField = (field) => {
  const value = field.value.trim();
  const requiredMessages = {
    name: "이름을 입력해 주세요.",
    email: "이메일을 입력해 주세요.",
    message: "메시지를 입력해 주세요."
  };
  let error = "";
  if (!value) {
    error = requiredMessages[field.name];
  } else if (field.type === "email" && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || field.validity.typeMismatch)) {
    error = "이메일 주소를 확인해 주세요. 예시 user@example.com";
  }
  fieldErrors.set(field, error);
};

const renderField = (field) => {
  const error = fieldErrors.get(field);
  field.setAttribute("aria-invalid", String(Boolean(error)));
  document.querySelector(`#${field.id}-error`).textContent = error;
};

fields.forEach((field) => {
  field.addEventListener("input", () => {
    formStatus.textContent = "";
    validateField(field);
    renderField(field);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  fields.forEach((field) => {
    validateField(field);
    renderField(field);
  });

  const firstInvalid = fields.find((field) => fieldErrors.get(field));
  if (firstInvalid) {
    formStatus.textContent = "";
    firstInvalid.focus();
    return;
  }

  form.reset();
  fieldErrors.clear();
  formStatus.textContent = "입력 내용을 확인했어요. 폼 검증을 통과했습니다.";
});

document.querySelector("#year").textContent = new Date().getFullYear();
