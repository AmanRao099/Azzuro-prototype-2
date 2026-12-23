(() => {
  const $ = (id) => document.getElementById(id);
  const form = $("book"), from = $("checkIn"), to = $("checkOut"), guests = $("guests");
  const query = new URLSearchParams(location.search);
  const isDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v || "");
  const add = (date, days) => new Date(Date.parse(date) + days * 864e5).toISOString().slice(0, 10);
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Australia/Sydney" }).format(new Date());
  const pretty = (date) => new Date(date).toLocaleDateString("en-AU", { day: "numeric", month: "short", timeZone: "UTC" });

  // Dates from the ad link if there are any, otherwise tomorrow for two nights
  const askedIn = query.get("checkIn"), askedOut = query.get("checkOut"), askedGuests = query.get("guests");
  if (isDate(askedIn) && askedIn >= today) from.value = askedIn;
  else if (!from.value || from.value < today) from.value = add(today, 1);
  if (isDate(askedOut)) to.value = askedOut;
  if (/^[1-8]$/.test(askedGuests || "")) guests.value = askedGuests;

  // An ad link can choose the hotel: ?location=potts-point
  const where = $("where");
  const asked = [...where.options].find((o) => o.dataset.id && o.dataset.id === query.get("location"));
  if (asked) where.value = asked.value;
  form.addEventListener("submit", (e) => {
    if (!e.submitter || !("go" in e.submitter.dataset)) return; // A hotel's own button already knows where to go
    if (where.value) return (form.action = where.value);
    e.preventDefault();
    $("locations").scrollIntoView();
  });

  const update = () => {
    document.querySelectorAll("[data-go]").forEach((b) => (b.textContent = where.value ? "See prices" : "See locations"));
    if (from.value) {
      to.min = add(from.value, 1);
      if (!to.value || to.value <= from.value) to.value = add(from.value, from.dataset.touched ? 1 : 2);
    }
    if (!from.value || !to.value) return;
    const summary = `${pretty(from.value)} to ${pretty(to.value)}, ${guests.value} ${guests.value === "1" ? "guest" : "guests"}`;
    document.querySelectorAll("[data-trip]").forEach((el) => (el.textContent = summary));
  };
  from.min = today;
  form.addEventListener("change", (e) => {
    if (e.target === from) from.dataset.touched = "1";
    update();
  });
  update();

  // Carry campaign tags through to the booking page
  query.forEach((value, name) => {
    if (!/^(utm_\w+|gclid|gbraid|wbraid|fbclid|ttclid|msclkid)$/.test(name)) return;
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    form.append(input);
  });

  // Phone booking bar: hidden while the form, the hotels or the closing section is in view
  const seen = new Map();
  const bar = $("bar");
  const watch = new IntersectionObserver((entries) => {
    entries.forEach((e) => seen.set(e.target, e.isIntersecting || (e.target === form && e.boundingClientRect.top > 0)));
    bar.classList.toggle("on", ![...seen.values()].includes(true));
  });
  watch.observe(form);
  watch.observe($("locations"));
  watch.observe($("closing"));
})();
