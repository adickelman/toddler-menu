// State
let state = {
  currentView: 'menu',
  menuWeekStart: getNextMonday(),
  calendarMonth: new Date().getMonth(),
  calendarYear: new Date().getFullYear(),
  menus: {},       // keyed by week start date string "YYYY-MM-DD"
  mealLog: {},     // keyed by date "YYYY-MM-DD" -> { breakfast: {eaten, note}, lunch: {...}, dinner: {...} }
  groceryList: []  // current grocery list
};

// Load from localStorage
function loadState() {
  const saved = localStorage.getItem('toddlerMenuState');
  if (saved) {
    const parsed = JSON.parse(saved);
    state.menus = parsed.menus || {};
    state.mealLog = parsed.mealLog || {};
    state.groceryList = parsed.groceryList || [];
  }
}

function saveState() {
  localStorage.setItem('toddlerMenuState', JSON.stringify({
    menus: state.menus,
    mealLog: state.mealLog,
    groceryList: state.groceryList
  }));
}

function getNextMonday() {
  const d = new Date();
  const day = d.getDay();
  const diff = day === 0 ? 1 : (day === 1 ? 0 : 8 - day);
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function formatDate(d) {
  return d.toISOString().split('T')[0];
}

function dateFromString(s) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatDateDisplay(d) {
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

// Navigation
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(`${btn.dataset.view}-view`).classList.add('active');
    state.currentView = btn.dataset.view;
    if (btn.dataset.view === 'calendar') renderCalendar();
    if (btn.dataset.view === 'grocery') renderGroceryList();
    if (btn.dataset.view === 'menu') renderMenu();
  });
});

// ===== MENU VIEW =====
function renderMenu() {
  const weekKey = formatDate(state.menuWeekStart);
  document.getElementById('menu-week-label').textContent = `Week of ${formatDateDisplay(state.menuWeekStart)}`;

  const grid = document.getElementById('menu-grid');
  const menu = state.menus[weekKey];

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const meals = ['breakfast', 'lunch', 'dinner'];

  let html = '<div class="menu-cell header"></div>';
  days.forEach(d => { html += `<div class="menu-cell header">${d.slice(0, 3)}</div>`; });

  meals.forEach(meal => {
    html += `<div class="menu-cell meal-label ${meal}">${meal}</div>`;
    days.forEach(day => {
      const m = menu ? menu[day]?.[meal] : null;
      const cls = meal;
      if (m) {
        html += `<div class="menu-cell ${cls}">
          <div class="meal-name">${m.name}</div>
          <div class="meal-desc">${m.desc}</div>
          <div class="meal-portion">${m.portion}</div>
        </div>`;
      } else {
        html += `<div class="menu-cell ${cls}" style="opacity:0.4;text-align:center;padding-top:30px;">No menu</div>`;
      }
    });
  });

  grid.innerHTML = html;
}

document.getElementById('generate-menu').addEventListener('click', () => {
  const weekKey = formatDate(state.menuWeekStart);
  state.menus[weekKey] = generateWeeklyMenu();
  saveState();
  renderMenu();
});

document.getElementById('prev-week').addEventListener('click', () => {
  state.menuWeekStart = new Date(state.menuWeekStart.getTime() - 7 * 86400000);
  renderMenu();
});

document.getElementById('next-week').addEventListener('click', () => {
  state.menuWeekStart = new Date(state.menuWeekStart.getTime() + 7 * 86400000);
  renderMenu();
});

// ===== CALENDAR VIEW =====
function renderCalendar() {
  const year = state.calendarYear;
  const month = state.calendarMonth;
  document.getElementById('calendar-month-label').textContent =
    new Date(year, month).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const grid = document.getElementById('calendar-grid');
  // Remove old day cells
  grid.querySelectorAll('.cal-day').forEach(el => el.remove());

  const firstDay = new Date(year, month, 1);
  let startDay = firstDay.getDay() - 1; // Monday = 0
  if (startDay < 0) startDay = 6;

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Empty cells before first day
  for (let i = 0; i < startDay; i++) {
    const cell = document.createElement('div');
    cell.className = 'cal-day empty';
    grid.appendChild(cell);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d);
    const dateKey = formatDate(date);
    const cell = document.createElement('div');
    cell.className = 'cal-day';
    if (date.getTime() === today.getTime()) cell.classList.add('today');

    const log = state.mealLog[dateKey];

    // Find menu for this date
    const menuMeals = getMenuForDate(dateKey);

    let inner = `<div class="date-num">${d}</div>`;
    ['breakfast', 'lunch', 'dinner'].forEach(meal => {
      const prefix = meal[0].toUpperCase();
      const logEntry = log?.[meal];
      const menuEntry = menuMeals?.[meal];

      if (logEntry?.eaten) {
        const name = logEntry.note || menuEntry?.name || meal;
        inner += `<div class="cal-meal ${meal[0]} eaten">${prefix}: ${name}</div>`;
      } else if (menuEntry) {
        inner += `<div class="cal-meal ${meal[0]}">${prefix}: ${menuEntry.name}</div>`;
      }
    });

    cell.innerHTML = inner;
    cell.addEventListener('click', () => openMealModal(dateKey));
    grid.appendChild(cell);
  }
}

function getMenuForDate(dateKey) {
  const date = dateFromString(dateKey);
  const day = date.getDay();
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayName = dayNames[day];

  // Find the Monday of this date's week
  const monday = new Date(date);
  const diff = day === 0 ? -6 : 1 - day;
  monday.setDate(monday.getDate() + diff);
  const weekKey = formatDate(monday);

  return state.menus[weekKey]?.[dayName] || null;
}

document.getElementById('prev-month').addEventListener('click', () => {
  state.calendarMonth--;
  if (state.calendarMonth < 0) { state.calendarMonth = 11; state.calendarYear--; }
  renderCalendar();
});

document.getElementById('next-month').addEventListener('click', () => {
  state.calendarMonth++;
  if (state.calendarMonth > 11) { state.calendarMonth = 0; state.calendarYear++; }
  renderCalendar();
});

// ===== MEAL LOG MODAL =====
function openMealModal(dateKey) {
  const modal = document.getElementById('meal-modal');
  const title = document.getElementById('modal-title');
  const body = document.getElementById('modal-body');

  const date = dateFromString(dateKey);
  title.textContent = `Log Meals - ${date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}`;

  const log = state.mealLog[dateKey] || {};
  const menuMeals = getMenuForDate(dateKey);

  let html = '';
  ['breakfast', 'lunch', 'dinner'].forEach(meal => {
    const entry = log[meal] || {};
    const menuEntry = menuMeals?.[meal];
    const planned = menuEntry ? menuEntry.name : 'No meal planned';

    html += `
      <div class="modal-meal">
        <div class="meal-type" style="color: ${meal === 'breakfast' ? '#b45309' : meal === 'lunch' ? '#1d4ed8' : '#be185d'}">${meal}</div>
        <div style="margin-bottom:6px;font-size:13px;color:#6b6b6b;">Planned: ${planned}</div>
        <label>
          <input type="checkbox" data-meal="${meal}" ${entry.eaten ? 'checked' : ''}>
          Ate this meal
        </label>
        <textarea data-meal-note="${meal}" placeholder="Notes (or what they actually ate if different)">${entry.note || ''}</textarea>
      </div>
    `;
  });

  body.innerHTML = html;
  modal.classList.remove('hidden');

  document.getElementById('modal-save').onclick = () => {
    const mealLog = {};
    ['breakfast', 'lunch', 'dinner'].forEach(meal => {
      const checkbox = body.querySelector(`input[data-meal="${meal}"]`);
      const textarea = body.querySelector(`textarea[data-meal-note="${meal}"]`);
      mealLog[meal] = {
        eaten: checkbox.checked,
        note: textarea.value.trim()
      };
    });
    state.mealLog[dateKey] = mealLog;
    saveState();
    modal.classList.add('hidden');
    renderCalendar();
  };
}

document.querySelector('.modal-close').addEventListener('click', () => {
  document.getElementById('meal-modal').classList.add('hidden');
});

document.getElementById('meal-modal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) e.currentTarget.classList.add('hidden');
});

// ===== GROCERY LIST VIEW =====
function renderGroceryList() {
  const container = document.getElementById('grocery-list');

  if (state.groceryList.length === 0) {
    container.innerHTML = '<div style="padding:40px;text-align:center;color:#6b6b6b;">No grocery list yet. Generate one from the current week\'s menu.</div>';
    return;
  }

  // Group by category
  const categories = {};
  state.groceryList.forEach(item => {
    if (!categories[item.category]) categories[item.category] = [];
    categories[item.category].push(item);
  });

  let html = '';
  for (const [cat, items] of Object.entries(categories)) {
    html += `<div class="grocery-category"><h3>${cat}</h3>`;
    items.forEach((item, idx) => {
      const globalIdx = state.groceryList.indexOf(item);
      html += `
        <div class="grocery-item ${item.checked ? 'checked' : ''}">
          <input type="checkbox" ${item.checked ? 'checked' : ''} data-grocery-idx="${globalIdx}">
          <span class="item-name">${item.item}</span>
          <span class="item-qty">${item.purchaseQty} ${item.purchaseUnit}</span>
          <button class="item-remove" data-remove-idx="${globalIdx}">&times;</button>
        </div>
      `;
    });
    html += '</div>';
  }

  container.innerHTML = html;

  // Event listeners
  container.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', (e) => {
      const idx = parseInt(e.target.dataset.groceryIdx);
      state.groceryList[idx].checked = e.target.checked;
      saveState();
      renderGroceryList();
    });
  });

  container.querySelectorAll('.item-remove').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt(e.target.dataset.removeIdx);
      state.groceryList.splice(idx, 1);
      saveState();
      renderGroceryList();
    });
  });
}

document.getElementById('generate-grocery').addEventListener('click', () => {
  const weekKey = formatDate(state.menuWeekStart);
  const menu = state.menus[weekKey];
  if (!menu) {
    alert('No menu found for the current week. Generate a menu first!');
    return;
  }
  state.groceryList = generateGroceryList(menu);
  saveState();
  renderGroceryList();
});

document.getElementById('add-to-wholefood').addEventListener('click', () => {
  // Generate a formatted list for Whole Foods shopping
  const unchecked = state.groceryList.filter(i => !i.checked);
  if (unchecked.length === 0) {
    alert('All items are checked off! Nothing to add to cart.');
    return;
  }

  let msg = 'Items to add to Whole Foods cart:\n\n';
  unchecked.forEach(item => {
    msg += `- ${item.item}: ${item.purchaseQty} ${item.purchaseUnit}\n`;
  });
  msg += '\nThe /menu skill will help add these to your Whole Foods cart via browser automation. Run the skill from Claude Code to proceed.';
  alert(msg);
});

// ===== INIT =====
loadState();
renderMenu();

// Auto-generate menu for current week if none exists
const currentWeekKey = formatDate(state.menuWeekStart);
if (!state.menus[currentWeekKey]) {
  state.menus[currentWeekKey] = generateWeeklyMenu();
  saveState();
  renderMenu();
}
