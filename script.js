const focusForm = document.querySelector("#focus-form");
const focusInput = document.querySelector("#focus-input");
const focusDisplay = document.querySelector("#focus-display");
const focusText = document.querySelector("#focus-text");
const focusStatus = document.querySelector("#focus-status");
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const emptyState = document.querySelector("#empty-state");
const taskStatus = document.querySelector("#task-status");
const backgroundForm = document.querySelector("#background-form");
const backgroundInput = document.querySelector("#background-url");
const backgroundStatus = document.querySelector("#background-status");

let tasks = [];

focusForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const focus = focusInput.value.trim();
  if (!focus) {
    focusInput.focus();
    return;
  }

  try {
    await chrome.storage.local.set({ focus });
    showFocus(focus);
    focusStatus.textContent = "Focus saved for today.";
  } catch {
    focusStatus.textContent = "Could not save your focus. Please try again.";
  }
});

document.querySelector("#edit-focus").addEventListener("click", () => {
  focusInput.value = focusText.textContent;
  focusForm.hidden = false;
  focusDisplay.hidden = true;
  focusStatus.textContent = "";
  focusInput.focus();
});

taskForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.focus();
    return;
  }

  const updatedTasks = [...tasks, { id: createTaskId(), text, completed: false }];
  try {
    await chrome.storage.local.set({ tasks: updatedTasks });
    tasks = updatedTasks;
    renderTasks();
    taskInput.value = "";
    taskInput.focus();
    taskStatus.textContent = "Task added.";
  } catch {
    taskStatus.textContent = "Could not save this task. Please try again.";
  }
});

taskList.addEventListener("change", async (event) => {
  const checkbox = event.target.closest("[data-task-checkbox]");
  if (!checkbox) return;

  const updatedTasks = tasks.map((task) =>
    task.id === checkbox.dataset.taskCheckbox
      ? { ...task, completed: checkbox.checked }
      : task
  );
  await updateTasks(updatedTasks, "Task updated.");
});

taskList.addEventListener("click", async (event) => {
  const deleteButton = event.target.closest("[data-delete-task]");
  if (!deleteButton) return;

  const updatedTasks = tasks.filter((task) => task.id !== deleteButton.dataset.deleteTask);
  await updateTasks(updatedTasks, "Task deleted.");
});

backgroundForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const value = backgroundInput.value.trim();
  let background = "";

  if (value) {
    try {
      const parsedUrl = new URL(value);
      if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
        throw new Error("Unsupported image URL protocol");
      }
      background = parsedUrl.href;
    } catch {
      backgroundStatus.textContent = "Enter a valid HTTP or HTTPS image URL.";
      backgroundInput.focus();
      return;
    }
  }

  try {
    await chrome.storage.local.set({ background });
    applyBackground(background);
    backgroundStatus.textContent = background ? "Background applied." : "Default background restored.";
  } catch {
    backgroundStatus.textContent = "Could not save this background. Please try again.";
  }
});

function showFocus(focus) {
  focusText.textContent = focus;
  focusForm.hidden = true;
  focusDisplay.hidden = false;
}

function createTaskId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function renderTasks() {
  taskList.replaceChildren();

  for (const task of tasks) {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " is-complete" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.className = "task-checkbox";
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.dataset.taskCheckbox = task.id;
    checkbox.setAttribute("aria-label", `Mark ${task.text} as ${task.completed ? "not completed" : "completed"}`);

    const label = document.createElement("span");
    label.className = "task-label";
    label.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.className = "task-delete";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.deleteTask = task.id;
    deleteButton.setAttribute("aria-label", `Delete ${task.text}`);

    item.append(checkbox, label, deleteButton);
    taskList.append(item);
  }

  emptyState.hidden = tasks.length > 0;
  const remaining = tasks.filter((task) => !task.completed).length;
  taskCount.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;
}

async function updateTasks(updatedTasks, successMessage) {
  try {
    await chrome.storage.local.set({ tasks: updatedTasks });
    tasks = updatedTasks;
    renderTasks();
    taskStatus.textContent = successMessage;
  } catch {
    taskStatus.textContent = "Could not save your task changes. Please try again.";
    renderTasks();
  }
}

function applyBackground(background) {
  if (background) {
    document.body.style.setProperty("--user-background", `url("${background}")`);
    document.body.classList.add("has-custom-background");
    backgroundInput.value = background;
  } else {
    document.body.style.removeProperty("--user-background");
    document.body.classList.remove("has-custom-background");
    backgroundInput.value = "";
  }
}

async function initialize() {
  document.querySelectorAll("input, button").forEach((control) => {
    control.disabled = true;
  });

  try {
    const saved = await chrome.storage.local.get(["focus", "tasks", "background"]);
    if (typeof saved.focus === "string" && saved.focus.trim()) showFocus(saved.focus);
    tasks = Array.isArray(saved.tasks)
      ? saved.tasks.filter((task) =>
          task && typeof task.id === "string" && typeof task.text === "string" && typeof task.completed === "boolean"
        )
      : [];
    renderTasks();

    if (typeof saved.background === "string") {
      try {
        const parsedBackground = saved.background ? new URL(saved.background) : null;
        if (!parsedBackground || ["http:", "https:"].includes(parsedBackground.protocol)) {
          applyBackground(parsedBackground ? parsedBackground.href : "");
        }
      } catch {
        applyBackground("");
      }
    }
  } catch {
    focusStatus.textContent = "Your saved data could not be loaded. Try reloading this tab.";
  } finally {
    document.querySelectorAll("input, button").forEach((control) => {
      control.disabled = false;
    });
  }
}

initialize();