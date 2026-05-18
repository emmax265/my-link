// script.js

let expenses = JSON.parse(localStorage.getItem('naija_expenses')) || [];

function saveExpenses() {
  localStorage.setItem('naija_expenses', JSON.stringify(expenses));
}

function calculateTotals() {
  const today = new Date().toISOString().split('T')[0];
  const currentMonth = today.substring(0, 7);

  let todayTotal = 0;
  let monthTotal = 0;

  expenses.forEach(exp => {
    if (exp.date === today) todayTotal += exp.amount;
    if (exp.date.startsWith(currentMonth)) monthTotal += exp.amount;
  });

  document.getElementById('today-total').textContent = '₦' + todayTotal.toLocaleString('en-US');
  document.getElementById('month-total').textContent = '₦' + monthTotal.toLocaleString('en-US');
}

function renderExpenses() {
  const list = document.getElementById('expense-list');
  list.innerHTML = '';

  if (expenses.length === 0) {
    list.innerHTML = `<p class="text-center text-gray-400 py-10">No expenses yet.<br>Tap the button to add one!</p>`;
    return;
  }

  expenses.sort((a, b) => b.date.localeCompare(a.date));

  expenses.forEach((exp, index) => {
    const div = document.createElement('div');
    div.className = "bg-white border border-gray-200 rounded-3xl p-5 flex justify-between items-start";
    
    div.innerHTML = `
      <div>
        <p class="font-medium">${exp.description || 'No description'}</p>
        <p class="text-sm text-gray-500 mt-1">${exp.category} • ${exp.date}</p>
      </div>
      <div class="text-right">
        <p class="font-bold text-xl text-red-600">₦${exp.amount.toLocaleString('en-US')}</p>
        <button onclick="deleteExpense(${index})" class="mt-3 text-gray-400 hover:text-red-600">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `;
    list.appendChild(div);
  });
}

function showAddForm() {
  document.getElementById('addModal').style.display = 'flex';
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('date').value = today;
}

function hideAddForm() {
  document.getElementById('addModal').style.display = 'none';
  document.getElementById('amount').value = '';
  document.getElementById('category').value = '';
  document.getElementById('description').value = '';
}

function addExpense() {
  const amount = parseFloat(document.getElementById('amount').value);
  const category = document.getElementById('category').value;
  const description = document.getElementById('description').value.trim();
  const date = document.getElementById('date').value;

  if (!amount || !category || !date) {
    alert("Please fill in Amount, Category, and Date");
    return;
  }

  expenses.push({
    amount: amount,
    category: category,
    description: description,
    date: date
  });

  saveExpenses();
  calculateTotals();
  renderExpenses();
  hideAddForm();
}

function deleteExpense(index) {
  if (confirm("Delete this expense?")) {
    expenses.splice(index, 1);
    saveExpenses();
    calculateTotals();
    renderExpenses();
  }
}

// Initialize the app
window.onload = function() {
  calculateTotals();
  renderExpenses();
};