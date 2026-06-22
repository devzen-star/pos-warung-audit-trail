// ===== Data Menu =====
const MENU = [
  { id: "nasi-goreng", name: "Nasi Goreng", price: 15000, desc: "Nasi goreng spesial" },
  { id: "mie-rebus", name: "Mie Rebus", price: 12000, desc: "Mie rebus hangat" },
  { id: "ayam-penyet", name: "Ayam Penyet", price: 25000, desc: "Ayam geprek pedas" },
  { id: "es-teh-manis", name: "Es Teh Manis", price: 8000, desc: "Segar & manis" },
  { id: "kopi-hitam", name: "Kopi Hitam", price: 12000, desc: "Panas atau hangat" },
  { id: "kerupuk", name: "Kerupuk", price: 5000, desc: "Kerupuk renyah" }
];

const STORAGE_KEY = "pos_warung_harian_total";
const HISTORY_KEY = "pos_warung_transaksi_log"; // Kunci penyimpanan baru untuk riwayat
const cart = new Map(); // id -> { id, name, price, qty }

// ===== DOM Elements =====
const menuContainer = document.getElementById("menu-container");
const cartList = document.getElementById("cart-list");
const cartItemsCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const grandTotalEl = document.getElementById("grand-total");
const todayIncomeEl = document.getElementById("today-income");
const payBtn = document.getElementById("pay-btn");
const resetIncomeBtn = document.getElementById("reset-income-btn");
const historyTableBody = document.getElementById("history-table-body");
const clearHistoryBtn = document.getElementById("clear-history-btn");

// ===== Helpers =====
function formatRupiah(amount) {
  return "Rp" + (Number(amount) || 0).toLocaleString("id-ID");
}

function loadTodayIncome() {
  return Number(localStorage.getItem(STORAGE_KEY)) || 0;
}

function saveTodayIncome(amount) {
  localStorage.setItem(STORAGE_KEY, String(amount));
}

// Mengambil data riwayat transaksi dari localStorage
function loadHistory() {
  const raw = localStorage.getItem(HISTORY_KEY);
  return raw ? JSON.parse(raw) : [];
}

// Menyimpan data riwayat transaksi ke localStorage
function saveHistory(historyArray) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(historyArray));
}

// ===== Cart Logic =====
function calcCartTotal() {
  let t = 0;
  for (const item of cart.values()) {
    t += item.price * item.qty;
  }
  return t;
}

function calcCartItemCount() {
  let c = 0;
  for (const item of cart.values()) {
    c += item.qty;
  }
  return c;
}

function addToCart(id) {
  const menuItem = MENU.find((m) => m.id === id);
  if (!menuItem) return;

  if (cart.has(id)) {
    const existing = cart.get(id);
    cart.set(id, { ...existing, qty: existing.qty + 1 });
  } else {
    cart.set(id, { ...menuItem, qty: 1 });
  }
  updateCartUI();
}

function clearCart() {
  cart.clear();
  updateCartUI();
}

function kurangiDariKeranjang(id) {
  if (!cart.has(id)) return;

  const existing = cart.get(id);
  if (existing.qty > 1) {
    cart.set(id, { ...existing, qty: existing.qty - 1 });
  } else {
    cart.delete(id);
  }
  updateCartUI();
}

function hapusTotalDariKeranjang(id) {
  if (cart.has(id)) {
    cart.delete(id);
  }
  updateCartUI();
}

// ===== UI Renders =====
function renderMenu() {
  menuContainer.innerHTML = "";
  MENU.forEach((item) => {
    const card = document.createElement("div");
    card.className = "flex justify-between items-center p-4 bg-white rounded-2xl border border-slate-200 shadow-sm";
    card.innerHTML = `
      <div>
        <div class="font-bold text-slate-700">${item.name}</div>
        <div class="text-xs text-slate-400 mt-0.5">${item.desc}</div>
        <div class="text-sm text-emerald-600 font-black mt-1">${formatRupiah(item.price)}</div>
      </div>
      <button onclick="addToCart('${item.id}')" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded-xl text-xs transition cursor-pointer shadow-sm">
        + Tambah
      </button>
    `;
    menuContainer.appendChild(card);
  });
}

function renderCart() {
  cartList.innerHTML = "";
  if (cart.size === 0) {
    cartList.innerHTML = `<div class="text-slate-500 italic py-2 text-center">Belum ada pesanan...</div>`;
    return;
  }

  for (const item of cart.values()) {
    const row = document.createElement("div");
    row.className = "flex justify-between items-center bg-slate-800/50 p-2 rounded-xl mb-1 text-slate-200 gap-2";
    row.innerHTML = `
      <div class="flex-1 min-w-0">
        <span class="font-medium block truncate">• ${item.name}</span>
        <span class="text-slate-400 text-[10px] block pl-2">Harga: ${formatRupiah(item.price)}</span>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <button onclick="kurangiDariKeranjang('${item.id}')" class="text-amber-400 hover:text-amber-500 font-bold px-1.5 py-0.5 bg-amber-500/10 rounded cursor-pointer">
          ➖
        </button>
        <span class="bg-slate-700 px-2 py-0.5 rounded text-amber-400 font-bold text-xs">x${item.qty}</span>
        <span class="font-semibold text-slate-300 text-xs">${formatRupiah(item.price * item.qty)}</span>
        <button onclick="hapusTotalDariKeranjang('${item.id}')" class="text-rose-400 hover:text-rose-600 font-black px-1.5 py-0.5 bg-rose-500/10 rounded cursor-pointer">
          ✕
        </button>
      </div>
    `;
    cartList.appendChild(row);
  }
}

// Fungsi baru untuk merender tabel riwayat transaksi ke layar
function renderHistoryUI() {
  const history = loadHistory();
  historyTableBody.innerHTML = "";

  if (history.length === 0) {
    historyTableBody.innerHTML = `
      <tr>
        <td colspan="3" class="p-4 text-center text-slate-400 italic">Belum ada riwayat transaksi hari ini.</td>
      </tr>
    `;
    return;
  }

  // Menampilkan riwayat transaksi terbaru di urutan paling atas
  history.reverse().forEach((tx) => {
    const tr = document.createElement("tr");
    tr.className = "hover:bg-slate-50/80 transition";
    tr.innerHTML = `
      <td class="p-3 font-mono text-xs text-slate-500">${tx.time}</td>
      <td class="p-3 font-medium text-slate-700">${tx.items}</td>
      <td class="p-3 text-right font-bold text-slate-900">${formatRupiah(tx.total)}</td>
    `;
    historyTableBody.appendChild(tr);
  });
}

function updateCartUI() {
  const total = calcCartTotal();
  const count = calcCartItemCount();

  cartItemsCountEl.textContent = `${count} item`;
  cartTotalEl.textContent = formatRupiah(total);
  grandTotalEl.textContent = formatRupiah(total);

  payBtn.disabled = total <= 0;
  renderCart();
}

// ===== Payments / Income =====
function handlePayAndSave() {
  const total = calcCartTotal();
  if (total <= 0) return;

  const setuju = confirm(`Total Belanjaan: ${formatRupiah(total)}\nApakah ingin menyelesaikan pembayaran dan CETAK STRUK?`);
  if (!setuju) return;

  // --- LOGIKA BARU: Ambil ringkasan barang yang dibeli untuk dimasukkan ke Log ---
  const itemSummaryArray = [];
  for (const item of cart.values()) {
    itemSummaryArray.push(`${item.name} (x${item.qty})`);
  }
  const itemsText = itemSummaryArray.join(", ");

  // Dapatkan waktu saat ini secara real-time (Jam:Menit:Detik)
  const now = new Date();
  const timeString = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  // Masukkan data transaksi baru ke dalam array riwayat
  const history = loadHistory();
  history.push({
    time: timeString,
    items: itemsText,
    total: total
  });
  saveHistory(history);
  // -----------------------------------------------------------------------------

  const today = loadTodayIncome();
  const next = today + total;
  saveTodayIncome(next);
  
  updateTodayIncomeUI();
  window.print();
  clearCart();
  renderHistoryUI(); // Perbarui tabel riwayat di layar
}

function updateTodayIncomeUI() {
  const today = loadTodayIncome();
  todayIncomeEl.textContent = formatRupiah(today);
}

function handleResetIncome() {
  const ok = confirm("Apakah Anda yakin ingin menghapus TOTAL PENDAPATAN hari ini?");
  if (!ok) return;
  localStorage.removeItem(STORAGE_KEY);
  updateTodayIncomeUI();
}

function handleClearHistory() {
  const ok = confirm("Apakah Anda yakin ingin menghapus semua LOG RIWAYAT transaksi?");
  if (!ok) return;
  localStorage.removeItem(HISTORY_KEY);
  renderHistoryUI();
}

// ===== Event Listeners =====
payBtn.addEventListener("click", handlePayAndSave);
resetIncomeBtn.addEventListener("click", handleResetIncome);
clearHistoryBtn.addEventListener("click", handleClearHistory);

// ===== Initial Load =====
renderMenu();
updateTodayIncomeUI();
updateCartUI();
renderHistoryUI(); // Jalankan tabel riwayat saat aplikasi pertama kali dibuka