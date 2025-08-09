const monthYearEl = document.getElementById('monthYear');
const daysEl = document.getElementById('days');

// گرفتن تاریخ امروز
const today = new Date();

function displayMonthYear(date) {
  const year = date.getFullYear();
  const monthName = date.toLocaleString('fa-IR', { month: 'long' });
  monthYearEl.textContent = `${monthName} ${year}`;
}

function buildCalendar(date) {
  daysEl.innerHTML = '';

  const year = date.getFullYear();
  const month = date.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  // تبدیل getDay به index شروع هفته شنبه
  let startDay = firstDay === 0 ? 6 : firstDay - 1;

  // روزهای ماه قبل (غیرفعال)
  for(let i = startDay - 1; i >= 0; i--) {
    const dayNum = prevMonthDays - i;
    const div = document.createElement('div');
    div.classList.add('day', 'inactive');
    div.textContent = dayNum;
    daysEl.appendChild(div);
  }

  // روزهای ماه جاری
  for(let d = 1; d <= daysInMonth; d++) {
    const div = document.createElement('div');
    div.classList.add('day');
    div.textContent = d;

    if (
      d === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    ) {
      div.classList.add('today');
    }

    daysEl.appendChild(div);
  }

  // روزهای ماه بعد (غیرفعال)
  const totalCells = daysEl.children.length;
  const extraDays = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
  for(let i = 1; i <= extraDays; i++) {
    const div = document.createElement('div');
    div.classList.add('day', 'inactive');
    div.textContent = i;
    daysEl.appendChild(div);
  }
}

displayMonthYear(today);
buildCalendar(today);
