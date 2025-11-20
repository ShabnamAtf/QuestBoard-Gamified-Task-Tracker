// Simple gamified task tracker (QuestBoard)
// State: { xp: number, quests: Array<{id, title, difficulty, xp, completed}> }

const STORAGE_KEY = "questboard_state_v1";

let state = {
  xp: 0,
  quests: []
};

// --- Utilities ---

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (typeof parsed.xp === "number" && Array.isArray(parsed.quests)) {
        state = parsed;
      }
    }
  } catch (e) {
    console.warn("Failed to load state:", e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Failed to save state:", e);
  }
}

function getXpForDifficulty(diff) {
  if (diff === "easy") return 10;
  if (diff === "medium") return 25;
  if (diff === "hard") return 50;
  return 10;
}

function getLevel(xp) {
  // simple leveling: every 100 XP -> new level
  return Math.floor(xp / 100) + 1;
}

function getLevelProgress(xp) {
  const level = getLevel(xp);
  const baseXp = (level - 1) * 100;
  const xpInLevel = xp - baseXp;
  const needed = 100;
  const ratio = Math.max(0, Math.min(1, xpInLevel / needed));
  return {
    level,
    xpInLevel,
    needed,
    ratio
  };
}

function createQuest(title, difficulty) {
  return {
    id: Date.now().toString() + "-" + Math.random().toString(16).slice(2),
    title,
    difficulty,
    xp: getXpForDifficulty(difficulty),
    completed: false
  };
}

// --- Rendering ---

function render() {
  renderStats();
  renderBadges();
  renderQuests();
  saveState();
}

function renderStats() {
  const xpEl = document.getElementById("xp");
  const levelEl = document.getElementById("level");
  const progressTextEl = document.getElementById("progress-text");
  const progressFillEl = document.getElementById("progress-fill");

  const xp = state.xp || 0;
  const { level, xpInLevel, needed, ratio } = getLevelProgress(xp);

  if (xpEl) xpEl.textContent = xp.toString();
  if (levelEl) levelEl.textContent = level.toString();
  if (progressTextEl) {
    progressTextEl.textContent = `${xpInLevel} / ${needed} XP`;
  }
  if (progressFillEl) {
    progressFillEl.style.width = `${ratio * 100}%`;
  }
}

function renderBadges() {
  const badgeListEl = document.getElementById("badge-list");
  if (!badgeListEl) return;

  const xp = state.xp || 0;
  const badges = [];

  if (xp >= 10) {
    badges.push({
      name: "Getting Started",
      tagline: "First steps on your quest."
    });
  }

  if (xp >= 100) {
    badges.push({
      name: "On a Roll",
      tagline: "You’re building real momentum."
    });
  }

  if (xp >= 500) {
    badges.push({
      name: "Master of Focus",
      tagline: "Serious commitment to your goals."
    });
  }

  badgeListEl.innerHTML = "";

  if (badges.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No badges yet. Complete quests to earn some! 🏅";
    badgeListEl.appendChild(li);
    return;
  }

  badges.forEach((badge) => {
    const li = document.createElement("li");
    li.className = "badge";
    const labelSpan = document.createElement("span");
    labelSpan.className = "label";
    labelSpan.textContent = badge.name;

    const taglineSpan = document.createElement("span");
    taglineSpan.className = "tagline";
    taglineSpan.textContent = badge.tagline;

    li.appendChild(labelSpan);
    li.appendChild(taglineSpan);
    badgeListEl.appendChild(li);
  });
}

function renderQuests() {
  const listEl = document.getElementById("quest-list");
  const emptyMsgEl = document.getElementById("empty-message");
  if (!listEl) return;

  listEl.innerHTML = "";

  const activeQuests = state.quests.filter((q) => !q.completed);

  if (activeQuests.length === 0) {
    if (emptyMsgEl) emptyMsgEl.style.display = "block";
    return;
  }

  if (emptyMsgEl) emptyMsgEl.style.display = "none";

  activeQuests.forEach((quest) => {
    const li = document.createElement("li");
    li.className = "quest-item";

    const mainDiv = document.createElement("div");
    mainDiv.className = "quest-main";

    const titleSpan = document.createElement("span");
    titleSpan.className = "quest-title";
    titleSpan.textContent = quest.title;

    const metaDiv = document.createElement("div");
    metaDiv.className = "quest-meta";

    const diffTag = document.createElement("span");
    diffTag.className =
      "tag " +
      (quest.difficulty === "easy"
        ? "tag-easy"
        : quest.difficulty === "medium"
        ? "tag-medium"
        : "tag-hard");
    diffTag.textContent =
      quest.difficulty.charAt(0).toUpperCase() + quest.difficulty.slice(1);

    const xpSpan = document.createElement("span");
    xpSpan.textContent = `${quest.xp} XP`;

    metaDiv.appendChild(diffTag);
    metaDiv.appendChild(xpSpan);

    mainDiv.appendChild(titleSpan);
    mainDiv.appendChild(metaDiv);

    const actionsDiv = document.createElement("div");
    actionsDiv.className = "quest-actions";

    const completeBtn = document.createElement("button");
    completeBtn.className = "btn primary-btn";
    completeBtn.textContent = "Complete";
    completeBtn.addEventListener("click", () => {
      completeQuest(quest.id);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn btn-ghost";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      deleteQuest(quest.id);
    });

    actionsDiv.appendChild(completeBtn);
    actionsDiv.appendChild(deleteBtn);

    li.appendChild(mainDiv);
    li.appendChild(actionsDiv);
    listEl.appendChild(li);
  });
}

// --- Actions ---

function addQuest(title, difficulty) {
  const quest = createQuest(title, difficulty);
  state.quests.push(quest);
  render();
}

function completeQuest(id) {
  const quest = state.quests.find((q) => q.id === id);
  if (!quest || quest.completed) return;

  quest.completed = true;
  state.xp += quest.xp;
  render();
}

function deleteQuest(id) {
  state.quests = state.quests.filter((q) => q.id !== id);
  render();
}

// --- Init ---

document.addEventListener("DOMContentLoaded", () => {
  loadState();
  const form = document.getElementById("quest-form");
  const titleInput = document.getElementById("quest-title");
  const diffSelect = document.getElementById("quest-difficulty");

  if (form && titleInput && diffSelect) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const title = titleInput.value.trim();
      const difficulty = diffSelect.value;

      if (!title) return;

      addQuest(title, difficulty);
      titleInput.value = "";
      diffSelect.value = "easy";
    });
  }

  render();
});
