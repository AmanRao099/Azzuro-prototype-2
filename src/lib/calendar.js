/**
 * One calendar for both dates: tap check-in, then check-out.
 * A sheet from the bottom on phones, a two-month panel next to the form on larger screens.
 * Choices are saved as soon as both dates are set, so closing it any way never loses them.
 *
 * @param {{ form: HTMLElement, trigger: HTMLElement, picking: string, from: string, to: string, today: string,
 *   onChange: (from: string, to: string) => void }} options Dates are YYYY-MM-DD.
 */
export function openCalendar({ form, trigger, picking, from, to, today, onChange }) {
  const at = (/** @type {string} */ date) => new Date(`${date}T00:00:00Z`);
  const add = (/** @type {string} */ date, /** @type {number} */ days) => {
    const d = at(date);
    d.setUTCDate(d.getUTCDate() + days);
    return d.toISOString().slice(0, 10);
  };
  const addMonths = (/** @type {string} */ month, /** @type {number} */ n) => {
    const d = at(month);
    d.setUTCMonth(d.getUTCMonth() + n);
    return d.toISOString().slice(0, 10);
  };
  const monthOf = (/** @type {string} */ date) => `${date.slice(0, 7)}-01`;
  const text = (/** @type {string} */ date, /** @type {Intl.DateTimeFormatOptions} */ format) =>
    at(date).toLocaleDateString("en-AU", { ...format, timeZone: "UTC" }).replace(",", "");

  const firstMonth = monthOf(today);
  const lastMonth = addMonths(firstMonth, 17);
  const lastDay = add(addMonths(lastMonth, 1), -1);
  let current = today;
  let view = firstMonth;

  /** Makes a day the current one and moves to its month if it isn't on screen. */
  const show = (/** @type {string} */ date) => {
    current = date > lastDay ? lastDay : date;
    const months = matchMedia("(min-width: 900px)").matches ? 2 : 1;
    if (current < view) view = monthOf(current);
    else if (current >= addMonths(view, months)) view = addMonths(monthOf(current), 1 - months);
  };

  const dialog = document.createElement("dialog");
  dialog.className = "cal";
  dialog.setAttribute("aria-label", "Choose your dates");

  const month = (/** @type {string} */ start) => {
    const blanks = (at(start).getUTCDay() + 6) % 7;
    let days = "";
    for (let d = start; d < addMonths(start, 1); d = add(d, 1)) {
      const role = d === from ? "check-in" : d === to ? "check-out" : "";
      const look = role ? `end ${role}${from && to ? " joined" : ""}` : to && d > from && d < to ? "between" : "";
      days += `<button type="button" data-day="${d}" class="${look}" tabindex="${d === current ? 0 : -1}"${d < today ? " disabled" : ""}${role ? ' aria-pressed="true"' : ""} aria-label="${text(d, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}${role && `, ${role}`}">${+d.slice(8)}</button>`;
    }
    return `<div class="cal-month"><h3>${text(start, { month: "long", year: "numeric" })}</h3><div class="cal-days"><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span>${"<i></i>".repeat(blanks)}${days}</div></div>`;
  };

  const draw = () => {
    const nights = to ? Math.round((at(to).getTime() - at(from).getTime()) / 864e5) : 0;
    const short = (/** @type {string} */ d) => text(d, { weekday: "short", day: "numeric", month: "short" });
    const tab = (/** @type {string} */ id, /** @type {string} */ name, /** @type {string} */ date) =>
      `<button type="button" data-pick="${id}" aria-pressed="${picking === id}">${name}<b>${date ? short(date) : "Choose a day"}</b></button>`;
    dialog.innerHTML = `<div class="cal-in">
      <div class="cal-tabs">${tab("in", "Check-in", from)}${tab("out", "Check-out", to)}</div>
      <div class="cal-months">
        <button type="button" class="cal-move" data-move="-1" aria-label="Earlier month"${view <= firstMonth ? " disabled" : ""}></button>
        <button type="button" class="cal-move" data-move="1" aria-label="Later month"${view >= lastMonth ? " disabled" : ""}></button>
        ${month(view)}${view < lastMonth ? month(addMonths(view, 1)) : ""}
      </div>
      <div class="cal-foot"><p role="status">${nights ? `${nights} ${nights === 1 ? "night" : "nights"}` : "Now choose your check-out"}</p><button type="button" class="cal-done">Done</button></div>
    </div>`;
    // Keep one day reachable with Tab after moving to another month
    if (!dialog.querySelector('[data-day][tabindex="0"]:not(:disabled)')) {
      const day = /** @type {HTMLElement | null} */ (dialog.querySelector("[data-day]:not(:disabled)"));
      if (day) day.tabIndex = 0;
    }
  };
  const focus = (/** @type {string} */ selector) => /** @type {HTMLElement | null} */ (dialog.querySelector(selector))?.focus();

  const choose = (/** @type {string} */ day) => {
    current = day;
    if (picking === "in" || day <= from) {
      from = day;
      if (to <= from) to = "";
      picking = "out";
    } else {
      to = day;
      picking = "in";
    }
    if (to) onChange(from, to);
    draw();
    focus(`[data-day="${day}"]`);
  };

  dialog.addEventListener("click", (e) => {
    const target = /** @type {HTMLElement} */ (e.target);
    const button = target.closest("button");
    if (target === dialog || button?.className === "cal-done") return dialog.close();
    if (!button) return;
    const { day, move, pick } = button.dataset;
    if (day) return choose(day);
    if (move) view = addMonths(view, +move);
    if (pick) {
      picking = pick;
      show(pick === "out" && to ? to : from);
    }
    draw();
    focus(move ? `[data-move="${move}"]:not(:disabled)` : `[data-pick="${pick}"]`);
  });

  dialog.addEventListener("keydown", (e) => {
    const day = /** @type {HTMLElement} */ (e.target).dataset.day;
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!day || !step) return;
    e.preventDefault();
    const next = add(day, step);
    if (next < today || next > lastDay) return;
    show(next);
    draw();
    focus(`[data-day="${next}"]`);
  });

  dialog.addEventListener("close", () => {
    dialog.remove();
    trigger.focus({ preventScroll: true });
  });

  // Start from the check-in month, so both dates are visible when there is room
  view = monthOf(from > lastDay ? lastDay : from);
  show(picking === "out" && to ? to : from);
  draw();
  document.body.append(dialog);
  dialog.showModal();
  focus(`[data-day="${current}"]`);

  if (matchMedia("(min-width: 900px)").matches) {
    const box = form.getBoundingClientRect();
    const { offsetWidth: width, offsetHeight: height } = dialog;
    const left = Math.min(trigger.getBoundingClientRect().left - 24, box.right - width);
    const fitsBelow = box.bottom + 12 + height <= innerHeight;
    const top = fitsBelow ? box.bottom + 12 : Math.max(12, box.top - height - 12);
    dialog.style.left = `${Math.max(12, left) + scrollX}px`;
    dialog.style.top = `${top + scrollY}px`;
  }
}
