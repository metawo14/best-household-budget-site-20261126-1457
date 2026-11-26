/* SakuKeluarga — logika situs.
   Satu sumber kebenaran: daftar transaksi di state. Setiap angka yang tampil
   (total pemasukan, total pengeluaran, sisa, per kategori, laporan) dihitung
   ulang dari baris-baris itu setiap kali ada perubahan, jadi total selalu
   sama dengan jumlah barisnya. Tidak ada network, tidak ada penyimpanan
   luar: semua perubahan hidup selama halaman ini dibuka. */
"use strict";

/* ---------- keadaan ---------- */
const state = {
  transactions: DATA.transactions.map(function (t) { return { id: t.id, date: t.date, desc: t.desc, category: t.category, kind: t.kind, amount: t.amount }; }),
  budgets: {},
  goals: DATA.goals.map(function (g) { return { id: g.id, name: g.name, target: g.target, saved: g.saved, note: g.note }; }),
  nextId: 1000,
  filterCategory: "semua",
  filterMonth: "2026-11",
  filterText: "",
  editingId: null
};
DATA.categories.forEach(function (c) { state.budgets[c.id] = c.budget; });

/* ---------- format ---------- */
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const MONTHS_FULL = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

function groupThousands(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function rupiah(n) {
  if (n < 0) return "-Rp" + groupThousands(-n);
  return "Rp" + groupThousands(n);
}
function signedRupiah(n) {
  if (n > 0) return "+Rp" + groupThousands(n);
  if (n < 0) return "-Rp" + groupThousands(-n);
  return "Rp0";
}
function pct1(x) {
  return String(Math.round(x * 10) / 10).replace(".", ",") + "%";
}
function fmtDate(iso) {
  const parts = iso.split("-");
  return Number(parts[2]) + " " + MONTHS_SHORT[Number(parts[1]) - 1] + " " + parts[0];
}
function monthLabel(isoMonth) {
  const parts = isoMonth.split("-");
  return MONTHS_FULL[Number(parts[1]) - 1] + " " + parts[0];
}
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function catLabel(id) {
  if (id === "pemasukan") return "Pemasukan";
  const found = DATA.categories.find(function (c) { return c.id === id; });
  return found ? found.label : id;
}
function catColor(id) {
  const found = DATA.categories.find(function (c) { return c.id === id; });
  return found ? found.color : "#64748b";
}

/* ---------- hitungan ---------- */
function monthOf(iso) { return iso.slice(0, 7); }

function monthTotals(isoMonth) {
  const byCategory = {};
  DATA.categories.forEach(function (c) { byCategory[c.id] = 0; });
  let income = 0;
  let expense = 0;
  state.transactions.forEach(function (t) {
    if (monthOf(t.date) !== isoMonth) return;
    if (t.kind === "income") {
      income += t.amount;
    } else {
      expense += t.amount;
      if (byCategory[t.category] !== undefined) byCategory[t.category] += t.amount;
    }
  });
  return { income: income, expense: expense, remaining: income - expense, byCategory: byCategory };
}

function totalBudget() {
  return DATA.categories.reduce(function (sum, c) { return sum + state.budgets[c.id]; }, 0);
}

function $(id) { return document.getElementById(id); }

function setStatus(text) {
  $("status").textContent = text;
}

/* ---------- ringkasan ---------- */
function renderSummary() {
  const nov = monthTotals("2026-11");
  const okt = monthTotals("2026-10");
  $("stat-income").textContent = rupiah(nov.income);
  $("stat-expense").textContent = rupiah(nov.expense);
  $("stat-remaining").textContent = rupiah(nov.remaining);
  $("stat-remaining-sub").textContent = "Tingkat menabung: " + pct1(nov.income === 0 ? 0 : (nov.remaining / nov.income) * 100) + " dari pemasukan";

  const budget = totalBudget();
  const usedPct = budget === 0 ? 0 : (nov.expense / budget) * 100;
  $("usage-bar").style.width = Math.min(100, usedPct) + "%";
  $("usage-bar").classList.toggle("over", usedPct > 100);
  $("usage-text").textContent = rupiah(nov.expense) + " dari anggaran " + rupiah(budget) + " (" + pct1(usedPct) + " terpakai, sisa " + rupiah(budget - nov.expense) + ")";

  const top = DATA.categories
    .map(function (c) { return { label: c.label, color: c.color, amount: nov.byCategory[c.id] }; })
    .sort(function (a, b) { return b.amount - a.amount; })
    .slice(0, 3);
  $("top-categories").innerHTML = top.map(function (t, i) {
    return "<li><span class=\"dot\" style=\"background:" + t.color + "\"></span>" +
      "<span class=\"top-name\">" + (i + 1) + ". " + t.label + "</span>" +
      "<span class=\"top-amount\">" + rupiah(t.amount) + "</span></li>";
  }).join("");

  const diff = nov.expense - okt.expense;
  const diffPct = okt.expense === 0 ? 0 : (diff / okt.expense) * 100;
  const direction = diff > 0 ? "naik" : diff < 0 ? "turun" : "sama";
  $("month-compare").textContent = "Dibanding Oktober 2026 (" + rupiah(okt.expense) + "), pengeluaran bulan ini " +
    direction + " " + rupiah(Math.abs(diff)) + " (" + pct1(Math.abs(diffPct)) + "). Pemasukan bulan lalu " +
    rupiah(okt.income) + ", sisa " + rupiah(okt.remaining) + ".";
}

/* ---------- pemasukan ---------- */
function renderIncome() {
  const rows = state.transactions
    .filter(function (t) { return t.kind === "income" && monthOf(t.date) === "2026-11"; })
    .sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
  const total = rows.reduce(function (s, t) { return s + t.amount; }, 0);
  $("income-rows").innerHTML = rows.length === 0
    ? "<tr><td colspan=\"3\">Belum ada pemasukan bulan ini. Tambahkan sumber pemasukan lewat formulir di bawah.</td></tr>"
    : rows.map(function (t) {
    return "<tr><td>" + fmtDate(t.date) + "</td><td>" + esc(t.desc) + "</td><td class=\"num\">" + rupiah(t.amount) + "</td></tr>";
  }).join("");
  $("income-total").textContent = rupiah(total);
  $("income-count").textContent = rows.length + " sumber pemasukan";
}

/* ---------- pengeluaran per kategori ---------- */
function renderExpenses() {
  const nov = monthTotals("2026-11");
  $("expense-grid").innerHTML = DATA.categories.map(function (c) {
    const spent = nov.byCategory[c.id];
    const count = state.transactions.filter(function (t) {
      return t.kind === "expense" && t.category === c.id && monthOf(t.date) === "2026-11";
    }).length;
    const share = nov.expense === 0 ? 0 : (spent / nov.expense) * 100;
    const budgetPct = state.budgets[c.id] === 0 ? 0 : (spent / state.budgets[c.id]) * 100;
    return "<article class=\"cat-card\">" +
      "<h3><span class=\"dot\" style=\"background:" + c.color + "\"></span>" + c.label + "</h3>" +
      "<p class=\"cat-amount\">" + rupiah(spent) + "</p>" +
      "<p class=\"cat-sub\">" + count + " transaksi &middot; " + pct1(share) + " dari pengeluaran</p>" +
      "<div class=\"bar\"><span style=\"width:" + Math.min(100, budgetPct) + "%;background:" + c.color + "\"></span></div>" +
      "<p class=\"cat-sub\">" + pct1(budgetPct) + " dari anggaran " + rupiah(state.budgets[c.id]) + "</p>" +
      "</article>";
  }).join("");
}

/* ---------- anggaran ---------- */
function renderBudgets() {
  const nov = monthTotals("2026-11");
  $("budget-rows").innerHTML = DATA.categories.map(function (c) {
    const spent = nov.byCategory[c.id];
    const limit = state.budgets[c.id];
    const left = limit - spent;
    const usedPct = limit === 0 ? 0 : (spent / limit) * 100;
    const over = spent > limit;
    return "<tr>" +
      "<td><span class=\"dot\" style=\"background:" + c.color + "\"></span> " + c.label + "</td>" +
      "<td class=\"num\">" + rupiah(spent) + "</td>" +
      "<td><label class=\"visually-hidden\" for=\"budget-" + c.id + "\">Batas " + c.label + "</label>" +
      "<input id=\"budget-" + c.id + "\" class=\"money-input\" type=\"number\" min=\"0\" step=\"1000\" value=\"" + limit + "\">" +
      " <button type=\"button\" data-action=\"save-budget\" data-id=\"" + c.id + "\">Simpan</button></td>" +
      "<td class=\"num " + (over ? "over-text" : "") + "\">" + rupiah(left) + "</td>" +
      "<td><div class=\"bar\"><span class=\"" + (over ? "over" : "") + "\" style=\"width:" + Math.min(100, usedPct) + "%;background:" + (over ? "#b3382e" : c.color) + "\"></span></div>" +
      "<span class=\"pct\">" + pct1(usedPct) + (over ? " &middot; lewat batas" : "") + "</span></td>" +
      "</tr>";
  }).join("");
  const budget = totalBudget();
  $("budget-total-spent").textContent = rupiah(nov.expense);
  $("budget-total-limit").textContent = rupiah(budget);
  $("budget-total-left").textContent = rupiah(budget - nov.expense);
  $("budget-total-pct").textContent = pct1(budget === 0 ? 0 : (nov.expense / budget) * 100);
}

/* ---------- tujuan tabungan ---------- */
function renderGoals() {
  $("goal-list").innerHTML = state.goals.map(function (g) {
    const pct = g.target === 0 ? 0 : (g.saved / g.target) * 100;
    const left = g.target - g.saved;
    const done = g.saved >= g.target;
    return "<article class=\"goal-card\">" +
      "<h3>" + esc(g.name) + "</h3>" +
      "<p class=\"goal-note\">" + esc(g.note) + "</p>" +
      "<p class=\"goal-amount\">" + rupiah(g.saved) + " <span>dari " + rupiah(g.target) + "</span></p>" +
      "<div class=\"bar big\"><span style=\"width:" + Math.min(100, pct) + "%\"></span></div>" +
      "<p class=\"goal-sub\">" + pct1(pct) + " tercapai &middot; " + (done ? "target tercapai!" : "kurang " + rupiah(left)) + "</p>" +
      "<div class=\"goal-add\">" +
      "<label class=\"visually-hidden\" for=\"goal-" + g.id + "\">Tambah tabungan " + esc(g.name) + "</label>" +
      "<input id=\"goal-" + g.id + "\" class=\"money-input\" type=\"number\" min=\"1000\" step=\"1000\" placeholder=\"Jumlah (Rp)\">" +
      " <button type=\"button\" data-action=\"add-goal\" data-id=\"" + g.id + "\">Tambah tabungan</button>" +
      "</div></article>";
  }).join("");
}

/* ---------- transaksi ---------- */
function visibleTransactions() {
  const text = state.filterText.trim().toLowerCase();
  return state.transactions
    .filter(function (t) {
      if (state.filterCategory !== "semua" && t.category !== state.filterCategory) return false;
      if (state.filterMonth !== "semua" && monthOf(t.date) !== state.filterMonth) return false;
      if (text !== "" && t.desc.toLowerCase().indexOf(text) < 0) return false;
      return true;
    })
    .sort(function (a, b) {
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return a.id < b.id ? 1 : -1;
    });
}

function renderTransactions() {
  const rows = visibleTransactions();
  $("tx-count").textContent = "Menampilkan " + rows.length + " dari " + state.transactions.length + " transaksi";
  if (rows.length === 0) {
    $("tx-rows").innerHTML = "<tr><td colspan=\"6\">Tidak ada transaksi yang cocok dengan saringan ini. Ubah kategori, bulan, atau kata kunci pencariannya.</td></tr>";
    return;
  }
  $("tx-rows").innerHTML = rows.map(function (t) {
    if (state.editingId === t.id) {
      const catOptions = (t.kind === "income" ? ["pemasukan"] : DATA.categories.map(function (c) { return c.id; }))
        .map(function (id) { return "<option value=\"" + id + "\"" + (t.category === id ? " selected" : "") + ">" + catLabel(id) + "</option>"; }).join("");
      return "<tr class=\"editing\">" +
        "<td><input id=\"ed-date\" type=\"date\" value=\"" + t.date + "\"></td>" +
        "<td><input id=\"ed-desc\" type=\"text\" value=\"" + esc(t.desc) + "\"></td>" +
        "<td><select id=\"ed-category\">" + catOptions + "</select></td>" +
        "<td><input id=\"ed-amount\" class=\"money-input\" type=\"number\" min=\"0\" step=\"1000\" value=\"" + t.amount + "\"></td>" +
        "<td><span class=\"kind " + t.kind + "\">" + (t.kind === "income" ? "Pemasukan" : "Pengeluaran") + "</span></td>" +
        "<td class=\"actions\"><button type=\"button\" data-action=\"save-edit\" data-id=\"" + t.id + "\">Simpan</button> " +
        "<button type=\"button\" data-action=\"cancel-edit\">Batal</button></td></tr>";
    }
    return "<tr>" +
      "<td>" + fmtDate(t.date) + "</td>" +
      "<td>" + esc(t.desc) + "</td>" +
      "<td><span class=\"dot\" style=\"background:" + catColor(t.category) + "\"></span> " + catLabel(t.category) + "</td>" +
      "<td class=\"num\">" + rupiah(t.amount) + "</td>" +
      "<td><span class=\"kind " + t.kind + "\">" + (t.kind === "income" ? "Pemasukan" : "Pengeluaran") + "</span></td>" +
      "<td class=\"actions\"><button type=\"button\" data-action=\"edit\" data-id=\"" + t.id + "\">Ubah</button> " +
      "<button type=\"button\" data-action=\"delete\" data-id=\"" + t.id + "\">Hapus</button></td></tr>";
  }).join("");
}

function renderAll() {
  renderSummary();
  renderIncome();
  renderExpenses();
  renderBudgets();
  renderGoals();
  renderTransactions();
  renderReport();
}

/* ---------- laporan ---------- */
function renderReport() {
  const nov = monthTotals("2026-11");
  const okt = monthTotals("2026-10");
  const maxVal = Math.max.apply(null, DATA.categories.map(function (c) {
    return Math.max(nov.byCategory[c.id], okt.byCategory[c.id]);
  }).concat([1]));
  $("report-chart").innerHTML = DATA.categories.map(function (c) {
    const a = nov.byCategory[c.id];
    const b = okt.byCategory[c.id];
    return "<div class=\"chart-row\">" +
      "<div class=\"chart-label\"><span class=\"dot\" style=\"background:" + c.color + "\"></span>" + c.label + "</div>" +
      "<div class=\"chart-bars\">" +
      "<div class=\"chart-bar-line\"><span class=\"chart-bar\" style=\"width:" + (a / maxVal * 100) + "%;background:" + c.color + "\"></span><span class=\"chart-value\">" + rupiah(a) + "</span></div>" +
      "<div class=\"chart-bar-line oct\"><span class=\"chart-bar\" style=\"width:" + (b / maxVal * 100) + "%;background:#b8b09a\"></span><span class=\"chart-value\">" + rupiah(b) + "</span></div>" +
      "</div></div>";
  }).join("") +
  "<p class=\"chart-legend\"><span class=\"legend-now\">&#9632;</span> November 2026 &nbsp; <span class=\"legend-prev\">&#9632;</span> Oktober 2026</p>";

  $("report-rows").innerHTML = DATA.categories.map(function (c) {
    const a = nov.byCategory[c.id];
    const b = okt.byCategory[c.id];
    const diff = a - b;
    const diffPct = b === 0 ? 0 : (diff / b) * 100;
    const arrow = diff > 0 ? "naik" : diff < 0 ? "turun" : "tetap";
    return "<tr><td><span class=\"dot\" style=\"background:" + c.color + "\"></span> " + c.label + "</td>" +
      "<td class=\"num\">" + rupiah(a) + "</td><td class=\"num\">" + rupiah(b) + "</td>" +
      "<td class=\"num\">" + signedRupiah(diff) + "</td><td class=\"num\">" + pct1(Math.abs(diffPct)) + " " + arrow + "</td></tr>";
  }).join("");
  $("report-total-nov").textContent = rupiah(nov.expense);
  $("report-total-okt").textContent = rupiah(okt.expense);
  $("report-total-diff").textContent = signedRupiah(nov.expense - okt.expense);

  const changes = DATA.categories.map(function (c) {
    return { label: c.label, diff: nov.byCategory[c.id] - okt.byCategory[c.id] };
  }).sort(function (a, b) { return b.diff - a.diff; });
  const biggestUp = changes[0];
  const biggestDown = changes[changes.length - 1];
  const notes = [];
  notes.push("Pengeluaran November " + rupiah(nov.expense) + ", dibanding Oktober " + rupiah(okt.expense) +
    " (" + signedRupiah(nov.expense - okt.expense) + ").");
  if (biggestUp.diff > 0) notes.push("Kenaikan terbesar: " + biggestUp.label + " (" + signedRupiah(biggestUp.diff) + ").");
  if (biggestDown.diff < 0) notes.push("Penurunan terbesar: " + biggestDown.label + " (" + signedRupiah(biggestDown.diff) + ").");
  const over = DATA.categories.filter(function (c) { return nov.byCategory[c.id] > state.budgets[c.id]; });
  if (over.length === 0) {
    notes.push("Tidak ada kategori yang melewati batas anggarannya bulan ini. Tabungan tepat mencapai batas " + rupiah(state.budgets.tabungan) + ".");
  } else {
    notes.push("Lewat batas anggaran: " + over.map(function (c) { return c.label; }).join(", ") + ".");
  }
  notes.push("Sisa uang bulan ini " + rupiah(nov.remaining) + " (" + pct1(nov.income === 0 ? 0 : (nov.remaining / nov.income) * 100) +
    " dari pemasukan), naik dari sisa Oktober " + rupiah(okt.remaining) + ".");
  $("report-notes").innerHTML = notes.map(function (n) { return "<li>" + n + "</li>"; }).join("");
}

/* ---------- aksi ---------- */
function addTransaction(date, desc, category, kind, amount) {
  const id = "t" + String(state.nextId++);
  state.transactions.push({ id: id, date: date, desc: desc, category: category, kind: kind, amount: amount });
  return id;
}

function bind() {
  $("form-income").addEventListener("submit", function (ev) {
    ev.preventDefault();
    const name = $("inc-name").value.trim();
    const amount = Math.floor(Number($("inc-amount").value));
    if (name === "" || !(amount > 0)) { setStatus("Isi nama sumber dan jumlah pemasukan yang benar."); return; }
    addTransaction(DATA.todayISO, name, "pemasukan", "income", amount);
    $("inc-name").value = "";
    $("inc-amount").value = "";
    renderAll();
    setStatus("Pemasukan \"" + name + "\" sebesar " + rupiah(amount) + " ditambahkan.");
  });

  $("form-tx").addEventListener("submit", function (ev) {
    ev.preventDefault();
    const date = $("tx-date").value;
    const desc = $("tx-desc").value.trim();
    const category = $("tx-category").value;
    const kind = $("tx-kind").value;
    const amount = Math.floor(Number($("tx-amount").value));
    if (!date || desc === "" || !(amount > 0)) { setStatus("Lengkapi tanggal, keterangan, dan jumlah transaksi."); return; }
    addTransaction(date, desc, kind === "income" ? "pemasukan" : category, kind, amount);
    $("tx-desc").value = "";
    $("tx-amount").value = "";
    renderAll();
    setStatus("Transaksi \"" + desc + "\" sebesar " + rupiah(amount) + " ditambahkan.");
  });

  $("filter-category").addEventListener("change", function () { state.filterCategory = $("filter-category").value; renderTransactions(); });
  $("filter-month").addEventListener("change", function () { state.filterMonth = $("filter-month").value; renderTransactions(); });
  $("filter-text").addEventListener("input", function () { state.filterText = $("filter-text").value; renderTransactions(); });

  $("tx-rows").addEventListener("click", function (ev) {
    const btn = ev.target.closest("button[data-action]");
    if (!btn) return;
    const action = btn.getAttribute("data-action");
    const id = btn.getAttribute("data-id");
    if (action === "delete") {
      const t = state.transactions.find(function (x) { return x.id === id; });
      state.transactions = state.transactions.filter(function (x) { return x.id !== id; });
      if (state.editingId === id) state.editingId = null;
      renderAll();
      setStatus(t ? "Transaksi \"" + t.desc + "\" dihapus." : "Transaksi dihapus.");
    } else if (action === "edit") {
      state.editingId = id;
      renderTransactions();
    } else if (action === "cancel-edit") {
      state.editingId = null;
      renderTransactions();
    } else if (action === "save-edit") {
      const t = state.transactions.find(function (x) { return x.id === id; });
      if (!t) return;
      const date = $("ed-date").value;
      const desc = $("ed-desc").value.trim();
      const category = $("ed-category").value;
      const amount = Math.floor(Number($("ed-amount").value));
      if (!date || desc === "" || !(amount > 0)) { setStatus("Isi tanggal, keterangan, dan jumlah yang benar."); return; }
      t.date = date; t.desc = desc; t.category = category; t.amount = amount;
      state.editingId = null;
      renderAll();
      setStatus("Transaksi \"" + desc + "\" diubah menjadi " + rupiah(amount) + ".");
    }
  });

  $("budget-rows").addEventListener("click", function (ev) {
    const btn = ev.target.closest("button[data-action=\"save-budget\"]");
    if (!btn) return;
    const id = btn.getAttribute("data-id");
    const value = Math.floor(Number($("budget-" + id).value));
    if (!(value >= 0)) { setStatus("Batas anggaran harus angka 0 atau lebih."); return; }
    state.budgets[id] = value;
    renderAll();
    setStatus("Batas anggaran " + catLabel(id) + " diubah menjadi " + rupiah(value) + ".");
  });

  $("goal-list").addEventListener("click", function (ev) {
    const btn = ev.target.closest("button[data-action=\"add-goal\"]");
    if (!btn) return;
    const id = btn.getAttribute("data-id");
    const goal = state.goals.find(function (g) { return g.id === id; });
    if (!goal) return;
    const amount = Math.floor(Number($("goal-" + id).value));
    if (!(amount > 0)) { setStatus("Isi jumlah tabungan yang ditambahkan."); return; }
    goal.saved += amount;
    addTransaction(DATA.todayISO, "Tabungan: " + goal.name, "tabungan", "expense", amount);
    $("goal-" + id).value = "";
    renderAll();
    setStatus(rupiah(amount) + " ditambahkan ke " + goal.name + " (terkumpul " + rupiah(goal.saved) + ").");
  });

  window.addEventListener("hashchange", markNav);
}

function markNav() {
  const hash = window.location.hash || "#ringkasan";
  document.querySelectorAll(".site-nav a").forEach(function (a) {
    if (a.getAttribute("href") === hash) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

/* Saat halaman dibuka dengan #bagian di alamat, peramban menggulir sebelum
   isi yang dibuat JavaScript selesai dirender, sehingga posisinya meleset.
   Setelah semua dirender, gulir ulang ke bagian itu secara langsung. */
function scrollToHash() {
  const hash = window.location.hash;
  if (!hash) return;
  const el = document.querySelector(hash);
  if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
}

bind();
renderAll();
markNav();
scrollToHash();
