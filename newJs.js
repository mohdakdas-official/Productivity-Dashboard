const STORAGE_KEYS = {
  theme: "productivity-theme",
  tasks: "productivity-tasks",
  planner: "productivity-planner",
  goals: "productivity-goals",
  username: "productivity-username",
};

const getData = (key, fallback = []) => {
  try {
    const data = localStorage.getItem(key);

    return data ? JSON.parse(data) : fallback;
  } catch (error) {
    return fallback;
  }
};

const saveData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

const profileNameDialog = document.querySelector("#profile-name-dialog");
const profileNameForm = document.querySelector("#profile-name-form");
const profileNameInput = document.querySelector("#profile-name-input");
const profileNameButton = document.querySelector("#profile-name-btn");
const greetedUser = document.querySelector(".greeted-user");

const savedUsername = getData(STORAGE_KEYS.username, "");

if (savedUsername) {
  greetedUser.textContent = savedUsername;
} else {
  profileNameDialog.showModal();
}

profileNameForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const username = profileNameInput.value.trim();

  if (!username) return;

  saveData(STORAGE_KEYS.username, username);

  greetedUser.textContent = username;

  profileNameDialog.close();

  profileNameForm.reset();
});

profileNameButton.addEventListener("click", () => {
  const currentUsername = getData(STORAGE_KEYS.username, "");

  profileNameInput.value = currentUsername;

  profileNameDialog.showModal();
});

const greetingElement = document.querySelector(".greetings");

const updateGreeting = () => {
  const hour = new Date().getHours();

  let greeting;

  if (hour >= 5 && hour < 12) {
    greeting = "Good Morning";
  } else if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon";
  } else if (hour >= 17 && hour < 21) {
    greeting = "Good Evening";
  } else {
    greeting = "Good Night";
  }

  greetingElement.firstChild.textContent = `${greeting}, `;
};

updateGreeting();
setInterval(updateGreeting, 60000);

const themeToggleButton = document.querySelector("#theme-toggle-btn");
const themeToggleIcon = themeToggleButton.querySelector("i");

const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);

  saveData(STORAGE_KEYS.theme, theme);

  themeToggleIcon.className =
    theme === "dark" ? "ri ri-sun-line" : "ri ri-moon-line";
};

const savedTheme = getData(STORAGE_KEYS.theme, "dark");

applyTheme(savedTheme);

themeToggleButton.addEventListener("click", () => {
  const currentTheme =
    document.documentElement.getAttribute("data-theme") || "dark";

  const newTheme = currentTheme === "dark" ? "light" : "dark";

  applyTheme(newTheme);
});

const generateId = () => {
  return Date.now() + Math.random();
};

const createElement = (tag, className, text) => {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
};

const dashboard = document.querySelector(".dashboard-content-container");

const todoPage = document.querySelector(".todo-page");
const plannerPage = document.querySelector(".planner-page");
const motivationPage = document.querySelector(".motivation-page");
const pomodoroPage = document.querySelector(".pomodoro-page");
const goalsPage = document.querySelector(".goals-page");

const featurePages = [
  todoPage,
  plannerPage,
  motivationPage,
  pomodoroPage,
  goalsPage,
];

let activePage = "dashboard";

const hideAllPages = () => {
  dashboard.style.display = "none";

  featurePages.forEach((page) => {
    if (page) {
      page.style.display = "none";
    }
  });
};

const openPage = (page, pageName) => {
  if (!page || activePage === pageName) return;

  hideAllPages();

  page.style.display = "block";

  activePage = pageName;

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

const showDashboard = () => {
  hideAllPages();

  dashboard.style.display = "block";

  activePage = "dashboard";

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

const todoCard = document.querySelector(".to-do-feature-card");

const plannerCard = document.querySelector(".daily-planner-feature-card");

const motivationCard = document.querySelector(".motivation-quote-feature-card");

const pomodoroCard = document.querySelector(".pomodoro-feature-card");

const goalsCard = document.querySelector(".daily-goals-feature-card");

if (todoCard) {
  todoCard.addEventListener("click", (event) => {
    if (event.target.closest("input, label")) return;

    openPage(todoPage, "todo");
  });
}

if (plannerCard) {
  plannerCard.addEventListener("click", (event) => {
    if (event.target.closest("button")) {
      openPage(plannerPage, "planner");
      return;
    }

    openPage(plannerPage, "planner");
  });
}

if (motivationCard) {
  motivationCard.addEventListener("click", (event) => {
    if (event.target.closest("button")) return;

    openPage(motivationPage, "motivation");
  });
}

if (pomodoroCard) {
  pomodoroCard.addEventListener("click", (event) => {
    if (event.target.closest(".pomodoro-controls")) return;

    openPage(pomodoroPage, "pomodoro");
  });
}

if (goalsCard) {
  goalsCard.addEventListener("click", () => {
    openPage(goalsPage, "goals");
  });
}

const backButtons = document.querySelectorAll(
  ".todo-back-btn, " +
    ".planner-back-btn, " +
    ".motivation-back-btn, " +
    ".pomodoro-back-btn, " +
    ".goals-back-btn",
);

backButtons.forEach((button) => {
  button.addEventListener("click", showDashboard);
});

showDashboard();

const todoInput = document.querySelector(".todo-add-input input");
const todoAddButton = document.querySelector(".todo-add-btn");
const todoTaskList = document.querySelector(".todo-task-list");

const todoFilterButtons = document.querySelectorAll(".todo-filters button");

let currentTodoFilter = "all";
let currentTodoSort = "newest";

const todoStatValues = document.querySelectorAll(".todo-stat-card h2");
const todoOverviewValues = document.querySelectorAll(
  ".todo-overview-item strong",
);

const todoProgressHeading = document.querySelector(".todo-progress-inner h2");

const todoProgressCircle = document.querySelector(".todo-progress-circle");

const todoProgressCaption = document.querySelector(".todo-progress-caption");

const todoRemainingText = document.querySelector(".todo-list-heading span");
const todoDashboardHighlights = document.querySelector(
  ".to-do-feature-card .feature-items-highlight",
);

let tasks = getData(STORAGE_KEYS.tasks, []);

if (!Array.isArray(tasks)) {
  tasks = [];
}

tasks = tasks.map((task) => ({
  id: task.id || generateId(),
  text: task.text || task.title || "",
  completed: Boolean(task.completed),
  important: Boolean(task.important),
}));

saveData(STORAGE_KEYS.tasks, tasks);

const createTodoIcon = (className) => {
  const icon = document.createElement("i");

  icon.className = className;

  return icon;
};

const createTodoItem = (task) => {
  const taskItem = document.createElement("div");

  taskItem.classList.add("todo-task-item");

  if (task.completed) {
    taskItem.classList.add("completed-task");
  }

  taskItem.setAttribute("data-task-id", task.id);

  const checkbox = document.createElement("input");

  checkbox.type = "checkbox";
  checkbox.id = `task-${task.id}`;
  checkbox.checked = task.completed;

  const taskInfo = document.createElement("div");

  taskInfo.classList.add("todo-task-info");

  const label = document.createElement("label");

  label.setAttribute("for", checkbox.id);

  label.append(document.createTextNode(task.text));

  taskInfo.append(label);

  const taskTime = document.createElement("span");

  taskTime.classList.add("todo-task-time");

  const timeIcon = createTodoIcon(
    task.completed ? "ri-check-line" : "ri-calendar-line",
  );

  const timeText = document.createTextNode(task.completed ? "Done" : "Today");

  taskTime.append(timeIcon, timeText);

  const importantButton = document.createElement("button");

  importantButton.type = "button";
  importantButton.classList.add("todo-task-star");

  if (task.important) {
    importantButton.classList.add("active");
  }

  importantButton.setAttribute("data-action", "important");
  importantButton.setAttribute(
    "aria-label",
    task.important ? "Remove importance" : "Mark as important",
  );

  const starIcon = createTodoIcon(
    task.important ? "ri-star-fill" : "ri-star-line",
  );

  importantButton.append(starIcon);

  const deleteButton = document.createElement("button");

  deleteButton.type = "button";
  deleteButton.classList.add("todo-task-menu");

  deleteButton.setAttribute("data-action", "delete");
  deleteButton.setAttribute("aria-label", "Delete task");
  deleteButton.title = "Delete task";

  const deleteIcon = createTodoIcon("ri-delete-bin-line");

  deleteButton.append(deleteIcon);

  taskItem.append(checkbox, taskInfo, taskTime, importantButton, deleteButton);

  return taskItem;
};

const renderTodoDashboard = () => {
  if (!todoDashboardHighlights) return;

  todoDashboardHighlights.replaceChildren();

  const pendingTasks = tasks.filter((task) => !task.completed);

  const dashboardTasks = pendingTasks;

  const taskFragment = document.createDocumentFragment();

  dashboardTasks.forEach((task, index) => {
    const taskElement = createElement(
      "div",
      "feature-highlight-item todo-preview-item",
    );

    const taskCheckbox = createElement("input");

    taskCheckbox.type = "checkbox";
    taskCheckbox.id = `preview-task-${index}`;
    taskCheckbox.dataset.taskId = task.id;

    const taskLabel = createElement("label");

    taskLabel.htmlFor = taskCheckbox.id;

    const taskText = createElement("span", "todo-task-title", task.text);

    taskCheckbox.addEventListener("change", () => {
      task.completed = taskCheckbox.checked;

      saveData(STORAGE_KEYS.tasks, tasks);

      renderTodoTasks();
    });

    taskLabel.append(taskText);

    taskElement.append(taskCheckbox, taskLabel);

    taskFragment.append(taskElement);
  });

  todoDashboardHighlights.append(taskFragment);
};

const updateTodoStats = () => {
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter((task) => task.completed).length;

  const pendingTasks = totalTasks - completedTasks;

  const importantTasks = tasks.filter((task) => task.important).length;

  const progress =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  if (todoStatValues.length >= 4) {
    todoStatValues[0].textContent = String(totalTasks).padStart(2, "0");

    todoStatValues[1].textContent = String(pendingTasks).padStart(2, "0");

    todoStatValues[2].textContent = String(completedTasks).padStart(2, "0");

    todoStatValues[3].textContent = String(importantTasks).padStart(2, "0");
  }

  if (todoOverviewValues.length >= 4) {
    todoOverviewValues[0].textContent = String(totalTasks).padStart(2, "0");

    todoOverviewValues[1].textContent = String(pendingTasks).padStart(2, "0");

    todoOverviewValues[2].textContent = String(importantTasks).padStart(2, "0");

    todoOverviewValues[3].textContent = String(completedTasks).padStart(2, "0");
  }

  if (todoProgressHeading) {
    todoProgressHeading.textContent = `${progress}%`;
  }

  if (todoProgressCircle) {
    todoProgressCircle.style.background = `
      conic-gradient(
        var(--accent-primary) ${progress}%,
        var(--bg-tertiary) ${progress}%
      )
    `;
  }

  if (todoProgressCaption) {
    todoProgressCaption.textContent = `You've completed ${completedTasks} out of ${totalTasks} tasks today.`;
  }

  if (todoRemainingText) {
    todoRemainingText.textContent = `${pendingTasks} tasks remaining`;
  }

  const dashboardSummary = document.querySelector(".todo-summary");

  if (dashboardSummary) {
    const summarySpans = dashboardSummary.querySelectorAll("span");

    if (summarySpans.length >= 2) {
      Array.from(summarySpans[0].childNodes).forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          node.remove();
        }
      });

      summarySpans[0].append(document.createTextNode(` ${totalTasks} Tasks`));

      summarySpans[1].textContent = `${pendingTasks} Pending`;
    }
  }

  renderTodoDashboard();
};

const renderTodoTasks = () => {
  if (!todoTaskList) return;

  const oldTaskItems = todoTaskList.querySelectorAll(".todo-task-item");

  oldTaskItems.forEach((item) => {
    item.remove();
  });

  const taskFragment = document.createDocumentFragment();

  const filteredTasks = tasks.filter((task) => {
    if (currentTodoFilter === "pending") {
      return !task.completed;
    }

    if (currentTodoFilter === "completed") {
      return task.completed;
    }

    if (currentTodoFilter === "important") {
      return task.important;
    }

    return true;
  });

  if (currentTodoSort === "oldest") {
    filteredTasks.reverse();
  }

  if (currentTodoSort === "important") {
    filteredTasks.sort((a, b) => {
      return Number(b.important) - Number(a.important);
    });
  }
  filteredTasks.forEach((task) => {
    const taskElement = createTodoItem(task);

    taskFragment.append(taskElement);
  });

  const todoListHeading = todoTaskList.querySelector(".todo-list-heading");

  if (todoListHeading) {
    todoListHeading.after(taskFragment);
  } else {
    todoTaskList.append(taskFragment);
  }

  updateTodoStats();
};

const addTodoTask = () => {
  const taskText = todoInput.value.trim();

  if (taskText === "") {
    todoInput.focus();
    return;
  }

  const newTask = {
    id: generateId(),
    text: taskText,
    completed: false,
    important: false,
  };

  tasks.unshift(newTask);

  saveData(STORAGE_KEYS.tasks, tasks);

  const taskElement = createTodoItem(newTask);

  const todoListHeading = todoTaskList.querySelector(".todo-list-heading");

  if (todoListHeading) {
    todoListHeading.after(taskElement);
  } else {
    todoTaskList.append(taskElement);
  }

  updateTodoStats();

  todoInput.value = "";

  todoInput.focus();
};

todoAddButton.addEventListener("click", addTodoTask);

todoInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTodoTask();
  }
});

todoTaskList.addEventListener("change", (event) => {
  if (!event.target.matches("input[type='checkbox']")) {
    return;
  }

  const taskItem = event.target.closest(".todo-task-item");

  if (!taskItem) return;

  const taskId = taskItem.getAttribute("data-task-id");

  const selectedTask = tasks.find((task) => String(task.id) === taskId);

  if (!selectedTask) return;

  selectedTask.completed = event.target.checked;

  saveData(STORAGE_KEYS.tasks, tasks);

  renderTodoTasks();
});

todoTaskList.addEventListener("click", (event) => {
  const actionButton = event.target.closest("button[data-action]");

  if (!actionButton) return;

  const taskItem = actionButton.closest(".todo-task-item");

  if (!taskItem) return;

  const taskId = taskItem.getAttribute("data-task-id");

  const selectedTask = tasks.find((task) => String(task.id) === taskId);

  if (!selectedTask) return;

  const action = actionButton.getAttribute("data-action");

  if (action === "important") {
    selectedTask.important = !selectedTask.important;
  }

  if (action === "delete") {
    tasks = tasks.filter((task) => String(task.id) !== taskId);
  }

  saveData(STORAGE_KEYS.tasks, tasks);

  renderTodoTasks();
});

const todoSortButton = document.querySelector(".todo-sort-btn");

todoSortButton.addEventListener("click", () => {
  if (currentTodoSort === "newest") {
    currentTodoSort = "oldest";
  } else if (currentTodoSort === "oldest") {
    currentTodoSort = "important";
  } else {
    currentTodoSort = "newest";
  }

  renderTodoTasks();
});
todoFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.textContent.trim().toLowerCase();

    currentTodoFilter = selectedFilter === "all tasks" ? "all" : selectedFilter;

    todoFilterButtons.forEach((filterButton) => {
      filterButton.classList.remove("active");
    });

    button.classList.add("active");

    renderTodoTasks();
  });
});
renderTodoTasks();

const plannerForm = document.querySelector("#planner-form");
const plannerTimeInput = document.querySelector("#planner-time-input");
const plannerNoteInput = document.querySelector("#planner-note-input");
const plannerTimeline = document.querySelector("#planner-timeline");

let plannerTasks = getData(STORAGE_KEYS.planner, []);

const createPlannerItem = (plan) => {
  const plannerItem = createElement("div", "planner-timeline-item");

  const timeElement = createElement("span", "planner-timeline-time", plan.time);

  const contentElement = createElement("div", "planner-timeline-content");

  const titleElement = createElement("p", "planner-timeline-title", plan.title);

  const deleteButton = createElement("button", "planner-delete-btn");

  deleteButton.type = "button";
  deleteButton.setAttribute("data-action", "delete");
  deleteButton.setAttribute("data-id", plan.id);
  deleteButton.setAttribute("aria-label", "Delete plan");

  const deleteIcon = createElement("i", "ri-delete-bin-line");

  deleteButton.append(deleteIcon);
  contentElement.append(titleElement, deleteButton);
  plannerItem.append(timeElement, contentElement);

  return plannerItem;
};

const plannerDashboardCard = document.querySelector(
  ".daily-planner-feature-card",
);

const renderPlannerDashboard = () => {
  if (!plannerDashboardCard) return;

  const plannerSummary = plannerDashboardCard.querySelector(".planner-summary");

  const plannerHighlights = plannerDashboardCard.querySelector(
    ".feature-items-highlight",
  );

  if (!plannerSummary || !plannerHighlights) return;

  const summarySpans = plannerSummary.querySelectorAll("span");

  if (summarySpans.length >= 2) {
    const totalPlans = plannerTasks.length;

    summarySpans[1].textContent = `${totalPlans} ${totalPlans === 1 ? "Plan" : "Plans"}`;
  }

  plannerHighlights.replaceChildren();

  const plannerFragment = document.createDocumentFragment();

  plannerTasks.forEach((plan) => {
    const hour = Number(plan.time.split(":")[0]);

    const displayHour = String(hour % 12 || 12).padStart(2, "0");

    const period = hour >= 12 ? "PM" : "AM";

    const plannerItem = createElement("div", "planner-preview-item");

    const timeElement = createElement("div", "time-set");

    const timeValue = createElement("span", "", displayHour);

    const timePeriod = createElement("span", "time-am-pm", period);

    const planDetails = createElement("div", "plan-details");

    const planTitle = createElement("span", "plan-content", plan.title);

    timeElement.append(timeValue, timePeriod);

    planDetails.append(planTitle);

    plannerItem.append(timeElement, planDetails);

    plannerFragment.append(plannerItem);
  });

  plannerHighlights.append(plannerFragment);
};

const renderPlannerTasks = () => {
  plannerTimeline.replaceChildren();

  const plannerFragment = document.createDocumentFragment();

  plannerTasks.forEach((plan) => {
    const plannerItem = createPlannerItem(plan);

    plannerFragment.append(plannerItem);
  });

  plannerTimeline.append(plannerFragment);
  renderPlannerDashboard();
};

const addPlannerTask = (event) => {
  event.preventDefault();

  const selectedTime = plannerTimeInput.value;
  const planTitle = plannerNoteInput.value.trim();

  if (!selectedTime || !planTitle) {
    return;
  }

  const newPlan = {
    id: generateId(),
    time: selectedTime,
    title: planTitle,
  };

  plannerTasks.push(newPlan);

  saveData(STORAGE_KEYS.planner, plannerTasks);

  renderPlannerTasks();

  plannerForm.reset();
};

plannerForm.addEventListener("submit", addPlannerTask);

plannerTimeline.addEventListener("click", (event) => {
  const deleteButton = event.target.closest('[data-action="delete"]');

  if (!deleteButton) {
    return;
  }

  const planId = deleteButton.dataset.id;

  plannerTasks = plannerTasks.filter((plan) => {
    return String(plan.id) !== planId;
  });

  saveData(STORAGE_KEYS.planner, plannerTasks);

  renderPlannerTasks();
});

renderPlannerTasks();

const motivationQuoteText = document.querySelector("#motivation-quote-text");
const motivationQuoteAuthor = document.querySelector(
  "#motivation-quote-author",
);
const motivationNewButton = document.querySelector("#motivation-new-btn");
const motivationLoading = document.querySelector("#motivation-loading");
const motivationError = document.querySelector("#motivation-error");
const motivationCardRefreshBtn = document.querySelector(
  "#motivation-dash-card-refresh-btn",
);
const motivationCardQuoteText = document.querySelector(".quote-text");
const motivationCardQuoteAuthor = document.querySelector(".quote-author");

const fetchMotivationQuote = async () => {
  try {
    motivationLoading.style.display = "block";
    motivationError.style.display = "none";

    motivationQuoteText.textContent = "Loading...";
    motivationQuoteAuthor.textContent = "";

    const response = await fetch("https://dummyjson.com/quotes/random");

    if (!response.ok) {
      throw new Error("Failed to fetch quote");
    }

    const data = await response.json();

    motivationQuoteText.textContent = data.quote;
    motivationQuoteAuthor.textContent = data.author ? `— ${data.author}` : "";
    motivationCardQuoteText.textContent = data.quote;
    motivationCardQuoteAuthor.textContent = data.author
      ? `— ${data.author}`
      : "";
  } catch (error) {
    motivationError.textContent = "Unable to load quote. Please try again.";
    motivationError.style.display = "block";

    motivationQuoteText.textContent = "Stay positive. Keep moving forward.";
    motivationQuoteAuthor.textContent = "";
  } finally {
    motivationLoading.style.display = "none";
  }
};

motivationNewButton.addEventListener("click", fetchMotivationQuote);
motivationCardRefreshBtn.addEventListener("click", fetchMotivationQuote);

fetchMotivationQuote();

const pomodoroTimer = document.querySelector(".pomodoro-timer-inner h2");
const pomodoroStatus = document.querySelector(".pomodoro-timer-status");

const pomodoroCardSession = document.querySelector(".pomodoro-session span");
const pomodoroCardTimer = document.querySelector(".pomodoro-timer h1");

const pomodoroStartButtons = document.querySelectorAll(".pomodoro-start-btn");
const pomodoroResetButtons = document.querySelectorAll(".pomodoro-reset-btn");

const pomodoroModeButtons = document.querySelectorAll("[data-mode]");

const pomodoroMessage = document.querySelector(".pomodoro-message");

const pomodoroDurations = {
  Focus: 25 * 60,
  "Short Break": 5 * 60,
  "Long Break": 15 * 60,
};

let currentPomodoroMode = "Focus";
let pomodoroTimeLeft = pomodoroDurations[currentPomodoroMode];

let pomodoroInterval = null;
let isPomodoroRunning = false;

const updatePomodoroDisplay = () => {
  const minutes = Math.floor(pomodoroTimeLeft / 60);
  const seconds = pomodoroTimeLeft % 60;

  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  pomodoroTimer.textContent = `${formattedMinutes}:${formattedSeconds}`;
  pomodoroCardTimer.textContent = `${formattedMinutes}:${formattedSeconds}`;

  pomodoroCardSession.textContent = `${currentPomodoroMode} Session`;
};

const startPomodoroTimer = () => {
  if (isPomodoroRunning) {
    clearInterval(pomodoroInterval);
    pomodoroInterval = null;
    isPomodoroRunning = false;

    pomodoroStartButtons.forEach((button) => {
      button.textContent = "Start";
    });

    return;
  }

  if (pomodoroTimeLeft <= 0) {
    return;
  }

  isPomodoroRunning = true;

  pomodoroStartButtons.forEach((button) => {
    button.textContent = "Pause";
  });

  pomodoroInterval = setInterval(() => {
    pomodoroTimeLeft--;

    updatePomodoroDisplay();

    if (pomodoroTimeLeft <= 0) {
      clearInterval(pomodoroInterval);
      pomodoroInterval = null;
      isPomodoroRunning = false;

      pomodoroStartButtons.forEach((button) => {
        button.textContent = "Start";
      });

      pomodoroMessage.textContent = `${currentPomodoroMode} session completed!`;
    }
  }, 1000);
};

const resetPomodoroTimer = () => {
  clearInterval(pomodoroInterval);

  pomodoroInterval = null;
  isPomodoroRunning = false;

  pomodoroTimeLeft = pomodoroDurations[currentPomodoroMode];

  pomodoroStartButtons.forEach((button) => {
    button.textContent = "Start";
  });

  pomodoroMessage.textContent = "";

  updatePomodoroDisplay();
};

const switchPomodoroMode = (mode) => {
  if (!pomodoroDurations[mode]) {
    return;
  }

  clearInterval(pomodoroInterval);

  pomodoroInterval = null;
  isPomodoroRunning = false;

  currentPomodoroMode = mode;
  pomodoroTimeLeft = pomodoroDurations[mode];

  pomodoroStartButtons.forEach((button) => {
    button.textContent = "Start";
  });

  pomodoroModeButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });

  pomodoroStatus.textContent = mode;
  pomodoroMessage.textContent = "";

  updatePomodoroDisplay();
};

pomodoroStartButtons.forEach((button) => {
  button.addEventListener("click", startPomodoroTimer);
});

pomodoroResetButtons.forEach((button) => {
  button.addEventListener("click", resetPomodoroTimer);
});

pomodoroModeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedMode = button.dataset.mode;

    switchPomodoroMode(selectedMode);
  });
});

updatePomodoroDisplay();
switchPomodoroMode("Focus");

const goalsCompletedCount = document.querySelector("#goals-completed-count");
const goalsTotalCount = document.querySelector("#goals-total-count");
const goalsProgressFill = document.querySelector("#goals-progress-fill");
const goalsProgressText = document.querySelector("#goals-progress-text");

const goalsForm = document.querySelector("#goals-form");
const goalsInput = document.querySelector("#goals-input");
const goalsList = document.querySelector("#goals-list");
const goalsListTotal = document.querySelector("#goals-list-total");

const goalsDashboardCard = document.querySelector(".daily-goals-feature-card");

const goalsDashboardCompleted =
  goalsDashboardCard.querySelector(".goals-completed");

const goalsDashboardTotal = goalsDashboardCompleted.querySelector("span");

const goalsDashboardPercentage =
  goalsDashboardCard.querySelector(".goals-percentage");

const goalsDashboardProgress = goalsDashboardCard.querySelector(
  ".goals-progress-bar",
);

const goalsDashboardList = goalsDashboardCard.querySelector(".goals-list");

let dailyGoals = getData(STORAGE_KEYS.goals, []);

const createGoalItem = (goal) => {
  const goalItem = createElement("div", "goal-item");

  const checkbox = createElement("input", "goal-checkbox");
  checkbox.type = "checkbox";
  checkbox.checked = goal.completed;
  checkbox.setAttribute("data-action", "toggle");
  checkbox.setAttribute("data-id", goal.id);

  const goalTitle = createElement("span", "goal-title", goal.title);

  if (goal.completed) {
    goalTitle.classList.add("completed");
  }

  const deleteButton = createElement("button", "goal-delete-btn");
  deleteButton.type = "button";
  deleteButton.setAttribute("data-action", "delete");
  deleteButton.setAttribute("data-id", goal.id);
  deleteButton.setAttribute("aria-label", "Delete goal");

  const deleteIcon = createElement("i", "ri-delete-bin-line");

  deleteButton.append(deleteIcon);
  goalItem.append(checkbox, goalTitle, deleteButton);

  return goalItem;
};

const renderGoals = () => {
  goalsList.replaceChildren();

  const goalsFragment = document.createDocumentFragment();

  dailyGoals.forEach((goal) => {
    const goalElement = createGoalItem(goal);

    goalsFragment.append(goalElement);
  });

  goalsList.append(goalsFragment);
};

const renderGoalsDashboard = () => {
  const totalGoals = dailyGoals.length;

  const completedGoals = dailyGoals.filter((goal) => {
    return goal.completed;
  }).length;

  const progress =
    totalGoals === 0 ? 0 : Math.round((completedGoals / totalGoals) * 100);

  goalsDashboardCompleted.childNodes[0].textContent = completedGoals;
  goalsDashboardTotal.textContent = `/ ${totalGoals}`;

  goalsDashboardPercentage.textContent = `${progress}%`;
  goalsDashboardProgress.style.width = `${progress}%`;

  goalsDashboardList.replaceChildren();

  const goalsFragment = document.createDocumentFragment();

  dailyGoals.forEach((goal) => {
    const goalItem = createElement("div", "goal-item");

    const goalIcon = createElement(
      "i",
      goal.completed
        ? "ri-checkbox-circle-line"
        : "ri-checkbox-blank-circle-line",
    );

    const goalTitle = createElement("span", "goal-title", goal.title);

    if (goal.completed) {
      goalTitle.classList.add("completed");
    }

    goalItem.append(goalIcon, goalTitle);
    goalsFragment.append(goalItem);
  });

  goalsDashboardList.append(goalsFragment);
};

const updateGoalsStats = () => {
  const totalGoals = dailyGoals.length;

  const completedGoals = dailyGoals.filter((goal) => {
    return goal.completed;
  }).length;

  const progress =
    totalGoals === 0 ? 0 : Math.round((completedGoals / totalGoals) * 100);

  goalsCompletedCount.textContent = completedGoals;
  goalsTotalCount.textContent = totalGoals;
  goalsListTotal.textContent = totalGoals;

  goalsProgressFill.style.width = `${progress}%`;
  goalsProgressText.textContent = `${progress}%`;

  renderGoalsDashboard();
};

const updateGoalsEmptyState = () => {
  const existingEmptyState = document.querySelector("#goals-empty-state");

  if (dailyGoals.length === 0) {
    if (!existingEmptyState) {
      const emptyState = createElement("div", "goals-empty-state");
      emptyState.id = "goals-empty-state";

      const emptyIconWrapper = createElement("div", "goals-empty-icon");
      const emptyIcon = createElement("i", "ri-flag-2-line");

      const emptyTitle = createElement("h3", "", "No goals added yet");

      const emptyDescription = createElement(
        "p",
        "",
        "Add your first goal and start making progress.",
      );

      emptyIconWrapper.append(emptyIcon);
      emptyState.append(emptyIconWrapper, emptyTitle, emptyDescription);

      goalsList.append(emptyState);
    }
  } else if (existingEmptyState) {
    existingEmptyState.remove();
  }
};

const addNewGoal = (event) => {
  event.preventDefault();

  const goalTitle = goalsInput.value.trim();

  if (!goalTitle) {
    return;
  }

  const newGoal = {
    id: generateId(),
    title: goalTitle,
    completed: false,
  };

  dailyGoals.push(newGoal);

  saveData(STORAGE_KEYS.goals, dailyGoals);

  renderGoals();
  updateGoalsStats();
  updateGoalsEmptyState();

  goalsForm.reset();
};

goalsForm.addEventListener("submit", addNewGoal);

goalsList.addEventListener("change", (event) => {
  const checkbox = event.target;

  if (!checkbox.matches('[data-action="toggle"]')) {
    return;
  }

  const goalId = checkbox.dataset.id;

  dailyGoals = dailyGoals.map((goal) => {
    if (String(goal.id) === goalId) {
      return {
        ...goal,
        completed: checkbox.checked,
      };
    }

    return goal;
  });

  saveData(STORAGE_KEYS.goals, dailyGoals);

  renderGoals();
  updateGoalsStats();
});

goalsList.addEventListener("click", (event) => {
  const deleteButton = event.target.closest('[data-action="delete"]');

  if (!deleteButton) {
    return;
  }

  const goalId = deleteButton.dataset.id;

  dailyGoals = dailyGoals.filter((goal) => {
    return String(goal.id) !== goalId;
  });

  saveData(STORAGE_KEYS.goals, dailyGoals);

  renderGoals();
  updateGoalsStats();
  updateGoalsEmptyState();
});

renderGoals();
updateGoalsStats();
updateGoalsEmptyState();

const currentTimeElement = document.querySelector("#current-time");
const currentPeriodElement = document.querySelector("#current-period");
const currentDateElement = document.querySelector("#current-date");

const updateDateTime = () => {
  const now = new Date();

  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");

  const period = hours >= 12 ? "PM" : "AM";

  hours = hours % 12 || 12;

  const formattedHours = String(hours).padStart(2, "0");

  currentTimeElement.textContent = `${formattedHours}:${minutes}`;
  currentPeriodElement.textContent = period;

  const dateOptions = {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  };

  currentDateElement.textContent = now.toLocaleDateString("en-US", dateOptions);
};

updateDateTime();

setInterval(updateDateTime, 1000);

const backgroundImage = document.querySelector(".dashboard-bg");

const updateBackground = () => {
  if (!backgroundImage) return;

  const hour = new Date().getHours();

  if (hour >= 5 && hour < 11) {
    backgroundImage.src =
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?q=80&w=1600&auto=format&fit=crop";
  } else if (hour >= 11 && hour < 17) {
    backgroundImage.src =
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop";
  } else if (hour >= 17 && hour < 20) {
    backgroundImage.src =
      "https://images.unsplash.com/photo-1472120435266-53107fd0c44a?q=80&w=1600&auto=format&fit=crop";
  } else {
    backgroundImage.src =
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop";
  }
};

updateBackground();

setInterval(updateBackground, 60000);

const weatherIcon = document.querySelector("#weather-icon");
const weatherTemperature = document.querySelector("#weather-temperature");
const weatherCondition = document.querySelector("#weather-condition");
const weatherLocation = document.querySelector("#weather-location");

const weatherPrecipitation = document.querySelector("#weather-precipitation");
const weatherHumidity = document.querySelector("#weather-humidity");
const weatherWind = document.querySelector("#weather-wind");

const weatherLocationForm = document.querySelector("#weather-location-form");
const weatherLocationInput = document.querySelector("#weather-location-input");

const weatherLoading = document.querySelector("#weather-loading");
const weatherError = document.querySelector("#weather-error");

const getCurrentLocation = () => {
  if (!navigator.geolocation) {
    weatherLocation.textContent = "Location not supported";
    weatherLocationForm.hidden = false;
    return;
  }

  weatherLoading.hidden = false;
  weatherError.hidden = true;

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      console.log("Latitude:", latitude);
      console.log("Longitude:", longitude);

      weatherLocationForm.hidden = true;

      fetchWeather(latitude, longitude);
      fetchLocationName(latitude, longitude);
    },

    (error) => {
      weatherLoading.hidden = true;
      weatherLocationForm.hidden = false;

      weatherError.hidden = false;
      weatherError.textContent =
        "Unable to detect location. Please enter your city manually.";

      console.log("Location Error:", error.message);
    },
  );
};

const fetchWeather = async (latitude, longitude) => {
  try {
    weatherLoading.hidden = false;
    weatherError.hidden = true;

    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&timezone=auto`,
    );

    if (!response.ok) {
      throw new Error("Unable to fetch weather data.");
    }

    const data = await response.json();
    const current = data.current;

    weatherTemperature.textContent = `${Math.round(current.temperature_2m)}°C`;

    weatherHumidity.textContent = `${current.relative_humidity_2m}%`;

    weatherPrecipitation.textContent = `${current.precipitation} mm`;

    weatherWind.textContent = `${current.wind_speed_10m} km/h`;
    const weatherCode = current.weather_code;
    const isDay = current.is_day;

    let condition = "";
    let icon = "";

    if (weatherCode === 0) {
      condition = "Clear Sky";
      icon = isDay ? "ri-sun-fill" : "ri-moon-clear-fill";
    } else if (weatherCode === 1 || weatherCode === 2) {
      condition = "Partly Cloudy";
      icon = isDay ? "ri-sun-cloudy-fill" : "ri-moon-cloudy-fill";
    } else if (weatherCode === 3) {
      condition = "Overcast";
      icon = "ri-cloudy-fill";
    } else if (weatherCode >= 45 && weatherCode <= 48) {
      condition = "Foggy";
      icon = "ri-mist-fill";
    } else if (weatherCode >= 51 && weatherCode <= 67) {
      condition = "Rainy";
      icon = "ri-showers-fill";
    } else if (weatherCode >= 71 && weatherCode <= 77) {
      condition = "Snowy";
      icon = "ri-snowy-fill";
    } else if (weatherCode >= 80 && weatherCode <= 82) {
      condition = "Rain Showers";
      icon = "ri-heavy-showers-fill";
    } else if (weatherCode >= 85 && weatherCode <= 86) {
      condition = "Snow Showers";
      icon = "ri-snowy-fill";
    } else if (weatherCode >= 95) {
      condition = "Thunderstorm";
      icon = "ri-thunderstorms-fill";
    } else {
      condition = "Unknown";
      icon = "ri-cloud-line";
    }

    weatherCondition.textContent = condition;
    weatherIcon.className = `ri ${icon}`;
  } catch (error) {
    weatherError.hidden = false;
    weatherError.textContent = "Unable to fetch weather. Please try again.";

    console.log("Weather Error:", error);
  } finally {
    weatherLoading.hidden = true;
  }
};

const fetchLocationName = async (latitude, longitude) => {
  try {
    const response = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`,
    );

    if (!response.ok) {
      throw new Error("Unable to fetch location name.");
    }

    const data = await response.json();

    const city =
      data.city ||
      data.locality ||
      data.principalSubdivision ||
      "Current Location";

    const locationIcon = weatherLocation.querySelector("i");

    weatherLocation.replaceChildren(
      locationIcon,
      document.createTextNode(city),
    );
  } catch (error) {
    console.log("Location Name Error:", error);
    weatherLocation.lastChild.textContent = "Current Location";
    weatherError.textContent = error.message;
  }
};

const searchWeatherByCity = async (city) => {
  try {
    weatherLoading.hidden = false;
    weatherError.hidden = true;

    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`,
    );

    if (!response.ok) {
      throw new Error("Unable to search city.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      throw new Error("City not found. Please enter a valid city.");
    }

    const location = data.results[0];

    const locationIcon = weatherLocation.querySelector("i");

    weatherLocation.replaceChildren(
      locationIcon,
      document.createTextNode(location.name),
    );

    await fetchWeather(location.latitude, location.longitude);
  } catch (error) {
    weatherError.hidden = false;
    weatherError.querySelector("span").textContent = error.message;

    console.log("City Search Error:", error);
  } finally {
    weatherLoading.hidden = true;
  }
};

weatherLocationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const city = weatherLocationInput.value.trim();

  if (!city) return;

  searchWeatherByCity(city);
});

getCurrentLocation();
