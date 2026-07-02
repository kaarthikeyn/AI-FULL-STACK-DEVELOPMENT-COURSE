/* ============================================================
   FinTrack — Personal Finance Budgeting
   ============================================================ */

// ===== STATE =====
let expenses = JSON.parse(localStorage.getItem('ft_expenses')) || [];
let monthlyIncome = parseFloat(localStorage.getItem('ft_income')) || 0;
let editingId = null;
let deletingId = null;
let pieChart = null;
let toastTimer = null;

// ===== CHART COLORS =====
const CHART_COLORS = [
  '#6c63ff','#3b82f6','#f97316','#ec4899','#14b8a6',
  '#f59e0b','#8b5cf6','#06b6d4','#ef4444','#84cc16',
  '#a855f7','#0ea5e9','#fb923c','#e879f9','#34d399'
];

// ===== STORAGE =====
const save = () => {
  localStorage.setItem('ft_expenses', JSON.stringify(expenses));
  localStorage.setItem('ft_income', monthlyIncome.toString());
};

// ===== FORMATTING =====
const fmt = (n) =>
  '₹' + parseFloat(n || 0).toLocaleString('en-IN', {
    minimumFractionDigits: 2, maximumFractionDigits: 2
  });

const fmtDate = (str) => {
  if (!str) return '—';
  const [y, m, d] = str.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${d} ${months[parseInt(m,10)-1]} ${y}`;
};

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,7);

// ===== DATE HELPERS =====
const todayStr = () => new Date().toISOString().split('T')[0];

const parseDate = (str) => str ? new Date(str + 'T00:00:00') : null;

const isToday = (str) => str === todayStr();

const isThisWeek = (str) => {
  if (!str) return false;
  const d = parseDate(str);
  const now = new Date();
  const day = now.getDay();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - day);
  weekStart.setHours(0,0,0,0);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  weekEnd.setHours(23,59,59,999);
  return d >= weekStart && d <= weekEnd;
};

const isThisMonth = (str) => {
  if (!str) return false;
  const d = parseDate(str);
  const now = new Date();
  return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
};

const isPast = (str) => {
  if (!str) return false;
  return parseDate(str) < new Date(new Date().setHours(0,0,0,0));
};

// ===== TOTALS =====
const calcTotals = () => {
  const daily = expenses
    .filter(e => isToday(e.billDate))
    .reduce((s, e) => s + parseFloat(e.cost || 0), 0);

  const weekly = expenses
    .filter(e => isThisWeek(e.billDate))
    .reduce((s, e) => s + parseFloat(e.cost || 0), 0);

  // Monthly = all "monthly" cycle + one-time expenses this month (de-duped by id)
  const monthlySet = new Set();
  let monthly = 0;
  expenses.forEach(e => {
    if (!monthlySet.has(e.id)) {
      if (e.paymentCycle === 'monthly' || isThisMonth(e.billDate)) {
        monthly += parseFloat(e.cost || 0);
        monthlySet.add(e.id);
      }
    }
  });

  const saving = monthlyIncome - monthly;

  document.getElementById('dailyTotal').textContent = fmt(daily);
  document.getElementById('weeklyTotal').textContent = fmt(weekly);
  document.getElementById('monthlyTotal').textContent = fmt(monthly);

  const savEl = document.getElementById('monthlySaving');
  savEl.textContent = fmt(Math.max(0, saving));
  savEl.style.color = saving < 0 ? 'var(--red)' : '';

  return { daily, weekly, monthly, saving };
};

// ===== PIE CHART =====
const buildChart = () => {
  const monthlyExp = expenses.filter(
    e => e.paymentCycle === 'monthly' || isThisMonth(e.billDate)
  );

  // Group by name
  const grouped = {};
  monthlyExp.forEach(e => {
    const key = e.name || 'Unnamed';
    grouped[key] = (grouped[key] || 0) + parseFloat(e.cost || 0);
  });

  const labels = Object.keys(grouped);
  const data = Object.values(grouped);
  const totalExp = data.reduce((a, b) => a + b, 0);
  const saving = Math.max(0, monthlyIncome - totalExp);

  const allEmpty = data.every(v => v === 0) && saving === 0;

  document.getElementById('emptyChart').classList.toggle('hidden', !allEmpty);

  const ctx = document.getElementById('expenseChart').getContext('2d');
  if (pieChart) { pieChart.destroy(); pieChart = null; }

  if (allEmpty) return;

  const chartLabels = [...labels];
  const chartData = [...data];
  const chartColors = [...labels.map((_, i) => CHART_COLORS[i % CHART_COLORS.length])];

  if (saving > 0 || (monthlyIncome > 0 && data.length > 0)) {
    chartLabels.push('Monthly Saving');
    chartData.push(saving);
    chartColors.push('#22c55e');
  }

  const total = chartData.reduce((a, b) => a + b, 0);
  document.getElementById('chartSubtitle').textContent =
    `Total: ${fmt(total)} — ${chartLabels.length} categor${chartLabels.length === 1 ? 'y' : 'ies'}`;

  pieChart = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: chartLabels,
      datasets: [{
        data: chartData,
        backgroundColor: chartColors,
        borderWidth: 2,
        borderColor: '#fff',
        hoverOffset: 10
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 14,
            usePointStyle: true,
            pointStyle: 'circle',
            font: { size: 11 },
            generateLabels: (chart) => {
              const ds = chart.data.datasets[0];
              const tot = ds.data.reduce((a, b) => a + b, 0);
              return chart.data.labels.map((label, i) => ({
                text: `${label} — ${fmt(ds.data[i])} (${((ds.data[i]/tot)*100).toFixed(1)}%)`,
                fillStyle: ds.backgroundColor[i],
                strokeStyle: '#fff',
                pointStyle: 'circle',
                index: i
              }));
            }
          }
        },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
              const pct = ((ctx.raw / total) * 100).toFixed(1);
              return `  ${fmt(ctx.raw)}  (${pct}%)`;
            }
          }
        }
      }
    }
  });
};

// ===== BADGES =====
const paidBadge = (val) => {
  if (val === 'success') return '<span class="badge badge-paid-success">&#10003; Success</span>';
  if (val === 'failed')  return '<span class="badge badge-paid-failed">&#10007; Failed</span>';
  return '<span class="badge">—</span>';
};

const cycleBadge = (val) => {
  if (val === 'monthly')  return '<span class="badge badge-monthly">&#8635; Monthly</span>';
  if (val === 'one-time') return '<span class="badge badge-onetime">&#10033; One Time</span>';
  return '—';
};

const statusBadge = (val) => {
  const map = {
    'success':      '<span class="badge badge-status-success">&#10003; Success</span>',
    'pending':      '<span class="badge badge-status-pending">&#9646; Pending</span>',
    'due-date-end': '<span class="badge badge-status-due">&#9888; Due Date End</span>',
    'reminder':     '<span class="badge badge-status-reminder">&#128276; Reminder</span>',
  };
  return map[val] || '—';
};

// ===== FILTER STATE =====
const getFiltered = () => {
  const q       = document.getElementById('searchInput').value.trim().toLowerCase();
  const fPaid   = document.getElementById('filterPaid').value;
  const fCycle  = document.getElementById('filterCycle').value;
  const fStatus = document.getElementById('filterStatus').value;

  return expenses.filter(e => {
    if (q && !e.name.toLowerCase().includes(q)) return false;
    if (fPaid   !== 'all' && e.paid          !== fPaid)   return false;
    if (fCycle  !== 'all' && e.paymentCycle  !== fCycle)  return false;
    if (fStatus !== 'all' && e.status        !== fStatus) return false;
    return true;
  });
};

// ===== RENDER TABLE =====
const renderTable = () => {
  const list = getFiltered();
  const tbody = document.getElementById('expenseTableBody');
  document.getElementById('recordCount').textContent =
    `${list.length} record${list.length !== 1 ? 's' : ''}`;

  if (list.length === 0) {
    tbody.innerHTML = `
      <tr class="empty-row">
        <td colspan="11">
          <div class="empty-state">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" stroke-width="1.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="12" y1="18" x2="12" y2="12"/>
              <line x1="9" y1="15" x2="15" y2="15"/>
            </svg>
            <p>${expenses.length === 0
              ? 'No expenses yet. Click <strong>Add Expense</strong> to get started.'
              : 'No expenses match the current filters.'}</p>
          </div>
        </td>
      </tr>`;
    return;
  }

  tbody.innerHTML = list.map((e, i) => {
    const overdue = e.dueDate && isPast(e.dueDate) && e.status !== 'success';
    return `
      <tr class="${overdue ? 'overdue-row' : ''}">
        <td>${i + 1}</td>
        <td class="expense-name">${escHtml(e.name)}</td>
        <td class="amount">${fmt(e.cost)}</td>
        <td>${paidBadge(e.paid)}</td>
        <td>${fmtDate(e.billDate)}</td>
        <td>${cycleBadge(e.paymentCycle)}</td>
        <td class="amount">${e.paidAmount != null ? fmt(e.paidAmount) : '—'}</td>
        <td>${fmtDate(e.dueDate)}${overdue ? ' <span style="color:var(--red);font-size:.7rem;font-weight:700">!</span>' : ''}</td>
        <td>${statusBadge(e.status)}</td>
        <td class="saving-cell">${e.monthlySaving != null ? fmt(e.monthlySaving) : '—'}</td>
        <td>
          <div class="actions-cell">
            <button class="btn-action btn-edit" onclick="openEdit('${e.id}')" title="Edit">&#9998;</button>
            <button class="btn-action btn-del"  onclick="openDelete('${e.id}', '${escHtml(e.name)}')" title="Delete">&#128465;</button>
          </div>
        </td>
      </tr>`;
  }).join('');
};

const escHtml = (s) =>
  String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// ===== REFRESH ALL =====
const refresh = () => {
  save();
  renderTable();
  calcTotals();
  buildChart();
};

// ===== MODAL HELPERS =====
const openModal = (id) => document.getElementById(id).classList.remove('hidden');
const closeModalById = (id) => document.getElementById(id).classList.add('hidden');

const resetForm = () => {
  document.getElementById('expenseForm').reset();
  document.getElementById('expenseId').value = '';
  document.getElementById('formError').classList.add('hidden');
  editingId = null;
};

// ===== ADD EXPENSE MODAL =====
document.getElementById('addExpenseBtn').addEventListener('click', () => {
  resetForm();
  document.getElementById('modalTitle').textContent = 'Add Expense';
  // Set today as default bill date
  document.getElementById('billDate').value = todayStr();
  openModal('expenseModal');
});

document.getElementById('closeModal').addEventListener('click', () => {
  closeModalById('expenseModal');
  resetForm();
});
document.getElementById('cancelModal').addEventListener('click', () => {
  closeModalById('expenseModal');
  resetForm();
});

// ===== EDIT =====
window.openEdit = (id) => {
  const e = expenses.find(x => x.id === id);
  if (!e) return;
  editingId = id;
  document.getElementById('modalTitle').textContent = 'Edit Expense';
  document.getElementById('expenseId').value       = id;
  document.getElementById('expenseName').value     = e.name;
  document.getElementById('expenseCost').value     = e.cost;
  document.getElementById('expensePaid').value     = e.paid;
  document.getElementById('billDate').value        = e.billDate;
  document.getElementById('paymentCycle').value    = e.paymentCycle;
  document.getElementById('paidAmount').value      = e.paidAmount ?? '';
  document.getElementById('dueDate').value         = e.dueDate ?? '';
  document.getElementById('expenseStatus').value   = e.status;
  document.getElementById('monthlySavingAmt').value = e.monthlySaving ?? '';
  document.getElementById('formError').classList.add('hidden');
  openModal('expenseModal');
};

// ===== FORM SUBMIT =====
document.getElementById('expenseForm').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const errEl = document.getElementById('formError');

  const name    = document.getElementById('expenseName').value.trim();
  const cost    = parseFloat(document.getElementById('expenseCost').value);
  const paid    = document.getElementById('expensePaid').value;
  const billDate = document.getElementById('billDate').value;
  const cycle   = document.getElementById('paymentCycle').value;
  const status  = document.getElementById('expenseStatus').value;

  if (!name || isNaN(cost) || !paid || !billDate || !cycle || !status) {
    errEl.textContent = 'Please fill in all required fields (marked with *).';
    errEl.classList.remove('hidden');
    return;
  }
  errEl.classList.add('hidden');

  const paidAmt  = parseFloat(document.getElementById('paidAmount').value);
  const dueDate  = document.getElementById('dueDate').value || null;
  const monthlySaving = parseFloat(document.getElementById('monthlySavingAmt').value);

  const entry = {
    id:            editingId || uid(),
    name,
    cost,
    paid,
    billDate,
    paymentCycle:  cycle,
    paidAmount:    isNaN(paidAmt) ? null : paidAmt,
    dueDate,
    status,
    monthlySaving: isNaN(monthlySaving) ? null : monthlySaving,
    createdAt:     editingId
      ? expenses.find(x => x.id === editingId)?.createdAt
      : new Date().toISOString()
  };

  if (editingId) {
    expenses = expenses.map(x => x.id === editingId ? entry : x);
    showToast('Expense updated successfully', 'success');
  } else {
    expenses.push(entry);
    showToast('Expense added successfully', 'success');
  }

  closeModalById('expenseModal');
  resetForm();
  refresh();
});

// ===== DELETE =====
window.openDelete = (id, name) => {
  deletingId = id;
  document.getElementById('deleteExpenseName').textContent = name;
  openModal('deleteModal');
};

document.getElementById('closeDeleteModal').addEventListener('click', () => {
  closeModalById('deleteModal');
  deletingId = null;
});
document.getElementById('cancelDelete').addEventListener('click', () => {
  closeModalById('deleteModal');
  deletingId = null;
});
document.getElementById('confirmDelete').addEventListener('click', () => {
  if (deletingId) {
    expenses = expenses.filter(e => e.id !== deletingId);
    refresh();
    showToast('Expense deleted', 'success');
  }
  closeModalById('deleteModal');
  deletingId = null;
});

// Close modals on backdrop click
document.getElementById('expenseModal').addEventListener('click', (ev) => {
  if (ev.target === ev.currentTarget) {
    closeModalById('expenseModal');
    resetForm();
  }
});
document.getElementById('deleteModal').addEventListener('click', (ev) => {
  if (ev.target === ev.currentTarget) {
    closeModalById('deleteModal');
    deletingId = null;
  }
});

// ===== INCOME INPUT =====
document.getElementById('monthlyIncome').addEventListener('input', (ev) => {
  monthlyIncome = parseFloat(ev.target.value) || 0;
  save();
  calcTotals();
  buildChart();
});

// ===== SEARCH & FILTERS =====
document.getElementById('searchInput').addEventListener('input', renderTable);
document.getElementById('filterPaid').addEventListener('change', renderTable);
document.getElementById('filterCycle').addEventListener('change', renderTable);
document.getElementById('filterStatus').addEventListener('change', renderTable);

document.getElementById('clearSearch').addEventListener('click', () => {
  document.getElementById('searchInput').value = '';
  renderTable();
});
document.getElementById('resetFilters').addEventListener('click', () => {
  document.getElementById('searchInput').value = '';
  document.getElementById('filterPaid').value   = 'all';
  document.getElementById('filterCycle').value  = 'all';
  document.getElementById('filterStatus').value = 'all';
  renderTable();
});

// ===== EXCEL EXPORT =====
document.getElementById('exportExcel').addEventListener('click', () => {
  if (typeof XLSX === 'undefined') {
    showToast('Excel library not loaded. Check your internet connection.', 'error');
    return;
  }

  const wb = XLSX.utils.book_new();

  // --- Sheet 1: Expense Records ---
  const expRows = expenses.map((e, i) => ({
    '#':                i + 1,
    'Expense':          e.name,
    'Cost (₹)':        parseFloat(e.cost || 0),
    'Paid':             e.paid === 'success' ? 'Payment Success' : 'Payment Failed',
    'Bill Date':        fmtDate(e.billDate),
    'Payment Cycle':    e.paymentCycle === 'monthly' ? 'Monthly' : 'One Time',
    'Paid Amount (₹)': e.paidAmount != null ? parseFloat(e.paidAmount) : '',
    'Due Date':         e.dueDate ? fmtDate(e.dueDate) : '',
    'Status':           statusLabel(e.status),
    'Monthly Saving (₹)': e.monthlySaving != null ? parseFloat(e.monthlySaving) : ''
  }));

  const ws1 = XLSX.utils.json_to_sheet(expRows);
  ws1['!cols'] = [
    {wch:4},{wch:22},{wch:12},{wch:18},{wch:15},
    {wch:15},{wch:16},{wch:15},{wch:15},{wch:18}
  ];
  XLSX.utils.book_append_sheet(wb, ws1, 'Expense Records');

  // --- Sheet 2: Summary ---
  const { daily, weekly, monthly, saving } = calcTotals();
  const summaryRows = [
    { 'Category': 'Monthly Income',   'Amount (₹)': monthlyIncome },
    { 'Category': 'Daily Expenses',   'Amount (₹)': daily },
    { 'Category': 'Weekly Expenses',  'Amount (₹)': weekly },
    { 'Category': 'Monthly Expenses', 'Amount (₹)': monthly },
    { 'Category': 'Monthly Saving',   'Amount (₹)': Math.max(0, saving) },
    { 'Category': 'Total Expenses',   'Amount (₹)': expenses.reduce((s,e) => s + parseFloat(e.cost||0), 0) }
  ];
  const ws2 = XLSX.utils.json_to_sheet(summaryRows);
  ws2['!cols'] = [{wch:22},{wch:14}];
  XLSX.utils.book_append_sheet(wb, ws2, 'Summary');

  // --- Sheet 3: Monthly Breakdown ---
  const monthlyExp = expenses.filter(
    e => e.paymentCycle === 'monthly' || isThisMonth(e.billDate)
  );
  const grouped = {};
  monthlyExp.forEach(e => { grouped[e.name] = (grouped[e.name]||0) + parseFloat(e.cost||0); });
  const breakRows = Object.entries(grouped).map(([name, cost]) => ({
    'Expense': name,
    'Monthly Cost (₹)': cost,
    'Percentage (%)': monthlyExp.reduce((s,e)=>s+parseFloat(e.cost||0),0) > 0
      ? ((cost / monthlyExp.reduce((s,e)=>s+parseFloat(e.cost||0),0))*100).toFixed(2)
      : '0.00'
  }));
  const ws3 = XLSX.utils.json_to_sheet(breakRows.length ? breakRows : [{ 'Note': 'No monthly data' }]);
  ws3['!cols'] = [{wch:22},{wch:16},{wch:14}];
  XLSX.utils.book_append_sheet(wb, ws3, 'Monthly Breakdown');

  const date = new Date().toISOString().split('T')[0];
  XLSX.writeFile(wb, `FinTrack_Report_${date}.xlsx`);
  showToast('Excel report downloaded!', 'success');
});

const statusLabel = (s) => ({
  'success':      'Success',
  'pending':      'Pending',
  'due-date-end': 'Due Date End',
  'reminder':     'Reminder'
}[s] || s);

// ===== TOAST =====
const showToast = (msg, type = '') => {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = `toast${type ? ' ' + type : ''}`;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 3000);
};

// ===== INIT =====
const init = () => {
  if (monthlyIncome) {
    document.getElementById('monthlyIncome').value = monthlyIncome;
  }
  renderTable();
  calcTotals();
  buildChart();
};

init();
