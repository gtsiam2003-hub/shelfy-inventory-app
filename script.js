/* ===========================
   SHELFY — script.js
   Smart Inventory Control
=========================== */

// =============================
// INITIAL DUMMY DATA
// =============================

const DEFAULT_PRODUCTS = [
  { id: 1, productName: "Milk Vita Full Cream Milk 1L", category: "Dairy", brand: "Milk Vita", sku: "MV-1L-001", costPrice: 65, sellingPrice: 75, currentStock: 5, minimumStock: 10, expiryDate: "2025-05-18", supplierId: 1 },
  { id: 2, productName: "Pran Mango Juice 250ml", category: "Beverages", brand: "Pran", sku: "PR-MJ-002", costPrice: 18, sellingPrice: 25, currentStock: 80, minimumStock: 20, expiryDate: "2025-12-01", supplierId: 2 },
  { id: 3, productName: "Fresh Atta 2kg", category: "Grains", brand: "Fresh", sku: "FR-AT-003", costPrice: 85, sellingPrice: 100, currentStock: 30, minimumStock: 15, expiryDate: "2025-09-10", supplierId: 3 },
  { id: 4, productName: "ACI Pure Salt 1kg", category: "Spices", brand: "ACI", sku: "AC-SL-004", costPrice: 25, sellingPrice: 35, currentStock: 60, minimumStock: 25, expiryDate: "2026-06-01", supplierId: 4 },
  { id: 5, productName: "Radhuni Chilli Powder 200g", category: "Spices", brand: "Radhuni", sku: "RD-CP-005", costPrice: 45, sellingPrice: 60, currentStock: 3, minimumStock: 10, expiryDate: "2025-11-20", supplierId: 4 },
  { id: 6, productName: "Aarong Yogurt 400g", category: "Dairy", brand: "Aarong", sku: "AR-YG-006", costPrice: 55, sellingPrice: 70, currentStock: 12, minimumStock: 8, expiryDate: "2025-05-14", supplierId: 1 },
  { id: 7, productName: "Danish Condensed Milk 400g", category: "Dairy", brand: "Danish", sku: "DN-CM-007", costPrice: 75, sellingPrice: 95, currentStock: 25, minimumStock: 10, expiryDate: "2025-10-15", supplierId: 1 },
  { id: 8, productName: "Savlon Handwash 250ml", category: "Personal Care", brand: "Savlon", sku: "SV-HW-008", costPrice: 80, sellingPrice: 110, currentStock: 0, minimumStock: 12, expiryDate: "2026-03-20", supplierId: 5 },
  { id: 9, productName: "Wheel Detergent Powder 1kg", category: "Cleaning", brand: "Wheel", sku: "WH-DP-009", costPrice: 55, sellingPrice: 75, currentStock: 45, minimumStock: 20, expiryDate: "2026-08-01", supplierId: 5 },
  { id: 10, productName: "Rupchanda Soyabean Oil 1L", category: "Cooking Oil", brand: "Rupchanda", sku: "RC-SO-010", costPrice: 135, sellingPrice: 160, currentStock: 8, minimumStock: 15, expiryDate: "2025-08-30", supplierId: 3 },
  { id: 11, productName: "Nestle Nido Milk Powder 900g", category: "Baby Food", brand: "Nestle", sku: "NS-NM-011", costPrice: 480, sellingPrice: 560, currentStock: 18, minimumStock: 5, expiryDate: "2026-01-10", supplierId: 2 },
  { id: 12, productName: "Farm Fresh Eggs 12 pcs", category: "Eggs", brand: "Farm Fresh", sku: "FF-EG-012", costPrice: 110, sellingPrice: 135, currentStock: 7, minimumStock: 10, expiryDate: "2025-05-20", supplierId: 3 }
];

const DEFAULT_SUPPLIERS = [
  { id: 1, supplierName: "ACI Foods Ltd.", contactPerson: "Md. Karim Uddin", phone: "+8801711-123456", email: "karim@acifoods.com", category: "Dairy & Food", address: "ACI Centre, 245 Tejgaon I/A, Dhaka-1208", lastDeliveryDate: "2025-05-05" },
  { id: 2, supplierName: "Pran-RFL Group", contactPerson: "Sharif Ahmed", phone: "+8801811-234567", email: "sharif@pranfoods.net", category: "Beverages & Baby Food", address: "105, Bir Uttam CR Datta Road, Dhaka-1205", lastDeliveryDate: "2025-05-03" },
  { id: 3, supplierName: "Meghna Group", contactPerson: "Rubel Hossain", phone: "+8801911-345678", email: "rubel@meghnagroup.com", category: "Grains & Oils", address: "Meghna Ghat, Sonargaon, Narayanganj", lastDeliveryDate: "2025-04-28" },
  { id: 4, supplierName: "Radhuni Spices Co.", contactPerson: "Nasrin Akter", phone: "+8801611-456789", email: "nasrin@radhunispices.com", category: "Spices", address: "62, Gulshan Avenue, Dhaka-1212", lastDeliveryDate: "2025-04-30" },
  { id: 5, supplierName: "Unilever Bangladesh", contactPerson: "Tanvir Mahmud", phone: "+8801511-567890", email: "tanvir@unilever.com.bd", category: "Personal Care & Cleaning", address: "Unilever Bangladesh Ltd., Gulshan, Dhaka", lastDeliveryDate: "2025-05-01" }
];

const DEFAULT_SALES = [
  { id: 1, date: "2025-05-01", productId: 1, productName: "Milk Vita Full Cream Milk 1L", quantity: 4, unitPrice: 75, totalPrice: 300 },
  { id: 2, date: "2025-05-01", productId: 2, productName: "Pran Mango Juice 250ml", quantity: 10, unitPrice: 25, totalPrice: 250 },
  { id: 3, date: "2025-05-02", productId: 3, productName: "Fresh Atta 2kg", quantity: 3, unitPrice: 100, totalPrice: 300 },
  { id: 4, date: "2025-05-02", productId: 6, productName: "Aarong Yogurt 400g", quantity: 5, unitPrice: 70, totalPrice: 350 },
  { id: 5, date: "2025-05-03", productId: 10, productName: "Rupchanda Soyabean Oil 1L", quantity: 6, unitPrice: 160, totalPrice: 960 },
  { id: 6, date: "2025-05-03", productId: 4, productName: "ACI Pure Salt 1kg", quantity: 8, unitPrice: 35, totalPrice: 280 },
  { id: 7, date: "2025-05-04", productId: 1, productName: "Milk Vita Full Cream Milk 1L", quantity: 3, unitPrice: 75, totalPrice: 225 },
  { id: 8, date: "2025-05-04", productId: 11, productName: "Nestle Nido Milk Powder 900g", quantity: 2, unitPrice: 560, totalPrice: 1120 },
  { id: 9, date: "2025-05-05", productId: 9, productName: "Wheel Detergent Powder 1kg", quantity: 5, unitPrice: 75, totalPrice: 375 },
  { id: 10, date: "2025-05-05", productId: 12, productName: "Farm Fresh Eggs 12 pcs", quantity: 7, unitPrice: 135, totalPrice: 945 },
  { id: 11, date: "2025-05-06", productId: 2, productName: "Pran Mango Juice 250ml", quantity: 12, unitPrice: 25, totalPrice: 300 },
  { id: 12, date: "2025-05-07", productId: 7, productName: "Danish Condensed Milk 400g", quantity: 4, unitPrice: 95, totalPrice: 380 }
];

const DEFAULT_STOCK_MOVEMENTS = [
  { id: 1, date: "2025-04-28", productId: 3, productName: "Fresh Atta 2kg", type: "Stock In", quantity: 50, reason: "New delivery", note: "Delivered by Meghna Group" },
  { id: 2, date: "2025-04-29", productId: 8, productName: "Savlon Handwash 250ml", type: "Stock Out", quantity: 10, reason: "Expired", note: "Removed from shelf" },
  { id: 3, date: "2025-05-01", productId: 1, productName: "Milk Vita Full Cream Milk 1L", type: "Stock Out", quantity: 4, reason: "Sale", note: "" },
  { id: 4, date: "2025-05-01", productId: 2, productName: "Pran Mango Juice 250ml", type: "Stock Out", quantity: 10, reason: "Sale", note: "" },
  { id: 5, date: "2025-05-02", productId: 10, productName: "Rupchanda Soyabean Oil 1L", type: "Stock In", quantity: 20, reason: "New delivery", note: "" },
  { id: 6, date: "2025-05-03", productId: 5, productName: "Radhuni Chilli Powder 200g", type: "Stock Out", quantity: 3, reason: "Damaged", note: "Packaging damaged" },
  { id: 7, date: "2025-05-04", productId: 9, productName: "Wheel Detergent Powder 1kg", type: "Stock In", quantity: 30, reason: "New delivery", note: "Unilever delivery" },
  { id: 8, date: "2025-05-05", productId: 12, productName: "Farm Fresh Eggs 12 pcs", type: "Stock Out", quantity: 7, reason: "Sale", note: "" }
];

const DEFAULT_USERS = [
  { id: 1, name: "Admin User", email: "admin@shelfy.com", password: "admin123", role: "Admin", status: "Active" },
  { id: 2, name: "Manager User", email: "manager@shelfy.com", password: "manager123", role: "Manager", status: "Active" },
  { id: 3, name: "Staff User", email: "staff@shelfy.com", password: "staff123", role: "Staff", status: "Active" }
];

// =============================
// STATE & DATA MANAGEMENT
// =============================

let currentUser = null;
let currentRole = null;
let currentSection = 'dashboard';
let editingProductId = null;
let editingSupplierId = null;

// Load or initialize localStorage data
function loadData() {
  if (!localStorage.getItem('shelfy_products')) localStorage.setItem('shelfy_products', JSON.stringify(DEFAULT_PRODUCTS));
  if (!localStorage.getItem('shelfy_suppliers')) localStorage.setItem('shelfy_suppliers', JSON.stringify(DEFAULT_SUPPLIERS));
  if (!localStorage.getItem('shelfy_sales')) localStorage.setItem('shelfy_sales', JSON.stringify(DEFAULT_SALES));
  if (!localStorage.getItem('shelfy_stockmovements')) localStorage.setItem('shelfy_stockmovements', JSON.stringify(DEFAULT_STOCK_MOVEMENTS));
  if (!localStorage.getItem('shelfy_users')) localStorage.setItem('shelfy_users', JSON.stringify(DEFAULT_USERS));
}

function getProducts() { return JSON.parse(localStorage.getItem('shelfy_products')) || []; }
function getSuppliers() { return JSON.parse(localStorage.getItem('shelfy_suppliers')) || []; }
function getSales() { return JSON.parse(localStorage.getItem('shelfy_sales')) || []; }
function getStockMovements() { return JSON.parse(localStorage.getItem('shelfy_stockmovements')) || []; }
function getUsers() { return JSON.parse(localStorage.getItem('shelfy_users')) || []; }

function saveProducts(data) { localStorage.setItem('shelfy_products', JSON.stringify(data)); }
function saveSuppliers(data) { localStorage.setItem('shelfy_suppliers', JSON.stringify(data)); }
function saveSales(data) { localStorage.setItem('shelfy_sales', JSON.stringify(data)); }
function saveStockMovements(data) { localStorage.setItem('shelfy_stockmovements', JSON.stringify(data)); }
function saveUsers(data) { localStorage.setItem('shelfy_users', JSON.stringify(data)); }

function nextId(arr) { return arr.length > 0 ? Math.max(...arr.map(x => x.id)) + 1 : 1; }

// =============================
// UTILITY FUNCTIONS
// =============================

function getDaysUntilExpiry(expiryDate) {
  if (!expiryDate) return 9999;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const exp = new Date(expiryDate);
  exp.setHours(0, 0, 0, 0);
  return Math.floor((exp - today) / (1000 * 60 * 60 * 24));
}

function getProductStatus(product) {
  const days = getDaysUntilExpiry(product.expiryDate);
  if (product.currentStock === 0) return 'Out of Stock';
  if (days < 0) return 'Expired';
  if (days <= 7) return 'Expiring Soon';
  if (product.currentStock <= product.minimumStock) return 'Low Stock';
  return 'Normal';
}

function statusBadge(status) {
  const map = {
    'Normal': 'badge-success',
    'Low Stock': 'badge-warning',
    'Out of Stock': 'badge-danger',
    'Expiring Soon': 'badge-warning',
    'Expired': 'badge-danger'
  };
  return `<span class="badge ${map[status] || 'badge-muted'}">${status}</span>`;
}

function typeBadge(type) {
  return type === 'Stock In'
    ? `<span class="badge badge-success">📥 Stock In</span>`
    : `<span class="badge badge-danger">📤 Stock Out</span>`;
}

function formatDate(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

function todayStr() {
  const d = new Date();
  return d.toISOString().split('T')[0];
}

function calculateLowStockItems() {
  return getProducts().filter(p => p.currentStock <= p.minimumStock && p.currentStock > 0).length;
}

function calculateOutOfStock() {
  return getProducts().filter(p => p.currentStock === 0).length;
}

function calculateExpiringSoonItems() {
  return getProducts().filter(p => { const d = getDaysUntilExpiry(p.expiryDate); return d >= 0 && d <= 7; }).length;
}

function calculateTotalStockValue() {
  return getProducts().reduce((sum, p) => sum + p.currentStock * p.costPrice, 0);
}

function todaySalesTotal() {
  const t = todayStr();
  return getSales().filter(s => s.date === t).reduce((sum, s) => sum + s.totalPrice, 0);
}

function todaySalesCount() {
  return getSales().filter(s => s.date === todayStr()).reduce((sum, s) => sum + s.quantity, 0);
}

function mostSoldProduct() {
  const sales = getSales();
  const counts = {};
  sales.forEach(s => { counts[s.productName] = (counts[s.productName] || 0) + s.quantity; });
  let max = 0, best = '-';
  Object.entries(counts).forEach(([name, qty]) => { if (qty > max) { max = qty; best = name; } });
  return best;
}

function getSupplierName(supplierId) {
  const s = getSuppliers().find(s => s.id === supplierId);
  return s ? s.supplierName : '-';
}

function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
}

// =============================
// TOAST NOTIFICATIONS
// =============================

function showToast(message, type = 'default') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.3s'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// =============================
// LOGIN / LOGOUT
// =============================

function handleEmailLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value.trim();
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    document.getElementById('loginError').textContent = '❌ Invalid email or password. Please try again.';
    document.getElementById('loginError').classList.remove('hidden');
    return;
  }
  document.getElementById('loginError').classList.add('hidden');
  login(user.role, user.name);
}

function login(role, name) {
  currentRole = role;
  currentUser = name || (role + ' User');
  document.getElementById('loginPage').classList.add('hidden');
  document.getElementById('appContainer').classList.remove('hidden');
  renderTopbar();
  renderSidebar();
  renderSidebarUser();
  showSection('dashboard');
  showToast(`Welcome, ${currentUser}! Logged in as ${currentRole}.`, 'success');
}

function logout() {
  currentUser = null;
  currentRole = null;
  document.getElementById('appContainer').classList.add('hidden');
  document.getElementById('loginPage').classList.remove('hidden');
  document.getElementById('loginEmail').value = '';
  document.getElementById('loginPassword').value = '';
  showToast('You have been logged out.', 'default');
}

// =============================
// TOPBAR & SIDEBAR
// =============================

function renderTopbar() {
  document.getElementById('topbarUserName').textContent = currentUser;
  document.getElementById('topbarUserRole').textContent = currentRole;
  document.getElementById('userAvatar').textContent = getInitials(currentUser);
}

function renderSidebarUser() {
  const el = document.getElementById('sidebarUser');
  el.innerHTML = `
    <div class="sidebar-user-avatar">${getInitials(currentUser)}</div>
    <div class="sidebar-user-info">
      <div class="sidebar-user-name">${currentUser}</div>
      <div class="sidebar-user-role">${currentRole}</div>
    </div>
  `;
}

function renderSidebar() {
  const nav = document.getElementById('sidebarNav');
  const menus = {
    Admin: [
      { section: 'dashboard', icon: '🏠', label: 'Dashboard' },
      { section: 'products', icon: '📦', label: 'Products' },
      { section: 'stock', icon: '🔄', label: 'Stock In / Out' },
      { section: 'sales', icon: '💰', label: 'Sales' },
      { section: 'suppliers', icon: '🚚', label: 'Suppliers' },
      { section: 'forecast', icon: '📈', label: 'Forecasting' },
      { section: 'reports', icon: '📊', label: 'Reports' },
      { section: 'users', icon: '👥', label: 'Users' }
    ],
    Manager: [
      { section: 'dashboard', icon: '🏠', label: 'Dashboard' },
      { section: 'products', icon: '📦', label: 'Products' },
      { section: 'stock', icon: '🔄', label: 'Stock In / Out' },
      { section: 'sales', icon: '💰', label: 'Sales' },
      { section: 'suppliers', icon: '🚚', label: 'Suppliers' },
      { section: 'forecast', icon: '📈', label: 'Forecasting' },
      { section: 'reports', icon: '📊', label: 'Reports' }
    ],
    Staff: [
      { section: 'dashboard', icon: '🏠', label: 'Dashboard' },
      { section: 'sales', icon: '💰', label: 'Sales Entry' },
      { section: 'products', icon: '📦', label: 'Product List' },
      { section: 'stock', icon: '📤', label: 'Stock Out' },
      { section: 'expiry', icon: '⏰', label: 'Expiry Alerts' }
    ]
  };
  const items = menus[currentRole] || [];
  nav.innerHTML = items.map(item => `
    <button class="nav-item ${currentSection === item.section ? 'active' : ''}"
      onclick="showSection('${item.section}')">
      <span class="nav-icon">${item.icon}</span>
      <span>${item.label}</span>
    </button>
  `).join('') + `
    <button class="nav-item" onclick="logout()" style="margin-top:auto;">
      <span class="nav-icon">🚪</span>
      <span>Logout</span>
    </button>
  `;
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// =============================
// ACCESS CONTROL
// =============================

function checkAccess(section) {
  const staffAllowed = ['dashboard', 'sales', 'products', 'stock', 'expiry'];
  const managerAllowed = ['dashboard', 'products', 'stock', 'sales', 'suppliers', 'forecast', 'reports'];

  if (currentRole === 'Admin') return true;
  if (currentRole === 'Manager') {
    if (section === 'users') {
      document.getElementById('deniedMessage').textContent = 'Access Denied. User Management is only available for Admin.';
      return false;
    }
    return managerAllowed.includes(section);
  }
  if (currentRole === 'Staff') {
    if (!staffAllowed.includes(section)) {
      document.getElementById('deniedMessage').textContent = 'Access Denied. This section is only available for Admin or Manager.';
      return false;
    }
    return true;
  }
  return false;
}

// =============================
// SECTION NAVIGATION
// =============================

function showSection(sectionName) {
  // Close sidebar on mobile
  document.getElementById('sidebar').classList.remove('open');

  // Check access
  if (!checkAccess(sectionName)) {
    currentSection = 'denied';
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    document.getElementById('section-denied').classList.remove('hidden');
    document.getElementById('pageTitle').textContent = 'Access Denied';
    renderSidebar();
    showToast('Access Denied. You do not have permission.', 'error');
    return;
  }

  currentSection = sectionName;
  document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));

  const el = document.getElementById(`section-${sectionName}`);
  if (el) el.classList.remove('hidden');

  // Update page title
  const titles = {
    dashboard: 'Dashboard', products: currentRole === 'Staff' ? 'Product List' : 'Products',
    stock: currentRole === 'Staff' ? 'Stock Out' : 'Stock In / Out',
    sales: 'Sales Entry', suppliers: 'Suppliers', forecast: 'Forecasting',
    reports: 'Reports', users: 'User Management', expiry: 'Expiry Alerts'
  };
  document.getElementById('pageTitle').textContent = titles[sectionName] || 'Dashboard';

  // Update sidebar active state
  renderSidebar();

  // Render the section
  const renderers = {
    dashboard: renderDashboard,
    products: renderProducts,
    stock: () => { renderStockDropdowns(); renderStockMovement(); if (currentRole === 'Staff') switchStockTab('out'); },
    sales: () => { renderSaleDropdown(); renderSalesTable(); },
    suppliers: renderSuppliers,
    forecast: () => { renderForecastDropdown(); renderForecastTable(); },
    reports: renderReports,
    users: renderUsers,
    expiry: renderExpiryAlerts
  };
  if (renderers[sectionName]) renderers[sectionName]();

  // Set today's date on forms
  const dateFields = ['siDate', 'soDate', 'saleDate'];
  dateFields.forEach(id => { const el = document.getElementById(id); if (el) el.value = todayStr(); });
}

// =============================
// DASHBOARDS
// =============================

function renderDashboard() {
  if (currentRole === 'Admin') renderAdminDashboard();
  else if (currentRole === 'Manager') renderManagerDashboard();
  else renderStaffDashboard();
}

/* ---- ADMIN DASHBOARD ---- */
function renderAdminDashboard() {
  const products = getProducts();
  const sales = getSales();
  const todaySales = todaySalesTotal();
  const lowStock = products.filter(p => p.currentStock <= p.minimumStock && p.currentStock > 0);
  const expiring = products.filter(p => { const d = getDaysUntilExpiry(p.expiryDate); return d >= 0 && d <= 7; });
  const expired = products.filter(p => getDaysUntilExpiry(p.expiryDate) < 0);
  const movements = getStockMovements();

  document.getElementById('dashboardContent').innerHTML = `
    <!-- Summary Cards -->
    <div class="stats-grid">
      <div class="stat-card stat-primary">
        <span class="stat-icon">📦</span>
        <div class="stat-label">Total Products</div>
        <div class="stat-value">${products.length}</div>
      </div>
      <div class="stat-card stat-warning">
        <span class="stat-icon">⚠️</span>
        <div class="stat-label">Low Stock Items</div>
        <div class="stat-value">${lowStock.length}</div>
      </div>
      <div class="stat-card stat-danger">
        <span class="stat-icon">⏰</span>
        <div class="stat-label">Expiring Soon</div>
        <div class="stat-value">${expiring.length}</div>
        <div class="stat-sub">${expired.length} already expired</div>
      </div>
      <div class="stat-card stat-success">
        <span class="stat-icon">💰</span>
        <div class="stat-label">Today's Sales</div>
        <div class="stat-value">৳${todaySales.toLocaleString()}</div>
      </div>
      <div class="stat-card stat-accent">
        <span class="stat-icon">🏷️</span>
        <div class="stat-label">Total Stock Value</div>
        <div class="stat-value">৳${calculateTotalStockValue().toLocaleString()}</div>
      </div>
      <div class="stat-card stat-primary">
        <span class="stat-icon">🚚</span>
        <div class="stat-label">Active Suppliers</div>
        <div class="stat-value">${getSuppliers().length}</div>
      </div>
    </div>

    <!-- Two Column Row -->
    <div class="dash-two-col">
      <!-- Low Stock Alerts -->
      <div class="dash-section">
        <div class="dash-section-title">⚠️ Low Stock Alerts</div>
        <div class="table-card">
          <div class="table-wrapper">
            <table>
              <thead><tr><th>Product</th><th>Category</th><th>Stock</th><th>Min</th><th>Status</th></tr></thead>
              <tbody>
                ${lowStock.length === 0
                  ? `<tr><td colspan="5"><div class="empty-state"><div class="empty-state-icon">✅</div>No low stock items found.</div></td></tr>`
                  : lowStock.map(p => `<tr>
                      <td>${p.productName}</td><td>${p.category}</td>
                      <td><strong>${p.currentStock}</strong></td><td>${p.minimumStock}</td>
                      <td>${statusBadge(getProductStatus(p))}</td>
                    </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Expiry Alerts -->
      <div class="dash-section">
        <div class="dash-section-title">⏰ Expiry Alerts</div>
        <div class="table-card">
          <div class="table-wrapper">
            <table>
              <thead><tr><th>Product</th><th>Category</th><th>Expiry</th><th>Days Left</th><th>Status</th></tr></thead>
              <tbody>
                ${[...expiring, ...expired].length === 0
                  ? `<tr><td colspan="5"><div class="empty-state"><div class="empty-state-icon">✅</div>No expiry alerts.</div></td></tr>`
                  : [...expiring, ...expired].map(p => {
                      const days = getDaysUntilExpiry(p.expiryDate);
                      return `<tr>
                        <td>${p.productName}</td><td>${p.category}</td>
                        <td>${formatDate(p.expiryDate)}</td>
                        <td>${days < 0 ? `<span style="color:var(--danger)">Expired</span>` : days + ' days'}</td>
                        <td>${statusBadge(getProductStatus(p))}</td>
                      </tr>`;
                    }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Sales Summary & Forecast -->
    <div class="dash-two-col">
      <div class="dash-section">
        <div class="dash-section-title">💰 Sales Summary</div>
        <div class="form-card" style="margin-bottom:0;">
          <div class="stats-grid" style="margin-bottom:0;">
            <div class="stat-card stat-success">
              <div class="stat-label">Today's Amount</div>
              <div class="stat-value">৳${todaySales.toLocaleString()}</div>
            </div>
            <div class="stat-card">
              <div class="stat-label">Items Sold Today</div>
              <div class="stat-value">${todaySalesCount()}</div>
            </div>
            <div class="stat-card stat-primary" style="grid-column:1/-1;">
              <div class="stat-label">Most Sold Product</div>
              <div style="font-size:0.95rem;font-weight:700;color:var(--primary-dark);margin-top:4px;">${mostSoldProduct()}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="dash-section">
        <div class="dash-section-title">📈 Forecast Snapshot</div>
        <div class="table-card" style="margin-bottom:0;">
          <div class="table-wrapper">
            <table>
              <thead><tr><th>Product</th><th>Avg Daily</th><th>7-Day Demand</th><th>Reorder</th></tr></thead>
              <tbody>
                ${getForecastData(7).slice(0, 5).map(f => `<tr>
                  <td>${f.productName}</td>
                  <td>${f.avgDaily}</td>
                  <td>${f.demand7}</td>
                  <td>${f.reorder > 0 ? `<span class="badge badge-warning">${f.reorder}</span>` : `<span class="badge badge-success">0</span>`}</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Stock Movements -->
    <div class="dash-section">
      <div class="dash-section-title">🔄 Recent Stock Movements</div>
      <div class="table-card">
        <div class="table-wrapper">
          <table>
            <thead><tr><th>Date</th><th>Product</th><th>Type</th><th>Quantity</th><th>Reason</th></tr></thead>
            <tbody>
              ${[...movements].reverse().slice(0, 8).map(m => `<tr>
                <td>${formatDate(m.date)}</td><td>${m.productName}</td>
                <td>${typeBadge(m.type)}</td><td>${m.quantity}</td><td>${m.reason}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

/* ---- MANAGER DASHBOARD ---- */
function renderManagerDashboard() {
  const products = getProducts();
  const lowStock = products.filter(p => p.currentStock <= p.minimumStock && p.currentStock > 0);
  const expiring = products.filter(p => { const d = getDaysUntilExpiry(p.expiryDate); return d >= 0 && d <= 7; });
  const expired = products.filter(p => getDaysUntilExpiry(p.expiryDate) < 0);
  const movements = getStockMovements();

  // Generate action items
  const actions = [];
  lowStock.slice(0, 3).forEach(p => actions.push({ icon: '📦', text: `Restock ${p.productName} (only ${p.currentStock} left)` }));
  [...expiring, ...expired].slice(0, 3).forEach(p => {
    const d = getDaysUntilExpiry(p.expiryDate);
    actions.push({ icon: '🗑️', text: `${d < 0 ? 'Remove expired' : 'Check expiring'}: ${p.productName}` });
  });
  if (actions.length === 0) actions.push({ icon: '✅', text: 'All stock levels and expiry dates look good!' });

  document.getElementById('dashboardContent').innerHTML = `
    <div class="stats-grid">
      <div class="stat-card stat-primary"><span class="stat-icon">📦</span><div class="stat-label">Total Products</div><div class="stat-value">${products.length}</div></div>
      <div class="stat-card stat-warning"><span class="stat-icon">⚠️</span><div class="stat-label">Low Stock Items</div><div class="stat-value">${lowStock.length}</div></div>
      <div class="stat-card stat-danger"><span class="stat-icon">⏰</span><div class="stat-label">Expiring Soon</div><div class="stat-value">${expiring.length}</div></div>
      <div class="stat-card stat-success"><span class="stat-icon">💰</span><div class="stat-label">Today's Sales</div><div class="stat-value">৳${todaySalesTotal().toLocaleString()}</div></div>
    </div>

    <div class="dash-section">
      <div class="dash-section-title">📋 Today's Action List</div>
      <div class="action-list">
        ${actions.map(a => `<div class="action-item"><span class="action-item-icon">${a.icon}</span><span class="action-item-text">${a.text}</span></div>`).join('')}
      </div>
    </div>

    <div class="dash-two-col">
      <div class="dash-section">
        <div class="dash-section-title">⚠️ Low Stock Table</div>
        <div class="table-card" style="margin-bottom:0;">
          <div class="table-wrapper">
            <table>
              <thead><tr><th>Product</th><th>Stock</th><th>Min</th><th>Action</th></tr></thead>
              <tbody>
                ${lowStock.length === 0
                  ? `<tr><td colspan="4"><div class="empty-state">No low stock items.</div></td></tr>`
                  : lowStock.map(p => `<tr>
                      <td>${p.productName}</td><td>${p.currentStock}</td><td>${p.minimumStock}</td>
                      <td><button class="action-btn action-restock" onclick="showSection('stock')">Restock</button></td>
                    </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="dash-section">
        <div class="dash-section-title">⏰ Expiry Alerts</div>
        <div class="table-card" style="margin-bottom:0;">
          <div class="table-wrapper">
            <table>
              <thead><tr><th>Product</th><th>Expiry</th><th>Days Left</th><th>Action</th></tr></thead>
              <tbody>
                ${[...expiring, ...expired].length === 0
                  ? `<tr><td colspan="4"><div class="empty-state">No expiry alerts.</div></td></tr>`
                  : [...expiring, ...expired].map(p => {
                      const d = getDaysUntilExpiry(p.expiryDate);
                      return `<tr>
                        <td>${p.productName}</td>
                        <td>${formatDate(p.expiryDate)}</td>
                        <td>${d < 0 ? `<span style="color:var(--danger)">Expired</span>` : d + ' days'}</td>
                        <td><button class="action-btn action-delete" onclick="showSection('stock')">${d < 0 ? 'Remove' : 'Check Shelf'}</button></td>
                      </tr>`;
                    }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <div class="dash-section">
      <div class="dash-section-title">🔄 Recent Stock Movements</div>
      <div class="table-card">
        <div class="table-wrapper">
          <table>
            <thead><tr><th>Date</th><th>Product</th><th>Type</th><th>Quantity</th><th>Reason</th></tr></thead>
            <tbody>
              ${[...movements].reverse().slice(0, 6).map(m => `<tr>
                <td>${formatDate(m.date)}</td><td>${m.productName}</td>
                <td>${typeBadge(m.type)}</td><td>${m.quantity}</td><td>${m.reason}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

/* ---- STAFF DASHBOARD ---- */
function renderStaffDashboard() {
  const products = getProducts();
  const sales = getSales();
  const lowStock = products.filter(p => p.currentStock <= p.minimumStock && p.currentStock > 0);
  const expiring = products.filter(p => { const d = getDaysUntilExpiry(p.expiryDate); return d >= 0 && d <= 7; });
  const recentSales = [...sales].reverse().slice(0, 5);

  document.getElementById('dashboardContent').innerHTML = `
    <div class="stats-grid">
      <div class="stat-card stat-success"><span class="stat-icon">💰</span><div class="stat-label">Today's Sales (Items)</div><div class="stat-value">${todaySalesCount()}</div></div>
      <div class="stat-card stat-warning"><span class="stat-icon">⚠️</span><div class="stat-label">Low Stock Alerts</div><div class="stat-value">${lowStock.length}</div></div>
      <div class="stat-card stat-danger"><span class="stat-icon">⏰</span><div class="stat-label">Expiring Soon</div><div class="stat-value">${expiring.length}</div></div>
    </div>

    <!-- Quick Sale & Product Search -->
    <div class="dash-two-col">
      <div class="dash-section">
        <div class="dash-section-title">⚡ Quick Sales Entry</div>
        <div class="form-card" style="margin-bottom:0;">
          <div class="form-grid">
            <div class="form-group form-group-full">
              <label>Product</label>
              <select id="quickSaleProduct" onchange="updateQuickSale()">
                ${products.map(p => `<option value="${p.id}">${p.productName} (Stock: ${p.currentStock})</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label>Quantity</label>
              <input type="number" id="quickSaleQty" placeholder="0" min="1" oninput="calcQuickSaleTotal()" />
            </div>
            <div class="form-group">
              <label>Unit Price (৳)</label>
              <input type="text" id="quickSalePrice" readonly class="readonly-input" />
            </div>
            <div class="form-group form-group-full">
              <label>Total Price (৳)</label>
              <input type="text" id="quickSaleTotal" readonly class="readonly-input" />
            </div>
          </div>
          <div class="form-actions">
            <button class="btn btn-success" onclick="recordQuickSale()">✔ Record Sale</button>
          </div>
        </div>
      </div>

      <div class="dash-section">
        <div class="dash-section-title">🔍 Product Search</div>
        <div class="form-card" style="margin-bottom:0;">
          <div class="form-group">
            <label>Search Product</label>
            <input type="text" id="staffSearch" placeholder="Type product name..." oninput="searchProducts()" />
          </div>
          <div id="staffSearchResults" style="margin-top:12px;"></div>
        </div>
      </div>
    </div>

    <!-- Expiry Alerts & Recent Sales -->
    <div class="dash-two-col">
      <div class="dash-section">
        <div class="dash-section-title">⏰ Expiry Alerts</div>
        <div class="table-card" style="margin-bottom:0;">
          <div class="table-wrapper">
            <table>
              <thead><tr><th>Product</th><th>Expiry</th><th>Days Left</th><th>Status</th></tr></thead>
              <tbody>
                ${expiring.length === 0
                  ? `<tr><td colspan="4"><div class="empty-state">No expiry alerts.</div></td></tr>`
                  : expiring.map(p => {
                      const d = getDaysUntilExpiry(p.expiryDate);
                      return `<tr><td>${p.productName}</td><td>${formatDate(p.expiryDate)}</td>
                        <td>${d} days</td><td>${statusBadge('Expiring Soon')}</td></tr>`;
                    }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div class="dash-section">
        <div class="dash-section-title">🧾 Recent Sales Entries</div>
        <div class="table-card" style="margin-bottom:0;">
          <div class="table-wrapper">
            <table>
              <thead><tr><th>Product</th><th>Qty</th><th>Total (৳)</th></tr></thead>
              <tbody>
                ${recentSales.length === 0
                  ? `<tr><td colspan="3"><div class="empty-state">No recent sales.</div></td></tr>`
                  : recentSales.map(s => `<tr><td>${s.productName}</td><td>${s.quantity}</td><td>৳${s.totalPrice}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;

  // Init quick sale price
  updateQuickSale();
}

function updateQuickSale() {
  const products = getProducts();
  const sel = document.getElementById('quickSaleProduct');
  if (!sel) return;
  const p = products.find(p => p.id == sel.value);
  if (!p) return;
  const priceEl = document.getElementById('quickSalePrice');
  if (priceEl) priceEl.value = '৳' + p.sellingPrice;
  calcQuickSaleTotal();
}

function calcQuickSaleTotal() {
  const products = getProducts();
  const sel = document.getElementById('quickSaleProduct');
  if (!sel) return;
  const p = products.find(p => p.id == sel.value);
  if (!p) return;
  const qty = parseInt(document.getElementById('quickSaleQty').value) || 0;
  const el = document.getElementById('quickSaleTotal');
  if (el) el.value = '৳' + (qty * p.sellingPrice).toLocaleString();
}

function recordQuickSale() {
  const products = getProducts();
  const sel = document.getElementById('quickSaleProduct');
  const qty = parseInt(document.getElementById('quickSaleQty').value);
  const p = products.find(pr => pr.id == sel.value);
  if (!p) { showToast('Please select a product.', 'error'); return; }
  if (!qty || qty < 1) { showToast('Enter a valid quantity.', 'error'); return; }
  if (qty > p.currentStock) { showToast('Not enough stock available.', 'error'); return; }

  const oldStock = p.currentStock;
  p.currentStock -= qty;
  saveProducts(products);

  const sales = getSales();
  const newSale = { id: nextId(sales), date: todayStr(), productId: p.id, productName: p.productName, quantity: qty, unitPrice: p.sellingPrice, totalPrice: qty * p.sellingPrice };
  sales.push(newSale);
  saveSales(sales);

  const movements = getStockMovements();
  movements.push({ id: nextId(movements), date: todayStr(), productId: p.id, productName: p.productName, type: 'Stock Out', quantity: qty, reason: 'Sale', note: 'Quick sale from Staff Dashboard' });
  saveStockMovements(movements);

  showToast(`Sale recorded! ${p.productName} stock updated from ${oldStock} to ${p.currentStock}.`, 'success');
  document.getElementById('quickSaleQty').value = '';
  renderDashboard();
}

function searchProducts() {
  const query = document.getElementById('staffSearch').value.toLowerCase();
  const container = document.getElementById('staffSearchResults');
  if (!query) { container.innerHTML = ''; return; }
  const products = getProducts();
  const results = products.filter(p => p.productName.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
  if (results.length === 0) { container.innerHTML = '<p style="color:var(--muted);font-size:0.85rem;">No products found.</p>'; return; }
  container.innerHTML = results.slice(0, 5).map(p => `
    <div style="padding:10px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;">
      <div>
        <div style="font-weight:600;font-size:0.88rem;">${p.productName}</div>
        <div style="font-size:0.78rem;color:var(--muted);">${p.category}</div>
      </div>
      <div style="text-align:right;">
        <div style="font-weight:700;color:var(--primary);">৳${p.sellingPrice}</div>
        <div style="font-size:0.78rem;">${statusBadge(getProductStatus(p))}</div>
      </div>
    </div>
  `).join('');
}

// =============================
// PRODUCTS
// =============================

function renderProducts() {
  const products = getProducts();
  const search = (document.getElementById('productSearch')?.value || '').toLowerCase();
  const catFilter = document.getElementById('productCategoryFilter')?.value || '';
  const suppliers = getSuppliers();

  let filtered = products.filter(p => {
    const matchSearch = !search || p.productName.toLowerCase().includes(search) || p.brand.toLowerCase().includes(search) || p.sku.toLowerCase().includes(search);
    const matchCat = !catFilter || p.category === catFilter;
    return matchSearch && matchCat;
  });

  const isStaff = currentRole === 'Staff';
  const thead = document.getElementById('productTableHead');
  const tbody = document.getElementById('productTableBody');

  if (isStaff) {
    thead.innerHTML = '<th>Product Name</th><th>Category</th><th>Brand</th><th>Selling Price (৳)</th><th>Stock</th><th>Expiry Date</th><th>Status</th>';
    tbody.innerHTML = filtered.map(p => `
      <tr>
        <td><strong>${p.productName}</strong></td>
        <td>${p.category}</td>
        <td>${p.brand}</td>
        <td>৳${p.sellingPrice}</td>
        <td>${p.currentStock}</td>
        <td>${formatDate(p.expiryDate)}</td>
        <td>${statusBadge(getProductStatus(p))}</td>
      </tr>
    `).join('') || `<tr><td colspan="7"><div class="empty-state"><div class="empty-state-icon">📦</div>No products found.</div></td></tr>`;
  } else {
    thead.innerHTML = '<th>Product Name</th><th>Category</th><th>Brand</th><th>SKU</th><th>Cost (৳)</th><th>Price (৳)</th><th>Stock</th><th>Min</th><th>Expiry</th><th>Supplier</th><th>Status</th><th>Actions</th>';
    tbody.innerHTML = filtered.map(p => {
      const sup = suppliers.find(s => s.id === p.supplierId);
      return `<tr>
        <td><strong>${p.productName}</strong></td>
        <td>${p.category}</td>
        <td>${p.brand}</td>
        <td><span style="font-family:monospace;font-size:0.8rem;">${p.sku}</span></td>
        <td>৳${p.costPrice}</td>
        <td>৳${p.sellingPrice}</td>
        <td><strong style="color:${p.currentStock <= p.minimumStock ? 'var(--danger)' : 'inherit'}">${p.currentStock}</strong></td>
        <td>${p.minimumStock}</td>
        <td>${formatDate(p.expiryDate)}</td>
        <td>${sup ? sup.supplierName.substring(0, 15) + '...' : '-'}</td>
        <td>${statusBadge(getProductStatus(p))}</td>
        <td>
          <button class="action-btn action-edit" onclick="editProduct(${p.id})">Edit</button>
          ${currentRole === 'Admin' ? `<button class="action-btn action-delete" onclick="deleteProduct(${p.id})">Delete</button>` : ''}
        </td>
      </tr>`;
    }).join('') || `<tr><td colspan="12"><div class="empty-state"><div class="empty-state-icon">📦</div>No products found.</div></td></tr>`;
  }
}

function openProductForm() {
  editingProductId = null;
  document.getElementById('productFormTitle').textContent = 'Add New Product';
  document.getElementById('pName').value = '';
  document.getElementById('pCategory').value = '';
  document.getElementById('pBrand').value = '';
  document.getElementById('pSKU').value = '';
  document.getElementById('pCostPrice').value = '';
  document.getElementById('pSellingPrice').value = '';
  document.getElementById('pCurrentStock').value = '';
  document.getElementById('pMinStock').value = '';
  document.getElementById('pExpiry').value = '';
  populateSupplierDropdown('pSupplier');
  document.getElementById('productFormCard').classList.remove('hidden');
  document.getElementById('productFormCard').scrollIntoView({ behavior: 'smooth' });
}

function closeProductForm() {
  document.getElementById('productFormCard').classList.add('hidden');
  editingProductId = null;
}

function editProduct(id) {
  const products = getProducts();
  const p = products.find(x => x.id === id);
  if (!p) return;
  editingProductId = id;
  document.getElementById('productFormTitle').textContent = 'Edit Product';
  document.getElementById('pName').value = p.productName;
  document.getElementById('pCategory').value = p.category;
  document.getElementById('pBrand').value = p.brand;
  document.getElementById('pSKU').value = p.sku;
  document.getElementById('pCostPrice').value = p.costPrice;
  document.getElementById('pSellingPrice').value = p.sellingPrice;
  document.getElementById('pCurrentStock').value = p.currentStock;
  document.getElementById('pMinStock').value = p.minimumStock;
  document.getElementById('pExpiry').value = p.expiryDate;
  populateSupplierDropdown('pSupplier', p.supplierId);
  document.getElementById('productFormCard').classList.remove('hidden');
  document.getElementById('productFormCard').scrollIntoView({ behavior: 'smooth' });
}

function saveProduct() {
  const name = document.getElementById('pName').value.trim();
  const category = document.getElementById('pCategory').value;
  const brand = document.getElementById('pBrand').value.trim();
  const sku = document.getElementById('pSKU').value.trim();
  const costPrice = parseFloat(document.getElementById('pCostPrice').value) || 0;
  const sellingPrice = parseFloat(document.getElementById('pSellingPrice').value) || 0;
  const currentStock = parseInt(document.getElementById('pCurrentStock').value) || 0;
  const minimumStock = parseInt(document.getElementById('pMinStock').value) || 0;
  const expiryDate = document.getElementById('pExpiry').value;
  const supplierId = parseInt(document.getElementById('pSupplier').value) || null;

  if (!name || !category) { showToast('Product name and category are required.', 'error'); return; }

  const products = getProducts();

  if (editingProductId) {
    const idx = products.findIndex(p => p.id === editingProductId);
    if (idx !== -1) products[idx] = { ...products[idx], productName: name, category, brand, sku, costPrice, sellingPrice, currentStock, minimumStock, expiryDate, supplierId };
    showToast('Product updated successfully.', 'success');
  } else {
    products.push({ id: nextId(products), productName: name, category, brand, sku, costPrice, sellingPrice, currentStock, minimumStock, expiryDate, supplierId });
    showToast('Product added successfully.', 'success');
  }

  saveProducts(products);
  closeProductForm();
  renderProducts();
}

function deleteProduct(id) {
  if (!confirm('Are you sure you want to delete this product?')) return;
  const products = getProducts().filter(p => p.id !== id);
  saveProducts(products);
  renderProducts();
  showToast('Product deleted.', 'warning');
}

function populateSupplierDropdown(selectId, selectedId) {
  const suppliers = getSuppliers();
  const el = document.getElementById(selectId);
  if (!el) return;
  el.innerHTML = `<option value="">Select Supplier</option>` + suppliers.map(s => `<option value="${s.id}" ${s.id === selectedId ? 'selected' : ''}>${s.supplierName}</option>`).join('');
}

// =============================
// STOCK IN / OUT
// =============================

function switchStockTab(tab) {
  const inForm = document.getElementById('stockInForm');
  const outForm = document.getElementById('stockOutForm');
  const tabIn = document.getElementById('tabStockIn');
  const tabOut = document.getElementById('tabStockOut');

  if (tab === 'in' && currentRole === 'Staff') {
    showToast('Access Denied. Staff cannot access Stock In.', 'error');
    return;
  }

  if (tab === 'in') {
    inForm.classList.remove('hidden');
    outForm.classList.add('hidden');
    tabIn.classList.add('active');
    tabOut.classList.remove('active');
  } else {
    inForm.classList.add('hidden');
    outForm.classList.remove('hidden');
    tabIn.classList.remove('active');
    tabOut.classList.add('active');
  }
}

function renderStockDropdowns() {
  const products = getProducts();
  const opts = products.map(p => `<option value="${p.id}">${p.productName}</option>`).join('');
  const siProd = document.getElementById('siProduct');
  const soProd = document.getElementById('soProduct');
  if (siProd) siProd.innerHTML = opts;
  if (soProd) soProd.innerHTML = opts;
  populateSupplierDropdown('siSupplier');
  updateStockInInfo();
  updateStockOutInfo();

  // Hide Stock In tab for Staff
  const tabIn = document.getElementById('tabStockIn');
  if (tabIn && currentRole === 'Staff') {
    tabIn.style.display = 'none';
    switchStockTab('out');
  }
}

function updateStockInInfo() {
  const sel = document.getElementById('siProduct');
  if (!sel) return;
  const p = getProducts().find(p => p.id == sel.value);
  const el = document.getElementById('siCurrentStock');
  if (el && p) el.value = p.currentStock;
}

function updateStockOutInfo() {
  const sel = document.getElementById('soProduct');
  if (!sel) return;
  const p = getProducts().find(p => p.id == sel.value);
  const el = document.getElementById('soCurrentStock');
  if (el && p) el.value = p.currentStock;
}

function handleStockIn() {
  if (currentRole === 'Staff') { showToast('Access Denied.', 'error'); return; }
  const productId = parseInt(document.getElementById('siProduct').value);
  const qty = parseInt(document.getElementById('siQuantity').value);
  const supplierId = parseInt(document.getElementById('siSupplier').value) || null;
  const cost = parseFloat(document.getElementById('siCost').value) || 0;
  const date = document.getElementById('siDate').value || todayStr();
  const note = document.getElementById('siNote').value.trim();

  if (!productId || !qty || qty < 1) { showToast('Please fill in all required fields.', 'error'); return; }

  const products = getProducts();
  const idx = products.findIndex(p => p.id === productId);
  if (idx === -1) return;

  const oldStock = products[idx].currentStock;
  products[idx].currentStock += qty;
  saveProducts(products);

  const movements = getStockMovements();
  movements.push({ id: nextId(movements), date, productId, productName: products[idx].productName, type: 'Stock In', quantity: qty, reason: 'New delivery', note });
  saveStockMovements(movements);

  showToast(`Stock In recorded. ${products[idx].productName} stock: ${oldStock} → ${products[idx].currentStock}`, 'success');
  document.getElementById('siQuantity').value = '';
  document.getElementById('siCost').value = '';
  document.getElementById('siNote').value = '';
  updateStockInInfo();
  renderStockMovement();
}

function handleStockOut() {
  const productId = parseInt(document.getElementById('soProduct').value);
  const qty = parseInt(document.getElementById('soQuantity').value);
  const reason = document.getElementById('soReason').value;
  const date = document.getElementById('soDate').value || todayStr();
  const note = document.getElementById('soNote').value.trim();

  if (!productId || !qty || qty < 1) { showToast('Please fill in all required fields.', 'error'); return; }

  const products = getProducts();
  const idx = products.findIndex(p => p.id === productId);
  if (idx === -1) return;

  if (qty > products[idx].currentStock) {
    showToast('Not enough stock available.', 'error');
    return;
  }

  const oldStock = products[idx].currentStock;
  products[idx].currentStock -= qty;
  saveProducts(products);

  const movements = getStockMovements();
  movements.push({ id: nextId(movements), date, productId, productName: products[idx].productName, type: 'Stock Out', quantity: qty, reason, note });
  saveStockMovements(movements);

  showToast(`Stock Out recorded. ${products[idx].productName} stock: ${oldStock} → ${products[idx].currentStock}`, 'success');
  document.getElementById('soQuantity').value = '';
  document.getElementById('soNote').value = '';
  updateStockOutInfo();
  renderStockMovement();
}

function renderStockMovement() {
  const movements = getStockMovements();
  const tbody = document.getElementById('stockMovementBody');
  if (!tbody) return;
  tbody.innerHTML = [...movements].reverse().map(m => `
    <tr>
      <td>${formatDate(m.date)}</td>
      <td>${m.productName}</td>
      <td>${typeBadge(m.type)}</td>
      <td>${m.quantity}</td>
      <td>${m.reason}</td>
      <td style="color:var(--muted);font-size:0.8rem;">${m.note || '-'}</td>
    </tr>
  `).join('') || `<tr><td colspan="6"><div class="empty-state">No stock movements recorded.</div></td></tr>`;
}

// =============================
// SALES
// =============================

function renderSaleDropdown() {
  const products = getProducts();
  const sel = document.getElementById('saleProduct');
  if (!sel) return;
  sel.innerHTML = products.map(p => `<option value="${p.id}">${p.productName} (Stock: ${p.currentStock})</option>`).join('');
  updateSaleInfo();
}

function updateSaleInfo() {
  const products = getProducts();
  const sel = document.getElementById('saleProduct');
  if (!sel) return;
  const p = products.find(p => p.id == sel.value);
  if (!p) return;
  const avEl = document.getElementById('saleAvailableStock');
  const prEl = document.getElementById('salePrice');
  if (avEl) avEl.value = p.currentStock;
  if (prEl) prEl.value = p.sellingPrice;
  calcSaleTotal();
}

function calcSaleTotal() {
  const products = getProducts();
  const sel = document.getElementById('saleProduct');
  if (!sel) return;
  const p = products.find(p => p.id == sel.value);
  if (!p) return;
  const qty = parseInt(document.getElementById('saleQty').value) || 0;
  const el = document.getElementById('saleTotal');
  if (el) el.value = '৳' + (qty * p.sellingPrice).toLocaleString();
}

function recordSale() {
  const products = getProducts();
  const sel = document.getElementById('saleProduct');
  const qty = parseInt(document.getElementById('saleQty').value);
  const date = document.getElementById('saleDate').value || todayStr();
  const p = products.find(pr => pr.id == sel.value);

  if (!p) { showToast('Please select a product.', 'error'); return; }
  if (!qty || qty < 1) { showToast('Enter a valid quantity.', 'error'); return; }
  if (qty > p.currentStock) { showToast('Not enough stock available.', 'error'); return; }

  const oldStock = p.currentStock;
  p.currentStock -= qty;
  saveProducts(products);

  const sales = getSales();
  const newSale = { id: nextId(sales), date, productId: p.id, productName: p.productName, quantity: qty, unitPrice: p.sellingPrice, totalPrice: qty * p.sellingPrice };
  sales.push(newSale);
  saveSales(sales);

  const movements = getStockMovements();
  movements.push({ id: nextId(movements), date, productId: p.id, productName: p.productName, type: 'Stock Out', quantity: qty, reason: 'Sale', note: '' });
  saveStockMovements(movements);

  showToast(`Sale recorded! ${p.productName} stock updated from ${oldStock} to ${p.currentStock}.`, 'success');
  document.getElementById('saleQty').value = '';
  document.getElementById('saleTotal').value = '';
  renderSaleDropdown();
  renderSalesTable();
}

function renderSalesTable() {
  const sales = getSales();
  const tbody = document.getElementById('salesTableBody');
  if (!tbody) return;
  tbody.innerHTML = [...sales].reverse().map(s => `
    <tr>
      <td>${formatDate(s.date)}</td>
      <td>${s.productName}</td>
      <td>${s.quantity}</td>
      <td>৳${s.unitPrice}</td>
      <td><strong>৳${s.totalPrice.toLocaleString()}</strong></td>
    </tr>
  `).join('') || `<tr><td colspan="5"><div class="empty-state">No sales recorded yet.</div></td></tr>`;
}

// =============================
// SUPPLIERS
// =============================

function renderSuppliers() {
  const suppliers = getSuppliers();
  const search = (document.getElementById('supplierSearch')?.value || '').toLowerCase();
  const filtered = suppliers.filter(s => !search || s.supplierName.toLowerCase().includes(search) || s.contactPerson.toLowerCase().includes(search));
  const tbody = document.getElementById('supplierTableBody');
  if (!tbody) return;
  tbody.innerHTML = filtered.map(s => `
    <tr>
      <td><strong>${s.supplierName}</strong></td>
      <td>${s.contactPerson}</td>
      <td>${s.phone}</td>
      <td>${s.email}</td>
      <td>${s.category}</td>
      <td>${formatDate(s.lastDeliveryDate)}</td>
      <td>
        <button class="action-btn action-edit" onclick="editSupplier(${s.id})">Edit</button>
        ${currentRole === 'Admin' ? `<button class="action-btn action-delete" onclick="deleteSupplier(${s.id})">Delete</button>` : ''}
      </td>
    </tr>
  `).join('') || `<tr><td colspan="7"><div class="empty-state">No suppliers found.</div></td></tr>`;
}

function openSupplierForm() {
  editingSupplierId = null;
  document.getElementById('supplierFormTitle').textContent = 'Add New Supplier';
  ['supName','supContact','supPhone','supEmail','supCategory','supLastDelivery','supAddress'].forEach(id => {
    const el = document.getElementById(id); if (el) el.value = '';
  });
  document.getElementById('supplierFormCard').classList.remove('hidden');
  document.getElementById('supplierFormCard').scrollIntoView({ behavior: 'smooth' });
}

function closeSupplierForm() {
  document.getElementById('supplierFormCard').classList.add('hidden');
  editingSupplierId = null;
}

function editSupplier(id) {
  const suppliers = getSuppliers();
  const s = suppliers.find(x => x.id === id);
  if (!s) return;
  editingSupplierId = id;
  document.getElementById('supplierFormTitle').textContent = 'Edit Supplier';
  document.getElementById('supName').value = s.supplierName;
  document.getElementById('supContact').value = s.contactPerson;
  document.getElementById('supPhone').value = s.phone;
  document.getElementById('supEmail').value = s.email;
  document.getElementById('supCategory').value = s.category;
  document.getElementById('supLastDelivery').value = s.lastDeliveryDate;
  document.getElementById('supAddress').value = s.address;
  document.getElementById('supplierFormCard').classList.remove('hidden');
  document.getElementById('supplierFormCard').scrollIntoView({ behavior: 'smooth' });
}

function saveSupplier() {
  const name = document.getElementById('supName').value.trim();
  if (!name) { showToast('Supplier name is required.', 'error'); return; }

  const data = {
    supplierName: name,
    contactPerson: document.getElementById('supContact').value.trim(),
    phone: document.getElementById('supPhone').value.trim(),
    email: document.getElementById('supEmail').value.trim(),
    category: document.getElementById('supCategory').value.trim(),
    address: document.getElementById('supAddress').value.trim(),
    lastDeliveryDate: document.getElementById('supLastDelivery').value
  };

  const suppliers = getSuppliers();
  if (editingSupplierId) {
    const idx = suppliers.findIndex(s => s.id === editingSupplierId);
    if (idx !== -1) suppliers[idx] = { ...suppliers[idx], ...data };
    showToast('Supplier updated successfully.', 'success');
  } else {
    suppliers.push({ id: nextId(suppliers), ...data });
    showToast('Supplier added successfully.', 'success');
  }

  saveSuppliers(suppliers);
  closeSupplierForm();
  renderSuppliers();
}

function deleteSupplier(id) {
  if (!confirm('Delete this supplier?')) return;
  saveSuppliers(getSuppliers().filter(s => s.id !== id));
  renderSuppliers();
  showToast('Supplier deleted.', 'warning');
}

// =============================
// FORECASTING
// =============================

function getForecastData(days) {
  const products = getProducts();
  const sales = getSales();

  // Find date range of sales data
  const dates = sales.map(s => s.date).sort();
  const firstDate = dates[0] || todayStr();
  const lastDate = dates[dates.length - 1] || todayStr();
  const totalDays = Math.max(1, Math.ceil((new Date(lastDate) - new Date(firstDate)) / (1000 * 60 * 60 * 24)) + 1);

  return products.map(p => {
    const totalSold = sales.filter(s => s.productId === p.id).reduce((sum, s) => sum + s.quantity, 0);
    const avgDaily = (totalSold / totalDays).toFixed(2);
    const demand = Math.ceil(avgDaily * days);
    const reorder = Math.max(0, demand - p.currentStock);
    return { productId: p.id, productName: p.productName, avgDaily, demand7: demand, reorder, currentStock: p.currentStock };
  });
}

function renderForecastDropdown() {
  const products = getProducts();
  const sel = document.getElementById('forecastProduct');
  if (!sel) return;
  sel.innerHTML = products.map(p => `<option value="${p.id}">${p.productName}</option>`).join('');
}

function generateForecast() {
  const productId = parseInt(document.getElementById('forecastProduct').value);
  const period = parseInt(document.getElementById('forecastPeriod').value);
  const data = getForecastData(period);
  const f = data.find(d => d.productId === productId);
  if (!f) return;

  document.getElementById('forecastResult').classList.remove('hidden');
  document.getElementById('forecastCards').innerHTML = `
    <div class="stat-card stat-primary">
      <span class="stat-icon">📊</span>
      <div class="stat-label">Avg Daily Sales</div>
      <div class="stat-value">${f.avgDaily}</div>
      <div class="stat-sub">units/day</div>
    </div>
    <div class="stat-card stat-accent">
      <span class="stat-icon">📈</span>
      <div class="stat-label">Forecasted Demand (${period} days)</div>
      <div class="stat-value">${f.demand7}</div>
      <div class="stat-sub">units expected</div>
    </div>
    <div class="stat-card">
      <span class="stat-icon">📦</span>
      <div class="stat-label">Current Stock</div>
      <div class="stat-value">${f.currentStock}</div>
      <div class="stat-sub">units in stock</div>
    </div>
    <div class="stat-card ${f.reorder > 0 ? 'stat-warning' : 'stat-success'}">
      <span class="stat-icon">${f.reorder > 0 ? '⚠️' : '✅'}</span>
      <div class="stat-label">Suggested Reorder</div>
      <div class="stat-value">${f.reorder}</div>
      <div class="stat-sub">units to order</div>
    </div>
  `;
}

function renderForecastTable() {
  const data = getForecastData(7);
  const tbody = document.getElementById('forecastTableBody');
  if (!tbody) return;
  tbody.innerHTML = data.map(f => `
    <tr>
      <td>${f.productName}</td>
      <td>${f.avgDaily}</td>
      <td>${f.currentStock}</td>
      <td>${f.demand7}</td>
      <td>${f.reorder > 0
        ? `<span class="badge badge-warning">Order ${f.reorder}</span>`
        : `<span class="badge badge-success">Sufficient</span>`}</td>
    </tr>
  `).join('');
}

// =============================
// REPORTS
// =============================

function renderReports() {
  document.getElementById('reportResult').classList.add('hidden');
}

function showReport(type) {
  const result = document.getElementById('reportResult');
  const thead = document.getElementById('reportTableHead');
  const tbody = document.getElementById('reportTableBody');
  result.classList.remove('hidden');
  result.scrollIntoView({ behavior: 'smooth' });

  const products = getProducts();
  const sales = getSales();
  const suppliers = getSuppliers();

  const titles = { lowstock: 'Low Stock Report', expiry: 'Expiry Report', sales: 'Sales Report', supplier: 'Supplier Report', inventory: 'Inventory Value Report' };
  document.getElementById('reportTitle').textContent = titles[type];

  if (type === 'lowstock') {
    thead.innerHTML = '<th>Product</th><th>Current Stock</th><th>Minimum Stock</th><th>Suggested Action</th>';
    const low = products.filter(p => p.currentStock <= p.minimumStock);
    tbody.innerHTML = low.map(p => `<tr>
      <td>${p.productName}</td><td>${p.currentStock}</td><td>${p.minimumStock}</td>
      <td>${p.currentStock === 0 ? '<span class="badge badge-danger">Urgent Restock</span>' : '<span class="badge badge-warning">Restock Soon</span>'}</td>
    </tr>`).join('') || `<tr><td colspan="4"><div class="empty-state">No low stock items.</div></td></tr>`;
  }

  if (type === 'expiry') {
    thead.innerHTML = '<th>Product</th><th>Expiry Date</th><th>Days Left</th><th>Suggested Action</th>';
    const exp = products.filter(p => getDaysUntilExpiry(p.expiryDate) <= 30);
    tbody.innerHTML = exp.map(p => {
      const d = getDaysUntilExpiry(p.expiryDate);
      return `<tr>
        <td>${p.productName}</td><td>${formatDate(p.expiryDate)}</td>
        <td>${d < 0 ? '<span class="badge badge-danger">Expired</span>' : d + ' days'}</td>
        <td>${d < 0 ? '<span class="badge badge-danger">Remove from shelf</span>' : d <= 7 ? '<span class="badge badge-warning">Discount/Remove</span>' : '<span class="badge badge-info">Monitor</span>'}</td>
      </tr>`;
    }).join('') || `<tr><td colspan="4"><div class="empty-state">No expiry issues found.</div></td></tr>`;
  }

  if (type === 'sales') {
    thead.innerHTML = '<th>Date</th><th>Product</th><th>Qty Sold</th><th>Total Sales (৳)</th>';
    tbody.innerHTML = [...sales].reverse().map(s => `<tr>
      <td>${formatDate(s.date)}</td><td>${s.productName}</td><td>${s.quantity}</td><td>৳${s.totalPrice.toLocaleString()}</td>
    </tr>`).join('') || `<tr><td colspan="4"><div class="empty-state">No sales data.</div></td></tr>`;
  }

  if (type === 'supplier') {
    thead.innerHTML = '<th>Supplier</th><th>Category</th><th>Contact Person</th><th>Phone</th><th>Last Delivery</th>';
    tbody.innerHTML = suppliers.map(s => `<tr>
      <td>${s.supplierName}</td><td>${s.category}</td><td>${s.contactPerson}</td><td>${s.phone}</td><td>${formatDate(s.lastDeliveryDate)}</td>
    </tr>`).join('');
  }

  if (type === 'inventory') {
    thead.innerHTML = '<th>Product</th><th>Current Stock</th><th>Cost Price (৳)</th><th>Inventory Value (৳)</th>';
    const total = products.reduce((s, p) => s + p.currentStock * p.costPrice, 0);
    tbody.innerHTML = products.map(p => `<tr>
      <td>${p.productName}</td><td>${p.currentStock}</td><td>৳${p.costPrice}</td>
      <td><strong>৳${(p.currentStock * p.costPrice).toLocaleString()}</strong></td>
    </tr>`).join('') + `<tr style="background:#f8fbfc;">
      <td colspan="3"><strong>Total Inventory Value</strong></td>
      <td><strong style="color:var(--primary);font-size:1rem;">৳${total.toLocaleString()}</strong></td>
    </tr>`;
  }
}

function downloadReport() {
  alert('Report download feature will be available in the full version.');
}

// =============================
// USER MANAGEMENT
// =============================

function renderUsers() {
  const users = getUsers();
  const tbody = document.getElementById('userTableBody');
  if (!tbody) return;
  tbody.innerHTML = users.map(u => `
    <tr>
      <td><strong>${u.name}</strong></td>
      <td>${u.email}</td>
      <td><span class="badge ${u.role === 'Admin' ? 'badge-primary' : u.role === 'Manager' ? 'badge-info' : 'badge-muted'}">${u.role}</span></td>
      <td><span class="badge ${u.status === 'Active' ? 'badge-success' : 'badge-danger'}">${u.status}</span></td>
      <td>
        <button class="action-btn action-edit" onclick="editUserStatus(${u.id})">Edit</button>
        <button class="action-btn action-disable" onclick="toggleUserStatus(${u.id})">${u.status === 'Active' ? 'Disable' : 'Enable'}</button>
      </td>
    </tr>
  `).join('');
}

function openUserForm() {
  document.getElementById('userFormCard').classList.remove('hidden');
  document.getElementById('userFormCard').scrollIntoView({ behavior: 'smooth' });
}

function closeUserForm() {
  document.getElementById('userFormCard').classList.add('hidden');
}

function addUser() {
  const name = document.getElementById('uName').value.trim();
  const email = document.getElementById('uEmail').value.trim();
  const password = document.getElementById('uPassword').value.trim();
  const role = document.getElementById('uRole').value;
  const status = document.getElementById('uStatus').value;

  if (!name || !email || !password) { showToast('Please fill in all required fields.', 'error'); return; }

  const users = getUsers();
  if (users.find(u => u.email === email)) { showToast('Email already exists.', 'error'); return; }

  users.push({ id: nextId(users), name, email, password, role, status });
  saveUsers(users);
  closeUserForm();
  renderUsers();
  showToast('User added successfully.', 'success');
}

function toggleUserStatus(id) {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx !== -1) {
    users[idx].status = users[idx].status === 'Active' ? 'Inactive' : 'Active';
    saveUsers(users);
    renderUsers();
    showToast(`User ${users[idx].status === 'Active' ? 'enabled' : 'disabled'}.`, 'warning');
  }
}

function editUserStatus(id) {
  const users = getUsers();
  const u = users.find(x => x.id === id);
  if (!u) return;
  const newRole = prompt(`Edit role for ${u.name}\nCurrent: ${u.role}\nEnter new role (Admin, Manager, Staff):`, u.role);
  if (newRole && ['Admin', 'Manager', 'Staff'].includes(newRole)) {
    u.role = newRole;
    saveUsers(users);
    renderUsers();
    showToast(`User role updated to ${newRole}.`, 'success');
  } else if (newRole) {
    showToast('Invalid role. Use: Admin, Manager, or Staff.', 'error');
  }
}

function resetDemoData() {
  if (!confirm('Reset all data to original demo data? This cannot be undone.')) return;
  saveProducts(DEFAULT_PRODUCTS);
  saveSuppliers(DEFAULT_SUPPLIERS);
  saveSales(DEFAULT_SALES);
  saveStockMovements(DEFAULT_STOCK_MOVEMENTS);
  saveUsers(DEFAULT_USERS);
  renderUsers();
  showToast('Demo data has been reset successfully.', 'success');
}

// =============================
// EXPIRY ALERTS (Staff)
// =============================

function renderExpiryAlerts() {
  const products = getProducts();
  const tbody = document.getElementById('expiryTableBody');
  if (!tbody) return;
  const alerts = products.filter(p => getDaysUntilExpiry(p.expiryDate) <= 14);
  tbody.innerHTML = alerts.map(p => {
    const d = getDaysUntilExpiry(p.expiryDate);
    return `<tr>
      <td>${p.productName}</td>
      <td>${p.category}</td>
      <td>${formatDate(p.expiryDate)}</td>
      <td>${d < 0 ? '<span style="color:var(--danger);font-weight:700;">Expired</span>' : d + ' days'}</td>
      <td>${statusBadge(d < 0 ? 'Expired' : 'Expiring Soon')}</td>
    </tr>`;
  }).join('') || `<tr><td colspan="5"><div class="empty-state"><div class="empty-state-icon">✅</div>No products are expiring soon.</div></td></tr>`;
}

// =============================
// INITIALIZATION
// =============================

document.addEventListener('DOMContentLoaded', () => {
  loadData();
  // Allow Enter key on login
  document.getElementById('loginPassword').addEventListener('keydown', e => {
    if (e.key === 'Enter') handleEmailLogin();
  });
});
