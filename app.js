// Database instances
const db = {
    sales: new PouchDB('manager_sales'),
    inventory: new PouchDB('manager_inventory'),
    customers: new PouchDB('manager_customers'),
    suppliers: new PouchDB('manager_suppliers'),
    purchases: new PouchDB('manager_purchases'),
    expenses: new PouchDB('manager_expenses'),
    categories: new PouchDB('manager_categories'),
    company: new PouchDB('manager_company'),
    users: new PouchDB('manager_users'),
    purchaseInvoices: new PouchDB('manager_purchase_invoices'),
    saleInvoices: new PouchDB('manager_sale_invoices'),
    rolePermissions: new PouchDB('manager_role_permissions'),
    // New databases for P0/P1 features
    leads: new PouchDB('manager_leads'),
    tasks: new PouchDB('manager_tasks'),
    quotations: new PouchDB('manager_quotations'),
    payments: new PouchDB('manager_payments'),
    stockMovements: new PouchDB('manager_stock_movements'),
    notifications: new PouchDB('manager_notifications'),
    activityLogs: new PouchDB('manager_activity_logs'),
    operationJournal: new PouchDB('manager_operation_journal'),
    demoMetadata: new PouchDB('manager_demo_metadata'),
    saleRenewals: new PouchDB('manager_saleRenewals'),
    purchaseRenewals: new PouchDB('manager_purchaseRenewals')
};

// Main application state
const state = {
    currentUser: null,
    currentView: 'dashboard',
    stats: {
        todaySales: 1250.50,
        monthlyRevenue: 45200.00,
        pendingPayments: 3450.00,
        lowStockAlerts: 0
    },
    sales: [
        { id: 'INV-001', date: '2026-03-18', customer: 'John Doe', total: 450.00, status: 'Paid' },
        { id: 'INV-002', date: '2026-03-17', customer: 'Jane Smith', total: 800.50, status: 'Pending' },
        { id: 'INV-003', date: '2026-03-16', customer: 'Bob Johnson', total: 1200.00, status: 'Overdue' }
    ],
    inventory: [
        { id: 1, name: 'Product A', sku: 'SKU001', stock: 50, price: 25.00, category: 'Electronics', taxRate: 10, minStock: 10 },
        { id: 2, name: 'Product B', sku: 'SKU002', stock: 5, price: 45.00, category: 'Office', taxRate: 15, minStock: 10 },
        { id: 3, name: 'Product C', sku: 'SKU003', stock: 120, price: 15.00, category: 'Stationery', taxRate: 5, minStock: 20 }
    ],
    customers: [
        { id: 1, name: 'John Doe', email: 'john@example.com', phone: '1234567890', address: '123 Main St' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '0987654321', address: '456 Oak Ave' }
    ],
    suppliers: [
        { id: 1, name: 'Global Traders', email: 'sales@globaltraders.com', phone: '555-0199', address: '789 Trade Blvd' },
        { id: 2, name: 'Tech Wholesale', email: 'info@techwholesale.com', phone: '555-0188', address: '321 Tech Park' }
    ],
    purchases: [
        { id: 'PUR-001', date: '2026-03-15', supplier: 'Global Traders', total: 1500.00, status: 'Paid' }
    ],
    purchaseInvoices: [],
    saleInvoices: [],
    leads: [],
    tasks: [],
    quotations: [],
    payments: [],
    stockMovements: [],
    notifications: [],
    documentNumberSettings: {},
    expenses: [
        { id: 1, date: '2026-03-10', category: 'Rent', description: 'Monthly Office Rent', amount: 2000.00 },
        { id: 2, date: '2026-03-12', category: 'Utilities', description: 'Electricity Bill', amount: 150.00 }
    ],
    expenseCategories: ['Rent', 'Utilities', 'Salaries', 'Travel', 'Others'],
    filters: {
        sales: '',
        inventory: '',
        purchases: '',
        customers: '',
        suppliers: '',
        expenses: '',
        salesPeriod: 'All',
        salesStart: '',
        salesEnd: '',
        purPeriod: 'All',
        purStart: '',
        purEnd: '',
        expPeriod: 'All',
        expStart: '',
        expEnd: '',
        reportPeriod: 'All',
        reportStart: '',
        reportEnd: '',
        pinv: '',
        pinvPeriod: 'All',
        pinvStart: '',
        pinvEnd: '',
        sinv: '',
        sinvPeriod: 'All',
        sinvStart: '',
        sinvEnd: ''
    },
    company: {
        name: 'Domanage',
        legalName: 'Domange',
        logo: 'Dm',
        logoUrl: null,
        qrUrl: null,
        sigUrl: null,
        address: 'Plot 526| Level 6 | T Hub | Hyderabad | Telangana 53565959',
        phone: '123659985',
        email: 'Na@gmail.com',
        website: '',
        gstin: '36Afhf665488',
        state: '36-Telangana',
        bankName: 'IDBI BANK, GACHIBOWLI',
        branchAddress: '',
        accountNo: '01256695955',
        ifscCode: 'IBK525695465',
        accountHolder: 'Domanger',
        terms: '1.Payment : After Delivery'
    },
    users: [],
    // Dynamic Role Permissions — loaded from PouchDB, editable by Admin
    // Each module key maps to an object of { Admin: bool, Manager: bool, Staff: bool }
    rolePermissions: {
        dashboard:        { Admin: true,  Manager: true,  Staff: true  },
        'sales': { 'Admin': true, 'Manager': true, 'Staff': true },
        'purchases': { 'Admin': true, 'Manager': true, 'Staff': true },
        'inventory': { 'Admin': true, 'Manager': true, 'Staff': true },
        customers:        { Admin: true,  Manager: true,  Staff: true  },
        suppliers:        { Admin: true,  Manager: true,  Staff: false },
        expenses:         { Admin: true,  Manager: true,  Staff: false },
        reports:          { Admin: true,  Manager: true,  Staff: false },
        profile:          { Admin: true,  Manager: true,  Staff: false },
        settings:         { Admin: true,  Manager: false, Staff: false },
        users:            { Admin: true,  Manager: false, Staff: false },
    },
    dashFilters: {
        // 'All' = All Time so the dashboard always reflects the stored data.
        // Users can narrow it down with the period selector.
        period: 'All',
        startDate: '',
        endDate: ''
    }
};

// Toast Notification System
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'fa-check-circle' : (type === 'error' ? 'fa-times-circle' : 'fa-exclamation-triangle');
    toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.5s ease-out forwards';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// Global Loading State Utility
function setBtnLoading(btn, isLoading, originalText) {
    if (isLoading) {
        btn.disabled = true;
        btn.innerHTML = `<span class="loader"></span> Processing...`;
    } else {
        btn.disabled = false;
        btn.innerHTML = originalText;
    }
}

// Persist Data to PouchDB (Legacy wrapper for saveAppState)
async function saveAppState() {
    // This function now primarily updates the UI stats and charts
    // Individual CRUD operations will handle PouchDB persistence
    updateDashboardStats();
    if (state.currentView === 'dashboard') {
        renderDashboardCharts();
    }
}

// Migration from localStorage to PouchDB
async function migrateLocalStorage() {
    const savedData = localStorage.getItem('manager_io_data');
    if (!savedData) return;

    console.log('Migrating localStorage data to PouchDB...');
    try {
        const parsed = JSON.parse(savedData);
        
        const migrateCollection = async (database, data, idField = 'id') => {
            if (!data || !Array.isArray(data)) return;
            for (const item of data) {
                const doc = { ...item, _id: item[idField].toString() };
                try {
                    await database.put(doc);
                } catch (e) {
                    if (e.status !== 409) console.error(`Migration error for ${database.name}:`, e);
                }
            }
        };

        await migrateCollection(db.sales, parsed.sales);
        await migrateCollection(db.inventory, parsed.inventory);
        await migrateCollection(db.customers, parsed.customers);
        await migrateCollection(db.suppliers, parsed.suppliers);
        await migrateCollection(db.purchases, parsed.purchases);
        await migrateCollection(db.expenses, parsed.expenses);
        
        if (parsed.company) {
            try {
                await db.company.put({ ...parsed.company, _id: 'config' });
            } catch (e) {
                if (e.status !== 409) console.error('Migration error for company:', e);
            }
        }

        // Only remove if we successfully migrated (or at least tried)
        localStorage.removeItem('manager_io_data');
        console.log('Migration complete.');
        showToast('Local data migrated to database successfully.');
    } catch (err) {
        console.error('Migration failed:', err);
    }
}

// ─── Permission Helper ───────────────────────────────────────────────
// Returns true if the current user's role has access to the given module/view
function hasPermission(view) {
    if (!state.currentUser) return false;
    const role = state.currentUser.role;
    if (role === 'Admin') return true; // Admin always has full access
    const perms = state.rolePermissions[view];
    if (!perms) return true; // Unknown views default to accessible
    return perms[role] === true;
}

// Applies role permissions to sidebar nav items and hides inaccessible links
function applyRolePermissionsToUI() {
    if (!state.currentUser) return;
    const navItems = document.querySelectorAll('#sidebar nav li[data-view]');
    navItems.forEach(item => {
        const view = item.getAttribute('data-view');
        if (!view) return;
        if (hasPermission(view)) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    });
    
    // Users nav is always admin-only regardless of permission matrix
    const navUsers = document.getElementById('nav-users');
    if (navUsers) {
        if (state.currentUser.role === 'Admin') navUsers.classList.remove('hidden');
        else navUsers.classList.add('hidden');
    }
}

// Saves current role permissions to PouchDB
async function saveRolePermissions() {
    try {
        let doc;
        try { doc = await db.rolePermissions.get('config'); } catch(e) { doc = { _id: 'config' }; }
        await db.rolePermissions.put({ ...doc, permissions: state.rolePermissions });
    } catch (err) {
        console.error('Failed to save role permissions:', err);
    }
}

// Load Data from PouchDB
async function loadAppState() {
    const loadCollection = async (database) => {
        const result = await database.allDocs({ include_docs: true });
        return result.rows.map(row => row.doc);
    };

    try {
        state.sales = await loadCollection(db.sales);
        state.inventory = await loadCollection(db.inventory);
        state.customers = await loadCollection(db.customers);
        state.suppliers = await loadCollection(db.suppliers);
        state.purchases = await loadCollection(db.purchases);
        state.expenses = await loadCollection(db.expenses);
        state.purchaseInvoices = await loadCollection(db.purchaseInvoices);
        state.saleInvoices = await loadCollection(db.saleInvoices);
        state.leads = await loadCollection(db.leads);
        state.tasks = await loadCollection(db.tasks);
        state.quotations = await loadCollection(db.quotations);
        state.payments = await loadCollection(db.payments);
        state.stockMovements = await loadCollection(db.stockMovements);
        state.notifications = await loadCollection(db.notifications);
        
        // Load document numbering settings
        try {
            const dnsDoc = await db.company.get('document_number_settings');
            state.documentNumberSettings = dnsDoc.modules || {};
        } catch (_) {
            state.documentNumberSettings = {};
        }
        // Load document template settings so the selected template design
        // applies to generated invoices from startup (not only after
        // opening Settings → Template in this session)
        await loadTemplateSettings();
        // Seed defaults for every supported module (only once)
        await seedDocumentNumberDefaults();

        // Load users from PouchDB or seed defaults
        const savedUsers = await loadCollection(db.users);
        if (savedUsers.length > 0) {
            state.users = savedUsers;
        } else {
            const defaultUsers = [
                { _id: '1', id: '1', email: 'admin@manager.io', role: 'Admin', password: 'admin', lastLogin: '2026-03-17' },
                { _id: '2', id: '2', email: 'manager@manager.io', role: 'Manager', password: 'admin', lastLogin: '2026-03-17' },
                { _id: '3', id: '3', email: 'staff@manager.io', role: 'Staff', password: 'admin', lastLogin: '2026-03-18' }
            ];
            for (const u of defaultUsers) {
                try { await db.users.put(u); } catch (_) {}
            }
            state.users = defaultUsers;
        }
        
        // Load saved role permissions (overrides defaults if found)
        try {
            const rpDoc = await db.rolePermissions.get('config');
            // Merge saved perms with defaults (so new modules appear with defaults)
            for (const [mod, perms] of Object.entries(rpDoc.permissions || {})) {
                if (state.rolePermissions[mod]) {
                    state.rolePermissions[mod] = { ...state.rolePermissions[mod], ...perms };
                }
            }
        } catch (e) {
            if (e.status !== 404) console.error('Error loading role permissions:', e);
            // 404 = first run, defaults are fine
        }
        
        const cats = await loadCollection(db.categories);
        if (cats.length > 0) {
            state.expenseCategories = cats.map(c => c.name);
        } else {
            // Seed defaults
            const defaults = ['Rent', 'Utilities', 'Salaries', 'Travel', 'Others'];
            for (const name of defaults) {
                await db.categories.put({ _id: name, name });
            }
            state.expenseCategories = defaults;
        }
        
        try {
            const companyDoc = await db.company.get('config');
            state.company = { ...state.company, ...companyDoc };
            if (state.currentView === 'profile') {
                renderProfileForm();
            }
        } catch (e) {
            if (e.status !== 404) console.error('Error loading company config:', e);
        }
    } catch (err) {
        console.error('Error loading app state from PouchDB:', err);
        showToast('Error loading data from database', 'error');
    }
}

// ============================================================
// P0 FOUNDATION: Schema Version, Calculation Utilities, Operation Journal
// ============================================================

const APP_SCHEMA_VERSION = 2;
const CURRENCY_PRECISION = 2; // INR: 2 decimal places

// --- Schema Version Management ---
async function getSchemaVersion() {
    try {
        const doc = await db.company.get('schema_version');
        return doc.version || 1;
    } catch (e) {
        if (e.status === 404) return 1;
        throw e;
    }
}

async function setSchemaVersion(version) {
    try {
        const doc = await db.company.get('schema_version');
        await db.company.put({ ...doc, version, updatedAt: new Date().toISOString() });
    } catch (e) {
        if (e.status === 404) {
            await db.company.put({ _id: 'schema_version', version, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
        } else {
            throw e;
        }
    }
}

// --- Shared Calculation Utility (Financial Precision) ---
const Calc = {
    round: (val) => Math.round((val + Number.EPSILON) * 100) / 100,
    
    // Line item calculation
    line: (qty, rate, discount = 0, taxRate = 0, taxType = 'exclusive') => {
        qty = Number(qty) || 0;
        rate = Number(rate) || 0;
        discount = Number(discount) || 0;
        taxRate = Number(taxRate) || 0;
        
        const base = qty * rate;
        const discAmt = base * (discount / 100);
        const taxable = base - discAmt;
        
        let taxAmt = 0;
        if (taxType === 'inclusive') {
            taxAmt = taxable * (taxRate / (100 + taxRate));
        } else {
            taxAmt = taxable * (taxRate / 100);
        }
        
        const total = taxable + taxAmt;
        
        return {
            qty,
            rate,
            discount,
            discountAmount: Calc.round(discAmt),
            taxableValue: Calc.round(taxable),
            taxRate,
            taxType,
            taxAmount: Calc.round(taxAmt),
            total: Calc.round(total)
        };
    },
    
    // Invoice totals from line items
    invoice: (lines) => {
        const subtotal = lines.reduce((sum, l) => sum + (l.qty * l.rate), 0);
        const discountTotal = lines.reduce((sum, l) => sum + (l.discountAmount || 0), 0);
        const taxableTotal = lines.reduce((sum, l) => sum + (l.taxableValue || 0), 0);
        const taxTotal = lines.reduce((sum, l) => sum + (l.taxAmount || 0), 0);
        const grandTotal = lines.reduce((sum, l) => sum + (l.total || 0), 0);
        
        return {
            subtotal: Calc.round(subtotal),
            discountTotal: Calc.round(discountTotal),
            taxableTotal: Calc.round(taxableTotal),
            taxTotal: Calc.round(taxTotal),
            grandTotal: Calc.round(grandTotal)
        };
    },
    
    // Payment allocation
    allocate: (paymentAmount, invoices) => {
        // invoices: [{ id, outstanding, ... }]
        let remaining = Number(paymentAmount) || 0;
        const allocations = [];
        
        for (const inv of invoices) {
            if (remaining <= 0) break;
            const out = Number(inv.outstanding) || 0;
            const alloc = Math.min(out, remaining);
            if (alloc > 0) {
                allocations.push({ invoiceId: inv.id, amount: Calc.round(alloc) });
                remaining = Calc.round(remaining - alloc);
            }
        }
        
        return { allocations, unallocated: Calc.round(remaining) };
    }
};

// --- Operation Journal for Multi-Document Operations ---
async function createOperationJournal(opType, data, idempotencyKey) {
    const opId = `op_${Date.now()}_${Math.random().toString(36).slice(2,9)}`;
    const journal = {
        _id: opId,
        docType: 'operation_journal',
        schemaVersion: 1,
        operationId: opId,
        idempotencyKey: idempotencyKey || null,
        type: opType, // 'invoice_create', 'payment_allocate', 'bulk_import', 'stock_movement', etc.
        status: 'pending', // pending, completed, needs_recovery, failed
        steps: [],
        data: data || {},
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: state.currentUser?.id || 'unknown'
    };
    
    await db.operationJournal.put(journal);
    return opId;
}

async function updateOperationStep(opId, stepName, stepData, success = true) {
    try {
        const doc = await db.operationJournal.get(opId);
        doc.steps.push({
            step: stepName,
            data: stepData,
            success,
            timestamp: new Date().toISOString()
        });
        doc.updatedAt = new Date().toISOString();
        if (!success) doc.status = 'needs_recovery';
        await db.operationJournal.put(doc);
    } catch (e) {
        console.error('Failed to update operation step:', e);
    }
}

async function completeOperation(opId, success = true, finalData = {}) {
    try {
        const doc = await db.operationJournal.get(opId);
        doc.status = success ? 'completed' : 'failed';
        doc.finalData = finalData;
        doc.updatedAt = new Date().toISOString();
        await db.operationJournal.put(doc);
    } catch (e) {
        console.error('Failed to complete operation:', e);
    }
}

async function getPendingOperations() {
    try {
        const result = await db.operationJournal.allDocs({ include_docs: true });
        return result.rows
            .map(r => r.doc)
            .filter(d => d.status === 'pending' || d.status === 'needs_recovery');
    } catch (e) {
        console.error('Failed to get pending operations:', e);
        return [];
    }
}

// --- Database Health & Backup ---
async function getDatabaseHealth() {
    const dbs = [
        { key: 'sales', db: db.sales },
        { key: 'inventory', db: db.inventory },
        { key: 'customers', db: db.customers },
        { key: 'suppliers', db: db.suppliers },
        { key: 'purchases', db: db.purchases },
        { key: 'expenses', db: db.expenses },
        { key: 'leads', db: db.leads },
        { key: 'tasks', db: db.tasks },
        { key: 'quotations', db: db.quotations },
        { key: 'payments', db: db.payments },
        { key: 'stockMovements', db: db.stockMovements },
        { key: 'notifications', db: db.notifications },
        { key: 'activityLogs', db: db.activityLogs }
    ];
    
    const health = {};
    for (const { key, db: database } of dbs) {
        try {
            const info = await database.info();
            const count = (await database.allDocs()).total_rows;
            health[key] = { docCount: count, size: info.doc_count, status: 'ok' };
        } catch (e) {
            health[key] = { status: 'error', error: e.message };
        }
    }
    
    // Storage estimate
    let totalSize = 0;
    try {
        if (navigator.storage && navigator.storage.estimate) {
            const estimate = await navigator.storage.estimate();
            totalSize = { used: estimate.usage, quota: estimate.quota, percent: ((estimate.usage / estimate.quota) * 100).toFixed(1) };
        }
    } catch (_) {}
    
    return { databases: health, storage: totalSize, schemaVersion: await getSchemaVersion() };
}

async function exportAllData() {
    const collections = ['sales', 'inventory', 'customers', 'suppliers', 'purchases', 'expenses', 
                        'leads', 'tasks', 'quotations', 'payments', 'stockMovements', 
                        'notifications', 'activityLogs', 'categories', 'company', 'users'];
    
    const backup = {};
    for (const key of collections) {
        try {
            const result = await db[key].allDocs({ include_docs: true });
            backup[key] = result.rows.map(r => r.doc);
        } catch (e) {
            backup[key] = [];
            console.error(`Backup failed for ${key}:`, e);
        }
    }
    
    backup._meta = {
        exportedAt: new Date().toISOString(),
        schemaVersion: await getSchemaVersion(),
        appVersion: 'Domange v8'
    };
    
    return backup;
}

async function importAllData(backupData) {
    if (!backupData || typeof backupData !== 'object') throw new Error('Invalid backup data');
    
    const opId = await createOperationJournal('full_import', { collections: Object.keys(backupData) });
    
    for (const [key, docs] of Object.entries(backupData)) {
        if (key === '_meta') continue;
        if (!Array.isArray(docs)) continue;
        
        await updateOperationStep(opId, `import_${key}`, { count: docs.length });
        
        for (const doc of docs) {
            if (!doc || !doc._id) continue;
            try {
                await db[key].put(doc);
            } catch (e) {
                if (e.status !== 409) {
                    console.error(`Import failed for ${key}/${doc._id}:`, e);
                }
            }
        }
    }
    
    await completeOperation(opId, true);
    await loadAppState();
    showToast('Data imported successfully');
}

// --- Duplicate Invoice Detection ---
async function checkDuplicateInvoice(invoiceId, module) {
    const dbKey = module === 'sales' ? 'sales' : 'purchases';
    try {
        await db[dbKey].get(invoiceId);
        return true; // exists
    } catch (e) {
        return e.status !== 404; // true if error other than not found
    }
}

// --- PouchDB Conflict Helper ---
async function safePut(database, doc) {
    try {
        return await database.put(doc);
    } catch (e) {
        if (e.status === 409) {
            // Conflict - reload and retry
            const existing = await database.get(doc._id);
            const merged = { ...existing, ...doc, _rev: existing._rev };
            return await database.put(merged);
        }
        throw e;
    }
}

// --- Date/Timezone Handling ---
function formatDate(date) {
    if (!date) return '-';
    const d = new Date(date);
    if (isNaN(d.getTime())) return date;
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
}

function toLocalDateString(date) {
    if (!date) return '';
    const d = new Date(date);
    if (isNaN(d.getTime())) return '';
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function parseLocalDate(dateStr) {
    if (!dateStr) return null;
    const parts = dateStr.split('-');
    if (parts.length !== 3) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
}

// ============================================================
// END P0 FOUNDATION
// ============================================================

// --- Schema Migration System ---
async function runSchemaMigrations() {
    const currentVersion = await getSchemaVersion();
    
    if (currentVersion >= APP_SCHEMA_VERSION) return;
    
    console.log(`Running schema migrations from v${currentVersion} to v${APP_SCHEMA_VERSION}`);
    
    for (let v = currentVersion + 1; v <= APP_SCHEMA_VERSION; v++) {
        await runMigration(v);
    }
    
    await setSchemaVersion(APP_SCHEMA_VERSION);
    console.log('Schema migrations complete');
}

async function runMigration(version) {
    switch (version) {
        case 2:
            await migrationV2_consolidateInvoices();
            break;
        // Future migrations would go here
    }
}

// Migration v2: Consolidate duplicate invoice stores (manager_sales <-> manager_sale_invoices, manager_purchases <-> manager_purchase_invoices)
async function migrationV2_consolidateInvoices() {
    console.log('Running migration v2: Consolidate invoice stores...');
    
    // Check if saleInvoices has data that's not in sales
    try {
        const saleInvoicesResult = await db.saleInvoices.allDocs({ include_docs: true });
        const salesResult = await db.sales.allDocs({ include_docs: true });
        
        const salesIds = new Set(salesResult.rows.map(r => r.doc._id));
        let migrated = 0;
        
        for (const row of saleInvoicesResult.rows) {
            const doc = row.doc;
            if (!salesIds.has(doc._id)) {
                // Migrate to sales
                await safePut(db.sales, { ...doc });
                migrated++;
            }
        }
        
        if (migrated > 0) {
            console.log(`Migrated ${migrated} invoices from saleInvoices to sales`);
            showToast(`Migrated ${migrated} sales invoices to unified store`, 'info');
        }
    } catch (e) {
        console.error('Sales invoice migration error:', e);
    }
    
    // Same for purchases
    try {
        const purchaseInvoicesResult = await db.purchaseInvoices.allDocs({ include_docs: true });
        const purchasesResult = await db.purchases.allDocs({ include_docs: true });
        
        const purchaseIds = new Set(purchasesResult.rows.map(r => r.doc._id));
        let migrated = 0;
        
        for (const row of purchaseInvoicesResult.rows) {
            const doc = row.doc;
            if (!purchaseIds.has(doc._id)) {
                await safePut(db.purchases, { ...doc });
                migrated++;
            }
        }
        
        if (migrated > 0) {
            console.log(`Migrated ${migrated} invoices from purchaseInvoices to purchases`);
            showToast(`Migrated ${migrated} purchase invoices to unified store`, 'info');
        }
    } catch (e) {
        console.error('Purchase invoice migration error:', e);
    }
}

// --- Recover Pending Operations ---
async function recoverPendingOperations() {
    const pending = await getPendingOperations();
    
    if (pending.length === 0) return;
    
    console.log(`Found ${pending.length} pending operations to recover`);
    showToast(`Recovering ${pending.length} incomplete operations...`, 'info');
    
    for (const op of pending) {
        try {
            // For now, just mark them for manual review
            // Full recovery logic would depend on operation type
            await updateOperationStep(op._id, 'recovery_check', { 
                message: 'Manual review required',
                originalType: op.type,
                originalData: op.data
            }, false);
            
            // Show notification
            await createNotification({
                type: 'system',
                title: 'Incomplete Operation Detected',
                message: `Operation ${op.operationId} (${op.type}) needs manual review. Check System > Operations.`,
                relatedId: op._id,
                priority: 'high'
            });
        } catch (e) {
            console.error(`Failed to recover operation ${op._id}:`, e);
        }
    }
}

// ============================================================
// P0/P1: Stock Movement History
// ============================================================

const STOCK_MOVEMENT_TYPES = {
    OPENING_BALANCE: 'Opening Balance',
    PURCHASE_RECEIPT: 'Purchase Receipt',
    SALES_ISSUE: 'Sales Issue',
    SALES_RETURN: 'Sales Return',
    PURCHASE_RETURN: 'Purchase Return',
    ADJUSTMENT_INCREASE: 'Adjustment Increase',
    ADJUSTMENT_DECREASE: 'Adjustment Decrease',
    CORRECTION_REVERSAL: 'Correction/Reversal'
};

async function recordStockMovement(data) {
    // data: { productId, productSku, productName, movementType, qtyChange, referenceModule, referenceId, unitCost, reason, operationId }
    if (!data.productId || !data.movementType || data.qtyChange === 0) return;
    
    // Check if product tracks stock
    const product = state.inventory.find(p => p._id === data.productId || p.id === data.productId || p.sku === data.productSku);
    if (product && product.trackStock === false) {
        // Service item - don't record stock movement
        return;
    }
    
    const movementId = `mov_${Date.now()}_${Math.random().toString(36).slice(2,9)}`;
    const now = new Date().toISOString();
    
    const movement = {
        _id: movementId,
        docType: 'stock_movement',
        schemaVersion: 1,
        productId: data.productId,
        productSku: data.productSku,
        productName: data.productName,
        movementType: data.movementType,
        qtyChange: Number(data.qtyChange), // positive for increase, negative for decrease
        referenceModule: data.referenceModule || '', // 'sales', 'purchases', 'adjustment', etc.
        referenceId: data.referenceId || '', // invoiceId, purchaseId, adjustmentId
        unitCost: Number(data.unitCost) || 0,
        reason: data.reason || '',
        operationId: data.operationId || null,
        createdAt: now,
        createdBy: state.currentUser?.id || 'unknown'
    };
    
    try {
        await db.stockMovements.put(movement);
        
        // Update product stock
        if (product) {
            const newStock = (Number(product.stock) || 0) + Number(data.qtyChange);
            if (newStock < 0 && data.movementType !== STOCK_MOVEMENT_TYPES.SALES_ISSUE) {
                console.warn(`Negative stock for ${product.name}: ${newStock}`);
            }
            product.stock = newStock;
            await safePut(db.inventory, { ...product, stock: newStock });
        }
        
        return movementId;
    } catch (e) {
        console.error('Failed to record stock movement:', e);
        throw e;
    }
}

async function getStockMovements(filters = {}) {
    // filters: { productId, movementType, referenceModule, referenceId, startDate, endDate, limit }
    try {
        const result = await db.stockMovements.allDocs({ include_docs: true });
        let movements = result.rows.map(r => r.doc);
        
        if (filters.productId) {
            movements = movements.filter(m => m.productId === filters.productId || m.productSku === filters.productId);
        }
        if (filters.movementType) {
            movements = movements.filter(m => m.movementType === filters.movementType);
        }
        if (filters.referenceModule) {
            movements = movements.filter(m => m.referenceModule === filters.referenceModule);
        }
        if (filters.referenceId) {
            movements = movements.filter(m => m.referenceId === filters.referenceId);
        }
        if (filters.startDate) {
            movements = movements.filter(m => m.createdAt >= filters.startDate);
        }
        if (filters.endDate) {
            movements = movements.filter(m => m.createdAt <= filters.endDate + 'T23:59:59');
        }
        
        movements.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        if (filters.limit) {
            movements = movements.slice(0, filters.limit);
        }
        
        return movements;
    } catch (e) {
        console.error('Failed to get stock movements:', e);
        return [];
    }
}

async function getProductStockLedger(productId) {
    const movements = await getStockMovements({ productId });
    let runningBalance = 0;
    const openingMovement = movements.find(m => m.movementType === STOCK_MOVEMENT_TYPES.OPENING_BALANCE);
    if (openingMovement) {
        runningBalance = openingMovement.qtyChange;
    }
    
    return movements.map(m => {
        runningBalance += m.qtyChange;
        return { ...m, runningBalance };
    });
}

async function reconcileStock() {
    // Returns products where stored stock != ledger-calculated stock
    const products = state.inventory.filter(p => p.trackStock !== false);
    const discrepancies = [];
    
    for (const product of products) {
        const ledger = await getProductStockLedger(product._id);
        const calculatedStock = ledger.length > 0 ? ledger[ledger.length - 1].runningBalance : 0;
        const storedStock = Number(product.stock) || 0;
        
        if (calculatedStock !== storedStock) {
            discrepancies.push({
                productId: product._id,
                productName: product.name,
                productSku: product.sku,
                storedStock,
                calculatedStock,
                difference: calculatedStock - storedStock
            });
        }
    }
    
    return discrepancies;
}

async function createStockAdjustment(data) {
    // data: { productId, qtyChange, reason, unitCost }
    const product = state.inventory.find(p => p._id === data.productId || p.sku === data.productId);
    if (!product) throw new Error('Product not found');
    
    const movementType = data.qtyChange > 0 ? STOCK_MOVEMENT_TYPES.ADJUSTMENT_INCREASE : STOCK_MOVEMENT_TYPES.ADJUSTMENT_DECREASE;
    
    const opId = await createOperationJournal('stock_adjustment', { productId: product._id, qtyChange: data.qtyChange, reason: data.reason });
    
    await recordStockMovement({
        productId: product._id,
        productSku: product.sku,
        productName: product.name,
        movementType,
        qtyChange: data.qtyChange,
        referenceModule: 'adjustment',
        referenceId: opId,
        unitCost: data.unitCost || 0,
        reason: data.reason,
        operationId: opId
    });
    
    await completeOperation(opId, true);
    return opId;
}

// ============================================================
// P0/P1: Payments, Receipts and Supplier Payments
// ============================================================

const PAYMENT_TYPES = {
    CUSTOMER_RECEIPT: 'Customer Receipt',
    SUPPLIER_PAYMENT: 'Supplier Payment',
    REFUND_REVERSAL: 'Refund/Reversal'
};

const PAYMENT_METHODS = ['Cash', 'UPI', 'Bank Transfer', 'Cheque', 'Card', 'Other'];

async function createPayment(data) {
    // data: { type, partyId, partyName, partyType, amount, method, reference, bankAccount, notes, allocations, date }
    const paymentId = `PAY-${Date.now()}-${Math.random().toString(36).slice(2,6).toUpperCase()}`;
    const now = new Date().toISOString();
    
    // Validate allocations
    const totalAllocated = data.allocations.reduce((sum, a) => sum + Number(a.amount), 0);
    if (totalAllocated > Number(data.amount)) {
        throw new Error('Total allocations cannot exceed payment amount');
    }

    const paymentModuleKey = data.type === 'Customer Receipt' ? 'payment_receipt' : 'payment_voucher';
    let paymentNo = String(data.paymentNo || '').trim();
    if (!paymentNo || paymentNo === peekNextDocumentNumber(paymentModuleKey) || extractTrailingNumber(paymentNo) <= (parseInt(getDocNumberConfig(paymentModuleKey).currentNumber) || 0)) {
        paymentNo = await allocateDocumentNumber(paymentModuleKey);
    } else {
        await advanceCounterPastNumber(paymentModuleKey, paymentNo);
    }
    
    const payment = {
        _id: paymentId,
        id: paymentId,
        docType: 'payment',
        schemaVersion: 1,
        paymentId,
        paymentNo,
        type: data.type, // 'Customer Receipt' or 'Supplier Payment'
        partyId: data.partyId,
        partyName: data.partyName,
        partyType: data.partyType, // 'customer' or 'supplier'
        amount: Number(data.amount),
        method: data.method,
        reference: data.reference || '',
        bankAccount: data.bankAccount || '',
        notes: data.notes || '',
        date: data.date || toLocalDateString(new Date()),
        status: 'Posted',
        allocations: data.allocations.map(a => ({ ...a, amount: Number(a.amount) })),
        unallocated: Number(data.amount) - totalAllocated,
        createdAt: now,
        updatedAt: now,
        createdBy: state.currentUser?.id || 'unknown',
        idempotencyKey: data.idempotencyKey || null
    };
    
    const opId = await createOperationJournal('payment_create', { paymentId, type: data.type });
    
    try {
        await db.payments.put(payment);

        // Keep in-memory payments in sync so recalcInvoiceFromPayments (which
        // sums Posted allocations from state.payments) includes this payment
        // instead of overwriting invoice balances with the pre-payment sum,
        // and so the Payments list renders it without a reload.
        if (!Array.isArray(state.payments)) state.payments = [];
        state.payments.unshift(payment);

        // Update invoice/purchase balances
        for (const alloc of data.allocations) {
            const refDb = data.type === 'Customer Receipt' ? db.sales : db.purchases;
            const refId = alloc.invoiceId;
            
            try {
                const doc = await refDb.get(refId);
                const paidField = data.type === 'Customer Receipt' ? 'receivedAmount' : 'paidAmount';
                const pendingField = 'pendingAmount';
                
                doc[paidField] = (Number(doc[paidField]) || 0) + Number(alloc.amount);
                doc[pendingField] = Math.max(0, (Number(doc.total) || 0) - doc[paidField]);
                
                // Update lifecycle status
                if (doc[pendingField] <= 0) {
                    doc.lifecycleStatus = 'Paid';
                } else if (doc[paidField] > 0) {
                    doc.lifecycleStatus = 'Partially Paid';
                }
                
                doc.updatedAt = now;
                await refDb.put(doc);
            } catch (e) {
                console.error(`Failed to update ${refId}:`, e);
            }
        }

        // Recalculate invoice totals from payments so sale/purchase and payment modules stay consistent
        const invoiceIds = [...new Set(data.allocations.map(a => a.invoiceId))];
        for (const invId of invoiceIds) {
            await recalcInvoiceFromPayments(invId, data.type);
        }
        
        await completeOperation(opId, true, { paymentId });
        return paymentNo;
    } catch (e) {
        await completeOperation(opId, false);
        throw e;
    }
}

// Recalculate an invoice's received/paid amount, pending balance and lifecycle
// status from the sum of all Posted payment allocations. This is the single
// source of truth so the payment module and sale/purchase module never disagree.
async function recalcInvoiceFromPayments(invoiceId, type) {
    const isCustomer = type === 'Customer Receipt';
    const refDb = isCustomer ? db.sales : db.purchases;
    const paidField = isCustomer ? 'receivedAmount' : 'paidAmount';

    let invoice;
    try {
        invoice = await refDb.get(invoiceId);
    } catch (e) {
        return;
    }
    if (!invoice) return;

    const total = Number(invoice.total || 0);
    const postedPayments = (state.payments || []).filter(p =>
        p.status === 'Posted' &&
        p.type === type &&
        p.allocations && p.allocations.some(a => a.invoiceId === invoiceId)
    );

    const paidSum = postedPayments.reduce((sum, p) =>
        sum + p.allocations
            .filter(a => a.invoiceId === invoiceId)
            .reduce((s, a) => s + Number(a.amount || 0), 0), 0);

    invoice[paidField] = paidSum;
    invoice.pendingAmount = Math.max(0, total - paidSum);
    if (paidSum <= 0) invoice.lifecycleStatus = 'Issued';
    else if (paidSum >= total) invoice.lifecycleStatus = 'Paid';
    else invoice.lifecycleStatus = 'Partially Paid';
    invoice.updatedAt = new Date().toISOString();

    try {
        await refDb.put(invoice);
    } catch (e) {
        console.error(`Failed to persist recalculated invoice ${invoiceId}:`, e);
    }

    // Sync in-memory state
    if (isCustomer) {
        const idx = state.sales.findIndex(s => s.id === invoiceId || s._id === invoiceId);
        if (idx >= 0) state.sales[idx] = { ...state.sales[idx], ...invoice };
    } else {
        const idx = state.purchases.findIndex(p => p.id === invoiceId || p._id === invoiceId);
        if (idx >= 0) state.purchases[idx] = { ...state.purchases[idx], ...invoice };
    }
}

// Sync a payment record when a sale/purchase is saved or its status is updated.
// Creates/updates ONE payment per invoice (idempotent) so the payment module
// always reflects the received/paid amount without duplicates.
async function syncInvoicePayment(invoiceDoc, type) {
    const isCustomer = type === 'Customer Receipt';
    const invoiceId = invoiceDoc.id || invoiceDoc._id;
    const paidField = isCustomer ? 'receivedAmount' : 'paidAmount';
    const amount = Number(invoiceDoc[paidField] || 0);
    const partyId = isCustomer
        ? (invoiceDoc.customerObj?.id || invoiceDoc.customerId)
        : (invoiceDoc.supplierObj?.id || invoiceDoc.supplierId);
    const partyName = invoiceDoc.customer || invoiceDoc.supplier || invoiceDoc.partyName || partyId;
    if (!partyId || amount <= 0) return;

    const idempotencyKey = `invpay_${invoiceId}`;
    const now = new Date().toISOString();

    const existing = state.payments.find(p => p.idempotencyKey === idempotencyKey && p.type === type);

    let paymentNo = existing?.paymentNo || null;
    if (!existing) {
        paymentNo = await allocateDocumentNumber(isCustomer ? 'payment_receipt' : 'payment_voucher');
    }

    const paymentDoc = {
        _id: existing?._id || `PAY-INV-${invoiceId}`,
        id: existing?.id || `PAY-INV-${invoiceId}`,
        paymentId: existing?.paymentId || `PAY-INV-${invoiceId}-${Date.now()}`,
        paymentNo,
        docType: 'payment',
        schemaVersion: 1,
        type,
        partyId,
        partyName,
        partyType: isCustomer ? 'customer' : 'supplier',
        amount,
        method: invoiceDoc.paymentMode || 'Cash',
        reference: invoiceId,
        notes: `Payment for ${type} Invoice ${invoiceId}`,
        date: invoiceDoc.date || now,
        status: 'Posted',
        allocations: [{ invoiceId, amount }],
        unallocated: 0,
        idempotencyKey,
        createdAt: existing?.createdAt || now,
        updatedAt: now,
        createdBy: existing?.createdBy || (state.currentUser?.id || 'unknown')
    };
    if (existing && existing._rev) paymentDoc._rev = existing._rev;

    try {
        await db.payments.put(paymentDoc);
        if (existing) {
            const idx = state.payments.findIndex(p => p.id === existing.id || p._id === existing._id);
            if (idx >= 0) state.payments[idx] = paymentDoc;
            else state.payments.unshift(paymentDoc);
        } else {
            state.payments.unshift(paymentDoc);
        }
        renderPayments();

        // Keep invoice totals consistent with the synced payment
        await recalcInvoiceFromPayments(invoiceId, type);
    } catch (e) {
        console.error('Failed to sync invoice payment:', e);
    }
}

async function reversePayment(paymentId, reason) {
    const opId = await createOperationJournal('payment_reverse', { paymentId, reason });
    
    try {
        const payment = await db.payments.get(paymentId);
        if (payment.status === 'Reversed') {
            throw new Error('Payment already reversed');
        }
        
        // Reverse allocations
        for (const alloc of payment.allocations) {
            const refDb = payment.type === 'Customer Receipt' ? db.sales : db.purchases;
            const refId = alloc.invoiceId;
            
            try {
                const doc = await refDb.get(refId);
                const paidField = payment.type === 'Customer Receipt' ? 'receivedAmount' : 'paidAmount';
                const pendingField = 'pendingAmount';
                
                doc[paidField] = Math.max(0, (Number(doc[paidField]) || 0) - Number(alloc.amount));
                doc[pendingField] = (Number(doc.total) || 0) - doc[paidField];
                
                if (doc[pendingField] > 0 && doc[paidField] > 0) {
                    doc.lifecycleStatus = 'Partially Paid';
                } else if (doc[pendingField] > 0) {
                    doc.lifecycleStatus = 'Issued';
                }
                
                doc.updatedAt = new Date().toISOString();
                await refDb.put(doc);
            } catch (e) {
                console.error(`Failed to reverse allocation for ${refId}:`, e);
            }
        }
        
        // Mark payment as reversed
        payment.status = 'Reversed';
        payment.reversalReason = reason;
        payment.reversedAt = new Date().toISOString();
        payment.reversedBy = state.currentUser?.id || 'unknown';
        await db.payments.put(payment);

        // Sync in-memory state before recalculating, so the reversed payment
        // is excluded from Posted allocation sums instead of restoring it.
        if (Array.isArray(state.payments)) {
            const idx = state.payments.findIndex(p => p._id === payment._id || (payment.id && p.id === payment.id));
            if (idx >= 0) state.payments[idx] = payment;
        }

        // Recalculate invoice totals from remaining posted payments
        const revInvoiceIds = [...new Set(payment.allocations.map(a => a.invoiceId))];
        for (const invId of revInvoiceIds) {
            await recalcInvoiceFromPayments(invId, payment.type);
        }

        await completeOperation(opId, true);
        return true;
    } catch (e) {
        await completeOperation(opId, false);
        throw e;
    }
}

async function getPayments(filters = {}) {
    // filters: { type, partyId, startDate, endDate, method, status, limit }
    try {
        const result = await db.payments.allDocs({ include_docs: true });
        let payments = result.rows.map(r => r.doc);
        
        if (filters.type) payments = payments.filter(p => p.type === filters.type);
        if (filters.partyId) payments = payments.filter(p => p.partyId === filters.partyId);
        if (filters.method) payments = payments.filter(p => p.method === filters.method);
        if (filters.status) payments = payments.filter(p => p.status === filters.status);
        if (filters.startDate) payments = payments.filter(p => p.date >= filters.startDate);
        if (filters.endDate) payments = payments.filter(p => p.date <= filters.endDate);
        
        payments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        if (filters.limit) payments = payments.slice(0, filters.limit);
        
        return payments;
    } catch (e) {
        console.error('Failed to get payments:', e);
        return [];
    }
}

async function getPartyOutstanding(partyId, partyType) {
    // Calculate outstanding for a customer or supplier
    const dbKey = partyType === 'customer' ? 'sales' : 'purchases';
    const partyField = partyType === 'customer' ? 'customer' : 'supplier';
    const pendingField = 'pendingAmount';
    
    try {
        const result = await db[dbKey].allDocs({ include_docs: true });
        const docs = result.rows
            .map(r => r.doc)
            .filter(d => d[partyField] === partyId || d[partyField] === partyId);
        
        const totalOutstanding = docs.reduce((sum, d) => sum + (Number(d[pendingField]) || 0), 0);
        const totalInvoiced = docs.reduce((sum, d) => sum + (Number(d.total) || 0), 0);
        const totalPaid = docs.reduce((sum, d) => sum + (Number(d[partyType === 'customer' ? 'receivedAmount' : 'paidAmount']) || 0), 0);
        
        return { totalOutstanding, totalInvoiced, totalPaid, invoiceCount: docs.length };
    } catch (e) {
        console.error('Failed to get party outstanding:', e);
        return { totalOutstanding: 0, totalInvoiced: 0, totalPaid: 0, invoiceCount: 0 };
    }
}

async function getUnallocatedPayments(partyId, partyType) {
    const type = partyType === 'customer' ? 'Customer Receipt' : 'Supplier Payment';
    const payments = await getPayments({ type, partyId, status: 'Posted' });
    return payments.filter(p => (Number(p.unallocated) || 0) > 0);
}

// ============================================================
// P2: Persistent Notification Center
// ============================================================

const NOTIFICATION_TYPES = {
    TASK_DUE_SOON: 'Task Due Soon',
    TASK_DUE_TODAY: 'Task Due Today',
    TASK_OVERDUE: 'Task Overdue',
    SALES_INVOICE_DUE: 'Sales Invoice Due',
    SALES_INVOICE_OVERDUE: 'Sales Invoice Overdue',
    PURCHASE_BILL_DUE: 'Purchase Bill Due',
    PURCHASE_BILL_OVERDUE: 'Purchase Bill Overdue',
    RENEWAL_REMINDER: 'Renewal Reminder',
    QUOTATION_EXPIRING: 'Quotation Expiring Soon',
    PAYMENT_RECEIVED: 'Payment Received',
    LOW_STOCK: 'Low Stock Alert',
    IMPORT_COMPLETED: 'Import Completed',
    IMPORT_FAILED: 'Import Failed',
    BACKUP_COMPLETED: 'Backup Completed',
    BACKUP_FAILED: 'Backup Failed',
    SECURITY_EVENT: 'Security Event'
};

async function createNotification(data) {
    // data: { type, title, message, relatedModule, relatedId, targetUserId, priority, actionLabel, actionRoute, deduplicationKey }
    const dedupKey = data.deduplicationKey || `${data.type}_${data.relatedId}_${data.relatedModule}_${toLocalDateString(new Date())}`;
    
    // Check for existing notification with same deduplication key
    try {
        const existing = await db.notifications.get(dedupKey);
        if (existing) return existing._id; // Already exists
    } catch (e) {
        // Not found, continue
    }
    
    const notificationId = `notif_${Date.now()}_${Math.random().toString(36).slice(2,9)}`;
    const now = new Date().toISOString();
    
    const notification = {
        _id: dedupKey, // Use dedup key as ID to prevent duplicates
        docType: 'notification',
        schemaVersion: 1,
        notificationId,
        type: data.type,
        title: data.title,
        message: data.message,
        relatedModule: data.relatedModule || '',
        relatedId: data.relatedId || '',
        targetUserId: data.targetUserId || 'all', // 'all' for all local users
        priority: data.priority || 'normal', // low, normal, high, urgent
        read: false,
        dismissed: false,
        actionLabel: data.actionLabel || '',
        actionRoute: data.actionRoute || '',
        deduplicationKey: dedupKey,
        createdAt: now,
        updatedAt: now
    };
    
    try {
        await db.notifications.put(notification);
        
        // Also show as toast if high priority
        if (data.priority === 'high' || data.priority === 'urgent') {
            showToast(`${data.title}: ${data.message}`, data.priority === 'urgent' ? 'error' : 'warning');
        }
        
        return dedupKey;
    } catch (e) {
        console.error('Failed to create notification:', e);
        return null;
    }
}

async function getNotifications(filters = {}) {
    // filters: { targetUserId, read, dismissed, type, limit, startDate, endDate }
    try {
        const result = await db.notifications.allDocs({ include_docs: true });
        let notifications = result.rows.map(r => r.doc);
        
        const currentUserId = state.currentUser?.id || 'all';
        
        notifications = notifications.filter(n => 
            n.targetUserId === 'all' || n.targetUserId === currentUserId
        );
        
        if (filters.read !== undefined) notifications = notifications.filter(n => n.read === filters.read);
        if (filters.dismissed !== undefined) notifications = notifications.filter(n => n.dismissed === filters.dismissed);
        if (filters.type) notifications = notifications.filter(n => n.type === filters.type);
        if (filters.startDate) notifications = notifications.filter(n => n.createdAt >= filters.startDate);
        if (filters.endDate) notifications = notifications.filter(n => n.createdAt <= filters.endDate + 'T23:59:59');
        
        notifications.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        if (filters.limit) notifications = notifications.slice(0, filters.limit);
        
        return notifications;
    } catch (e) {
        console.error('Failed to get notifications:', e);
        return [];
    }
}

async function markNotificationRead(notificationId) {
    try {
        const doc = await db.notifications.get(notificationId);
        doc.read = true;
        doc.updatedAt = new Date().toISOString();
        await db.notifications.put(doc);
        return true;
    } catch (e) {
        console.error('Failed to mark notification read:', e);
        return false;
    }
}

async function markAllNotificationsRead() {
    try {
        const currentUserId = state.currentUser?.id || 'all';
        const result = await db.notifications.allDocs({ include_docs: true });
        const notifications = result.rows
            .map(r => r.doc)
            .filter(n => n.targetUserId === 'all' || n.targetUserId === currentUserId)
            .filter(n => !n.read);
        
        for (const n of notifications) {
            n.read = true;
            n.updatedAt = new Date().toISOString();
            await db.notifications.put(n);
        }
        
        return notifications.length;
    } catch (e) {
        console.error('Failed to mark all notifications read:', e);
        return 0;
    }
}

async function dismissNotification(notificationId) {
    try {
        const doc = await db.notifications.get(notificationId);
        doc.dismissed = true;
        doc.updatedAt = new Date().toISOString();
        await db.notifications.put(doc);
        return true;
    } catch (e) {
        console.error('Failed to dismiss notification:', e);
        return false;
    }
}

async function getUnreadNotificationCount() {
    try {
        const currentUserId = state.currentUser?.id || 'all';
        const result = await db.notifications.allDocs({ include_docs: true });
        return result.rows
            .map(r => r.doc)
            .filter(n => (n.targetUserId === 'all' || n.targetUserId === currentUserId) && !n.read && !n.dismissed)
            .length;
    } catch (e) {
        return 0;
    }
}

async function checkAndCreateDueNotifications() {
    // Check for due tasks, invoices, etc. and create notifications
    const today = toLocalDateString(new Date());
    const tomorrow = toLocalDateString(new Date(Date.now() + 86400000));
    const weekLater = toLocalDateString(new Date(Date.now() + 7 * 86400000));
    
    // Check tasks
    try {
        const tasksResult = await db.tasks.allDocs({ include_docs: true });
        const tasks = tasksResult.rows.map(r => r.doc).filter(t => t.status !== 'Completed' && t.status !== 'Cancelled');
        
        for (const task of tasks) {
            if (task.dueDate) {
                if (task.dueDate === today) {
                    await createNotification({
                        type: NOTIFICATION_TYPES.TASK_DUE_TODAY,
                        title: 'Task Due Today',
                        message: `Task "${task.title}" is due today`,
                        relatedModule: 'tasks',
                        relatedId: task._id,
                        targetUserId: task.assignedUserId || 'all',
                        priority: 'high',
                        actionLabel: 'View Task',
                        actionRoute: 'tasks',
                        deduplicationKey: `task_due_today_${task._id}_${today}`
                    });
                } else if (task.dueDate === tomorrow) {
                    await createNotification({
                        type: NOTIFICATION_TYPES.TASK_DUE_SOON,
                        title: 'Task Due Tomorrow',
                        message: `Task "${task.title}" is due tomorrow`,
                        relatedModule: 'tasks',
                        relatedId: task._id,
                        targetUserId: task.assignedUserId || 'all',
                        priority: 'normal',
                        actionLabel: 'View Task',
                        actionRoute: 'tasks',
                        deduplicationKey: `task_due_soon_${task._id}_${today}`
                    });
                } else if (task.dueDate < today) {
                    await createNotification({
                        type: NOTIFICATION_TYPES.TASK_OVERDUE,
                        title: 'Task Overdue',
                        message: `Task "${task.title}" was due on ${task.dueDate}`,
                        relatedModule: 'tasks',
                        relatedId: task._id,
                        targetUserId: task.assignedUserId || 'all',
                        priority: 'high',
                        actionLabel: 'View Task',
                        actionRoute: 'tasks',
                        deduplicationKey: `task_overdue_${task._id}_${today}`
                    });
                }
            }
        }
    } catch (e) {
        console.error('Task notification check failed:', e);
    }
    
    // Check sales invoices
    try {
        const salesResult = await db.sales.allDocs({ include_docs: true });
        const sales = salesResult.rows
            .map(r => r.doc)
            .filter(s => s.lifecycleStatus !== 'Paid' && s.lifecycleStatus !== 'Void' && s.dueDate);
        
        for (const sale of sales) {
            if (sale.dueDate === today) {
                await createNotification({
                    type: NOTIFICATION_TYPES.SALES_INVOICE_DUE,
                    title: 'Sales Invoice Due Today',
                    message: `Invoice ${sale.id} for ${sale.customer} is due today`,
                    relatedModule: 'sales',
                    relatedId: sale.id,
                    priority: 'high',
                    actionLabel: 'View Invoice',
                    actionRoute: 'sales',
                    deduplicationKey: `sales_due_today_${sale.id}_${today}`
                });
            } else if (sale.dueDate < today) {
                await createNotification({
                    type: NOTIFICATION_TYPES.SALES_INVOICE_OVERDUE,
                    title: 'Sales Invoice Overdue',
                    message: `Invoice ${sale.id} for ${sale.customer} was due on ${sale.dueDate}`,
                    relatedModule: 'sales',
                    relatedId: sale.id,
                    priority: 'high',
                    actionLabel: 'View Invoice',
                    actionRoute: 'sales',
                    deduplicationKey: `sales_overdue_${sale.id}_${today}`
                });
            }
        }
    } catch (e) {
        console.error('Sales invoice notification check failed:', e);
    }
    
    // Check purchase bills
    try {
        const purchasesResult = await db.purchases.allDocs({ include_docs: true });
        const purchases = purchasesResult.rows
            .map(r => r.doc)
            .filter(p => p.lifecycleStatus !== 'Paid' && p.lifecycleStatus !== 'Void' && p.dueDate);
        
        for (const purchase of purchases) {
            if (purchase.dueDate === today) {
                await createNotification({
                    type: NOTIFICATION_TYPES.PURCHASE_BILL_DUE,
                    title: 'Purchase Bill Due Today',
                    message: `Bill ${purchase.id} for ${purchase.supplier} is due today`,
                    relatedModule: 'purchases',
                    relatedId: purchase.id,
                    priority: 'high',
                    actionLabel: 'View Bill',
                    actionRoute: 'purchases',
                    deduplicationKey: `purchase_due_today_${purchase.id}_${today}`
                });
            } else if (purchase.dueDate < today) {
                await createNotification({
                    type: NOTIFICATION_TYPES.PURCHASE_BILL_OVERDUE,
                    title: 'Purchase Bill Overdue',
                    message: `Bill ${purchase.id} for ${purchase.supplier} was due on ${purchase.dueDate}`,
                    relatedModule: 'purchases',
                    relatedId: purchase.id,
                    priority: 'high',
                    actionLabel: 'View Bill',
                    actionRoute: 'purchases',
                    deduplicationKey: `purchase_overdue_${purchase.id}_${today}`
                });
            }
        }
    } catch (e) {
        console.error('Purchase bill notification check failed:', e);
    }
    
    // Check low stock
    try {
        const lowStockProducts = state.inventory.filter(p => 
            p.trackStock !== false && 
            (Number(p.stock) || 0) <= (Number(p.minStock) || 0) && 
            (Number(p.stock) || 0) > 0
        );
        
        for (const product of lowStockProducts) {
            await createNotification({
                type: NOTIFICATION_TYPES.LOW_STOCK,
                title: 'Low Stock Alert',
                message: `${product.name} (${product.sku}) has only ${product.stock} units remaining (min: ${product.minStock})`,
                relatedModule: 'inventory',
                relatedId: product._id,
                priority: 'normal',
                actionLabel: 'View Product',
                actionRoute: 'inventory',
                deduplicationKey: `low_stock_${product._id}_${today}`
            });
        }
    } catch (e) {
        console.error('Low stock notification check failed:', e);
    }
}

// Update Sidebar Branding
function updateBrandingDisplay() {
    const comp = state.company;
    const sidebarLogo = document.getElementById('sidebar-logo');
    const sidebarPlaceholder = document.getElementById('sidebar-logo-placeholder');
    const sidebarName = document.getElementById('sidebar-company-name');
    const sidebarLogoContainer = document.querySelector('.sidebar-logo-container');
    
    if (comp.logoUrl) {
        sidebarLogo.src = comp.logoUrl;
        sidebarLogo.style.display = 'block';
        sidebarPlaceholder.style.display = 'none';
        sidebarLogoContainer.style.backgroundColor = 'transparent';
    } else {
        sidebarLogo.style.display = 'none';
        sidebarPlaceholder.style.display = 'flex';
        sidebarPlaceholder.textContent = comp.name ? comp.name.charAt(0).toUpperCase() : 'M';
        sidebarLogoContainer.style.backgroundColor = 'var(--primary-color)';
    }
    
    
    if (comp.name) {
        sidebarName.textContent = comp.name;
        sidebarName.style.display = 'block';
    } else {
        sidebarName.textContent = '';
        sidebarName.style.display = 'none';
    }
}

// Setup Real-time Database Listeners
function setupDatabaseListeners() {
    const dbsToWatch = ['sales', 'inventory', 'customers', 'suppliers', 'purchases', 'expenses', 'categories', 'company'];
    
    dbsToWatch.forEach(dbKey => {
        db[dbKey].changes({
            since: 'now',
            live: true,
            include_docs: true
        }).on('change', async (change) => {
            console.log(`Change detected in ${dbKey}:`, change);
            // Reload the specific state part or full state
            await loadAppState(); 
            
            // Re-render current view if applicable
            const currentView = state.currentView;
            if (currentView === 'sales') {
                applyModuleFilters('sales');
            } else if (currentView === 'purchases') {
                applyModuleFilters('pur');
            } else if (currentView === 'expenses') {
                applyModuleFilters('exp');
            } else if (currentView === 'inventory') {
                renderInventory();
            } else if (currentView === 'customers') {
                renderCustomers();
            } else if (currentView === 'suppliers') {
                renderSuppliers();
            } else if (currentView === 'dashboard') {
                updateDashboardStats();
                if(window.renderDashboardCharts) renderDashboardCharts();
            }
        }).on('error', (err) => {
            console.error(`Error in ${dbKey} listener:`, err);
        });
    });
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initApp();
    setupEventListeners();
});

async function initApp() {
    // Check for migration
    await migrateLocalStorage();
    
    // Load persisted data
    await loadAppState();
    setupDatabaseListeners(); // Start watching for changes
    updateBrandingDisplay();
    applyDashboardFilters(); // Refresh stats from loaded data

    // Initialize renewal reminders database
    await initRenewalRemindersDB();

    // P0: Schema migration check
    await runSchemaMigrations();
    
    // P0: Recover pending operations
    await recoverPendingOperations();

    // Check for existing session in sessionStorage
    const savedSession = sessionStorage.getItem('manager_auth_user');
    if (savedSession) {
        try {
            const parsed = JSON.parse(savedSession);
            const user = state.users.find(u => u.email.toLowerCase() === (parsed.email || '').toLowerCase()) || parsed;
            checkAuth(user);
        } catch (_) {
            checkAuth(null);
        }
    } else {
        checkAuth(null);
    }
    
    updateBrandingDisplay();
}

async function fetchUsers() {
    try {
        const result = await db.users.allDocs({ include_docs: true });
        if (result.rows.length > 0) {
            state.users = result.rows.map(r => r.doc);
        }
        if (state.currentView === 'users') {
            renderUsers();
        }
    } catch (err) {
        console.error('Error fetching users:', err);
    }
}

function checkAuth(user) {
    try {
        if (user) {
            state.currentUser = user;
            document.getElementById('auth-container').classList.add('hidden');
            document.getElementById('main-view').classList.remove('hidden');
            document.getElementById('user-email').textContent = user.email;
            document.getElementById('user-role').textContent = user.role;
            // Update avatar icon initial
            const avatarEl = document.getElementById('user-avatar-icon');
            if (avatarEl) {
                const initial = (user.email || 'U')[0].toUpperCase();
                avatarEl.textContent = initial;
            }

            // Ensure we are on the dashboard view initially
            switchView('dashboard');
            loadAppState().then(() => {
                applyDashboardFilters();
                // Apply dynamic role-based permissions to sidebar after load
                applyRolePermissionsToUI();
            });
        } else {
            state.currentUser = null;
            document.getElementById('auth-container').classList.remove('hidden');
            document.getElementById('main-view').classList.add('hidden');
            // Clear sensitive UI info
            document.getElementById('user-email').textContent = '';
            document.getElementById('user-role').textContent = '';
            const loginForm = document.getElementById('login-form');
            if (loginForm) loginForm.reset();
        }
    } catch (err) {
        console.error('Auth check error:', err);
    }
}

// Helper Functions for Party Selection & GST
window.handleSaleCustomerChange = () => {
    const customerId = document.getElementById('sale-customer').value;
    const infoDiv = document.getElementById('sale-cust-info');
    const gstTypeSelect = document.getElementById('sale-gst-type');
    
    if (!customerId) {
        infoDiv.textContent = '';
        return;
    }
    
    const customer = state.customers.find(c => c.id == customerId);
    if (customer) {
        infoDiv.textContent = `GSTIN: ${customer.gstin || 'N/A'} | State: ${customer.state || 'N/A'}`;
        
        // Auto-select GST Type
        if (customer.state && state.company.state) {
            const isNonLocal = customer.state.trim().toLowerCase() !== state.company.state.trim().toLowerCase();
            gstTypeSelect.value = isNonLocal ? 'Non-Local' : 'Local';
            if (window.ModernDropdown && window.ModernDropdown.sync) {
                window.ModernDropdown.sync(gstTypeSelect);
            }
        }
    }
};

window.handlePurchaseSupplierChange = () => {
    const supplierId = document.getElementById('pur-supplier').value;
    const infoDiv = document.getElementById('pur-sup-info');
    const gstTypeSelect = document.getElementById('pur-gst-type');
    
    if (!supplierId) {
        infoDiv.textContent = '';
        return;
    }
    
    const supplier = state.suppliers.find(s => s.id == supplierId);
    if (supplier) {
        infoDiv.textContent = `GSTIN: ${supplier.gstin || 'N/A'} | State: ${supplier.state || 'N/A'}`;
        
        // Auto-select GST Type
        if (supplier.state && state.company.state) {
            const isNonLocal = supplier.state.trim().toLowerCase() !== state.company.state.trim().toLowerCase();
            gstTypeSelect.value = isNonLocal ? 'Non-Local' : 'Local';
            if (window.ModernDropdown && window.ModernDropdown.sync) {
                window.ModernDropdown.sync(gstTypeSelect);
            }
        }
    }
};

// ─── Ship-To Select Helpers ─────────────────────────────────────────────────
window.handleSaleShipToSelectChange = () => {
    const sel = document.getElementById('sale-ship-to-select');
    const inp = document.getElementById('sale-ship-to');
    if (!sel || !inp) return;
    const val = sel.value;
    if (!val) {
        inp.value = '';
        inp.readOnly = false;
        return;
    }
    if (val === 'same_as_billing') {
        const custId = document.getElementById('sale-customer') ? document.getElementById('sale-customer').value : '';
        const cust = state.customers.find(c => c.id == custId);
        if (cust) {
            inp.value = [cust.name, cust.address, cust.state].filter(Boolean).join(', ');
        } else {
            inp.value = '';
        }
        inp.readOnly = false;
        return;
    }
    const c = state.customers.find(x => x.id == val);
    if (c) {
        inp.value = [c.name, c.address, c.state].filter(Boolean).join(', ');
    }
    inp.readOnly = false;
};

window.handlePurchaseShipToSelectChange = () => {
    const sel = document.getElementById('pur-ship-to-select');
    const inp = document.getElementById('pur-ship-to');
    if (!sel || !inp) return;
    const val = sel.value;
    if (!val) {
        inp.value = '';
        inp.readOnly = false;
        return;
    }
    if (val === 'company_address') {
        const co = state.company || {};
        inp.value = [co.name, co.address, co.state].filter(Boolean).join(', ');
        inp.readOnly = false;
        return;
    }
    const c = state.customers.find(x => x.id == val);
    if (c) {
        inp.value = [c.name, c.address, c.state].filter(Boolean).join(', ');
    }
    inp.readOnly = false;
};

// ─── Terms & Conditions Templates and Helpers ───────────────────────────
function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

const TERMS_TEMPLATES = {
    sales: [
        { id: 'company', label: 'Company Default Terms', getText: () => (state.company && state.company.terms ? state.company.terms : '1.Payment : After Delivery') },
        { id: 'delivery', label: 'Payment on Delivery', getText: () => '1. Payment is due immediately upon delivery of goods/services.\n2. Goods once sold will not be taken back or exchanged.\n3. All disputes are subject to local jurisdiction.' },
        { id: 'advance', label: '100% Advance Payment', getText: () => '1. 100% advance payment required prior to order dispatch.\n2. Delivery timeline commences after payment confirmation.\n3. All disputes are subject to local jurisdiction.' },
        { id: 'net15', label: 'Net 15 Days', getText: () => '1. Payment is due within 15 days from the date of invoice.\n2. Interest @ 18% p.a. will be charged on overdue invoices.\n3. Goods once sold will not be taken back.\n4. Subject to local jurisdiction.' },
        { id: 'net30', label: 'Net 30 Days', getText: () => '1. Payment is due within 30 days from the date of invoice.\n2. Late interest of 1.5% per month will apply on overdue balances.\n3. Subject to local jurisdiction.' },
        { id: 'standard', label: 'Standard Sales & Warranty', getText: () => '1. Goods once sold are non-refundable.\n2. Warranty claims are subject to original manufacturer guidelines.\n3. Subject to local jurisdiction.' },
        { id: 'clear', label: '— Clear Terms (Leave Blank) —', getText: () => '' }
    ],
    purchases: [
        { id: 'company', label: 'Company Default Terms', getText: () => (state.company && state.company.terms ? state.company.terms : '1.Payment : After Delivery') },
        { id: 'delivery', label: 'Payment on Delivery / Acceptance', getText: () => '1. Payment released upon verification and acceptance of materials.\n2. Damaged or non-conforming items will be rejected.\n3. Subject to local jurisdiction.' },
        { id: 'advance', label: '100% Advance Payment', getText: () => '1. Payment released in advance against approved proforma invoice.\n2. Delivery must be fulfilled strictly within the agreed timeline.' },
        { id: 'net15', label: 'Net 15 Days', getText: () => '1. Payment terms: Within 15 days of material receipt and verified bill.\n2. Subject to local jurisdiction.' },
        { id: 'net30', label: 'Net 30 Days', getText: () => '1. Payment terms: Within 30 days of material receipt and verified bill.\n2. Subject to local jurisdiction.' },
        { id: 'standard', label: 'Standard Purchase Order Terms', getText: () => '1. Materials must strictly match order specifications.\n2. Invoices must quote this Purchase Order number.\n3. Subject to local jurisdiction.' },
        { id: 'clear', label: '— Clear Terms (Leave Blank) —', getText: () => '' }
    ]
};

function getTermsTemplateOptions(moduleType = 'sales') {
    const list = TERMS_TEMPLATES[moduleType] || TERMS_TEMPLATES.sales;
    return `
        <option value="">— Select Terms Template to auto-fill —</option>
        ${list.map(t => `<option value="${t.id}">${t.label}</option>`).join('')}
    `;
}

window.handleSaleTermsTemplateChange = () => {
    const sel = document.getElementById('sale-terms-template');
    const txt = document.getElementById('sale-terms');
    if (!sel || !txt) return;
    const val = sel.value;
    if (!val) return;
    const template = TERMS_TEMPLATES.sales.find(t => t.id === val);
    if (template) {
        txt.value = template.getText();
    }
};

window.handlePurchaseTermsTemplateChange = () => {
    const sel = document.getElementById('pur-terms-template');
    const txt = document.getElementById('pur-terms');
    if (!sel || !txt) return;
    const val = sel.value;
    if (!val) return;
    const template = TERMS_TEMPLATES.purchases.find(t => t.id === val);
    if (template) {
        txt.value = template.getText();
    }
};

// Rebuilds every expense-category dropdown (add/edit form header selects,
// the expenses filter, and all expense-line selects) from
// state.expenseCategories, preserving each select's current value, and
// syncs the ModernDropdown widgets. Optionally selects the new category
// in the main form select.
function refreshExpenseCategorySelects(selectInMain) {
    const cats = state.expenseCategories || [];
    const syncSel = (sel, { keepFirstEmpty = false, keepAllLabel = false } = {}) => {
        const prevValue = sel.value;
        const firstOpt = keepFirstEmpty
            ? '<option value="">- Select -</option>'
            : (keepAllLabel ? '<option value="All">All Categories</option>' : '');
        sel.innerHTML = firstOpt + cats.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
        if (prevValue && Array.from(sel.options).some(o => o.value === prevValue)) sel.value = prevValue;
        if (window.ModernDropdown && window.ModernDropdown.sync) { try { window.ModernDropdown.sync(sel); } catch (e) {} }
    };
    const mainSel = document.getElementById('exp-cat') || document.getElementById('edit-exp-cat');
    document.querySelectorAll('#exp-cat, #edit-exp-cat').forEach(sel => syncSel(sel));
    const filterSel = document.getElementById('exp-category-filter');
    if (filterSel) {
        const prev = filterSel.value || 'All';
        syncSel(filterSel, { keepAllLabel: true });
        filterSel.value = Array.from(filterSel.options).some(o => o.value === prev) ? prev : 'All';
        if (window.ModernDropdown && window.ModernDropdown.sync) { try { window.ModernDropdown.sync(filterSel); } catch (e) {} }
    }
    document.querySelectorAll('select.exp-line-cat').forEach(sel => syncSel(sel, { keepFirstEmpty: true }));
    if (mainSel && selectInMain) {
        mainSel.value = selectInMain;
        if (window.ModernDropdown && window.ModernDropdown.sync) { try { window.ModernDropdown.sync(mainSel); } catch (e) {} }
    }
}

window.openAddCategoryModal = () => {
    const existing = document.getElementById('add-category-overlay');
    if (existing) existing.remove();
    const overlay = document.createElement('div');
    overlay.id = 'add-category-overlay';
    overlay.style.cssText = 'position: fixed; inset: 0; z-index: 3000; background: rgba(0,0,0,0.55); display: flex; align-items: center; justify-content: center; padding: 1rem;';
    overlay.innerHTML = `
        <div style="background: var(--surface); border-radius: var(--radius); padding: 1.25rem; width: min(380px, 92vw); box-shadow: var(--shadow-xl);">
            <h3 style="margin: 0 0 1rem; font-size: 1rem;">Add Category</h3>
            <div class="form-group"><label>Category Name</label><input type="text" id="new-cat-name" placeholder="e.g. Travel"></div>
            <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1rem;">
                <button type="button" class="btn-secondary" id="add-cat-cancel">Cancel</button>
                <button type="button" class="btn-primary" style="width: auto;" id="add-cat-save">Add Category</button>
            </div>
        </div>`;
    document.body.appendChild(overlay);
    const input = overlay.querySelector('#new-cat-name');
    input.focus();
    const close = () => overlay.remove();
    overlay.querySelector('#add-cat-cancel').onclick = close;
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
    const save = async () => {
        const name = input.value.trim();
        if (!name) { showToast('Please enter a category name', 'error'); return; }
        try {
            const existingCat = state.expenseCategories.find(c => c.toLowerCase() === name.toLowerCase());
            const finalName = existingCat || name;
            if (!existingCat) {
                let catDoc = null;
                try { catDoc = await db.categories.get(finalName); } catch (e) { if (e.status !== 404) throw e; }
                if (catDoc) {
                    await db.categories.put({ ...catDoc, name: finalName });
                } else {
                    await db.categories.put({ _id: finalName, name: finalName });
                }
                state.expenseCategories.push(finalName);
            }
            refreshExpenseCategorySelects(finalName);
            showToast(existingCat ? 'Category already exists' : 'Category added');
            close();
        } catch (err) {
            console.error('Failed to add category:', err);
            showToast('Failed to add category', 'error');
        }
    };
    overlay.querySelector('#add-cat-save').onclick = save;
    input.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); save(); }
        if (e.key === 'Escape') close();
    });
};

function setupEventListeners() {
    const navItems = document.querySelectorAll('#sidebar nav li[data-view]');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');

    // Sidebar expand/collapse: mobile drawer (<=768px), icon rail on desktop/tablet (>768px)
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const collapseBtn = document.getElementById('sidebar-collapse-btn');
    const closeBtn = document.getElementById('sidebar-close-btn');

    const isSidebarCollapsed = () =>
        sidebar.classList.contains('collapsed') || document.body.classList.contains('sidebar-compact');

    const syncSidebarToggleUI = () => {
        const collapsed = isSidebarCollapsed();
        if (collapseBtn) {
            collapseBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
            collapseBtn.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
            collapseBtn.title = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
            const icon = collapseBtn.querySelector('i');
            if (icon) icon.className = collapsed ? 'fas fa-chevron-right' : 'fas fa-chevron-left';
        }
        if (hamburgerBtn) {
            const expanded = window.innerWidth <= 768
                ? sidebar.classList.contains('sidebar-open')
                : !collapsed;
            hamburgerBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        }
    };

    const setSidebarCollapsed = (collapsed) => {
        document.body.classList.remove('sidebar-compact');
        sidebar.classList.toggle('collapsed', collapsed);
        try { localStorage.setItem('manager_sidebar_collapsed', collapsed ? '1' : '0'); } catch (_) {}
        syncSidebarToggleUI();
    };

    const closeMobileSidebar = () => {
        sidebar.classList.remove('sidebar-open');
        if (sidebarOverlay) sidebarOverlay.classList.remove('active');
        syncSidebarToggleUI();
    };

    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                sidebar.classList.toggle('sidebar-open');
                if (sidebarOverlay) sidebarOverlay.classList.toggle('active', sidebar.classList.contains('sidebar-open'));
            } else {
                setSidebarCollapsed(!isSidebarCollapsed());
            }
            syncSidebarToggleUI();
        });
    }
    if (collapseBtn) {
        collapseBtn.addEventListener('click', () => setSidebarCollapsed(!isSidebarCollapsed()));
    }
    if (closeBtn) {
        closeBtn.addEventListener('click', closeMobileSidebar);
    }
    // Close sidebar when overlay is clicked
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', closeMobileSidebar);
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMobileSidebar();
    });
    window.addEventListener('resize', syncSidebarToggleUI);

    // Restore persisted collapsed state (visuals are scoped to >768px in CSS)
    try {
        if (localStorage.getItem('manager_sidebar_collapsed') === '1') sidebar.classList.add('collapsed');
    } catch (_) {}
    syncSidebarToggleUI();

    // Floating tooltips for the icon-only collapsed sidebar
    const sidebarTooltip = document.createElement('div');
    sidebarTooltip.id = 'sidebar-tooltip';
    sidebarTooltip.setAttribute('role', 'tooltip');
    document.body.appendChild(sidebarTooltip);

    const showSidebarTooltip = (el, label) => {
        if (window.innerWidth <= 768 || !isSidebarCollapsed() || !label) return;
        const r = el.getBoundingClientRect();
        const sr = sidebar.getBoundingClientRect();
        sidebarTooltip.textContent = label;
        sidebarTooltip.classList.add('visible');
        const tw = sidebarTooltip.offsetWidth;
        const th = sidebarTooltip.offsetHeight;
        let left = sr.right + 10;
        if (left + tw > window.innerWidth - 8) left = Math.max(8, r.left - tw - 10);
        let top = r.top + (r.height - th) / 2;
        top = Math.max(8, Math.min(top, window.innerHeight - th - 8));
        sidebarTooltip.style.left = left + 'px';
        sidebarTooltip.style.top = top + 'px';
    };
    const hideSidebarTooltip = () => sidebarTooltip.classList.remove('visible');

    const bindSidebarTooltip = (el, label) => {
        if (!el || !label) return;
        el.addEventListener('mouseenter', () => showSidebarTooltip(el, label));
        el.addEventListener('mouseleave', hideSidebarTooltip);
        el.addEventListener('focus', () => showSidebarTooltip(el, label));
        el.addEventListener('blur', hideSidebarTooltip);
    };

    navItems.forEach(item => {
        const label = item.querySelector('.nav-label')?.textContent.trim() || item.textContent.trim();
        if (label) {
            item.setAttribute('aria-label', label);
            bindSidebarTooltip(item, label);
        }
    });
    bindSidebarTooltip(document.getElementById('logout-btn'), 'Logout');

    const sidebarAvatar = document.getElementById('user-avatar-icon');
    if (sidebarAvatar) {
        sidebarAvatar.addEventListener('mouseenter', () => showSidebarTooltip(sidebarAvatar, document.getElementById('user-email')?.textContent.trim() || 'Account'));
        sidebarAvatar.addEventListener('mouseleave', hideSidebarTooltip);
        sidebarAvatar.addEventListener('focus', () => showSidebarTooltip(sidebarAvatar, document.getElementById('user-email')?.textContent.trim() || 'Account'));
        sidebarAvatar.addEventListener('blur', hideSidebarTooltip);
    }

    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            themeToggleBtn.classList.add('switching');
            setTimeout(() => {
                setAppTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
                themeToggleBtn.classList.remove('switching');
            }, 160);
        });
    }
    try {
        setAppTheme(localStorage.getItem('manager_theme') === 'light' ? 'light' : 'dark', { persist: false, animate: false });
    } catch (_) {
        setAppTheme('dark', { persist: false, animate: false });
    }

    navItems.forEach(item => {
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                item.click();
            }
        });
        item.addEventListener('click', () => {
            if (!state.currentUser) return;
            const view = item.getAttribute('data-view');
            
            // Dynamic RBAC Check — uses admin-configured permissions
            if (!hasPermission(view)) {
                showToast('Access Denied: Your role does not have permission for this module.', 'error');
                return;
            }

            switchView(view);
            navItems.forEach(i => {
                i.classList.remove('active');
                i.removeAttribute('aria-current');
            });
            item.classList.add('active');
            item.setAttribute('aria-current', 'page');

            // Auto-close sidebar on mobile after navigation
            if (window.innerWidth <= 768) {
                closeMobileSidebar();
            }
        });
    });

    const loginForm = document.getElementById('login-form');
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        setBtnLoading(submitBtn, true, originalText);
        
        const user = state.users.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (user) {
            // Validate password: match stored password or allow 'admin'
            const isMatch = (user.password && user.password === password) || (!user.password && (password === 'admin' || password.length > 0)) || (password === 'admin');
            if (!isMatch) {
                showToast('Invalid email or password', 'error');
                setBtnLoading(submitBtn, false, originalText);
                return;
            }
            user.lastLogin = new Date().toISOString().split('T')[0];
            try {
                const doc = await db.users.get(user._id || user.id.toString());
                await db.users.put({ ...doc, lastLogin: user.lastLogin });
            } catch (_) {}

            sessionStorage.setItem('manager_auth_user', JSON.stringify({ id: user.id, email: user.email, role: user.role }));
            checkAuth(user);
            showToast('Login Successful!');
        } else {
            showToast('Invalid email or password', 'error');
        }
        setBtnLoading(submitBtn, false, originalText);
    });

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            sessionStorage.removeItem('manager_auth_user');
            checkAuth(null);
            showToast('Logged out successfully');
        });
    }

    const forgotPasswordLink = document.getElementById('forgot-password-link');
    forgotPasswordLink.addEventListener('click', (e) => {
        e.preventDefault();
        openForgotPasswordModal();
    });
}

// Modal Management
function openModal(title, contentHtml) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-content').innerHTML = contentHtml;
    document.getElementById('modal-overlay').classList.remove('hidden');
    if (window.ModernDropdown && window.ModernDropdown.init) {
        window.ModernDropdown.init(document.getElementById('modal-content'));
    }
}

window.closeModal = () => {
    document.getElementById('modal-overlay').classList.add('hidden');
    if (window.ModernDropdown && window.ModernDropdown.close) {
        window.ModernDropdown.close();
    }
};

// ─── Download App (install on desktop / mobile / tablet) ───
const APP_PACKAGE_FILES = ['index.html', 'app.js', 'style.css', 'modern-dropdown.js', 'branched-menu.js', 'branched-menu.css', 'config.js', 'manifest.webmanifest', 'service-worker.js', 'icon-192.png', 'icon-512.png', 'start-server.bat'];

function isStandaloneApp() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

window.downloadApp = async () => {
    if (isStandaloneApp()) {
        showToast('Manager.io app is already installed on this device');
        return;
    }
    const deferredPrompt = window.__pwaInstallPrompt;
    if (deferredPrompt) {
        try {
            deferredPrompt.prompt();
            const choice = await deferredPrompt.userChoice;
            window.__pwaInstallPrompt = null;
            if (choice && choice.outcome === 'accepted') {
                showToast('Manager.io is being installed on this device');
                return;
            }
        } catch (e) { /* fall through to the help modal */ }
    }
    openDownloadAppModal();
};

function openDownloadAppModal() {
    const ua = navigator.userAgent || '';
    const isIOS = /iP(hone|ad|od)/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isAndroid = /Android/.test(ua);
    let installSteps;
    if (isIOS) {
        installSteps = '<ol style="margin:0.5rem 0 0 1.25rem;line-height:1.7;">' +
            '<li>Tap the <strong>Share</strong> button in Safari.</li>' +
            '<li>Choose <strong>Add to Home Screen</strong>.</li>' +
            '<li>Tap <strong>Add</strong> — Manager.io appears on your home screen like a native app.</li></ol>';
    } else if (isAndroid) {
        installSteps = '<ol style="margin:0.5rem 0 0 1.25rem;line-height:1.7;">' +
            '<li>Open the browser menu (<strong>⋮</strong>) at the top-right.</li>' +
            '<li>Tap <strong>Install app</strong> (or <strong>Add to Home screen</strong>).</li>' +
            '<li>Confirm — Manager.io is added to your home screen and app drawer.</li></ol>';
    } else {
        installSteps = '<ol style="margin:0.5rem 0 0 1.25rem;line-height:1.7;">' +
            '<li>Open the browser menu (<strong>⋮</strong>) at the top-right of Chrome / Edge.</li>' +
            '<li>Choose <strong>Install Manager.io</strong> (under “Save and share” in newer versions).</li>' +
            '<li>Confirm — Manager.io opens in its own window and gets a desktop shortcut, like a desktop app. It also keeps working offline.</li></ol>';
    }
    openModal('Download App — Manager.io', `
        <div style="line-height:1.6;">
            <p style="margin:0 0 0.75rem;">Install Manager.io on this <strong>${isIOS ? 'iPhone / iPad' : isAndroid ? 'Android phone / tablet' : 'computer'}</strong> and use it like a regular app — full screen, from your home screen or desktop, even offline.</p>
            ${installSteps}
            <hr style="border:none;border-top:1px solid var(--border);margin:1rem 0;">
            <p style="margin:0 0 0.75rem;">No install button in your browser (e.g. Firefox, or opening from a file)? Download the standalone app package instead — unzip it anywhere, run <strong>start-server.bat</strong> on a computer (or serve the folder with any static host), then open it in your browser and install from there.</p>
            <div style="display:flex;gap:1rem;justify-content:flex-end;margin-top:1rem;">
                <button type="button" class="btn-secondary" onclick="closeModal()">Close</button>
                <button type="button" class="btn-primary" style="width:auto;" onclick="downloadAppPackage()"><i class="fas fa-download"></i> Download App Package (.zip)</button>
            </div>
        </div>`);
}

window.downloadAppPackage = async () => {
    if (!window.JSZip) { showToast('Download library not loaded — please try again', 'error'); return; }
    const zip = new JSZip();
    let added = 0;
    for (const name of APP_PACKAGE_FILES) {
        try {
            const res = await fetch(name, { cache: 'no-store' });
            if (res.ok) { zip.file(name, await res.blob()); added++; }
        } catch (e) { /* missing/unreachable file — skip it */ }
    }
    if (!added) {
        showToast('Could not prepare the app package from this page. Open Manager.io through the local server (start-server.bat) and try again.', 'error');
        return;
    }
    zip.file('INSTALL.txt',
        'Manager.io - Business Management System\r\n' +
        '=======================================\r\n\r\n' +
        'DESKTOP (Windows / Mac / Linux)\r\n' +
        '1. Unzip this package anywhere on your computer.\r\n' +
        '2. Run start-server.bat (Windows) — or serve the folder with any static host.\r\n' +
        '3. Open http://localhost:8000 in Chrome or Edge.\r\n' +
        '4. Click "Download App" in the left menu -> Install Manager.io.\r\n' +
        '   It then opens in its own window with a desktop shortcut, like a desktop app.\r\n\r\n' +
        'ANDROID PHONE / TABLET\r\n' +
        'Serve this folder (same start-server.bat method, or any static host) and open\n' +
        'the page in Chrome, then use the browser menu -> "Install app".\r\n\r\n' +
        'iPHONE / iPAD\r\n' +
        'Serve this folder and open the page in Safari, then Share -> "Add to Home Screen".\r\n\r\n' +
        'Note: your business data is stored locally in this browser (IndexedDB).\r\n' +
        'Installing the app does not move data between browsers or devices.\r\n');
    try {
        const blob = await zip.generateAsync({ type: 'blob' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Manager-io-App.zip';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        showToast('App package downloaded');
    } catch (e) {
        console.error('App package download failed:', e);
        showToast('Failed to prepare app package', 'error');
    }
};

// Search and Filtering Logic
window.handleSearch = (module, value) => {
    state.filters[module] = value;
    applyModuleFilters(module);
};

window.handlePeriodChange = (module) => {
    const period = document.getElementById(`${module}-period`).value;
    const customDates = document.getElementById(`${module}-custom-dates`);
    state.filters[`${module}Period`] = period;
    
    if (period === 'Custom') {
        customDates.classList.remove('hidden');
    } else {
        customDates.classList.add('hidden');
        applyModuleFilters(module);
    }
};

window.applyModuleFilters = (module) => {
    if (module === 'sales') window._isRenderingSales = true;
    if (module === 'pur') window._isRenderingPurchases = true;
    const period = state.filters[`${module}Period`];
    const startDate = document.getElementById(`${module}-start-date`)?.value;
    const endDate = document.getElementById(`${module}-end-date`)?.value;
    const today = toLocalISODate(new Date());

    let filteredData;
    if (module === 'sales' || module === 'pur' || module === 'exp' || module === 'pinv' || module === 'sinv') { // Generic module handling
        const dataKey = module === 'pur' ? 'purchases' : (module === 'exp' ? 'expenses' : (module === 'pinv' ? 'purchaseInvoices' : (module === 'sinv' ? 'saleInvoices' : 'sales')));
        filteredData = Array.isArray(state[dataKey]) ? state[dataKey] : [];

        // 1. Date Filtering — normalize the stored value first so imported
        //    records (DD/MM/YYYY, timestamps, ...) are matched reliably.
        if (period === 'Today') {
            filteredData = filteredData.filter(item => normalizeDate(item.date) === today);
        } else if (period === 'ThisMonth') {
            const month = today.slice(0, 7);
            filteredData = filteredData.filter(item => normalizeDate(item.date).startsWith(month));
        } else if (period === 'LastMonth') {
            const d = new Date();
            d.setDate(1); // avoid month-end overflow (e.g. Mar 31 → Mar 3)
            d.setMonth(d.getMonth() - 1);
            const lastMonth = toLocalISODate(d).slice(0, 7);
            filteredData = filteredData.filter(item => normalizeDate(item.date).startsWith(lastMonth));
        } else if (period === 'Custom' && startDate && endDate) {
            filteredData = filteredData.filter(item => {
                const d = normalizeDate(item.date);
                return d && d >= startDate && d <= endDate;
            });
        }

        // 2. Search Text Filtering
        const searchVal = (state.filters[dataKey === 'purchases' ? 'purchases' : (dataKey === 'expenses' ? 'expenses' : (dataKey === 'purchaseInvoices' ? 'pinv' : (dataKey === 'saleInvoices' ? 'sinv' : 'sales')))] || '').toLowerCase();
        if (searchVal) {
            const has = (value) => String(value || '').toLowerCase().includes(searchVal);
            filteredData = filteredData.filter(item => {
                if (!item) return false;
                if (dataKey === 'sales') return has(item.id) || has(item.customer);
                if (dataKey === 'purchases') return has(item.id) || has(item.supplier);
                if (dataKey === 'expenses') return has(item.category) || has(item.description);
                if (dataKey === 'purchaseInvoices') return has(item.invoiceNo) || has(item.supplier);
                if (dataKey === 'saleInvoices') return has(item.invoiceNo) || has(item.customer);
                return false;
            });
        }
        
        // Store the result back for rendering (or just pass it)
        updateModuleStats(module, filteredData);
        
        if (module === 'sales') renderSales(filteredData);
        if (module === 'pur') renderPurchases(filteredData);
        if (module === 'exp') renderExpenses(filteredData);
        if (module === 'pinv') renderPurchaseInvoices(filteredData);
        if (module === 'sinv') renderSaleInvoices(filteredData);
    }
    // Reset rendering flags after render completes
    window._isRenderingSales = false;
    window._isRenderingPurchases = false;
};

// Leads filters
window.applyLeadsFilters = () => {
    const stageFilter = document.getElementById('leads-stage-filter')?.value || 'All';
    const assigneeFilter = document.getElementById('leads-assignee-filter')?.value || 'All';
    state.filters.leadsStage = stageFilter;
    state.filters.leadsAssignee = assigneeFilter;
    renderLeads();
};

// Tasks filters
window.applyTasksFilters = () => {
    const viewFilter = document.getElementById('tasks-view-filter')?.value || 'my';
    const typeFilter = document.getElementById('tasks-type-filter')?.value || 'All';
    state.filters.tasksView = viewFilter;
    state.filters.tasksType = typeFilter;
    renderTasks();
};

// Quotations filters
window.applyQuotationsFilters = () => {
    const period = document.getElementById('quot-period')?.value || 'All';
    const statusFilter = document.getElementById('quot-status-filter')?.value || 'All';
    state.filters.quotPeriod = period;
    state.filters.quotationsStatus = statusFilter;
    renderQuotations();
};

// Inventory filters
window.applyInventoryFilters = () => {
    const typeFilter = document.getElementById('inventory-type-filter')?.value || 'All';
    state.filters.inventoryType = typeFilter;
    renderInventory();
};

// Expenses filters
window.applyExpensesFilters = () => {
    const categoryFilter = document.getElementById('exp-category-filter')?.value || 'All';
    const vendorFilter = document.getElementById('exp-vendor-filter')?.value || 'All';
    const paymentFilter = document.getElementById('exp-payment-filter')?.value || 'All';
    state.filters.expCategory = categoryFilter;
    state.filters.expVendor = vendorFilter;
    state.filters.expPayment = paymentFilter;
    renderExpenses();
};

// Payments filters
window.applyPaymentsFilters = () => {
    const typeFilter = document.getElementById('pay-type-filter')?.value || 'All';
    const methodFilter = document.getElementById('pay-method-filter')?.value || 'All';
    const period = document.getElementById('pay-period')?.value || 'All';
    const startDate = document.getElementById('pay-start-date')?.value || '';
    const endDate = document.getElementById('pay-end-date')?.value || '';
    state.filters.payType = typeFilter;
    state.filters.payMethod = methodFilter;
    state.filters.payPeriod = period;
    state.filters.payStartDate = startDate;
    state.filters.payEndDate = endDate;
    renderPayments();
};

// Stock Movements filters
window.applyStockMovementsFilters = () => {
    const typeFilter = document.getElementById('stock-mov-type-filter')?.value || 'All';
    const productFilter = document.getElementById('stock-mov-product-filter')?.value || 'All';
    const period = document.getElementById('stock-mov-period')?.value || 'All';
    const startDate = document.getElementById('stock-mov-start-date')?.value || '';
    const endDate = document.getElementById('stock-mov-end-date')?.value || '';
    state.filters.stockMovType = typeFilter;
    state.filters.stockMovProduct = productFilter;
    state.filters.stockMovPeriod = period;
    state.filters.stockMovStartDate = startDate;
    state.filters.stockMovEndDate = endDate;
    renderStockMovements();
};

// Drag and drop for leads kanban
window.dragLead = (event) => {
    event.dataTransfer.setData('text/plain', event.target.closest('.kanban-card')?.dataset.leadId || '');
};

window.allowDrop = (event) => {
    event.preventDefault();
};

window.dropLead = async (event) => {
    event.preventDefault();
    // The board element also has an ondrop handler — stop the event from
    // bubbling there so one drop does not trigger two competing puts.
    event.stopPropagation();
    const leadId = event.dataTransfer.getData('text/plain');
    const column = event.target.closest('.kanban-column');
    if (!leadId || !column) return;
    
    const newStage = column.dataset.stage;
    const lead = state.leads?.find(l => String(l.id || l._id) === String(leadId));
    if (lead && lead.stage !== newStage) {
        try {
            // Write against the freshest revision so the stage change
            // actually persists (a stale _rev would 409) and keep the
            // in-memory lead's _rev current for the next drag.
            let doc;
            try {
                doc = await db.leads.get(String(leadId));
            } catch (e) {
                doc = { ...lead };
                delete doc._rev;
            }
            const updated = { ...doc, stage: newStage, updatedAt: new Date().toISOString() };
            const res = await db.leads.put(updated);
            updated._rev = res.rev;
            const idx = state.leads.findIndex(l => String(l.id || l._id) === String(leadId));
            if (idx >= 0) state.leads[idx] = updated;
            renderLeads();
            showToast(`Lead moved to ${newStage}`);
        } catch (err) {
            console.error('Error updating lead stage:', err);
            showToast('Failed to update lead', 'error');
            renderLeads();
        }
    }
};

window.applyReportFilters = () => {
    const period = document.getElementById('report-period').value;
    const customDates = document.getElementById('report-custom-dates');
    state.filters.reportPeriod = period;
    
    if (period === 'Custom') {
        customDates.classList.remove('hidden');
    } else {
        customDates.classList.add('hidden');
    }

    // Identify which report was active
    const title = document.getElementById('report-title-text').textContent;
    if (title.includes('Sales')) {
        generateSalesReport();
    } else if (title.includes('Purchase')) {
        generatePurchaseReport();
    }
};

function getCustomerGST(name) {
    const customer = state.customers.find(c => c.name === name);
    return customer ? (customer.gstin || '-') : '-';
}

function getSupplierGST(name) {
    const supplier = state.suppliers.find(s => s.name === name);
    return supplier ? (supplier.gstin || '-') : '-';
}

function getFilteredReportData(type) {
    const period = state.filters.reportPeriod;
    const startDate = document.getElementById('report-start-date')?.value;
    const endDate = document.getElementById('report-end-date')?.value;
    const today = new Date().toISOString().split('T')[0];
    
    let data = type === 'sales' ? state.sales : state.purchases;
    
    if (period === 'Today') {
        data = data.filter(item => item.date === today);
    } else if (period === 'ThisMonth') {
        const month = today.slice(0, 7);
        data = data.filter(item => item.date.startsWith(month));
    } else if (period === 'LastMonth') {
        const d = new Date();
        d.setMonth(d.getMonth() - 1);
        const lastMonth = d.toISOString().slice(0, 7);
        data = data.filter(item => item.date.startsWith(lastMonth));
    } else if (period === 'Custom' && startDate && endDate) {
        data = data.filter(item => item.date >= startDate && item.date <= endDate);
    }
    
    return data;
}

function updateModuleStats(module, data) {
    const statsContainer = document.getElementById(`${module}-stats`);
    if (!statsContainer) return;
    data = Array.isArray(data) ? data : [];

    let statsHTML = '';
    if (module === 'sales') {
        // Sales Module Stats
        const taxable = data.reduce((sum, s) => sum + parseAmount(s.subtotal), 0);
        const tax = data.reduce((sum, s) => sum + parseAmount(s.tax), 0);
        const total = data.reduce((sum, s) => sum + parseAmount(s.total), 0);
        const received = data.reduce((sum, s) => {
            if (s.status === 'Paid') return sum + parseAmount(s.total);
            return sum + parseAmount(s.receivedAmount);
        }, 0);
        const pending = data.reduce((sum, s) => {
            if (s.status === 'Paid') return sum;
            if (s.status === 'Pending' || s.status === 'Overdue') {
                return sum + (parseAmount(s.total) - parseAmount(s.receivedAmount));
            }
            return sum + parseAmount(s.pendingAmount);
        }, 0);
        
        statsHTML = `
            <div class="stat-card" style="border-left-color: var(--primary-color)">
                <h3>Total Sales</h3>
                <p class="stat-value">₹ ${total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            </div>
            <div class="stat-card" style="border-left-color: var(--success-color)">
                <h3>Total Received</h3>
                <p class="stat-value">₹ ${received.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            </div>
            <div class="stat-card" style="border-left-color: var(--danger-color)">
                <h3>Total Pending</h3>
                <p class="stat-value">₹ ${pending.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            </div>
            <div class="stat-card" style="border-left-color: var(--secondary-color)">
                <h3>Taxable Value</h3>
                <p class="stat-value">₹ ${taxable.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            </div>
            <div class="stat-card" style="border-left-color: var(--warning-color)">
                <h3>Total Tax</h3>
                <p class="stat-value">₹ ${tax.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            </div>
        `;
    } else if (module === 'pur') {
        // Purchases Module Stats
        const taxable = data.reduce((sum, p) => sum + parseAmount(p.subtotal), 0);
        const tax = data.reduce((sum, p) => sum + parseAmount(p.tax), 0);
        const total = data.reduce((sum, p) => sum + parseAmount(p.total), 0);
        const paid = data.reduce((sum, p) => {
            if (p.status === 'Paid') return sum + parseAmount(p.total);
            return sum + parseAmount(p.paidAmount);
        }, 0);
        const pending = data.reduce((sum, p) => {
            if (p.status === 'Paid') return sum;
            if (p.status === 'Pending' || p.status === 'Overdue') {
                return sum + (parseAmount(p.total) - parseAmount(p.paidAmount));
            }
            return sum + parseAmount(p.pendingAmount);
        }, 0);
        
        statsHTML = `
            <div class="stat-card" style="border-left-color: var(--primary-color)">
                <h3>Total Purchases</h3>
                <p class="stat-value">₹ ${total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            </div>
            <div class="stat-card" style="border-left-color: var(--success-color)">
                <h3>Total Paid</h3>
                <p class="stat-value">₹ ${paid.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            </div>
            <div class="stat-card" style="border-left-color: var(--danger-color)">
                <h3>Total Pending</h3>
                <p class="stat-value">₹ ${pending.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            </div>
            <div class="stat-card" style="border-left-color: var(--secondary-color)">
                <h3>Taxable Value</h3>
                <p class="stat-value">₹ ${taxable.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            </div>
            <div class="stat-card" style="border-left-color: var(--warning-color)">
                <h3>Total Tax</h3>
                <p class="stat-value">₹ ${tax.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            </div>
        `;
    } else if (module === 'exp') {
        const totalExpenses = data.reduce((sum, e) => sum + parseAmount(e.amount), 0);
        const totalAdvance = data.reduce((sum, e) => sum + parseAmount(e.advance), 0);
        const netExpenses = totalExpenses - totalAdvance;
        const txnCount = data.length;
        const uniqueVendors = new Set(data.map(e => e.vendor).filter(v => v && v.trim())).size;
        const withReceipt = data.filter(e => e.attachment).length;
        const categories = new Set(data.map(e => e.category).filter(c => c && c.trim())).size;
        statsHTML = `
            <div class="stat-card" style="border-left-color: var(--danger-color)">
                <h3>Total Expenses</h3>
                <p class="stat-value">₹ ${totalExpenses.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            </div>
            <div class="stat-card" style="border-left-color: var(--warning-color)">
                <h3>Total Advance Given</h3>
                <p class="stat-value">₹ ${totalAdvance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            </div>
            <div class="stat-card" style="border-left-color: var(--primary-color)">
                <h3>Net Expenses</h3>
                <p class="stat-value">₹ ${netExpenses.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            </div>
            <div class="stat-card" style="border-left-color: var(--secondary-color)">
                <h3>Total Transactions</h3>
                <p class="stat-value">${txnCount}</p>
            </div>
            <div class="stat-card" style="border-left-color: #22c55e">
                <h3>Unique Vendors</h3>
                <p class="stat-value">${uniqueVendors}</p>
            </div>
            <div class="stat-card" style="border-left-color: #3b82f6">
                <h3>With Receipts</h3>
                <p class="stat-value">${withReceipt}</p>
            </div>
            <div class="stat-card" style="border-left-color: #8b5cf6">
                <h3>Categories</h3>
                <p class="stat-value">${categories}</p>
            </div>
        `;
    } else if (module === 'inventory') {
        // Inventory Module Stats
        const products = data.filter(p => p.itemType === 'Product' || (p.trackStock === true && p.itemType !== 'Service'));
        const services = data.filter(p => p.itemType === 'Service' || (p.trackStock === false && p.itemType !== 'Product'));
        const totalProducts = products.length;
        const totalServices = services.length;
        const totalStock = products.reduce((sum, p) => sum + parseAmount(p.stock), 0);
        const invValue = products.reduce((sum, p) => sum + (parseAmount(p.stock) * parseAmount(p.price)), 0);
        const lowStock = products.filter(p => {
            const min = parseAmount(p.minStock);
            return min > 0 && parseAmount(p.stock) < min;
        }).length;
        statsHTML = `
            <div class="stat-card" style="border-left-color: var(--primary-color)">
                <h3>Total Items</h3>
                <p class="stat-value">${data.length}</p>
            </div>
            <div class="stat-card" style="border-left-color: #3b82f6">
                <h3>Products</h3>
                <p class="stat-value">${totalProducts}</p>
            </div>
            <div class="stat-card" style="border-left-color: #22c55e">
                <h3>Services</h3>
                <p class="stat-value">${totalServices}</p>
            </div>
            <div class="stat-card" style="border-left-color: var(--secondary-color)">
                <h3>Inventory Value</h3>
                <p class="stat-value">₹ ${invValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            </div>
            <div class="stat-card" style="border-left-color: var(--warning-color)">
                <h3>Low Stock</h3>
                <p class="stat-value">${lowStock}</p>
            </div>
        `;
    } else if (module === 'customers') {
        // Customers Module Stats
        const totalCustomers = data.length;
        const withGst = data.filter(c => (c.gstin || '').trim()).length;
        const receivables = state.sales.reduce((sum, s) => {
            if (s.status !== 'Paid') return sum + ((parseFloat(s.total) || 0) - (parseFloat(s.receivedAmount) || 0));
            return sum;
        }, 0);
        statsHTML = `
            <div class="stat-card" style="border-left-color: var(--primary-color)">
                <h3>Total Customers</h3>
                <p class="stat-value">${totalCustomers}</p>
            </div>
            <div class="stat-card" style="border-left-color: var(--success-color)">
                <h3>With GST</h3>
                <p class="stat-value">${withGst}</p>
            </div>
            <div class="stat-card" style="border-left-color: var(--danger-color)">
                <h3>Total Receivables</h3>
                <p class="stat-value">₹ ${receivables.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            </div>
        `;
    } else if (module === 'suppliers') {
        // Suppliers Module Stats
        const totalSuppliers = data.length;
        const withGst = data.filter(s => (s.gstin || '').trim()).length;
        const payables = state.purchases.reduce((sum, p) => {
            if (p.status !== 'Paid') return sum + ((parseFloat(p.total) || 0) - (parseFloat(p.paidAmount) || 0));
            return sum;
        }, 0);
        statsHTML = `
            <div class="stat-card" style="border-left-color: var(--primary-color)">
                <h3>Total Suppliers</h3>
                <p class="stat-value">${totalSuppliers}</p>
            </div>
            <div class="stat-card" style="border-left-color: var(--success-color)">
                <h3>With GST</h3>
                <p class="stat-value">${withGst}</p>
            </div>
            <div class="stat-card" style="border-left-color: var(--danger-color)">
                <h3>Total Payables</h3>
                <p class="stat-value">₹ ${payables.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            </div>
        `;
    }
    
    statsContainer.innerHTML = statsHTML;
}

window.updateSaleStatus = async (id, newStatus) => {
    if (window._isRenderingSales) return;
    try {
        const saleIndex = state.sales.findIndex(s => s.id === id);
        if (saleIndex === -1) return;

        // Persist to PouchDB first to make sure database is the source of truth
        const doc = await db.sales.get(id);
        const result = await db.sales.put({ ...doc, status: newStatus });
        
        // Update in-memory state with the new rev to keep listener happy
        state.sales[saleIndex] = { ...state.sales[saleIndex], status: newStatus, _rev: result.rev };

        // Reflect payment in payment module based on current received amount
        if ((state.sales[saleIndex].receivedAmount || 0) > 0) {
            await syncInvoicePayment(state.sales[saleIndex], 'Customer Receipt');
        }

        // Re-render list and update dashboard stats immediately
        // applyModuleFilters('sales');
        updateDashboardStats();

        showToast(`Sale ${id} marked as ${newStatus}`);
    } catch (err) {
        console.error('Error updating sale status:', err);
        showToast('Failed to update status', 'error');
    }
};

window.updatePurchaseStatus = async (id, newStatus) => {
    if (window._isRenderingPurchases) return;
    try {
        const purIndex = state.purchases.findIndex(p => p.id === id);
        if (purIndex === -1) return;

        // Persist to PouchDB first
        const doc = await db.purchases.get(id);
        const result = await db.purchases.put({ ...doc, status: newStatus });
        
        // Update in-memory state with the new rev
        state.purchases[purIndex] = { ...state.purchases[purIndex], status: newStatus, _rev: result.rev };

        // Reflect payment in payment module based on current paid amount
        if ((state.purchases[purIndex].paidAmount || 0) > 0) {
            await syncInvoicePayment(state.purchases[purIndex], 'Supplier Payment');
        }

        // Re-render list and update dashboard stats immediately
        // applyModuleFilters('pur');
        updateDashboardStats();

        showToast(`Purchase ${id} marked as ${newStatus}`);
    } catch (err) {
        console.error('Error updating purchase status:', err);
        showToast('Failed to update status', 'error');
    }
};

function switchView(view) {
    state.currentView = view;
    const titleMap = {
        'dashboard': 'Dashboard',
        'leads': 'Leads & Deals',
        'sales': 'Sales Management',
        'purchases': 'Purchase Management',
        'quotations': 'Quotations & Estimates',
        'payments': 'Payments & Receipts',
        'inventory': 'Inventory Management',
        'stock-movements': 'Stock Movements',
        'customers': 'Customers',
        'suppliers': 'Suppliers',
        'tasks': 'Tasks & Reminders',
        'expenses': 'Expenses',
        'reports': 'Reports & Analytics',
        'help': 'Help Center',
        'profile': 'Company Profile',
        'settings': 'Settings',
        'users': 'User Management'
    };
    document.getElementById('view-title').textContent = titleMap[view] || view.charAt(0).toUpperCase() + view.slice(1).replace(/-/g, ' ');

    const viewIconEl = document.getElementById('view-icon');
    if (viewIconEl) {
        const navIcon = document.querySelector(`#sidebar nav li[data-view="${view}"] i`);
        const iconEl = viewIconEl.querySelector('i');
        if (iconEl) iconEl.className = navIcon ? navIcon.className : 'fas fa-th-large';
        const viewLabel = document.getElementById('view-title').textContent;
        viewIconEl.setAttribute('aria-label', viewLabel);
        viewIconEl.title = viewLabel;
    }

    document.querySelectorAll('#sidebar nav li[data-view]').forEach(item => {
        const isActive = item.getAttribute('data-view') === view;
        item.classList.toggle('active', isActive);
        if (isActive) item.setAttribute('aria-current', 'page');
        else item.removeAttribute('aria-current');
    });
    
    const modules = document.querySelectorAll('.module');
    modules.forEach(m => m.classList.add('hidden'));
    
    const currentModule = document.getElementById(`${view}-view`);
    if (currentModule) {
        currentModule.classList.remove('hidden');
        if (view === 'dashboard') applyDashboardFilters();
        if (view === 'sales') applyModuleFilters('sales');
        if (view === 'inventory') renderInventory();
        if (view === 'purchases') applyModuleFilters('pur');
        if (view === 'customers') renderCustomers();
        if (view === 'suppliers') renderSuppliers();
        if (view === 'expenses') applyModuleFilters('exp');
        if (view === 'purchase-invoices') applyModuleFilters('pinv');
        if (view === 'sale-invoices') applyModuleFilters('sinv');
        if (view === 'profile') renderProfileForm();
        if (view === 'settings') renderSettings();
        if (view === 'users') fetchUsers();
        if (view === 'leads') { renderLeads(); updateLeadsAssigneeFilter(); }
        if (view === 'tasks') { renderTasks(); }
        if (view === 'quotations') { renderQuotations(); }
        if (view === 'payments') { renderPayments(); }
        if (view === 'stock-movements') { renderStockMovements(); updateStockMovementProductFilter(); }
    } else {
        const moduleContainer = document.getElementById('module-container');
        let placeholder = document.getElementById(`${view}-view`);
        if (!placeholder) {
            placeholder = document.createElement('div');
            placeholder.id = `${view}-view`;
            placeholder.className = 'module';
            moduleContainer.appendChild(placeholder);
        }
        placeholder.classList.remove('hidden');
        placeholder.innerHTML = `
            <div class="placeholder-content">
                <i class="fas fa-tools fa-3x" style="color: #64748b; margin-bottom: 1rem;"></i>
                <h3>${view.charAt(0).toUpperCase() + view.slice(1)} Module Under Development</h3>
                <p>We are building this module based on the PRD requirements.</p>
            </div>
        `;
    }
}

function renderSales(data) {
    const list = document.getElementById('sales-list');
    if (!list) return;
    const searchTerm = (state.filters.sales || '').toLowerCase();

    const rows = Array.isArray(data) ? data : (Array.isArray(state.sales) ? state.sales : []);
    const filteredSales = rows.filter(sale => {
        if (!sale) return false;
        if (!searchTerm) return true;
        const has = (v) => String(v || '').toLowerCase().includes(searchTerm);
        return has(sale.id) || has(sale.customer) || has(sale.status);
    });

    list.innerHTML = filteredSales.map(sale => {
        const total = parseAmount(sale.total);
        const received = parseAmount(sale.receivedAmount);
        const pending = sale.pendingAmount !== undefined && sale.pendingAmount !== null && sale.pendingAmount !== ''
            ? parseAmount(sale.pendingAmount)
            : total - received;
        const status = sale.status || 'Pending';
        return `
        <tr>
            <td data-label="Invoice #">${sale.id || '-'}</td>
            <td data-label="Date">${sale.date || '-'}</td>
            <td data-label="Customer">${sale.customer || '-'}</td>
            <td data-label="Total">₹ ${total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td data-label="Received">₹ ${received.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td data-label="Pending">₹ ${pending.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td data-label="Status">
                <span class="status-pill status-${status.toLowerCase()}">${status}</span>
            </td>
            <td data-label="Actions" class="row-actions">
                <button class="action-btn" onclick="openInvoiceViewer('sales','${sale.id}')" title="View Invoice${sale.attachment ? ' & Attachment' : ''}"><i class="fas fa-eye"></i></button>
                ${sale.attachment ? `<button class="action-btn" onclick="viewSaleAttachment('${sale.id}')" title="View Document"><i class="fas fa-paperclip"></i></button>` : ''}
                <button class="action-btn" onclick="viewSale('${sale.id}')" title="View/Print PDF Invoice"><i class="fas fa-file-pdf"></i></button>
                <button class="action-btn" onclick="exportSaleToWord('${sale.id}')" title="Export to Word (.docx)" style="color: #2563eb;"><i class="fas fa-file-word"></i></button>
                <button class="action-btn" onclick="exportSaleToExcelInvoice('${sale.id}')" title="Export to Excel (.xlsx)" style="color: #16a34a;"><i class="fas fa-file-excel"></i></button>
                <button class="action-btn" onclick="shareSaleInvoice('${sale.id}', this)" title="Share Invoice & Attachments" style="color: #0284c7;"><i class="fas fa-share-alt"></i></button>
                <button class="action-btn" onclick="openEditSaleModal('${sale.id}')" title="Edit Sale"><i class="fas fa-edit"></i></button>
                <button class="action-btn delete-btn" onclick="deleteSale('${sale.id}')" title="Delete Sale"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `;
    }).join('');
    if (window.ModernDropdown && window.ModernDropdown.init) {
        window.ModernDropdown.init(list);
    }
}

window.viewSaleAttachment = (id) => {
    const sale = state.sales.find(s => s.id === id);
    if (!sale || !sale.attachment) {
        showToast('No document attached', 'error');
        return;
    }

    try {
        const base64Data = sale.attachment.split(',')[1] || sale.attachment;
        const mimeType = sale.attachment.substring(5, sale.attachment.indexOf(';'));
        
        const bin = atob(base64Data);
        const len = bin.length;
        const arr = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            arr[i] = bin.charCodeAt(i);
        }
        const blob = new Blob([arr], { type: mimeType || 'application/pdf' });
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
    } catch (e) {
        console.error('Error opening attachment:', e);
        showToast('Failed to open document', 'error');
    }
};

window.viewExpenseAttachment = (id) => {
    const expense = state.expenses.find(e => e.id === id);
    if (!expense || !expense.attachment) {
        showToast('No receipt attached', 'error');
        return;
    }

    try {
        const base64Data = expense.attachment.split(',')[1] || expense.attachment;
        const mimeType = expense.attachment.substring(5, expense.attachment.indexOf(';'));
        
        const bin = atob(base64Data);
        const len = bin.length;
        const arr = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            arr[i] = bin.charCodeAt(i);
        }
        const blob = new Blob([arr], { type: mimeType || 'application/pdf' });
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
    } catch (e) {
        console.error('Error opening receipt:', e);
        showToast('Failed to open receipt', 'error');
    }
};

function renderInventory() {
    const list = document.getElementById('inventory-list');
    if (!list) return;
    const searchTerm = (state.filters.inventory || '').toLowerCase();
    const typeFilter = state.filters.inventoryType || 'All';
    updateModuleStats('inventory', state.inventory);

    const filteredItems = (Array.isArray(state.inventory) ? state.inventory : []).filter(item => {
        if (!item) return false;
        if (typeFilter !== 'All') {
            const isProduct = item.itemType === 'Product' || (item.trackStock === true && item.itemType !== 'Service');
            if (typeFilter === 'Product' && !isProduct) return false;
            if (typeFilter === 'Service' && isProduct) return false;
        }
        if (!searchTerm) return true;
        const has = (v) => String(v || '').toLowerCase().includes(searchTerm);
        return has(item.name) || has(item.sku) || has(item.category);
    });

    list.innerHTML = filteredItems.map(item => {
        const isProduct = item.itemType === 'Product' || (item.trackStock === true && item.itemType !== 'Service');
        const stock = parseAmount(item.stock);
        const minStock = parseAmount(item.minStock);
        const price = parseAmount(item.price);
        const isLow = isProduct && minStock > 0 && stock < minStock;
        const typeBadge = item.itemType === 'Service' 
            ? '<span class="status-badge status-service">Service</span>' 
            : '<span class="status-badge status-product">Product</span>';
        return `
        <tr class="${isLow ? 'low-stock-row' : ''}">
            <td data-label="Item">${item.name || '-'}</td>
            <td data-label="SKU">${item.sku || '-'}</td>
            <td data-label="Type">${typeBadge}</td>
            <td data-label="Stock Level" class="${isLow ? 'text-danger' : ''}">
                ${isProduct ? stock + (isLow ? ' <i class="fas fa-exclamation-triangle" title="Below Minimum Stock"></i>' : '') : '<span class="text-muted">N/A (Service)</span>'}
            </td>
            <td data-label="Unit">${item.unit || 'PCS'}</td>
            <td data-label="Price">₹ ${price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td data-label="Cost">${parseAmount(item.costPrice || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td data-label="Category">${item.category || '-'}</td>
            <td data-label="Tax">${item.taxRate || 0}%</td>
            <td data-label="Actions" class="row-actions">
                <button class="action-btn" onclick="openEditItemModal('${item.id}')"><i class="fas fa-edit"></i></button>
                <button class="action-btn" onclick="deleteItem('${item.id}')"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `;
    }).join('');
    if (window.ModernDropdown && window.ModernDropdown.init) {
        window.ModernDropdown.init(list);
    }
}

// ─── Lead helpers: GSTIN, address, newest-first sort ───────────
function isValidGSTIN(value) {
    const v = String(value || '').trim().toUpperCase();
    if (!v) return true; // optional field
    return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(v);
}

function leadSortTime(lead) {
    const t = Date.parse(lead.createdAt || lead.updatedAt || '');
    if (!isNaN(t) && t) return t;
    const n = parseFloat(lead.id || lead._id);
    return isNaN(n) ? 0 : n;
}

// Compose the single-line `address` string stored on leads/customers/
// suppliers from the structured address fields (falls back to any
// legacy free-text address already on the record).
function leadAddressString(src) {
    const parts = [src.addressLine1, src.addressLine2, src.city, src.state, src.pincode, src.country]
        .map(v => String(v || '').trim())
        .filter(Boolean);
    if (parts.length) return parts.join(', ');
    return String(src.address || '').trim();
}

function leadGstinOf(src) {
    return String(src.gstin || src.gstNumber || '').trim().toUpperCase();
}

// Render Leads
function renderLeads(data) {
    const list = document.getElementById('leads-list');
    const kanban = document.getElementById('leads-kanban');
    if (!list) return;
    
    const searchTerm = (state.filters.leads || '').toLowerCase();
    const stageFilter = state.filters.leadsStage || 'All';
    const assigneeFilter = state.filters.leadsAssignee || 'All';
    
    updateModuleStats('leads', state.leads);

    const rows = Array.isArray(data) ? data : (Array.isArray(state.leads) ? state.leads : []);
    const filtered = rows.filter(lead => {
        if (!lead) return false;
        if (searchTerm) {
            const has = (v) => String(v || '').toLowerCase().includes(searchTerm);
            if (!has(lead.name) && !has(lead.company) && !has(lead.phone) && !has(lead.email)) return false;
        }
        if (stageFilter !== 'All' && lead.stage !== stageFilter) return false;
        if (assigneeFilter !== 'All' && lead.assignedUserId !== assigneeFilter) return false;
        return true;
    });

    // Table view
    list.innerHTML = filtered.map(lead => `
        <tr>
            <td data-label="Lead ID">${lead.id}</td>
            <td data-label="Name">${lead.name}</td>
            <td data-label="Company">${lead.company || '-'}</td>
            <td data-label="Stage"><span class="status-badge status-${(lead.stage || 'New').toLowerCase().replace('/', '-').replace(' ', '-')}"}>${lead.stage || 'New'}</span></td>
            <td data-label="Value">₹ ${parseAmount(lead.estimatedValue).toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
            <td data-label="Assigned To">${lead.assignedUserId || '-'}</td>
            <td data-label="Next Follow-up">${lead.nextFollowUpDate || '-'}</td>
            <td data-label="Actions" class="row-actions">
                <button class="action-btn" onclick="viewLead('${lead.id}')" title="View"><i class="fas fa-eye"></i></button>
                <button class="action-btn" onclick="openEditLeadModal('${lead.id}')" title="Edit"><i class="fas fa-edit"></i></button>
                ${lead.stage !== 'Won' && lead.stage !== 'Lost' && !lead.linkedCustomerId ? `<button class="action-btn" onclick="convertLeadToCustomer('${lead.id}')" title="Add to Customer"><i class="fas fa-user-plus"></i></button>` : ''}
                ${!lead.linkedSupplierId ? `<button class="action-btn" onclick="openAddSupplierFromLead('${lead.id}')" title="Add to Supplier"><i class="fas fa-truck-field"></i></button>` : ''}
                <button class="action-btn delete-btn" onclick="deleteLead('${lead.id}')" title="Delete Lead"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');

    // Kanban view — newest first in each column; column height is fixed
    // in CSS (.kanban-column) with inner scroll for older cards.
    if (kanban) {
        const stages = ['New', 'Contacted', 'Qualified/Interested', 'Quotation Sent', 'Negotiation', 'Won', 'Lost'];
        kanban.innerHTML = stages.map(stage => {
            const stageLeads = filtered
                .filter(l => l.stage === stage)
                .slice()
                .sort((a, b) => leadSortTime(b) - leadSortTime(a));
            return `
                <div class="kanban-column" data-stage="${stage}" ondragover="allowDrop(event)" ondrop="dropLead(event)">
                    <div class="kanban-column-header">
                        <h4>${stage} <span class="badge">${stageLeads.length}</span></h4>
                    </div>
                    <div class="kanban-cards">
                        ${stageLeads.length ? stageLeads.map(lead => `
                            <div class="kanban-card" draggable="true" data-lead-id="${lead.id}" ondragstart="dragLead(event)">
                                <div class="kanban-card-title">${escapeHtml(lead.name || '')}${lead.company ? ' - ' + escapeHtml(lead.company) : ''}</div>
                                <div class="kanban-card-meta">₹ ${parseAmount(lead.estimatedValue).toLocaleString('en-IN')}</div>
                                ${lead.phone ? `<div class="kanban-card-meta">${escapeHtml(lead.phone)}</div>` : ''}
                                <div class="kanban-card-meta">${lead.nextFollowUpDate ? `📅 ${lead.nextFollowUpDate}` : ''}</div>
                                <div class="kanban-card-actions">
                                    <button class="action-btn" onclick="viewLead('${lead.id}')" title="View"><i class="fas fa-eye"></i></button>
                                    <button class="action-btn" onclick="openEditLeadModal('${lead.id}')" title="Edit"><i class="fas fa-edit"></i></button>
                                    ${lead.stage !== 'Won' && lead.stage !== 'Lost' && !lead.linkedCustomerId ? `<button class="action-btn" onclick="convertLeadToCustomer('${lead.id}')" title="Add to Customer"><i class="fas fa-user-plus"></i></button>` : ''}
                                    ${!lead.linkedSupplierId ? `<button class="action-btn" onclick="openAddSupplierFromLead('${lead.id}')" title="Add to Supplier"><i class="fas fa-truck-field"></i></button>` : ''}
                                    <button class="action-btn delete-btn" onclick="deleteLead('${lead.id}')" title="Delete Lead"><i class="fas fa-trash"></i></button>
                                </div>
                            </div>
                        `).join('') : '<div class="kanban-card-empty">No leads</div>'}
                    </div>
                </div>
            `;
        }).join('');
    }
    
    if (window.ModernDropdown && window.ModernDropdown.init) {
        window.ModernDropdown.init(list);
    }
}

// Update leads assignee filter
function updateLeadsAssigneeFilter() {
    const select = document.getElementById('leads-assignee-filter');
    if (!select) return;
    const users = state.users || [];
    const options = ['<option value="All">All Users</option>'];
    users.forEach(u => options.push(`<option value="${u.id}">${u.name || u.email}</option>`));
    select.innerHTML = options.join('');
}

// Render Tasks
function renderTasks(data) {
    const list = document.getElementById('tasks-list');
    if (!list) return;
    
    const viewFilter = state.filters.tasksView || 'my';
    const typeFilter = state.filters.tasksType || 'All';
    const searchTerm = (state.filters.tasks || '').toLowerCase();
    
    const rows = Array.isArray(data) ? data : (Array.isArray(state.tasks) ? state.tasks : []);
    const currentUserId = state.currentUser?.id;
    
    const filtered = rows.filter(task => {
        if (!task) return false;
        if (viewFilter === 'my' && task.assignedUserId !== currentUserId) return false;
        if (viewFilter === 'due-today' && task.dueDate !== new Date().toISOString().split('T')[0]) return false;
        if (viewFilter === 'upcoming' && (task.dueDate <= new Date().toISOString().split('T')[0] || task.status === 'Completed')) return false;
        if (viewFilter === 'overdue' && (task.dueDate >= new Date().toISOString().split('T')[0] || task.status === 'Completed')) return false;
        if (viewFilter === 'completed' && task.status !== 'Completed') return false;
        if (typeFilter !== 'All' && task.type !== typeFilter) return false;
        if (searchTerm) {
            const has = (v) => String(v || '').toLowerCase().includes(searchTerm);
            if (!has(task.title) && !has(task.description)) return false;
        }
        return true;
    });

    // Sort: overdue first, then by due date
    filtered.sort((a, b) => {
        const today = new Date().toISOString().split('T')[0];
        const aOverdue = a.dueDate < today && a.status !== 'Completed';
        const bOverdue = b.dueDate < today && b.status !== 'Completed';
        if (aOverdue !== bOverdue) return aOverdue ? -1 : 1;
        return (a.dueDate || '').localeCompare(b.dueDate || '');
    });

    list.innerHTML = filtered.map(task => `
        <tr class="${task.dueDate < new Date().toISOString().split('T')[0] && task.status !== 'Completed' ? 'overdue-row' : ''}">
            <td data-label="Title">${task.title}</td>
            <td data-label="Type">${task.type || '-'}</td>
            <td data-label="Due">${task.dueDate || '-'}${task.dueTime ? ' ' + task.dueTime : ''}</td>
            <td data-label="Priority"><span class="priority-badge priority-${(task.priority || 'Normal').toLowerCase()}">${task.priority || 'Normal'}</span></td>
            <td data-label="Status"><span class="status-badge status-${(task.status || 'Pending').toLowerCase()}">${task.status || 'Pending'}</span></td>
            <td data-label="Assigned To">${task.assignedUserId || '-'}</td>
            <td data-label="Linked">${task.linkedCustomerId ? state.customers?.find(c => c.id == task.linkedCustomerId)?.name || task.linkedCustomerId : (task.linkedLeadId ? state.leads?.find(l => l.id == task.linkedLeadId)?.name || task.linkedLeadId : '-')}</td>
            <td data-label="Actions" class="row-actions">
                <button class="action-btn" onclick="viewTask('${task.id}')" title="View"><i class="fas fa-eye"></i></button>
                ${task.status !== 'Completed' ? `<button class="action-btn" onclick="completeTask('${task.id}')" title="Complete"><i class="fas fa-check"></i></button>` : ''}
            </td>
        </tr>
    `).join('');
    
    // Update task stat cards (Pending, Due Today, Overdue, Completed) across all tasks
    const today = new Date().toISOString().split('T')[0];
    const allTasks = Array.isArray(state.tasks) ? state.tasks : [];
    const pendingCount = allTasks.filter(t => t.status !== 'Completed').length;
    const dueTodayCount = allTasks.filter(t => t.status !== 'Completed' && t.dueDate === today).length;
    const overdueCount = allTasks.filter(t => t.status !== 'Completed' && t.dueDate < today).length;
    const completedCount = allTasks.filter(t => t.status === 'Completed').length;

    const pendingEl = document.getElementById('tasks-pending');
    const dueTodayEl = document.getElementById('tasks-due-today');
    const overdueEl = document.getElementById('tasks-overdue');
    const completedEl = document.getElementById('tasks-completed');
    if (pendingEl) pendingEl.textContent = pendingCount;
    if (dueTodayEl) dueTodayEl.textContent = dueTodayCount;
    if (overdueEl) overdueEl.textContent = overdueCount;
    if (completedEl) completedEl.textContent = completedCount;

    if (window.ModernDropdown && window.ModernDropdown.init) {
        window.ModernDropdown.init(list);
    }
}

// Render Quotations
function renderQuotations(data) {
    const list = document.getElementById('quotations-list');
    if (!list) return;
    
    const searchTerm = (state.filters.quotations || '').toLowerCase();
    const statusFilter = state.filters.quotationsStatus || 'All';
    
    const rows = Array.isArray(data) ? data : (Array.isArray(state.quotations) ? state.quotations : []);
    const filtered = rows.filter(q => {
        if (!q) return false;
        if (searchTerm) {
            const has = (v) => String(v || '').toLowerCase().includes(searchTerm);
            if (!has(q.id) && !has(q.customer) && !has(q.quotationNo)) return false;
        }
        if (statusFilter !== 'All' && q.status !== statusFilter) return false;
        return true;
    });

    list.innerHTML = filtered.map(q => `
        <tr>
            <td data-label="Quotation #">${q.quotationNo || q.id}</td>
            <td data-label="Date">${q.date || '-'}</td>
            <td data-label="Customer">${q.customer || q.customerName || '-'}</td>
            <td data-label="Valid Until">${q.validUntil || '-'}</td>
            <td data-label="Amount">₹ ${parseAmount(q.grandTotal).toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
            <td data-label="Status"><span class="status-badge status-${(q.status || 'Draft').toLowerCase()}">${q.status || 'Draft'}</span></td>
            <td data-label="Actions" class="row-actions">
                <button class="action-btn" onclick="viewQuotation('${q.id}')" title="View"><i class="fas fa-eye"></i></button>
                <button class="action-btn" onclick="openEditQuotationModal('${q.id}')" title="Edit"><i class="fas fa-edit"></i></button>
                <button class="action-btn" onclick="openQuotationPDF('${q.id}')" title="PDF"><i class="fas fa-file-pdf"></i></button>
                ${q.status === 'Accepted' ? `<button class="action-btn" onclick="convertQuotationToInvoice('${q.id}')" title="Convert to Invoice"><i class="fas fa-file-invoice"></i></button>` : ''}
            </td>
        </tr>
    `).join('');
    
    if (window.ModernDropdown && window.ModernDropdown.init) {
        window.ModernDropdown.init(list);
    }
}

// Render Payments
function renderPayments(data) {
    const list = document.getElementById('payments-list');
    if (!list) return;

    const searchTerm = (state.filters.payments || '').toLowerCase();
    const typeFilter = state.filters.payType || 'All';
    const methodFilter = state.filters.payMethod || 'All';
    const period = state.filters.payPeriod || 'All';
    const startDate = state.filters.payStartDate || '';
    const endDate = state.filters.payEndDate || '';

    const rows = Array.isArray(data) ? data : (Array.isArray(state.payments) ? state.payments : []);
    let filtered = rows.filter(p => {
        if (!p) return false;
        if (searchTerm) {
            const has = (v) => String(v || '').toLowerCase().includes(searchTerm);
            if (!has(p.id) && !has(p.party) && !has(p.paymentNo)) return false;
        }
        if (typeFilter !== 'All' && p.type !== typeFilter) return false;
        if (methodFilter !== 'All' && p.method !== methodFilter) return false;
        if (period !== 'All' || (startDate && endDate)) {
            const pDate = normalizeDate(p.date);
            if (!pDate) return false;
            const { start, end } = getDateRangeForPeriod(period, startDate, endDate);
            if (pDate < start || pDate > end) return false;
        }
        return true;
    });

    // Sort by date descending
    filtered.sort((a, b) => new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date));

    // Update stats
    const totalReceived = filtered.filter(p => p.type === 'Customer Receipt').reduce((sum, p) => sum + parseAmount(p.amount), 0);
    const totalPaid = filtered.filter(p => p.type === 'Supplier Payment').reduce((sum, p) => sum + parseAmount(p.amount), 0);
    const unallocated = filtered.reduce((sum, p) => sum + parseAmount(p.unallocated || 0), 0);
    setTextById('pay-received', formatCurrency(totalReceived));
    setTextById('pay-paid', formatCurrency(totalPaid));
    setTextById('pay-unallocated', formatCurrency(unallocated));
    setTextById('pay-count', filtered.length);

    list.innerHTML = filtered.map(p => `
        <tr>
            <td data-label="Payment #">${p.paymentNo || p.id}</td>
            <td data-label="Date">${formatDate(p.date)}</td>
            <td data-label="Type"><span class="status-badge status-${p.type.toLowerCase().replace(' ', '-').replace('/', '-')}">${p.type}</span></td>
            <td data-label="Party">${p.party || '-'}</td>
            <td data-label="Amount">₹ ${parseAmount(p.amount).toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
            <td data-label="Method">${p.method || '-'}</td>
            <td data-label="Status"><span class="status-badge status-${(p.status || 'Posted').toLowerCase()}">${p.status || 'Posted'}</span></td>
            <td data-label="Actions" class="row-actions">
                <button class="action-btn" onclick="viewPayment('${p.id}')" title="View"><i class="fas fa-eye"></i></button>
                ${p.status === 'Posted' ? `<button class="action-btn" onclick="editPayment('${p.id}')" title="Edit Payment"><i class="fas fa-edit"></i></button>` : ''}
                ${p.status === 'Posted' ? `<button class="action-btn" onclick="reversePayment('${p.id}')" title="Reverse"><i class="fas fa-undo"></i></button>` : ''}
                <button class="action-btn" onclick="printPaymentReceipt('${p.id}')" title="Print Receipt"><i class="fas fa-print"></i></button>
            </td>
        </tr>
    `).join('');

    if (window.ModernDropdown && window.ModernDropdown.init) {
        window.ModernDropdown.init(list);
    }
}

// Render Stock Movements
function renderStockMovements(data) {
    const list = document.getElementById('stock-movements-list');
    if (!list) return;

    const searchTerm = (state.filters['stock-movements'] || '').toLowerCase();
    const typeFilter = state.filters.stockMovType || 'All';
    const productFilter = state.filters.stockMovProduct || 'All';
    const period = state.filters.stockMovPeriod || 'All';
    const startDate = state.filters.stockMovStartDate || '';
    const endDate = state.filters.stockMovEndDate || '';

    const rows = Array.isArray(data) ? data : (Array.isArray(state.stockMovements) ? state.stockMovements : []);
    let filtered = rows.filter(m => {
        if (!m) return false;
        if (searchTerm) {
            const has = (v) => String(v || '').toLowerCase().includes(searchTerm);
            if (!has(m.productName) && !has(m.referenceId) && !has(m.notes)) return false;
        }
        if (typeFilter !== 'All' && m.type !== typeFilter) return false;
        if (productFilter !== 'All' && m.productId !== productFilter) return false;
        if (period !== 'All' || (startDate && endDate)) {
            const mDate = normalizeDate(m.date);
            if (!mDate) return false;
            const { start, end } = getDateRangeForPeriod(period, startDate, endDate);
            if (mDate < start || mDate > end) return false;
        }
        return true;
    });

    // Sort by date descending
    filtered.sort((a, b) => new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date));

    // Update stats
    const totalMovements = filtered.length;
    const stockIn = filtered.filter(m => m.quantity > 0).length;
    const stockOut = filtered.filter(m => m.quantity < 0).length;
    const adjustments = filtered.filter(m => m.type?.includes('ADJUSTMENT') || m.type?.includes('CORRECTION')).length;
    setTextById('stock-movements-stats', ''); // Clear first
    const statsContainer = document.getElementById('stock-movements-stats');
    if (statsContainer) {
        statsContainer.innerHTML = `
            <div class="stat-card"><h3>Total Movements</h3><p class="stat-value">${totalMovements}</p></div>
            <div class="stat-card"><h3>Stock In</h3><p class="stat-value text-success">${stockIn}</p></div>
            <div class="stat-card"><h3>Stock Out</h3><p class="stat-value text-danger">${stockOut}</p></div>
            <div class="stat-card"><h3>Adjustments</h3><p class="stat-value text-warning">${adjustments}</p></div>
        `;
    }

    // Populate product filter
    const productSelect = document.getElementById('stock-mov-product-filter');
    if (productSelect) {
        const products = [...new Set(filtered.map(m => m.productId).filter(Boolean))];
        const currentValue = productSelect.value;
        productSelect.innerHTML = '<option value="All">All Products</option>' + 
            products.map(id => {
                const prod = state.inventory.find(p => p.id === id);
                return `<option value="${id}" ${id === currentValue ? 'selected' : ''}>${prod?.name || id}</option>`;
            }).join('');
    }

    list.innerHTML = filtered.map(m => `
        <tr class="${m.quantity < 0 ? 'stock-out-row' : ''}">
            <td data-label="Date">${formatDate(m.date)}</td>
            <td data-label="Type"><span class="status-badge status-${(m.type || '').toLowerCase().replace('_', '-')}">${m.type || '-'}</span></td>
            <td data-label="Product">${m.productName || m.productId || '-'}</td>
            <td data-label="Qty" style="color: ${m.quantity < 0 ? 'var(--danger)' : 'var(--success)'}; font-weight: 600;">${m.quantity > 0 ? '+' : ''}${m.quantity}</td>
            <td data-label="Unit">${m.unit || '-'}</td>
            <td data-label="Reference">${m.referenceId || '-'}${m.referenceType ? ' (' + m.referenceType + ')' : ''}</td>
            <td data-label="Notes">${m.notes || '-'}</td>
        </tr>
    `).join('');

    if (window.ModernDropdown && window.ModernDropdown.init) {
        window.ModernDropdown.init(list);
    }
}

// Update Stock Movement Product Filter
function updateStockMovementProductFilter() {
    const select = document.getElementById('stock-mov-product-filter');
    if (!select) return;
    const products = state.inventory || [];
    const currentValue = select.value;
    select.innerHTML = '<option value="All">All Products</option>' + 
        products.map(p => `<option value="${p.id}" ${p.id === currentValue ? 'selected' : ''}>${p.name} (${p.sku})</option>`).join('');
}

// Open Stock Adjustment Modal
window.openStockAdjustmentModal = () => {
    const productOptions = getProductSelectOptions();
    const typeOptions = [
        { value: 'ADJUSTMENT_INCREASE', label: 'Adjustment Increase (+)' },
        { value: 'ADJUSTMENT_DECREASE', label: 'Adjustment Decrease (-)' }
    ].map(t => `<option value="${t.value}">${t.label}</option>`).join('');
    
    const content = `
        <form id="stock-adjustment-form" novalidate onsubmit="return false;">
            <div class="form-row">
                <div class="form-group">
                    <label>Adjustment Type</label>
                    <select id="stock-adj-type" required>
                        ${typeOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label>Product</label>
                    <select id="stock-adj-product" onchange="updateStockAdjProductDetails()" required>
                        <option value="">Select Product</option>
                        ${productOptions}
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Current Stock</label>
                    <input type="text" id="stock-adj-current" readonly style="background: var(--surface-hover);">
                </div>
                <div class="form-group">
                    <label>Unit</label>
                    <input type="text" id="stock-adj-unit" readonly style="background: var(--surface-hover);">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Adjustment Quantity</label>
                    <input type="number" id="stock-adj-qty" step="0.01" required placeholder="Enter positive quantity">
                </div>
                <div class="form-group">
                    <label>Date</label>
                    <input type="date" id="stock-adj-date" value="${new Date().toISOString().split('T')[0]}" required>
                </div>
            </div>
            <div class="form-group">
                <label>Reason / Notes</label>
                <textarea id="stock-adj-notes" rows="3" placeholder="Reason for adjustment..."></textarea>
            </div>
            <div class="modal-form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="button" class="btn-primary" onclick="saveStockAdjustment()">Save Adjustment</button>
            </div>
        </form>
    `;
    openModal('Stock Adjustment', content);
};

window.updateStockAdjProductDetails = () => {
    const productId = document.getElementById('stock-adj-product')?.value;
    const product = state.inventory.find(p => p.id === productId);
    if (product) {
        document.getElementById('stock-adj-current').value = parseAmount(product.stock);
        document.getElementById('stock-adj-unit').value = product.unit || '';
    } else {
        document.getElementById('stock-adj-current').value = '';
        document.getElementById('stock-adj-unit').value = '';
    }
};

window.saveStockAdjustment = async () => {
    const type = document.getElementById('stock-adj-type')?.value;
    const productId = document.getElementById('stock-adj-product')?.value;
    const qty = parseFloat(document.getElementById('stock-adj-qty')?.value) || 0;
    const date = document.getElementById('stock-adj-date')?.value;
    const notes = document.getElementById('stock-adj-notes')?.value;
    
    if (!type || !productId || qty <= 0 || !date) {
        showToast('Please fill all required fields', 'error');
        return;
    }
    
    const product = state.inventory.find(p => p.id === productId);
    if (!product) {
        showToast('Product not found', 'error');
        return;
    }
    
    const adjustedQty = type === 'ADJUSTMENT_INCREASE' ? qty : -qty;
    const newStock = Math.max(0, (parseFloat(product.stock) || 0) + adjustedQty);
    
    try {
        // Record stock movement
        await recordStockMovement({
            productId,
            productName: product.name,
            type,
            quantity: adjustedQty,
            unit: product.unit,
            referenceId: `ADJ-${Date.now()}`,
            referenceType: 'adjustment',
            notes
        });
        
        // Update product stock
        product.stock = newStock;
        product.updatedAt = new Date().toISOString();
        await db.inventory.put(product);
        const idx = state.inventory.findIndex(p => p.id === productId);
        if (idx >= 0) state.inventory[idx] = product;
        
        await saveAppState();
        renderInventory();
        renderStockMovements();
        closeModal();
        showToast('Stock adjustment saved successfully!');
    } catch (e) {
        console.error('Failed to save stock adjustment:', e);
        showToast('Failed to save adjustment: ' + e.message, 'error');
    }
};

// Export Stock Movements to Excel
window.exportStockMovementsToExcel = () => {
    try {
        if (!window.XLSX) { showToast('Excel library not loaded', 'error'); return; }
        const data = state.stockMovements || [];
        if (data.length === 0) { showToast('No stock movements to export', 'warning'); return; }
        
        const rows = data.map(m => ({
            'Date': m.date || '',
            'Type': m.type || '',
            'Product': m.productName || m.productId || '',
            'Quantity': m.quantity || 0,
            'Unit': m.unit || '',
            'Reference': m.referenceId || '',
            'Reference Type': m.referenceType || '',
            'Notes': m.notes || '',
            'Created At': m.createdAt || ''
        }));
        
        const ws = XLSX.utils.json_to_sheet(rows);
        ws['!cols'] = [
            { wch: 12 }, { wch: 25 }, { wch: 30 }, { wch: 10 }, { wch: 10 }, 
            { wch: 20 }, { wch: 15 }, { wch: 40 }, { wch: 20 }
        ];
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Stock Movements');
        XLSX.writeFile(wb, `Stock_Movements_${new Date().toISOString().split('T')[0]}.xlsx`);
        showToast('Stock movements exported to Excel successfully');
    } catch (err) {
        console.error('Export error:', err);
        showToast('Failed to export stock movements', 'error');
    }
}

function renderPurchases(data) {
    const list = document.getElementById('purchases-list');
    if (!list) return;
    const searchTerm = (state.filters.purchases || '').toLowerCase();

    const rows = Array.isArray(data) ? data : (Array.isArray(state.purchases) ? state.purchases : []);
    const filteredPurchases = rows.filter(pur => {
        if (!pur) return false;
        if (!searchTerm) return true;
        const has = (v) => String(v || '').toLowerCase().includes(searchTerm);
        return has(pur.id) || has(pur.supplier) || has(pur.status);
    });

    list.innerHTML = filteredPurchases.map(pur => {
        const total = parseAmount(pur.total);
        const paid = parseAmount(pur.paidAmount);
        const pending = pur.pendingAmount !== undefined && pur.pendingAmount !== null && pur.pendingAmount !== ''
            ? parseAmount(pur.pendingAmount)
            : total - paid;
        const status = pur.status || 'Pending';
        return `
        <tr>
            <td data-label="Order #">${pur.id || '-'}</td>
            <td data-label="Date">${pur.date || '-'}</td>
            <td data-label="Supplier">${pur.supplier || '-'}</td>
            <td data-label="Total">₹ ${total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td data-label="Paid">₹ ${paid.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td data-label="Pending">₹ ${pending.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td data-label="Status">
                <span class="status-pill status-${status.toLowerCase()}">${status}</span>
            </td>
            <td data-label="Actions" class="row-actions">
                <button class="action-btn" onclick="openInvoiceViewer('purchase','${pur.id}')" title="View Bill${pur.attachment ? ' & Attachment' : ''}"><i class="fas fa-eye"></i></button>
                ${pur.attachment ? `<button class="action-btn" onclick="viewPurchaseAttachment('${pur.id}')" title="View Document"><i class="fas fa-paperclip"></i></button>` : ''}
                <button class="action-btn" onclick="viewPurchase('${pur.id}')" title="View/Print PDF Bill"><i class="fas fa-file-pdf"></i></button>
                <button class="action-btn" onclick="exportPurchaseToWord('${pur.id}')" title="Export to Word (.docx)" style="color: #2563eb;"><i class="fas fa-file-word"></i></button>
                <button class="action-btn" onclick="exportPurchaseToExcelInvoice('${pur.id}')" title="Export to Excel (.xlsx)" style="color: #16a34a;"><i class="fas fa-file-excel"></i></button>
                <button class="action-btn" onclick="sharePurchaseInvoice('${pur.id}', this)" title="Share Bill & Attachments" style="color: #0284c7;"><i class="fas fa-share-alt"></i></button>
                <button class="action-btn" onclick="openEditPurchaseModal('${pur.id}')" title="Edit Purchase"><i class="fas fa-edit"></i></button>
                <button class="action-btn delete-btn" onclick="deletePurchase('${pur.id}')" title="Delete Purchase"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `;
    }).join('');
    if (window.ModernDropdown && window.ModernDropdown.init) {
        window.ModernDropdown.init(list);
    }
}

window.viewPurchaseAttachment = (id) => {
    const pur = state.purchases.find(p => p.id === id);
    if (!pur || !pur.attachment) {
        showToast('No document attached', 'error');
        return;
    }

    try {
        const base64Data = pur.attachment.split(',')[1] || pur.attachment;
        const mimeType = pur.attachment.substring(5, pur.attachment.indexOf(';'));
        
        const bin = atob(base64Data);
        const len = bin.length;
        const arr = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            arr[i] = bin.charCodeAt(i);
        }
        const blob = new Blob([arr], { type: mimeType || 'application/pdf' });
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
    } catch (e) {
        console.error('Error opening attachment:', e);
        showToast('Failed to open document', 'error');
    }
};

// ─────────────────────────────────────────────────────────────────
// Attachment UI helpers (file select preview / clear)
// ─────────────────────────────────────────────────────────────────
window.handleAttachmentFileSelect = (prefix) => {
    const input   = document.getElementById(`${prefix}-attachment`);
    const clearBtn = document.getElementById(`${prefix}-clear-file-btn`);
    const preview  = document.getElementById(`${prefix}-new-attachment-preview`);
    if (!input || !input.files || input.files.length === 0) return;
    const file = input.files[0];
    if (clearBtn) clearBtn.style.display = 'inline-flex';
    if (preview) {
        preview.style.display = 'block';
        preview.innerHTML = `<small style="color:var(--text-muted);"><i class="fas fa-file"></i> ${file.name} (${(file.size / 1024).toFixed(1)} KB)</small>`;
    }
};

window.clearNewAttachment = (prefix) => {
    const input    = document.getElementById(`${prefix}-attachment`);
    const clearBtn = document.getElementById(`${prefix}-clear-file-btn`);
    const preview  = document.getElementById(`${prefix}-new-attachment-preview`);
    if (input)    { input.value = ''; }
    if (clearBtn) { clearBtn.style.display = 'none'; }
    if (preview)  { preview.style.display = 'none'; preview.innerHTML = ''; }
};

// Convert file to base64 for storage
function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// ─────────────────────────────────────────────────────────────────
// Delete existing attachment – Sales
// ─────────────────────────────────────────────────────────────────
window.deleteExistingSaleAttachment = async (id) => {
    if (!confirm('Are you sure you want to delete this attachment? This cannot be undone.')) return;
    try {
        const idx = state.sales.findIndex(s => s.id === id);
        if (idx === -1) { showToast('Sale not found', 'error'); return; }
        const latestDoc = await db.sales.get(id);
        await db.sales.put({ ...latestDoc, attachment: null });
        state.sales[idx] = { ...state.sales[idx], attachment: null };
        await saveAppState();
        const container = document.getElementById('sale-existing-attachment-container');
        if (container) {
            container.innerHTML = '<small style="color:var(--text-muted);display:block;margin-bottom:6px;">No attachment</small>';
        }
        showToast('Attachment deleted successfully');
    } catch (err) {
        console.error('Error deleting sale attachment:', err);
        showToast('Failed to delete attachment: ' + err.message, 'error');
    }
};

// ─────────────────────────────────────────────────────────────────
// Delete existing attachment – Purchase
// ─────────────────────────────────────────────────────────────────
window.deleteExistingPurchaseAttachment = async (id) => {
    if (!confirm('Are you sure you want to delete this attachment? This cannot be undone.')) return;
    try {
        const idx = state.purchases.findIndex(p => p.id === id);
        if (idx === -1) { showToast('Purchase not found', 'error'); return; }
        const latestDoc = await db.purchases.get(id);
        await db.purchases.put({ ...latestDoc, attachment: null });
        state.purchases[idx] = { ...state.purchases[idx], attachment: null };
        await saveAppState();
        const container = document.getElementById('pur-existing-attachment-container');
        if (container) {
            container.innerHTML = '<small style="color:var(--text-muted);display:block;margin-bottom:6px;">No attachment</small>';
        }
        showToast('Attachment deleted successfully');
    } catch (err) {
        console.error('Error deleting purchase attachment:', err);
        showToast('Failed to delete attachment: ' + err.message, 'error');
    }
};

// ─────────────────────────────────────────────────────────────────
// Share Invoice helpers
// ─────────────────────────────────────────────────────────────────
window.shareSaleInvoice = async (id, btn) => {
    await _shareInvoiceRecord(id, 'Sales', btn);
};

window.sharePurchaseInvoice = async (id, btn) => {
    await _shareInvoiceRecord(id, 'Purchases', btn);
};

async function _shareInvoiceRecord(id, type, btn) {
    const isPur  = type === 'Purchases';
    const record = isPur
        ? state.purchases.find(p => p.id === id)
        : state.sales.find(s => s.id === id);
    if (!record) { showToast('Record not found', 'error'); return; }

    const originalHtml = btn ? btn.innerHTML : '';
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>'; }

    try {
        showToast('Preparing invoice for sharing…', 'info');

        const partyObj = isPur
            ? (record.supplierObj || state.suppliers.find(s => s.name === record.supplier) || { name: record.supplier || 'Supplier', address: 'N/A', state: state.company?.state || 'N/A' })
            : (record.customerObj || state.customers.find(c => c.name === record.customer) || { name: record.customer || 'Customer', address: 'N/A', state: state.company?.state || 'N/A' });

        // Generate PDF blob via existing function (14th arg = returnBlob flag)
        const pdfBlob = await generateInvoicePDF(
            record.id,
            record.date,
            partyObj,
            record.items || [],
            record.subtotal,
            record.tax,
            record.total,
            record.gstType  || 'Local',
            record.billType || 'GST Bill',
            type,
            record.paymentMode || '',
            record.shipTo  || '',
            record.terms   || '',
            record.invoiceHeading || (isPur ? 'Purchase Bill' : 'TAX INVOICE'),
            true,
            isPur ? 'purchase_invoice' : 'sales_invoice'

        );

        const pdfFilename = `${isPur ? 'Purchase_Bill' : 'Invoice'}_${id}.pdf`;
        const files = [];
        if (pdfBlob) {
            files.push(new File([pdfBlob], pdfFilename, { type: 'application/pdf' }));
        }

        // Attach existing attachment if present
        if (record.attachment) {
            try {
                const mime   = record.attachment.substring(5, record.attachment.indexOf(';'));
                const base64 = record.attachment.split(',')[1];
                const binary = atob(base64);
                const arr    = new Uint8Array(binary.length);
                for (let i = 0; i < binary.length; i++) arr[i] = binary.charCodeAt(i);
                const ext = typeof getExtensionFromMime === 'function' ? getExtensionFromMime(mime) : 'bin';
                files.push(new File([arr.buffer], `Attachment_${id}.${ext}`, { type: mime }));
            } catch (e) { console.warn('Could not add attachment to share:', e); }
        }

        // Try native Web Share API (mobile-friendly)
        if (navigator.share && navigator.canShare && navigator.canShare({ files })) {
            await navigator.share({
                title: `${isPur ? 'Purchase Bill' : 'Invoice'} ${id}`,
                text: `Please find the attached ${isPur ? 'purchase bill' : 'invoice'} ${id}.`,
                files
            });
            showToast('Invoice shared successfully');
        } else {
            // Fallback: package everything into a ZIP and trigger download
            showToast('Direct sharing not supported on this browser — downloading as ZIP…', 'info');
            if (typeof JSZip === 'undefined') { showToast('ZIP library not available', 'error'); return; }
            const zip = new JSZip();
            files.forEach(f => zip.file(f.name, f));
            const zipBlob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } });
            const url = URL.createObjectURL(zipBlob);
            const a   = document.createElement('a');
            a.href     = url;
            a.download = `${isPur ? 'Purchase_Bill' : 'Invoice'}_${id}_Package.zip`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 15000);
            showToast('Invoice package downloaded as ZIP');
        }
    } catch (err) {
        if (err.name !== 'AbortError') {
            console.error('Share error:', err);
            showToast('Failed to share invoice: ' + err.message, 'error');
        }
    } finally {
        if (btn) { btn.disabled = false; btn.innerHTML = originalHtml; }
    }
}

// ─────────────────────────────────────────────────────────────────
function renderCustomers() {
    const list = document.getElementById('customers-list');
    if (!list) return;
    const searchTerm = (state.filters.customers || '').toLowerCase();
    updateModuleStats('customers', state.customers);

    const filtered = (Array.isArray(state.customers) ? state.customers : []).filter(c => {
        if (!c) return false;
        if (!searchTerm) return true;
        const has = (v) => String(v || '').toLowerCase().includes(searchTerm);
        return has(c.name) || has(c.phone) || has(c.gstin);
    });

    list.innerHTML = filtered.map(c => `
        <tr>
            <td data-label="Name">${c.name || '-'}</td>
            <td data-label="GSTIN" style="font-family: monospace; font-size: 0.9em;">${c.gstin || '-'}</td>
            <td data-label="Phone">${c.phone || '-'}</td>
            <td data-label="Email">${c.email || '-'}</td>
            <td data-label="Address">${c.address || '-'}</td>
            <td data-label="Actions" class="row-actions">
                <button class="action-btn" onclick="viewCustomerDetail('${c.id}')" title="View Details"><i class="fas fa-eye"></i></button>
                <button class="action-btn" onclick="openEditCustomerModal('${c.id}')"><i class="fas fa-edit"></i></button>
                <button class="action-btn delete-btn" onclick="deleteCustomer('${c.id}')"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function renderSuppliers() {
    const list = document.getElementById('suppliers-list');
    if (!list) return;
    const searchTerm = (state.filters.suppliers || '').toLowerCase();
    updateModuleStats('suppliers', state.suppliers);

    const filtered = (Array.isArray(state.suppliers) ? state.suppliers : []).filter(s => {
        if (!s) return false;
        if (!searchTerm) return true;
        const has = (v) => String(v || '').toLowerCase().includes(searchTerm);
        return has(s.name) || has(s.phone) || has(s.gstin);
    });

    list.innerHTML = filtered.map(s => `
        <tr>
            <td data-label="Name">${s.name || '-'}</td>
            <td data-label="GSTIN" style="font-family: monospace; font-size: 0.9em;">${s.gstin || '-'}</td>
            <td data-label="Phone">${s.phone || '-'}</td>
            <td data-label="Email">${s.email || '-'}</td>
            <td data-label="Address">${s.address || '-'}</td>
            <td data-label="Actions" class="row-actions">
                <button class="action-btn" onclick="viewSupplierDetail('${s.id}')" title="View Details"><i class="fas fa-eye"></i></button>
                <button class="action-btn" onclick="openEditSupplierModal('${s.id}')"><i class="fas fa-edit"></i></button>
                <button class="action-btn delete-btn" onclick="deleteSupplier('${s.id}')"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

// Customer balance summary derived from actual invoice totals and recorded
// Posted payment allocations (the same source recalcInvoiceFromPayments uses
// to maintain invoice balances). Per invoice: Received = sum of Posted
// 'Customer Receipt' allocations when allocation records exist, otherwise the
// invoice's recorded receivedAmount (direct/legacy receipts with no payment
// record) — never both, so nothing is double-counted. Outstanding per invoice
// is max(total - received, 0): Paid -> 0, Partially Paid -> remaining,
// Unpaid -> full total, Overdue -> remaining unpaid balance. Void/Cancelled
// invoices are excluded. Recomputed from current state on every view, so
// invoice/payment create, edit and reversal are reflected immediately.
function getCustomerBalanceSummary(customer, customerSales) {
    const payments = Array.isArray(state.payments) ? state.payments : [];
    const customerReceipts = payments.filter(p => p.type === 'Customer Receipt');
    const today = toLocalDateString(new Date());
    const round2 = n => Math.round((Number(n) || 0) * 100) / 100;

    const isApplicable = s => {
        const status = String(s.lifecycleStatus || s.status || '').toLowerCase();
        return status !== 'void' && status !== 'cancelled';
    };

    const invoices = (customerSales || []).filter(isApplicable).map(s => {
        const total = parseAmount(s.total);
        let received = parseAmount(s.receivedAmount);
        const invId = String(s.id || s._id || '');
        if (invId) {
            let allocPosted = 0;
            let hasAllocations = false;
            customerReceipts.forEach(p => {
                (p.allocations || []).forEach(a => {
                    if (String(a.invoiceId) === invId) {
                        hasAllocations = true;
                        if (p.status === 'Posted') allocPosted += parseAmount(a.amount);
                    }
                });
            });
            if (hasAllocations) received = allocPosted;
        }
        received = round2(received);
        const pending = round2(Math.max(total - received, 0));
        const isOverdue = pending > 0 && s.dueDate && s.dueDate < today;
        let derivedStatus;
        if (pending <= 0) derivedStatus = 'Paid';
        else if (isOverdue) derivedStatus = 'Overdue';
        else if (received > 0) derivedStatus = 'Partially Paid';
        else derivedStatus = 'Unpaid';
        return { invoice: s, total, received, pending, derivedStatus };
    });

    return {
        invoices,
        totalInvoiced: round2(invoices.reduce((sum, i) => sum + i.total, 0)),
        totalReceived: round2(invoices.reduce((sum, i) => sum + i.received, 0)),
        outstanding: round2(invoices.reduce((sum, i) => sum + i.pending, 0))
    };
}

// View Customer Detail with tabs
window.viewCustomerDetail = (id) => {
    const customer = state.customers.find(c => c.id == id);
    if (!customer) {
        showToast('Customer not found', 'error');
        return;
    }

    // Get related data
    const customerSales = state.sales.filter(s => s.customerId == id || s.customerObj?.id == id || s.customer === customer.name);
    const customerPayments = state.payments ? state.payments.filter(p => p.type === 'Customer Receipt' && p.status === 'Posted' && (p.partyId == id || p.partyName === customer.name)) : [];
    const customerQuotations = state.quotations ? state.quotations.filter(q => q.customerId == id || q.customer === customer.name) : [];
    const customerTasks = state.tasks ? state.tasks.filter(t => t.linkedCustomerId == id) : [];
    const customerLeads = state.leads ? state.leads.filter(l => l.linkedCustomerId == id) : [];

    // Calculate totals from actual invoice balances and Posted payment allocations
    const balanceSummary = getCustomerBalanceSummary(customer, customerSales);
    const totalInvoiced = balanceSummary.totalInvoiced;
    const totalReceived = balanceSummary.totalReceived;
    const outstanding = balanceSummary.outstanding;
    const lastActivity = customerSales.length > 0 ? customerSales[0].date : (customerTasks.length > 0 ? customerTasks[0].createdAt : 'N/A');

    const content = `
        <div class="customer-detail-modal">
            <div class="customer-detail-header">
                <h3>${customer.name}</h3>
                <span class="customer-type">${customer.type || 'Business'}</span>
            </div>
            
            <div class="customer-stats-grid">
                <div class="stat-item">
                    <label>Total Invoiced</label>
                    <value>${formatCurrency(totalInvoiced)}</value>
                </div>
                <div class="stat-item">
                    <label>Total Received</label>
                    <value>${formatCurrency(totalReceived)}</value>
                </div>
                <div class="stat-item ${outstanding > 0 ? 'text-danger' : 'text-success'}">
                    <label>Outstanding</label>
                    <value>${formatCurrency(outstanding)}</value>
                </div>
                <div class="stat-item">
                    <label>Invoices</label>
                    <value>${customerSales.length}</value>
                </div>
                <div class="stat-item">
                    <label>Quotations</label>
                    <value>${customerQuotations.length}</value>
                </div>
                <div class="stat-item">
                    <label>Last Activity</label>
                    <value>${lastActivity}</value>
                </div>
            </div>

            <div class="customer-tabs">
                <div class="tab-buttons">
                    <button class="tab-btn active" data-tab="overview" onclick="switchCustomerTab('overview')">Overview</button>
                    <button class="tab-btn" data-tab="invoices" onclick="switchCustomerTab('invoices')">Sales Invoices (${customerSales.length})</button>
                    <button class="tab-btn" data-tab="payments" onclick="switchCustomerTab('payments')">Payments (${customerPayments.length})</button>
                    <button class="tab-btn" data-tab="quotations" onclick="switchCustomerTab('quotations')">Quotations (${customerQuotations.length})</button>
                    <button class="tab-btn" data-tab="tasks" onclick="switchCustomerTab('tasks')">Tasks (${customerTasks.length})</button>
                    <button class="tab-btn" data-tab="leads" onclick="switchCustomerTab('leads')">Leads (${customerLeads.length})</button>
                </div>

                <div class="tab-content">
                    <div class="tab-panel active" id="tab-overview">
                        <div class="detail-section">
                            <h4>Contact Information</h4>
                            <div class="detail-grid">
                                <div><label>Phone</label><span>${customer.phone || '-'}</span></div>
                                <div><label>Email</label><span>${customer.email || '-'}</span></div>
                                <div><label>GSTIN</label><span>${customer.gstin || '-'}</span></div>
                                <div><label>State</label><span>${customer.state || '-'}</span></div>
                                <div class="full-width"><label>Address</label><span>${customer.address || '-'}</span></div>
                            </div>
                        </div>
                        <div class="detail-section">
                            <h4>Additional Details</h4>
                            <div class="detail-grid">
                                <div><label>Customer Type</label><span>${customer.type || 'Business'}</span></div>
                                <div><label>Category</label><span>${customer.category || '-'}</span></div>
                                <div><label>Tags</label><span>${customer.tags || '-'}</span></div>
                                <div><label>PAN</label><span>${customer.pan || '-'}</span></div>
                                <div><label>Website</label><span>${customer.website || '-'}</span></div>
                                <div class="full-width"><label>Notes</label><span>${customer.notes || '-'}</span></div>
                            </div>
                        </div>
                    </div>

                    <div class="tab-panel" id="tab-invoices">
                        <div class="table-responsive">
                            <table class="detail-table">
                                <thead>
                                    <tr>
                                        <th>Invoice #</th>
                                        <th>Date</th>
                                        <th>Due Date</th>
                                        <th>Amount</th>
                                        <th>Received</th>
                                        <th>Outstanding</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${balanceSummary.invoices.map(({ invoice: s, total, received, pending, derivedStatus }) => `
                                        <tr>
                                            <td>${s.id}</td>
                                            <td>${s.date}</td>
                                            <td>${s.dueDate || '-'}</td>
                                            <td>₹ ${parseAmount(total).toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
                                            <td>₹ ${parseAmount(received).toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
                                            <td>₹ ${parseAmount(pending).toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
                                            <td><span class="status-badge status-${derivedStatus.toLowerCase().replace(/ /g, '-')}">${derivedStatus}</span></td>
                                            <td>
                                                <button class="action-btn" onclick="viewSale('${s.id}')"><i class="fas fa-eye"></i></button>
                                            </td>
                                        </tr>
                                    `).join('') || '<tr><td colspan="8" style="text-align:center;">No invoices</td></tr>'}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="tab-panel" id="tab-payments">
                        <div class="table-responsive">
                            <table class="detail-table">
                                <thead>
                                    <tr>
                                        <th>Receipt #</th>
                                        <th>Date</th>
                                        <th>Amount</th>
                                        <th>Method</th>
                                        <th>Reference</th>
                                        <th>Allocated</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${customerPayments.map(p => `
                                        <tr>
                                            <td>${p.id}</td>
                                            <td>${p.date}</td>
                                            <td>₹ ${parseAmount(p.amount).toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
                                            <td>${p.method || '-'}</td>
                                            <td>${p.reference || '-'}</td>
                                            <td>${(p.allocations || []).map(a => `₹${a.amount} to ${a.invoiceId}`).join(', ') || 'Unallocated'}</td>
                                        </tr>
                                    `).join('') || '<tr><td colspan="6" style="text-align:center;">No payments</td></tr>'}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="tab-panel" id="tab-quotations">
                        <div class="table-responsive">
                            <table class="detail-table">
                                <thead>
                                    <tr>
                                        <th>Quotation #</th>
                                        <th>Date</th>
                                        <th>Valid Until</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${customerQuotations.map(q => `
                                        <tr>
                                            <td>${q.id}</td>
                                            <td>${q.date}</td>
                                            <td>${q.validUntil || '-'}</td>
                                            <td>₹ ${parseAmount(q.grandTotal).toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
                                            <td><span class="status-badge status-${(q.status || 'draft').toLowerCase()}">${q.status || 'Draft'}</span></td>
                                            <td>
                                                <button class="action-btn" onclick="viewQuotation('${q.id}')"><i class="fas fa-eye"></i></button>
                                            </td>
                                        </tr>
                                    `).join('') || '<tr><td colspan="6" style="text-align:center;">No quotations</td></tr>'}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="tab-panel" id="tab-tasks">
                        <div class="table-responsive">
                            <table class="detail-table">
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Type</th>
                                        <th>Due Date</th>
                                        <th>Priority</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${customerTasks.map(t => `
                                        <tr>
                                            <td>${t.title}</td>
                                            <td>${t.type || '-'}</td>
                                            <td>${t.dueDate || '-'}</td>
                                            <td><span class="priority-badge priority-${(t.priority || 'normal').toLowerCase()}">${t.priority || 'Normal'}</span></td>
                                            <td><span class="status-badge status-${(t.status || 'pending').toLowerCase()}">${t.status || 'Pending'}</span></td>
                                            <td>
                                                <button class="action-btn" onclick="viewTask('${t.id}')"><i class="fas fa-eye"></i></button>
                                            </td>
                                        </tr>
                                    `).join('') || '<tr><td colspan="6" style="text-align:center;">No tasks</td></tr>'}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="tab-panel" id="tab-leads">
                        <div class="table-responsive">
                            <table class="detail-table">
                                <thead>
                                    <tr>
                                        <th>Lead Name</th>
                                        <th>Company</th>
                                        <th>Stage</th>
                                        <th>Value</th>
                                        <th>Expected Close</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${customerLeads.map(l => `
                                        <tr>
                                            <td>${l.name}</td>
                                            <td>${l.company || '-'}</td>
                                            <td>${l.stage || 'New'}</td>
                                            <td>₹ ${parseAmount(l.estimatedValue).toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
                                            <td>${l.expectedCloseDate || '-'}</td>
                                            <td>
                                                <button class="action-btn" onclick="viewLead('${l.id}')"><i class="fas fa-eye"></i></button>
                                            </td>
                                        </tr>
                                    `).join('') || '<tr><td colspan="6" style="text-align:center;">No leads</td></tr>'}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <div class="modal-form-actions">
                <button type="button" class="btn-primary" onclick="openEditCustomerModal('${id}')"><i class="fas fa-edit"></i> Edit Customer</button>
                <button type="button" class="btn-secondary" onclick="closeModal()">Close</button>
            </div>
        </div>
    `;
    openModal(`Customer: ${customer.name}`, content);
};

// View Supplier Detail with tabs
window.viewSupplierDetail = (id) => {
    const supplier = state.suppliers.find(s => s.id == id);
    if (!supplier) {
        showToast('Supplier not found', 'error');
        return;
    }

    // Get related data
    const supplierPurchases = state.purchases.filter(p => p.supplierId == id || p.supplier === supplier.name);
    const supplierPayments = state.payments ? state.payments.filter(p => p.partyId == id && p.type === 'supplier_payment') : [];
    const supplierTasks = state.tasks ? state.tasks.filter(t => t.linkedSupplierId == id) : [];

    // Calculate totals
    const totalBilled = supplierPurchases.reduce((sum, p) => sum + parseAmount(p.total), 0);
    const totalPaid = supplierPayments.reduce((sum, p) => sum + parseAmount(p.amount), 0);
    const outstanding = totalBilled - totalPaid;
    const lastActivity = supplierPurchases.length > 0 ? supplierPurchases[0].date : (supplierTasks.length > 0 ? supplierTasks[0].createdAt : 'N/A');

    const content = `
        <div class="supplier-detail-modal">
            <div class="customer-detail-header">
                <h3>${supplier.name}</h3>
                <span class="customer-type">Supplier</span>
            </div>
            
            <div class="customer-stats-grid">
                <div class="stat-item">
                    <label>Total Purchases</label>
                    <value>${formatCurrency(totalBilled)}</value>
                </div>
                <div class="stat-item">
                    <label>Total Paid</label>
                    <value>${formatCurrency(totalPaid)}</value>
                </div>
                <div class="stat-item ${outstanding > 0 ? 'text-danger' : 'text-success'}">
                    <label>Outstanding Payable</label>
                    <value>${formatCurrency(outstanding)}</value>
                </div>
                <div class="stat-item">
                    <label>Purchase Orders</label>
                    <value>${supplierPurchases.length}</value>
                </div>
                <div class="stat-item">
                    <label>Payments Made</label>
                    <value>${supplierPayments.length}</value>
                </div>
                <div class="stat-item">
                    <label>Last Activity</label>
                    <value>${lastActivity}</value>
                </div>
            </div>

            <div class="customer-tabs">
                <div class="tab-buttons">
                    <button class="tab-btn active" data-tab="overview" onclick="switchCustomerTab('overview')">Overview</button>
                    <button class="tab-btn" data-tab="purchases" onclick="switchCustomerTab('purchases')">Purchase Orders (${supplierPurchases.length})</button>
                    <button class="tab-btn" data-tab="payments" onclick="switchCustomerTab('payments')">Payments (${supplierPayments.length})</button>
                    <button class="tab-btn" data-tab="tasks" onclick="switchCustomerTab('tasks')">Tasks (${supplierTasks.length})</button>
                </div>

                <div class="tab-content">
                    <div class="tab-panel active" id="tab-overview">
                        <div class="detail-section">
                            <h4>Contact Information</h4>
                            <div class="detail-grid">
                                <div><label>Phone</label><span>${supplier.phone || '-'}</span></div>
                                <div><label>Email</label><span>${supplier.email || '-'}</span></div>
                                <div><label>GSTIN</label><span>${supplier.gstin || '-'}</span></div>
                                <div><label>State</label><span>${supplier.state || '-'}</span></div>
                                <div class="full-width"><label>Address</label><span>${supplier.address || '-'}</span></div>
                            </div>
                        </div>
                        <div class="detail-section">
                            <h4>Additional Details</h4>
                            <div class="detail-grid">
                                <div><label>Category</label><span>${supplier.category || '-'}</span></div>
                                <div><label>Tags</label><span>${supplier.tags || '-'}</span></div>
                                <div><label>PAN</label><span>${supplier.pan || '-'}</span></div>
                                <div><label>Bank Details</label><span>${supplier.bankDetails || '-'}</span></div>
                                <div class="full-width"><label>Notes</label><span>${supplier.notes || '-'}</span></div>
                            </div>
                        </div>
                    </div>

                    <div class="tab-panel" id="tab-purchases">
                        <div class="table-responsive">
                            <table class="detail-table">
                                <thead>
                                    <tr>
                                        <th>Order #</th>
                                        <th>Date</th>
                                        <th>Due Date</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${supplierPurchases.map(p => `
                                        <tr>
                                            <td>${p.id}</td>
                                            <td>${p.date}</td>
                                            <td>${p.dueDate || '-'}</td>
                                            <td>₹ ${parseAmount(p.total).toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
                                            <td><span class="status-badge status-${(p.status || 'draft').toLowerCase()}">${p.status || 'Draft'}</span></td>
                                            <td>
                                                <button class="action-btn" onclick="viewPurchase('${p.id}')"><i class="fas fa-eye"></i></button>
                                            </td>
                                        </tr>
                                    `).join('') || '<tr><td colspan="6" style="text-align:center;">No purchase orders</td></tr>'}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="tab-panel" id="tab-payments">
                        <div class="table-responsive">
                            <table class="detail-table">
                                <thead>
                                    <tr>
                                        <th>Payment #</th>
                                        <th>Date</th>
                                        <th>Amount</th>
                                        <th>Method</th>
                                        <th>Reference</th>
                                        <th>Allocated</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${supplierPayments.map(p => `
                                        <tr>
                                            <td>${p.id}</td>
                                            <td>${p.date}</td>
                                            <td>₹ ${parseAmount(p.amount).toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
                                            <td>${p.method || '-'}</td>
                                            <td>${p.reference || '-'}</td>
                                            <td>${(p.allocations || []).map(a => `₹${a.amount} to ${a.invoiceId}`).join(', ') || 'Unallocated'}</td>
                                        </tr>
                                    `).join('') || '<tr><td colspan="6" style="text-align:center;">No payments</td></tr>'}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="tab-panel" id="tab-tasks">
                        <div class="table-responsive">
                            <table class="detail-table">
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Type</th>
                                        <th>Due Date</th>
                                        <th>Priority</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${supplierTasks.map(t => `
                                        <tr>
                                            <td>${t.title}</td>
                                            <td>${t.type || '-'}</td>
                                            <td>${t.dueDate || '-'}</td>
                                            <td><span class="priority-badge priority-${(t.priority || 'normal').toLowerCase()}">${t.priority || 'Normal'}</span></td>
                                            <td><span class="status-badge status-${(t.status || 'pending').toLowerCase()}">${t.status || 'Pending'}</span></td>
                                            <td>
                                                <button class="action-btn" onclick="viewTask('${t.id}')"><i class="fas fa-eye"></i></button>
                                            </td>
                                        </tr>
                                    `).join('') || '<tr><td colspan="6" style="text-align:center;">No tasks</td></tr>'}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <div class="modal-form-actions">
                <button type="button" class="btn-primary" onclick="openEditSupplierModal('${id}')"><i class="fas fa-edit"></i> Edit Supplier</button>
                <button type="button" class="btn-secondary" onclick="closeModal()">Close</button>
            </div>
        </div>
    `;
    openModal(`Supplier: ${supplier.name}`, content);
};

// Tab switching function
window.switchCustomerTab = (tabName) => {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.classList.toggle('active', panel.id === `tab-${tabName}`);
    });
};

// View Quotation Details
window.viewQuotation = (id) => {
    const quotation = state.quotations?.find(q => q.id === id || q._id === id);
    if (!quotation) {
        showToast('Quotation not found', 'error');
        return;
    }

    const content = `
        <div class="quotation-detail-modal">
            <div class="detail-header">
                <h4>Quotation #${quotation.id || quotation.quotationNo || 'N/A'}</h4>
                <span class="status-badge status-${(quotation.status || 'draft').toLowerCase()}">${quotation.status || 'Draft'}</span>
            </div>
            
            <div class="detail-grid" style="margin-bottom: 1.5rem;">
                <div><label>Date</label><span>${quotation.date || '-'}</span></div>
                <div><label>Valid Until</label><span>${quotation.validUntil || '-'}</span></div>
                <div><label>Customer</label><span>${quotation.customer || quotation.customerName || '-'}</span></div>
                <div><label>Grand Total</label><span>₹ ${parseAmount(quotation.grandTotal).toLocaleString('en-IN', {minimumFractionDigits: 2})}</span></div>
            </div>

            <div class="detail-section">
                <h4>Line Items</h4>
                <div class="table-responsive">
                    <table class="detail-table">
                        <thead>
                            <tr>
                                <th>Product/Service</th>
                                <th>Description</th>
                                <th>Qty</th>
                                <th>Rate</th>
                                <th>Discount</th>
                                <th>Tax %</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${(quotation.items || []).map(item => `
                                <tr>
                                    <td>${item.name || item.productName || '-'}</td>
                                    <td>${item.description || '-'}</td>
                                    <td>${item.qty || 0}</td>
                                    <td>₹ ${parseAmount(item.rate).toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
                                    <td>${item.discount || 0}%</td>
                                    <td>${item.taxRate || 0}%</td>
                                    <td>₹ ${parseAmount(item.total).toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
                                </tr>
                            `).join('') || '<tr><td colspan="7" style="text-align:center;">No items</td></tr>'}
                        </tbody>
                    </table>
                </div>
            </div>

            ${quotation.notes ? `<div class="detail-section"><h4>Notes</h4><p>${quotation.notes}</p></div>` : ''}
            ${quotation.terms ? `<div class="detail-section"><h4>Terms & Conditions</h4><p>${quotation.terms}</p></div>` : ''}

            <div class="modal-form-actions">
                <button type="button" class="btn-primary" onclick="closeModal(); setTimeout(() => openQuotationPDF('${quotation.id || quotation._id}'), 100)"><i class="fas fa-file-pdf"></i> View PDF</button>
                <button type="button" class="btn-secondary" onclick="closeModal()">Close</button>
            </div>
        </div>
    `;
    openModal(`Quotation Details`, content);
};

// View Task Details
window.viewTask = (id) => {
    const task = state.tasks?.find(t => t.id === id || t._id === id);
    if (!task) {
        showToast('Task not found', 'error');
        return;
    }

    const content = `
        <div class="task-detail-modal">
            <div class="detail-header">
                <h4>${task.title}</h4>
                <span class="status-badge status-${(task.status || 'pending').toLowerCase()}">${task.status || 'Pending'}</span>
            </div>
            
            <div class="detail-grid" style="margin-bottom: 1.5rem;">
                <div><label>Type</label><span>${task.type || '-'}</span></div>
                <div><label>Priority</label><span><span class="priority-badge priority-${(task.priority || 'normal').toLowerCase()}">${task.priority || 'Normal'}</span></span></div>
                <div><label>Due Date</label><span>${task.dueDate || '-'}${task.dueTime ? ' ' + task.dueTime : ''}</span></div>
                <div><label>Reminder</label><span>${task.reminderDate || '-'}${task.reminderTime ? ' ' + task.reminderTime : ''}</span></div>
                <div><label>Assigned To</label><span>${task.assignedUserId || '-'}</span></div>
                <div><label>Created By</label><span>${task.createdBy || '-'}</span></div>
                <div class="full-width"><label>Linked Customer</label><span>${task.linkedCustomerId ? state.customers?.find(c => c.id == task.linkedCustomerId)?.name || task.linkedCustomerId : '-'}</span></div>
                <div class="full-width"><label>Linked Lead</label><span>${task.linkedLeadId ? state.leads?.find(l => l.id == task.linkedLeadId)?.name || task.linkedLeadId : '-'}</span></div>
                <div class="full-width"><label>Linked Invoice</label><span>${task.linkedInvoiceId || '-'}</span></div>
            </div>

            ${task.description ? `<div class="detail-section"><h4>Description</h4><p>${task.description}</p></div>` : ''}
            ${task.completionNote ? `<div class="detail-section"><h4>Completion Note</h4><p>${task.completionNote}</p></div>` : ''}
            ${task.completedAt ? `<div class="detail-section"><h4>Completed</h4><p>${task.completedAt} by ${task.completedBy || 'Unknown'}</p></div>` : ''}

            <div class="modal-form-actions">
                ${task.status !== 'Completed' ? `<button type="button" class="btn-primary" onclick="closeModal(); setTimeout(() => completeTask('${task.id || task._id}'), 100)"><i class="fas fa-check"></i> Mark Complete</button>` : ''}
                <button type="button" class="btn-secondary" onclick="closeModal()">Close</button>
            </div>
        </div>
    `;
    openModal(`Task Details`, content);
};

// View Lead Details
window.viewLead = (id) => {
    const lead = state.leads?.find(l => l.id === id || l._id === id);
    if (!lead) {
        showToast('Lead not found', 'error');
        return;
    }

    const content = `
        <div class="lead-detail-modal">
            <div class="detail-header">
                <h4>${lead.name}${lead.company ? ' - ' + lead.company : ''}</h4>
                <span class="status-badge status-${(lead.stage || 'new').toLowerCase().replace('/', '-').replace(' ', '-')}">${lead.stage || 'New'}</span>
            </div>
            
            <div class="detail-grid" style="margin-bottom: 1.5rem;">
                <div><label>Phone</label><span>${lead.phone || '-'}</span></div>
                <div><label>Email</label><span>${lead.email || '-'}</span></div>
                <div><label>GST Number</label><span>${escapeHtml(leadGstinOf(lead) || '-')}</span></div>
                <div><label>Source</label><span>${lead.source || '-'}</span></div>
                <div><label>Est. Value</label><span>₹ ${parseAmount(lead.estimatedValue).toLocaleString('en-IN', {minimumFractionDigits: 2})}</span></div>
                <div><label>Expected Close</label><span>${lead.expectedCloseDate || '-'}</span></div>
                <div><label>Next Follow-up</label><span>${lead.nextFollowUpDate || '-'}</span></div>
                <div><label>Assigned To</label><span>${lead.assignedUserId || '-'}</span></div>
                <div><label>Priority</label><span><span class="priority-badge priority-${(lead.priority || 'normal').toLowerCase()}">${lead.priority || 'Normal'}</span></span></div>
                <div class="full-width"><label>Address</label><span>${escapeHtml(leadAddressString(lead) || '-')}</span></div>
                ${lead.linkedCustomerId ? `<div class="full-width"><label>Converted to Customer</label><span>${escapeHtml(state.customers?.find(c => String(c.id) === String(lead.linkedCustomerId))?.name || lead.linkedCustomerId)}</span></div>` : ''}
                ${lead.linkedSupplierId ? `<div class="full-width"><label>Converted to Supplier</label><span>${escapeHtml(state.suppliers?.find(s => String(s.id) === String(lead.linkedSupplierId))?.name || lead.linkedSupplierId)}</span></div>` : ''}
            </div>

            ${lead.interestedProduct ? `<div class="detail-section"><h4>Interested In</h4><p>${lead.interestedProduct}</p></div>` : ''}
            ${lead.notes ? `<div class="detail-section"><h4>Notes</h4><p>${lead.notes}</p></div>` : ''}
            ${lead.lostReason ? `<div class="detail-section" style="border-left: 3px solid var(--danger);"><h4>Lost Reason</h4><p>${lead.lostReason}</p></div>` : ''}

            <div class="modal-form-actions">
                <button type="button" class="btn-primary" onclick="closeModal(); setTimeout(() => openEditLeadModal('${lead.id || lead._id}'), 100)"><i class="fas fa-edit"></i> Edit Lead</button>
                ${!lead.linkedCustomerId && lead.stage !== 'Won' && lead.stage !== 'Lost' ? `<button type="button" class="btn-success" onclick="closeModal(); setTimeout(() => convertLeadToCustomer('${lead.id || lead._id}'), 100)"><i class="fas fa-user-plus"></i> Add to Customer</button>` : ''}
                ${!lead.linkedSupplierId ? `<button type="button" class="btn-success" onclick="closeModal(); setTimeout(() => openAddSupplierFromLead('${lead.id || lead._id}'), 100)"><i class="fas fa-truck-field"></i> Add to Supplier</button>` : ''}
                <button type="button" class="btn-secondary" onclick="closeModal()">Close</button>
            </div>
        </div>
    `;
    openModal(`Lead Details`, content);
};

// Complete Task
window.completeTask = async (id) => {
    const task = state.tasks?.find(t => t.id === id || t._id === id);
    if (!task) {
        showToast('Task not found', 'error');
        return;
    }
    
    const completionNote = prompt('Enter completion note (optional):') || '';
    
    try {
        const updatedTask = {
            ...task,
            status: 'Completed',
            completedAt: new Date().toISOString(),
            completedBy: state.currentUser?.id || 'Unknown',
            completionNote,
            updatedAt: new Date().toISOString()
        };
        
        await db.tasks.put(updatedTask);
        const idx = state.tasks.findIndex(t => t.id === id || t._id === id);
        if (idx >= 0) state.tasks[idx] = updatedTask;
        
        await saveAppState();
        renderTasks();
        showToast('Task marked as completed');
    } catch (err) {
        console.error('Error completing task:', err);
        showToast('Failed to complete task', 'error');
    }
};

async function createTask(taskData) {
    const id = Date.now().toString();
    const now = new Date().toISOString();
    const task = {
        _id: id,
        id: id,
        title: taskData.title || 'Follow-up task',
        type: taskData.type || 'Follow-up',
        description: taskData.description || '',
        priority: taskData.priority || 'Normal',
        linkedCustomerId: taskData.linkedCustomerId || null,
        linkedLeadId: taskData.linkedLeadId || null,
        assignedUserId: taskData.assignedUserId || null,
        dueDate: taskData.dueDate || now.split('T')[0],
        dueTime: taskData.dueTime || '',
        reminderDate: taskData.reminderDate || taskData.dueDate || now.split('T')[0],
        reminderTime: taskData.reminderTime || '',
        status: taskData.status || 'Pending',
        createdBy: taskData.createdBy || state.currentUser?.id,
        createdAt: now,
        updatedAt: now
    };
    await db.tasks.put(task);
    state.tasks.unshift(task);
    return task;
}

// Link a lead to a created/existing customer or supplier record.
// Always writes against the freshest PouchDB revision (one 409 retry).
async function linkLeadRecord(leadId, patch) {
    const key = String(leadId);
    let lastErr;
    for (let attempt = 0; attempt < 2; attempt++) {
        let doc;
        try {
            doc = await db.leads.get(key);
        } catch (e) {
            doc = state.leads.find(l => String(l.id || l._id) === key);
            if (!doc) throw e;
            doc = { ...doc };
            delete doc._rev;
        }
        const updated = { ...doc, ...patch, updatedAt: new Date().toISOString() };
        try {
            const res = await db.leads.put(updated);
            updated._rev = res.rev;
            const idx = state.leads.findIndex(l => String(l.id || l._id) === key);
            if (idx >= 0) state.leads[idx] = updated;
            return updated;
        } catch (e) {
            lastErr = e;
            if (e.status !== 409) throw e;
        }
    }
    throw lastErr;
}

// Convert Lead to Customer — creates a real, persisted customer record
// in db.customers. Success is only reported after the put (and a
// read-back verification) has succeeded.
window.convertLeadToCustomer = async (id) => {
    const lead = state.leads?.find(l => l.id === id || l._id === id);
    if (!lead) {
        showToast('Lead not found', 'error');
        return;
    }
    const leadKey = String(lead.id || lead._id || id);

    // Duplicate guard: this lead already produced a customer.
    const byLead = (state.customers || []).find(c => String(c.convertedFromLeadId || '') === leadKey);
    if (lead.linkedCustomerId) {
        const linkedExists = (state.customers || []).some(c => String(c.id) === String(lead.linkedCustomerId));
        if (linkedExists || byLead) {
            showToast('Lead is already converted to a customer', 'warning');
            return;
        }
        // Stale link pointing at a deleted customer — fall through and recreate.
    }

    let customerId = byLead ? byLead.id : null;
    const alreadyLinkedExisting = !!byLead;
    try {
        if (!customerId) {
            // Match on non-empty contact details only.
            const phone = String(lead.phone || '').trim();
            const email = String(lead.email || '').trim().toLowerCase();
            const gstin = leadGstinOf(lead);
            let existingCustomer = null;
            if (phone) existingCustomer = state.customers.find(c => String(c.phone || '').trim() === phone);
            if (!existingCustomer && email) existingCustomer = state.customers.find(c => String(c.email || '').trim().toLowerCase() === email);
            if (!existingCustomer && gstin) existingCustomer = state.customers.find(c => leadGstinOf(c) === gstin);

            if (existingCustomer) {
                const useExisting = confirm(`Found existing customer: ${existingCustomer.name}. Link this lead to them?`);
                if (useExisting) {
                    customerId = existingCustomer.id;
                } else {
                    customerId = await createCustomerFromLead(lead);
                }
            } else {
                customerId = await createCustomerFromLead(lead);
            }
        }
    } catch (createErr) {
        console.error('Error adding customer from lead:', createErr);
        showToast('Failed to add customer: ' + (createErr.message || createErr), 'error');
        return;
    }

    if (!customerId) return;

    try {
        await linkLeadRecord(leadKey, {
            stage: 'Won',
            linkedCustomerId: customerId,
            convertedToCustomerAt: new Date().toISOString()
        });
    } catch (err) {
        console.error('Error linking lead to customer:', err);
        showToast('Customer saved, but linking the lead failed. Please retry — no duplicate will be created.', 'error');
        return;
    }

    // Follow-up task (only on a fresh conversion, not a re-link).
    if (!alreadyLinkedExisting) {
        try {
            await createTask({
                title: `Follow up with converted lead: ${lead.name}`,
                type: 'Follow-up',
                priority: 'Normal',
                linkedCustomerId: customerId,
                linkedLeadId: lead.id,
                assignedUserId: lead.assignedUserId || state.currentUser?.id,
                dueDate: new Date().toISOString().split('T')[0],
                status: 'Pending',
                createdBy: state.currentUser?.id
            });
        } catch (taskErr) {
            console.error('Failed to create follow-up task:', taskErr);
        }
    }

    await saveAppState();
    renderLeads();
    if (typeof renderCustomers === 'function') renderCustomers();
    showToast('Lead converted to customer successfully');
};

async function createCustomerFromLead(lead) {
    const gstin = leadGstinOf(lead);
    const leadKey = String(lead.id || lead._id || '');
    let id = Date.now().toString();
    const newCustomer = {
        _id: id,
        id: id,
        name: lead.name || lead.company || '',
        company: lead.company || '',
        contactPerson: lead.name || '',
        phone: lead.phone || '',
        email: lead.email || '',
        gstin: gstin || undefined,
        gstNumber: gstin || undefined,
        state: lead.state || '',
        address: leadAddressString(lead),
        addressLine1: lead.addressLine1 || lead.address || '',
        addressLine2: lead.addressLine2 || '',
        city: lead.city || '',
        pincode: lead.pincode || '',
        country: lead.country || '',
        type: lead.company ? 'Business' : 'Individual',
        category: lead.category,
        tags: lead.tags,
        pan: lead.pan,
        notes: lead.notes || '',
        convertedFromLeadId: leadKey,
        sourceLeadId: leadKey,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    let lastErr;
    for (let attempt = 0; attempt < 2; attempt++) {
        try {
            const res = await db.customers.put(newCustomer);
            newCustomer._rev = res.rev;
            break;
        } catch (e) {
            lastErr = e;
            if (e.status !== 409 || attempt === 1) throw e;
            id = Date.now().toString() + Math.floor(Math.random() * 1000);
            newCustomer._id = id;
            newCustomer.id = id;
        }
    }
    if (lastErr && !newCustomer._rev) throw lastErr;

    // Verify the record was actually persisted before reporting success.
    const saved = await db.customers.get(newCustomer._id);
    state.customers.push(saved);
    return saved.id;
}

// ─── Add Lead to Supplier ────────────────────────────────────────
// Opens a review/edit form pre-filled from the lead, then creates a
// real, persisted record in db.suppliers on save.
window.openAddSupplierFromLead = (id) => {
    const lead = state.leads?.find(l => l.id === id || l._id === id);
    if (!lead) {
        showToast('Lead not found', 'error');
        return;
    }
    const leadKey = String(lead.id || lead._id || id);
    if (lead.linkedSupplierId) {
        showToast('Lead is already converted to a supplier', 'warning');
        return;
    }
    const byLead = (state.suppliers || []).find(s => String(s.convertedFromLeadId || '') === leadKey);
    if (byLead) {
        showToast('Lead is already converted to a supplier', 'warning');
        return;
    }

    const gstin = leadGstinOf(lead);
    const notesVal = lead.notes || lead.interestedProduct || '';
    const content = `
        <form id="lead-to-supplier-form" novalidate onsubmit="return false;">
            <input type="hidden" id="sup-lead-id" value="${escapeHtml(leadKey)}">
            <div class="form-row">
                <div class="form-group">
                    <label>Supplier Name</label>
                    <input type="text" id="sup-lead-name" value="${escapeHtml(lead.company || lead.name || '')}" required>
                </div>
                <div class="form-group">
                    <label>Contact Person</label>
                    <input type="text" id="sup-lead-contact" value="${escapeHtml(lead.name || '')}">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Phone</label>
                    <input type="tel" id="sup-lead-phone" value="${escapeHtml(lead.phone || '')}">
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="sup-lead-email" value="${escapeHtml(lead.email || '')}">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>GST Number (Optional)</label>
                    <input type="text" id="sup-lead-gstin" value="${escapeHtml(gstin)}" maxlength="15" placeholder="e.g. 27AABCU9603R1ZX" style="text-transform: uppercase;">
                </div>
                <div class="form-group">
                    <label>Country</label>
                    <input type="text" id="sup-lead-country" value="${escapeHtml(lead.country || 'India')}">
                </div>
            </div>
            <div class="form-group">
                <label>Address Line 1</label>
                <input type="text" id="sup-lead-address-line1" value="${escapeHtml(lead.addressLine1 || lead.address || '')}">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Address Line 2 (Optional)</label>
                    <input type="text" id="sup-lead-address-line2" value="${escapeHtml(lead.addressLine2 || '')}">
                </div>
                <div class="form-group">
                    <label>City</label>
                    <input type="text" id="sup-lead-city" value="${escapeHtml(lead.city || '')}">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>State</label>
                    <input type="text" id="sup-lead-state" value="${escapeHtml(lead.state || '')}">
                </div>
                <div class="form-group">
                    <label>PIN Code</label>
                    <input type="text" id="sup-lead-pincode" value="${escapeHtml(lead.pincode || '')}" maxlength="10">
                </div>
            </div>
            <div class="form-group">
                <label>Description / Notes</label>
                <textarea id="sup-lead-notes" rows="3">${escapeHtml(notesVal)}</textarea>
            </div>
            <div class="modal-form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="button" class="btn-primary" onclick="saveLeadToSupplier('${leadKey}')">Save Supplier</button>
            </div>
        </form>
    `;
    openModal('Add to Supplier', content);
};

window.saveLeadToSupplier = async (leadId) => {
    const lead = state.leads?.find(l => String(l.id || l._id) === String(leadId));
    if (!lead) {
        showToast('Lead not found', 'error');
        return;
    }
    const leadKey = String(lead.id || lead._id || leadId);

    if (lead.linkedSupplierId || (state.suppliers || []).some(s => String(s.convertedFromLeadId || '') === leadKey)) {
        showToast('Lead is already converted to a supplier', 'warning');
        return;
    }

    const name = String(document.getElementById('sup-lead-name')?.value || '').trim();
    const contactPerson = String(document.getElementById('sup-lead-contact')?.value || '').trim();
    const phone = String(document.getElementById('sup-lead-phone')?.value || '').trim();
    const email = String(document.getElementById('sup-lead-email')?.value || '').trim();
    const gstin = String(document.getElementById('sup-lead-gstin')?.value || '').trim().toUpperCase();
    const addressLine1 = String(document.getElementById('sup-lead-address-line1')?.value || '').trim();
    const addressLine2 = String(document.getElementById('sup-lead-address-line2')?.value || '').trim();
    const city = String(document.getElementById('sup-lead-city')?.value || '').trim();
    const supState = String(document.getElementById('sup-lead-state')?.value || '').trim();
    const pincode = String(document.getElementById('sup-lead-pincode')?.value || '').trim();
    const country = String(document.getElementById('sup-lead-country')?.value || '').trim();
    const notes = String(document.getElementById('sup-lead-notes')?.value || '').trim();

    if (!name) {
        showToast('Supplier name is required', 'error');
        return;
    }
    if (gstin && !isValidGSTIN(gstin)) {
        showToast('Invalid GST Number format. Expected e.g. 27AABCU9603R1ZX', 'error');
        return;
    }

    try {
        // Duplicate guard on contact details — never overwrite or duplicate.
        let existingSupplier = null;
        if (phone) existingSupplier = state.suppliers.find(s => String(s.phone || '').trim() === phone);
        if (!existingSupplier && email) existingSupplier = state.suppliers.find(s => String(s.email || '').trim().toLowerCase() === email.toLowerCase());
        if (!existingSupplier && gstin) existingSupplier = state.suppliers.find(s => leadGstinOf(s) === gstin);
        if (existingSupplier) {
            const linkExisting = confirm(`Found existing supplier: ${existingSupplier.name}. Link this lead to them instead?`);
            if (!linkExisting) {
                showToast('Supplier already exists — duplicate not created', 'warning');
                return;
            }
            await linkLeadRecord(leadKey, {
                linkedSupplierId: existingSupplier.id,
                convertedToSupplierAt: new Date().toISOString()
            });
            await saveAppState();
            renderLeads();
            closeModal();
            showToast('Lead linked to existing supplier');
            return;
        }

        const id = Date.now().toString();
        const newSupplier = {
            _id: id,
            id: id,
            name,
            company: lead.company || '',
            contactPerson,
            phone,
            email,
            gstin: gstin || undefined,
            gstNumber: gstin || undefined,
            state: supState,
            address: leadAddressString({ addressLine1, addressLine2, city, state: supState, pincode, country }),
            addressLine1,
            addressLine2,
            city,
            pincode,
            country,
            notes,
            convertedFromLeadId: leadKey,
            sourceLeadId: leadKey,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        const res = await db.suppliers.put(newSupplier);
        newSupplier._rev = res.rev;
        // Verify persistence before reporting success.
        const saved = await db.suppliers.get(newSupplier._id);
        state.suppliers.push(saved);

        await linkLeadRecord(leadKey, {
            linkedSupplierId: saved.id,
            convertedToSupplierAt: new Date().toISOString()
        });

        await saveAppState();
        if (typeof renderSuppliers === 'function') renderSuppliers();
        renderLeads();
        closeModal();
        showToast('Supplier added successfully');
    } catch (err) {
        console.error('Error adding supplier from lead:', err);
        showToast('Failed to add supplier: ' + (err.message || err), 'error');
    }
};

// Open Quotation PDF
window.openQuotationPDF = (id) => {
    const quotation = state.quotations?.find(q => q.id === id || q._id === id);
    if (!quotation) {
        showToast('Quotation not found', 'error');
        return;
    }
    
    // Generate PDF using existing PDF generation logic
    generateQuotationPDF(quotation);
};

async function generateQuotationPDF(quotation) {
    const customer = state.customers.find(c => c.id === quotation.customerId || c.name === quotation.customer);
    const items = (quotation.items || []).map(item => {
        const qty = parseFloat(item.qty) || 0;
        const rate = parseFloat(item.rate != null ? item.rate : item.price) || 0;
        const taxRate = parseFloat(item.taxRate != null ? item.taxRate : item.tax) || 0;
        const discount = parseFloat(item.discount) || 0;
        const taxable = qty * rate * (1 - discount / 100);
        const taxAmt = parseFloat(item.taxAmount) || taxable * taxRate / 100;
        const total = item.total != null ? parseFloat(item.total) : taxable + taxAmt;
        return {
            name: item.name || item.productName || '',
            code: item.sku || item.productId || '',
            hsn: item.hsn || '',
            qty, price: rate, tax: taxRate, total, taxable
        };
    });
    const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0);
    const grandTotal = items.reduce((sum, item) => sum + item.total, 0);
    const taxTotal = grandTotal - items.reduce((sum, item) => sum + item.taxable, 0);

    const content = await generateInvoicePDF(
        quotation.quotationNo || quotation.id,
        quotation.date,
        customer || { name: quotation.customer, address: '', gstin: '', state: '' },
        items,
        subtotal,
        taxTotal,
        grandTotal,
        quotation.gstType || 'Local',
        quotation.billType || 'GST Bill',
        'Quotations',
        quotation.paymentMode || '',
        quotation.shipTo || '',
        quotation.terms || '',
        'QUOTATION',
        true,
        'quotation'
    );

    if (content) {
        const url = URL.createObjectURL(content);
        window.open(url, '_blank');
    }
}


// Open Edit Quotation Modal
window.openEditQuotationModal = (id) => {
    const quotation = state.quotations?.find(q => q.id === id || q._id === id);
    if (!quotation) {
        showToast('Quotation not found', 'error');
        return;
    }
    
    const customerOptions = getCustomerSelectOptions(quotation.customerId);
    const productOptions = getProductSelectOptions();
    
    const itemsHtml = (quotation.items || []).map((item, idx) => {
        const rowId = Date.now() + idx + Math.random();
        return `
            <div class="quot-item-row" data-row-id="${rowId}" style="display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr auto; gap: 0.5rem; padding: 0.5rem; border: 1px solid var(--border); border-radius: 4px; margin-bottom: 0.5rem; background: var(--surface);">
                <select class="quot-item-product" onchange="updateQuotationItem('${rowId}')" style="width: 100%;">
                    <option value="">Select Product</option>
                    ${productOptions}
                </select>
                <input type="number" class="quot-item-qty" value="${item.qty || 1}" min="1" oninput="calculateQuotationTotals()" style="width: 100%;">
                <input type="number" class="quot-item-rate" value="${item.rate || 0}" step="0.01" oninput="calculateQuotationTotals()" style="width: 100%;">
                <input type="number" class="quot-item-discount" value="${item.discount || 0}" step="0.01" oninput="calculateQuotationTotals()" style="width: 100%;" placeholder="%">
                <input type="number" class="quot-item-tax" value="${item.taxRate || 0}" step="0.01" oninput="calculateQuotationTotals()" style="width: 100%;" placeholder="%">
                <input type="text" class="quot-item-total" readonly value="${item.total || 0}" style="width: 100%; background: var(--surface-hover);">
                <button type="button" class="action-btn" onclick="removeQuotationRow('${rowId}')" title="Remove"><i class="fas fa-times"></i></button>
            </div>
        `;
    }).join('');
    
    const content = `
        <form id="edit-quotation-form" novalidate onsubmit="return false;">
            <input type="hidden" id="edit-quotation-id" value="${quotation.id}">
            <div class="form-row">
                <div class="form-group">
                    <label>Quotation Number</label>
                    <input type="text" id="quot-quotation-no" value="${quotation.quotationNo || quotation.id}" readonly>
                </div>
                <div class="form-group">
                    <label>Date</label>
                    <input type="date" id="quot-date" value="${quotation.date}" required>
                </div>
                <div class="form-group">
                    <label>Valid Until</label>
                    <input type="date" id="quot-valid-until" value="${quotation.validUntil || ''}">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Customer</label>
                    <select id="quot-customer" onchange="handleQuotationCustomerChange()" required>
                        <option value="">Select Customer</option>
                        ${customerOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label>Status</label>
                    <select id="quot-status">
                        <option value="Draft" ${quotation.status === 'Draft' ? 'selected' : ''}>Draft</option>
                        <option value="Sent" ${quotation.status === 'Sent' ? 'selected' : ''}>Sent</option>
                        <option value="Accepted" ${quotation.status === 'Accepted' ? 'selected' : ''}>Accepted</option>
                        <option value="Rejected" ${quotation.status === 'Rejected' ? 'selected' : ''}>Rejected</option>
                        <option value="Expired" ${quotation.status === 'Expired' ? 'selected' : ''}>Expired</option>
                        <option value="Converted" ${quotation.status === 'Converted' ? 'selected' : ''}>Converted</option>
                        <option value="Cancelled" ${quotation.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                </div>
            </div>
            <div class="form-group">
                <label>Terms & Conditions</label>
                <textarea id="quot-terms" rows="3" placeholder="Enter terms & conditions...">${escapeHtml(quotation.terms || '')}</textarea>
            </div>
            <h4>Line Items</h4>
            <div class="quot-items-header" style="display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr auto; gap: 0.5rem; padding: 0.5rem; background: var(--surface-hover); border-radius: 4px; font-weight: 600; font-size: 0.85rem;">
                <span>Product/Service</span>
                <span>Qty</span>
                <span>Rate</span>
                <span>Disc %</span>
                <span>Tax %</span>
                <span>Total</span>
                <span></span>
            </div>
            <div id="quot-items-list">
                ${itemsHtml}
            </div>
            <button type="button" class="btn-secondary" style="width: auto; margin: 1rem 0;" onclick="addQuotationItemRow()"><i class="fas fa-plus"></i> Add Item</button>
            <div class="form-row">
                <div class="form-group">
                    <label>Sub Total</label>
                    <input type="text" id="quot-subtotal" readonly value="${quotation.subtotal || 0}">
                </div>
                <div class="form-group">
                    <label>Discount Total</label>
                    <input type="text" id="quot-discount-total" readonly value="${quotation.discountTotal || 0}">
                </div>
                <div class="form-group">
                    <label>Tax Total</label>
                    <input type="text" id="quot-tax-total" readonly value="${quotation.taxTotal || 0}">
                </div>
                <div class="form-group">
                    <label>Grand Total</label>
                    <input type="text" id="quot-grand-total" readonly value="${quotation.grandTotal || 0}" style="font-weight: bold; font-size: 1.1rem;">
                </div>
            </div>
            <div class="modal-form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="button" class="btn-primary" onclick="saveQuotation('update')">Save Changes</button>
            </div>
        </form>
    `;
    openModal(`Edit Quotation: ${quotation.quotationNo || quotation.id}`, content);
    
    // Initialize product dropdowns with selected values
    setTimeout(() => {
        (quotation.items || []).forEach((item, idx) => {
            const row = document.querySelector(`#quot-items-list .quot-item-row:nth-child(${idx + 1})`);
            if (row) {
                const select = row.querySelector('.quot-item-product');
                if (select) select.value = item.productId || item.sku || '';
                if (window.ModernDropdown && window.ModernDropdown.init) {
                    window.ModernDropdown.init(row);
                }
            }
        });
    }, 100);
};

// Open Edit Lead Modal
window.openEditLeadModal = (id) => {
    const lead = state.leads?.find(l => l.id === id || l._id === id);
    if (!lead) {
        showToast('Lead not found', 'error');
        return;
    }
    
    const userOptions = (state.users || []).map(u => `<option value="${u.id}" ${u.id === lead.assignedUserId ? 'selected' : ''}>${u.name || u.email}</option>`).join('');
    const stageOptions = ['New', 'Contacted', 'Qualified/Interested', 'Quotation Sent', 'Negotiation', 'Won', 'Lost']
        .map(s => `<option value="${s}" ${s === lead.stage ? 'selected' : ''}>${s}</option>`).join('');
    const sourceOptions = ['Website', 'Referral', 'Cold Call', 'Email', 'Social Media', 'Event', 'Other']
        .map(s => `<option value="${s}" ${s === lead.source ? 'selected' : ''}>${s}</option>`).join('');
    const priorityOptions = ['Low', 'Normal', 'High', 'Urgent']
        .map(p => `<option value="${p}" ${p === lead.priority ? 'selected' : ''}>${p}</option>`).join('');
    
    const content = `
        <form id="edit-lead-form" novalidate onsubmit="return false;">
            <input type="hidden" id="edit-lead-id" value="${lead.id}">
            <div class="form-row">
                <div class="form-group">
                    <label>Lead Name</label>
                    <input type="text" id="lead-name" value="${escapeHtml(lead.name || '')}" required>
                </div>
                <div class="form-group">
                    <label>Company</label>
                    <input type="text" id="lead-company" value="${escapeHtml(lead.company || '')}">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Phone</label>
                    <input type="tel" id="lead-phone" value="${escapeHtml(lead.phone || '')}">
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="lead-email" value="${escapeHtml(lead.email || '')}">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>GST Number (Optional)</label>
                    <input type="text" id="lead-gstin" value="${escapeHtml(leadGstinOf(lead))}" maxlength="15" placeholder="e.g. 27AABCU9603R1ZX" style="text-transform: uppercase;">
                </div>
                <div class="form-group">
                    <label>Country</label>
                    <input type="text" id="lead-country" value="${escapeHtml(lead.country || 'India')}" placeholder="Country">
                </div>
            </div>
            <div class="form-group">
                <label>Address Line 1</label>
                <input type="text" id="lead-address-line1" value="${escapeHtml(lead.addressLine1 || lead.address || '')}" placeholder="Street address">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Address Line 2 (Optional)</label>
                    <input type="text" id="lead-address-line2" value="${escapeHtml(lead.addressLine2 || '')}" placeholder="Apartment, landmark, etc.">
                </div>
                <div class="form-group">
                    <label>City</label>
                    <input type="text" id="lead-city" value="${escapeHtml(lead.city || '')}" placeholder="City">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>State</label>
                    <input type="text" id="lead-state" value="${escapeHtml(lead.state || '')}" placeholder="State">
                </div>
                <div class="form-group">
                    <label>PIN Code</label>
                    <input type="text" id="lead-pincode" value="${escapeHtml(lead.pincode || '')}" maxlength="10" placeholder="PIN Code">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Stage</label>
                    <select id="lead-stage">${stageOptions}</select>
                </div>
                <div class="form-group">
                    <label>Source</label>
                    <select id="lead-source">${sourceOptions}</select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Priority</label>
                    <select id="lead-priority">${priorityOptions}</select>
                </div>
                <div class="form-group">
                    <label>Assigned To</label>
                    <select id="lead-assigned">
                        <option value="">Unassigned</option>
                        ${userOptions}
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Estimated Value (₹)</label>
                    <input type="number" id="lead-estimated-value" value="${lead.estimatedValue || 0}" step="0.01">
                </div>
                <div class="form-group">
                    <label>Expected Close Date</label>
                    <input type="date" id="lead-expected-close" value="${lead.expectedCloseDate || ''}">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Next Follow-up Date</label>
                    <input type="date" id="lead-next-followup" value="${lead.nextFollowUpDate || ''}">
                </div>
                <div class="form-group">
                    <label>Interested Product</label>
                    <input type="text" id="lead-interested-product" value="${escapeHtml(lead.interestedProduct || '')}" placeholder="Product/Service of interest">
                </div>
            </div>
            <div class="form-group">
                <label>Notes</label>
                <textarea id="lead-notes" rows="3" placeholder="Additional notes...">${escapeHtml(lead.notes || '')}</textarea>
            </div>
            ${lead.stage === 'Lost' && lead.lostReason ? `<div class="form-group" style="border-left: 3px solid var(--danger); padding-left: 1rem;"><label>Lost Reason</label><p>${escapeHtml(lead.lostReason)}</p></div>` : ''}
            <div class="modal-form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="button" class="btn-primary" onclick="saveLead('update')">Save Changes</button>
            </div>
        </form>
    `;
    openModal(`Edit Lead: ${lead.name}`, content);
};

// Open New Lead Modal
window.openNewLeadModal = () => {
    const userOptions = (state.users || []).map(u => `<option value="${u.id}">${u.name || u.email}</option>`).join('');
    const stageOptions = ['New', 'Contacted', 'Qualified/Interested', 'Quotation Sent', 'Negotiation', 'Won', 'Lost']
        .map(s => `<option value="${s}">${s}</option>`).join('');
    const sourceOptions = ['Website', 'Referral', 'Cold Call', 'Email', 'Social Media', 'Event', 'Other']
        .map(s => `<option value="${s}">${s}</option>`).join('');
    const priorityOptions = ['Low', 'Normal', 'High', 'Urgent']
        .map(p => `<option value="${p}">${p}</option>`).join('');
    
    const content = `
        <form id="new-lead-form" novalidate onsubmit="return false;">
            <div class="form-row">
                <div class="form-group">
                    <label>Lead Name</label>
                    <input type="text" id="lead-name" required placeholder="Contact person name">
                </div>
                <div class="form-group">
                    <label>Company</label>
                    <input type="text" id="lead-company" placeholder="Company/Organization name">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Phone</label>
                    <input type="tel" id="lead-phone" placeholder="+91 XXXXX XXXXX">
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="lead-email" placeholder="contact@company.com">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>GST Number (Optional)</label>
                    <input type="text" id="lead-gstin" maxlength="15" placeholder="e.g. 27AABCU9603R1ZX" style="text-transform: uppercase;">
                </div>
                <div class="form-group">
                    <label>Country</label>
                    <input type="text" id="lead-country" value="India" placeholder="Country">
                </div>
            </div>
            <div class="form-group">
                <label>Address Line 1</label>
                <input type="text" id="lead-address-line1" placeholder="Street address">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Address Line 2 (Optional)</label>
                    <input type="text" id="lead-address-line2" placeholder="Apartment, landmark, etc.">
                </div>
                <div class="form-group">
                    <label>City</label>
                    <input type="text" id="lead-city" placeholder="City">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>State</label>
                    <input type="text" id="lead-state" placeholder="State">
                </div>
                <div class="form-group">
                    <label>PIN Code</label>
                    <input type="text" id="lead-pincode" maxlength="10" placeholder="PIN Code">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Stage</label>
                    <select id="lead-stage">${stageOptions}</select>
                </div>
                <div class="form-group">
                    <label>Source</label>
                    <select id="lead-source">${sourceOptions}</select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Priority</label>
                    <select id="lead-priority">${priorityOptions}</select>
                </div>
                <div class="form-group">
                    <label>Assigned To</label>
                    <select id="lead-assigned">
                        <option value="">Unassigned</option>
                        ${userOptions}
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Estimated Value (₹)</label>
                    <input type="number" id="lead-estimated-value" value="0" step="0.01">
                </div>
                <div class="form-group">
                    <label>Expected Close Date</label>
                    <input type="date" id="lead-expected-close">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Next Follow-up Date</label>
                    <input type="date" id="lead-next-followup" value="${new Date().toISOString().split('T')[0]}">
                </div>
                <div class="form-group">
                    <label>Interested Product</label>
                    <input type="text" id="lead-interested-product" placeholder="Product/Service of interest">
                </div>
            </div>
            <div class="form-group">
                <label>Notes</label>
                <textarea id="lead-notes" rows="3" placeholder="Additional notes..."></textarea>
            </div>
            <div class="modal-form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="button" class="btn-primary" onclick="saveLead('create')">Create Lead</button>
            </div>
        </form>
    `;
    openModal('New Lead', content);
};

// Open New Task Modal
window.openNewTaskModal = () => {
    const userOptions = (state.users || []).map(u => `<option value="${u.id}">${u.name || u.email}</option>`).join('');
    const customerOptions = getCustomerSelectOptions();
    const leadOptions = (state.leads || []).map(l => `<option value="${l.id}">${l.name}${l.company ? ' - ' + l.company : ''}</option>`).join('');
    const typeOptions = ['Call', 'Meeting', 'Follow-up', 'Email', 'Demo', 'Proposal', 'Other']
        .map(t => `<option value="${t}">${t}</option>`).join('');
    const priorityOptions = ['Low', 'Normal', 'High', 'Urgent']
        .map(p => `<option value="${p}">${p}</option>`).join('');
    
    const content = `
        <form id="new-task-form" novalidate onsubmit="return false;">
            <div class="form-row">
                <div class="form-group">
                    <label>Task Title</label>
                    <input type="text" id="task-title" required placeholder="Brief task title">
                </div>
                <div class="form-group">
                    <label>Type</label>
                    <select id="task-type">${typeOptions}</select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Due Date</label>
                    <input type="date" id="task-due-date" value="${new Date().toISOString().split('T')[0]}" required>
                </div>
                <div class="form-group">
                    <label>Due Time</label>
                    <input type="time" id="task-due-time" value="09:00">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Priority</label>
                    <select id="task-priority">${priorityOptions}</select>
                </div>
                <div class="form-group">
                    <label>Reminder Date</label>
                    <input type="date" id="task-reminder-date" value="${new Date().toISOString().split('T')[0]}">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Reminder Time</label>
                    <input type="time" id="task-reminder-time" value="09:00">
                </div>
                <div class="form-group">
                    <label>Assigned To</label>
                    <select id="task-assigned">
                        <option value="">Unassigned</option>
                        ${userOptions}
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Linked Customer</label>
                    <select id="task-linked-customer">
                        <option value="">None</option>
                        ${customerOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label>Linked Lead</label>
                    <select id="task-linked-lead">
                        <option value="">None</option>
                        ${leadOptions}
                    </select>
                </div>
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea id="task-description" rows="3" placeholder="Task details..."></textarea>
            </div>
            <div class="modal-form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="button" class="btn-primary" onclick="saveTask('create')">Create Task</button>
            </div>
        </form>
    `;
    openModal('New Task', content);
};

// Open New Quotation Modal
window.openNewQuotationModal = () => {
    const customerOptions = getCustomerSelectOptions();
    const productOptions = getProductSelectOptions();
    
    const content = `
        <form id="new-quotation-form" novalidate onsubmit="return false;">
            <div class="form-row">
                <div class="form-group">
                    <label>Quotation Number</label>
                    <input type="text" id="quot-quotation-no" placeholder="Leave empty for auto-generation" value="${peekNextDocumentNumber('quotation')}">
                </div>
                <div class="form-group">
                    <label>Date</label>
                    <input type="date" id="quot-date" value="${new Date().toISOString().split('T')[0]}" required>
                </div>
                <div class="form-group">
                    <label>Valid Until</label>
                    <input type="date" id="quot-valid-until" value="${new Date(Date.now() + 30*24*60*60*1000).toISOString().split('T')[0]}">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Customer</label>
                    <select id="quot-customer" onchange="handleQuotationCustomerChange()" required>
                        <option value="">Select Customer</option>
                        ${customerOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label>Status</label>
                    <select id="quot-status">
                        <option value="Draft" selected>Draft</option>
                        <option value="Sent">Sent</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Expired">Expired</option>
                        <option value="Cancelled">Cancelled</option>
                    </select>
                </div>
            </div>
            <div class="form-group">
                <label>Terms & Conditions</label>
                <textarea id="quot-terms" rows="3" placeholder="Enter terms & conditions..."></textarea>
            </div>
            <h4>Line Items</h4>
            <div class="quot-items-header" style="display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr auto; gap: 0.5rem; padding: 0.5rem; background: var(--surface-hover); border-radius: 4px; font-weight: 600; font-size: 0.85rem;">
                <span>Product/Service</span>
                <span>Qty</span>
                <span>Rate</span>
                <span>Disc %</span>
                <span>Tax %</span>
                <span>Total</span>
                <span></span>
            </div>
            <div id="quot-items-list">
                <div class="quot-item-row" data-row-id="${Date.now() + Math.random()}" style="display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr auto; gap: 0.5rem; padding: 0.5rem; border: 1px solid var(--border); border-radius: 4px; margin-bottom: 0.5rem; background: var(--surface);">
                    <select class="quot-item-product" onchange="updateQuotationItem(this.closest('.quot-item-row').dataset.rowId)" style="width: 100%;">
                        <option value="">Select Product</option>
                        ${productOptions}
                    </select>
                    <input type="number" class="quot-item-qty" value="1" min="1" oninput="calculateQuotationTotals()" style="width: 100%;">
                    <input type="number" class="quot-item-rate" value="0" step="0.01" oninput="calculateQuotationTotals()" style="width: 100%;">
                    <input type="number" class="quot-item-discount" value="0" step="0.01" oninput="calculateQuotationTotals()" style="width: 100%;" placeholder="%">
                    <input type="number" class="quot-item-tax" value="0" step="0.01" oninput="calculateQuotationTotals()" style="width: 100%;" placeholder="%">
                    <input type="text" class="quot-item-total" readonly value="0" style="width: 100%; background: var(--surface-hover);">
                    <button type="button" class="action-btn" onclick="removeQuotationRow(this.closest('.quot-item-row').dataset.rowId)" title="Remove"><i class="fas fa-times"></i></button>
                </div>
            </div>
            <button type="button" class="btn-secondary" style="width: auto; margin: 1rem 0;" onclick="addQuotationItemRow()"><i class="fas fa-plus"></i> Add Item</button>
            <div class="form-row">
                <div class="form-group">
                    <label>Sub Total</label>
                    <input type="text" id="quot-subtotal" readonly value="0">
                </div>
                <div class="form-group">
                    <label>Discount Total</label>
                    <input type="text" id="quot-discount-total" readonly value="0">
                </div>
                <div class="form-group">
                    <label>Tax Total</label>
                    <input type="text" id="quot-tax-total" readonly value="0">
                </div>
                <div class="form-group">
                    <label>Grand Total</label>
                    <input type="text" id="quot-grand-total" readonly value="0" style="font-weight: bold; font-size: 1.1rem;">
                </div>
            </div>
            <div class="modal-form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="button" class="btn-primary" onclick="saveQuotation('create')">Create Quotation</button>
            </div>
        </form>
    `;
    openModal('New Quotation', content);
};

// Save Lead
window.saveLead = async (mode) => {
    const id = mode === 'update' ? document.getElementById('edit-lead-id')?.value : Date.now().toString();
    const name = document.getElementById('lead-name')?.value;
    const company = document.getElementById('lead-company')?.value;
    const phone = document.getElementById('lead-phone')?.value;
    const email = document.getElementById('lead-email')?.value;
    const stage = document.getElementById('lead-stage')?.value;
    const source = document.getElementById('lead-source')?.value;
    const priority = document.getElementById('lead-priority')?.value;
    const assignedUserId = document.getElementById('lead-assigned')?.value || null;
    const estimatedValue = parseFloat(document.getElementById('lead-estimated-value')?.value) || 0;
    const expectedCloseDate = document.getElementById('lead-expected-close')?.value;
    const nextFollowUpDate = document.getElementById('lead-next-followup')?.value;
    const interestedProduct = document.getElementById('lead-interested-product')?.value;
    const notes = document.getElementById('lead-notes')?.value;
    const gstin = String(document.getElementById('lead-gstin')?.value || '').trim().toUpperCase();
    const addressLine1 = String(document.getElementById('lead-address-line1')?.value || '').trim();
    const addressLine2 = String(document.getElementById('lead-address-line2')?.value || '').trim();
    const city = String(document.getElementById('lead-city')?.value || '').trim();
    const leadState = String(document.getElementById('lead-state')?.value || '').trim();
    const pincode = String(document.getElementById('lead-pincode')?.value || '').trim();
    const country = String(document.getElementById('lead-country')?.value || '').trim();
    
    if (!name) {
        showToast('Lead name is required', 'error');
        return;
    }
    if (gstin && !isValidGSTIN(gstin)) {
        showToast('Invalid GST Number format. Expected e.g. 27AABCU9603R1ZX', 'error');
        return;
    }
    
    // On update, preserve fields the form does not edit (conversion links,
    // lost reason, original creator, ...) instead of dropping them.
    const existingLead = mode === 'update'
        ? (state.leads.find(l => l.id === id || l._id === id) || {})
        : {};
    const lead = {
        ...existingLead,
        _id: id,
        id: id,
        name,
        company,
        phone,
        email,
        gstin: gstin || undefined,
        gstNumber: gstin || undefined,
        addressLine1,
        addressLine2,
        city,
        state: leadState,
        pincode,
        country,
        address: leadAddressString({ addressLine1, addressLine2, city, state: leadState, pincode, country }),
        stage: stage || 'New',
        source: source || 'Website',
        priority: priority || 'Normal',
        assignedUserId,
        estimatedValue,
        expectedCloseDate,
        nextFollowUpDate,
        interestedProduct,
        notes,
        createdBy: existingLead.createdBy || state.currentUser?.id,
        updatedAt: new Date().toISOString()
    };
    
    if (mode === 'create') {
        lead.createdAt = lead.updatedAt;
    } else {
        const existing = state.leads.find(l => l.id === id || l._id === id);
        if (existing) {
            lead.createdAt = existing.createdAt || lead.updatedAt;
            if (existing._rev) lead._rev = existing._rev;
        }
        // Always use the freshest revision from PouchDB to avoid 409 conflicts
        try {
            const currentDoc = await db.leads.get(id.toString());
            if (currentDoc._rev) lead._rev = currentDoc._rev;
        } catch (revErr) {
            // Doc may not exist yet; proceed with what we have
        }
    }
    
    try {
        await db.leads.put(lead);
        const leadKey = lead.id || lead._id;
        if (mode === 'create') {
            state.leads.unshift(lead);
        } else {
            const idx = state.leads.findIndex(l => (l.id || l._id) === leadKey);
            if (idx >= 0) state.leads[idx] = lead;
            else state.leads.unshift(lead);
        }
        await saveAppState();
        renderLeads();
        closeModal();
        showToast(`Lead ${mode === 'create' ? 'created' : 'updated'} successfully!`);
    } catch (e) {
        console.error('Failed to save lead:', e);
        showToast('Failed to save lead: ' + e.message, 'error');
    }
};

// Delete Lead
window.deleteLead = async (id) => {
    if (!id) {
        showToast('Invalid lead', 'error');
        return;
    }
    if (!confirm('Delete this lead? This cannot be undone.')) return;
    try {
        const doc = await db.leads.get(id.toString());
        await db.leads.remove(doc);
        state.leads = state.leads.filter(l => (l.id || l._id) != id);
        await saveAppState();
        renderLeads();
        showToast('Lead deleted');
    } catch (err) {
        console.error('Error deleting lead:', err);
        showToast('Failed to delete lead', 'error');
    }
};

// Save Task
window.saveTask = async (mode) => {
    const id = mode === 'update' ? document.getElementById('edit-task-id')?.value : Date.now().toString();
    const title = document.getElementById('task-title')?.value;
    const type = document.getElementById('task-type')?.value;
    const dueDate = document.getElementById('task-due-date')?.value;
    const dueTime = document.getElementById('task-due-time')?.value;
    const priority = document.getElementById('task-priority')?.value;
    const reminderDate = document.getElementById('task-reminder-date')?.value;
    const reminderTime = document.getElementById('task-reminder-time')?.value;
    const assignedUserId = document.getElementById('task-assigned')?.value || null;
    const linkedCustomerId = document.getElementById('task-linked-customer')?.value || null;
    const linkedLeadId = document.getElementById('task-linked-lead')?.value || null;
    const description = document.getElementById('task-description')?.value;
    
    if (!title || !dueDate) {
        showToast('Task title and due date are required', 'error');
        return;
    }
    
    const task = {
        _id: id,
        id: id,
        title,
        type: type || 'Follow-up',
        description,
        priority: priority || 'Normal',
        linkedCustomerId,
        linkedLeadId,
        assignedUserId,
        dueDate,
        dueTime: dueTime || '',
        reminderDate: reminderDate || dueDate,
        reminderTime: reminderTime || '',
        status: 'Pending',
        createdBy: state.currentUser?.id,
        updatedAt: new Date().toISOString()
    };
    
    if (mode === 'create') {
        task.createdAt = task.updatedAt;
    }
    
    try {
        await db.tasks.put(task);
        if (mode === 'create') {
            state.tasks.unshift(task);
        } else {
            const idx = state.tasks.findIndex(t => t.id === id);
            if (idx >= 0) state.tasks[idx] = task;
        }
        await saveAppState();
        renderTasks();
        closeModal();
        showToast(`Task ${mode === 'create' ? 'created' : 'updated'} successfully!`);
    } catch (e) {
        console.error('Failed to save task:', e);
        showToast('Failed to save task: ' + e.message, 'error');
    }
};

// Save Quotation
window.saveQuotation = async (mode) => {
    const id = mode === 'update' ? document.getElementById('edit-quotation-id')?.value : Date.now().toString();
    let quotationNo = (document.getElementById('quot-quotation-no')?.value || '').trim();
    const date = document.getElementById('quot-date')?.value;
    const validUntil = document.getElementById('quot-valid-until')?.value;
    const customerId = document.getElementById('quot-customer')?.value;
    const status = document.getElementById('quot-status')?.value;
    const terms = document.getElementById('quot-terms')?.value;
    
    if (!date || !customerId) {
        showToast('Date and customer are required', 'error');
        return;
    }
    
    const customer = state.customers.find(c => c.id === customerId);
    const customerName = customer?.name || '';
    
    // Collect line items
    const items = [];
    const rows = document.querySelectorAll('#quot-items-list .quot-item-row');
    let subtotal = 0, discountTotal = 0, taxTotal = 0, grandTotal = 0;
    
    rows.forEach(row => {
        const productSelect = row.querySelector('.quot-item-product');
        const productId = productSelect?.value;
        const product = state.inventory.find(p => p.id === productId);
        
        const qty = parseFloat(row.querySelector('.quot-item-qty')?.value) || 0;
        const rate = parseFloat(row.querySelector('.quot-item-rate')?.value) || 0;
        const discount = parseFloat(row.querySelector('.quot-item-discount')?.value) || 0;
        const taxRate = parseFloat(row.querySelector('.quot-item-tax')?.value) || 0;
        
        if (qty > 0 && rate > 0) {
            const lineSubtotal = qty * rate;
            const lineDiscount = lineSubtotal * discount / 100;
            const lineTaxable = lineSubtotal - lineDiscount;
            const lineTax = lineTaxable * taxRate / 100;
            const lineTotal = lineTaxable + lineTax;
            
            subtotal += lineSubtotal;
            discountTotal += lineDiscount;
            taxTotal += lineTax;
            grandTotal += lineTotal;
            
            items.push({
                productId: productId,
                name: product?.name || productSelect.querySelector(`option[value="${productId}"]`)?.text || 'Custom Item',
                sku: product?.sku || '',
                hsn: product?.hsn || '84716050',
                qty,
                rate,
                discount,
                taxRate,
                taxAmount: lineTax,
                total: lineTotal
            });
        }
    });
    
    if (items.length === 0) {
        showToast('Please add at least one line item', 'error');
        return;
    }

    if (mode === 'create') {
        const currentIssued = parseInt(getDocNumberConfig('quotation').currentNumber) || 0;
        if (!quotationNo || extractTrailingNumber(quotationNo) <= currentIssued) {
            quotationNo = await allocateDocumentNumber('quotation');
        } else {
            await advanceCounterPastNumber('quotation', quotationNo);
        }
        if ((state.quotations || []).some(q => q.id === quotationNo || q._id === quotationNo || q.quotationNo === quotationNo)) {
            showToast(`Quotation number ${quotationNo} already exists!`, 'error');
            return;
        }
    } else if (!quotationNo) {
        quotationNo = `QUOT-${id}`;
    }

    const quotation = {
        _id: id,
        id: id,
        quotationNo,
        date,
        validUntil,
        customerId,
        customer: customerName,
        items,
        subtotal,
        discountTotal,
        taxTotal,
        grandTotal,
        status: status || 'Draft',
        terms,
        createdBy: state.currentUser?.id,
        updatedAt: new Date().toISOString()
    };
    
    if (mode === 'create') {
        quotation.createdAt = quotation.updatedAt;
    }
    
    try {
        await db.quotations.put(quotation);
        if (mode === 'create') {
            state.quotations.unshift(quotation);
        } else {
            const idx = state.quotations.findIndex(q => q.id === id);
            if (idx >= 0) state.quotations[idx] = quotation;
        }
        await saveAppState();
        renderQuotations();
        closeModal();
        showToast(`Quotation ${mode === 'create' ? 'created' : 'updated'} successfully!`);
    } catch (e) {
        console.error('Failed to save quotation:', e);
        showToast('Failed to save quotation: ' + e.message, 'error');
    }
};

// Convert Quotation to Invoice
window.convertQuotationToInvoice = async (id) => {
    const quotation = state.quotations?.find(q => q.id === id || q._id === id);
    if (!quotation) {
        showToast('Quotation not found', 'error');
        return;
    }
    
    if (quotation.status !== 'Accepted') {
        showToast('Only accepted quotations can be converted to invoices', 'warning');
        return;
    }
    
    if (quotation.convertedToInvoiceId) {
        showToast(`Already converted to invoice ${quotation.convertedToInvoiceId}`, 'warning');
        return;
    }
    
    // Create invoice from quotation
    try {
        const invoiceId = await allocateDocumentNumber('sales_invoice');
        const invoice = {
            _id: invoiceId,
            id: invoiceId,
            date: new Date().toISOString().split('T')[0],
            customer: quotation.customer,
            customerId: quotation.customerId,
            customerObj: state.customers.find(c => c.id === quotation.customerId),
            items: quotation.items.map(item => ({
                ...item,
                price: item.rate,
                tax: item.taxAmount
            })),
            subtotal: quotation.subtotal,
            tax: quotation.taxTotal,
            total: quotation.grandTotal,
            receivedAmount: 0,
            pendingAmount: quotation.grandTotal,
            status: 'Pending',
            billType: 'GST Bill',
            gstType: 'Local',
            paymentMode: '',
            createdBy: state.currentUser?.id,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            schemaVersion: 2,
            lifecycleStatus: 'Issued',
            docType: 'sale',
            dueDate: new Date(Date.now() + 30*24*60*60*1000).toISOString().split('T')[0]
        };
        
        await db.sales.put(invoice);
        state.sales.unshift(invoice);
        
        // Update stock for each item
        for (const item of quotation.items) {
            const product = state.inventory.find(p => p.id === item.productId);
            if (product) {
                product.stock = Math.max(0, (parseFloat(product.stock) || 0) - parseFloat(item.qty));
                await db.inventory.put(product);
            }
        }
        
        // Record stock movements
        for (const item of quotation.items) {
            await recordStockMovement({
                productId: item.productId,
                productName: item.name,
                type: 'SALES_ISSUE',
                quantity: -item.qty,
                referenceId: invoiceId,
                referenceType: 'sale',
                notes: `Stock issued for invoice ${invoiceId} (from quotation ${quotation.quotationNo})`
            });
        }
        
        // Mark quotation as converted
        quotation.convertedToInvoiceId = invoiceId;
        quotation.status = 'Converted';
        quotation.updatedAt = new Date().toISOString();
        await db.quotations.put(quotation);
        
        await saveAppState();
        renderQuotations();
        renderSales();
        showToast(`Quotation converted to invoice ${invoiceId}!`);
    } catch (err) {
        console.error('Error converting quotation:', err);
        showToast('Failed to convert quotation: ' + err.message, 'error');
    }
};

// Quotation Item Helpers
window.addQuotationItemRow = () => {
    const list = document.getElementById('quot-items-list');
    if (!list) return;
    const rowId = Date.now() + Math.random();
    const productOptions = getProductSelectOptions();
    const div = document.createElement('div');
    div.className = 'quot-item-row';
    div.dataset.rowId = rowId;
    div.style.cssText = 'display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr auto; gap: 0.5rem; padding: 0.5rem; border: 1px solid var(--border); border-radius: 4px; margin-bottom: 0.5rem; background: var(--surface);';
    div.innerHTML = `
        <select class="quot-item-product" onchange="updateQuotationItem('${rowId}')" style="width: 100%;">
            <option value="">Select Product</option>
            ${productOptions}
        </select>
        <input type="number" class="quot-item-qty" value="1" min="1" oninput="calculateQuotationTotals()" style="width: 100%;">
        <input type="number" class="quot-item-rate" value="0" step="0.01" oninput="calculateQuotationTotals()" style="width: 100%;">
        <input type="number" class="quot-item-discount" value="0" step="0.01" oninput="calculateQuotationTotals()" style="width: 100%;" placeholder="%">
        <input type="number" class="quot-item-tax" value="0" step="0.01" oninput="calculateQuotationTotals()" style="width: 100%;" placeholder="%">
        <input type="text" class="quot-item-total" readonly value="0" style="width: 100%; background: var(--surface-hover);">
        <button type="button" class="action-btn" onclick="removeQuotationRow('${rowId}')" title="Remove"><i class="fas fa-times"></i></button>
    `;
    list.appendChild(div);
    if (window.ModernDropdown && window.ModernDropdown.init) {
        window.ModernDropdown.init(div);
    }
};

window.removeQuotationRow = (rowId) => {
    const row = document.querySelector(`#quot-items-list .quot-item-row[data-row-id="${rowId}"]`);
    if (row) {
        row.remove();
        calculateQuotationTotals();
    }
};

window.updateQuotationItem = (rowId) => {
    const row = document.querySelector(`#quot-items-list .quot-item-row[data-row-id="${rowId}"]`);
    if (!row) return;
    
    const select = row.querySelector('.quot-item-product');
    const productId = select?.value;
    const product = state.inventory.find(p => p.id === productId);
    
    if (product) {
        row.querySelector('.quot-item-rate').value = product.price || 0;
        row.querySelector('.quot-item-tax').value = product.taxRate || 18;
    }
    calculateQuotationTotals();
};

window.calculateQuotationTotals = () => {
    const rows = document.querySelectorAll('#quot-items-list .quot-item-row');
    let subtotal = 0, discountTotal = 0, taxTotal = 0, grandTotal = 0;
    
    rows.forEach(row => {
        const qty = parseFloat(row.querySelector('.quot-item-qty')?.value) || 0;
        const rate = parseFloat(row.querySelector('.quot-item-rate')?.value) || 0;
        const discount = parseFloat(row.querySelector('.quot-item-discount')?.value) || 0;
        const taxRate = parseFloat(row.querySelector('.quot-item-tax')?.value) || 0;
        
        const lineSubtotal = qty * rate;
        const lineDiscount = lineSubtotal * discount / 100;
        const lineTaxable = lineSubtotal - lineDiscount;
        const lineTax = lineTaxable * taxRate / 100;
        const lineTotal = lineTaxable + lineTax;
        
        row.querySelector('.quot-item-total').value = lineTotal.toFixed(2);
        
        subtotal += lineSubtotal;
        discountTotal += lineDiscount;
        taxTotal += lineTax;
        grandTotal += lineTotal;
    });
    
    setTextById('quot-subtotal', formatCurrency(subtotal));
    setTextById('quot-discount-total', formatCurrency(discountTotal));
    setTextById('quot-tax-total', formatCurrency(taxTotal));
    setTextById('quot-grand-total', formatCurrency(grandTotal));
};

// Handle Quotation Customer Change
window.handleQuotationCustomerChange = () => {
    const customerId = document.getElementById('quot-customer')?.value;
    // Could auto-fill shipping address, terms, etc.
};

function renderExpenses(data) {
    const list = document.getElementById('expenses-list');
    if (!list) return;
    const searchTerm = (state.filters.expenses || '').toLowerCase();
    const categoryFilter = state.filters.expCategory || 'All';
    const vendorFilter = state.filters.expVendor || 'All';
    const paymentFilter = state.filters.expPayment || 'All';

    const rows = Array.isArray(data) ? data : (Array.isArray(state.expenses) ? state.expenses : []);
    const filtered = rows.filter(e => {
        if (!e) return false;
        if (categoryFilter !== 'All' && e.category !== categoryFilter) return false;
        if (vendorFilter !== 'All' && e.vendor !== vendorFilter) return false;
        if (paymentFilter !== 'All' && e.paymentBy !== paymentFilter) return false;
        if (!searchTerm) return true;
        const has = (v) => String(v || '').toLowerCase().includes(searchTerm);
        return has(e.category) || has(e.description) || has(e.employeeName) || has(e.paymentBy) || has(e.vendor) || has(e.reference) || has(e.expenseNo);
    });

    // Populate filter dropdowns
    const catSelect = document.getElementById('exp-category-filter');
    const vendorSelect = document.getElementById('exp-vendor-filter');
    const categories = [...new Set(state.expenses.map(e => e.category).filter(c => c && c.trim()))].sort();
    const vendors = [...new Set(state.expenses.map(e => e.vendor).filter(v => v && v.trim()))].sort();
    
    if (catSelect) {
        catSelect.innerHTML = '<option value="All">All Categories</option>' + categories.map(c => `<option value="${c}" ${c === categoryFilter ? 'selected' : ''}>${c}</option>`).join('');
    }
    if (vendorSelect) {
        vendorSelect.innerHTML = '<option value="All">All Vendors</option>' + vendors.map(v => `<option value="${v}" ${v === vendorFilter ? 'selected' : ''}>${v}</option>`).join('');
    }

    list.innerHTML = filtered.map(e => {
        const amount = parseAmount(e.amount);
        const advance = parseAmount(e.advance);
        const hasAttachment = e.attachment ? '<i class="fas fa-paperclip" style="color: var(--primary); margin-right: 4px;"></i>' : '';
        return `
        <tr>
            <td data-label="Expense No">${e.expenseNo || '-'}</td>
            <td data-label="Date">${e.date || '-'}</td>
            <td data-label="Category">${e.category || '-'}</td>
            <td data-label="Description">${e.description || '-'}</td>
            <td data-label="Vendor">${e.vendor || '-'}</td>
            <td data-label="Ref #">${e.reference || '-'}</td>
            <td data-label="Employee">${e.employeeName || '-'}</td>
            <td data-label="Payment By">${e.paymentBy || '-'}</td>
            <td data-label="Advance">₹ ${advance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td data-label="Amount">${hasAttachment}₹ ${amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td data-label="Actions" class="row-actions">
                <button class="action-btn" onclick="openEditExpenseModal('${e.id}')" title="Edit Expense"><i class="fas fa-edit"></i></button>
                ${e.attachment ? `<button class="action-btn" onclick="viewExpenseAttachment('${e.id}')" title="View Receipt"><i class="fas fa-file"></i></button>` : ''}
                <button class="action-btn" onclick="generateExpenseReceipt('${e.id}')" title="Generate Receipt PDF"><i class="fas fa-receipt"></i></button>
                <button class="action-btn" onclick="openExpenseVoucherViewer('${e.id}')" title="View Voucher${e.attachment ? ' & Attachment' : ''}"><i class="fas fa-eye"></i></button>
                <button class="action-btn" onclick="deleteExpense('${e.id}')" title="Delete Expense"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `;
    }).join('');
    if (window.ModernDropdown && window.ModernDropdown.init) {
        window.ModernDropdown.init(list);
    }
}

function renderPurchaseInvoices(data) {
    const list = document.getElementById('pinv-list');
    if (!list) return;

    const searchTerm = state.filters.pinv.toLowerCase();
    const filtered = data || state.purchaseInvoices.filter(inv => 
        inv.invoiceNo.toLowerCase().includes(searchTerm) || 
        inv.supplier.toLowerCase().includes(searchTerm)
    );

    list.innerHTML = filtered.map(inv => `
        <tr>
            <td>${inv.invoiceNo}</td>
            <td>${inv.date}</td>
            <td>${inv.supplier}</td>
            <td style="font-weight: bold;">₹ ${parseFloat(inv.total).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td style="color: var(--success-color)">₹ ${parseFloat(inv.paidAmount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td style="color: var(--danger-color)">₹ ${parseFloat(inv.pendingAmount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td><span class="status-badge status-${inv.status.toLowerCase()}">${inv.status}</span></td>
            <td>
                ${inv.attachment ? `<button class="action-btn" onclick="viewInvoicePDF('${inv.id}')" title="View PDF"><i class="fas fa-file-pdf"></i></button>` : ''}
                <button class="action-btn" onclick="viewPurchase('${inv.id}')" title="View/Print PDF"><i class="fas fa-eye"></i></button>
                <button class="action-btn" onclick="exportPurchaseToWord('${inv.id}')" title="Export to Word (.docx)" style="color: #2563eb;"><i class="fas fa-file-word"></i></button>
                <button class="action-btn" onclick="exportPurchaseToExcelInvoice('${inv.id}')" title="Export to Excel (.xlsx)" style="color: #16a34a;"><i class="fas fa-file-excel"></i></button>
                <button class="action-btn" onclick="openEditPurchaseInvoiceModal('${inv.id}')" title="Edit"><i class="fas fa-edit"></i></button>
                <button class="action-btn delete-btn" onclick="deletePurchaseInvoice('${inv.id}')" title="Delete"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function renderSaleInvoices(data) {
    const list = document.getElementById('sinv-list');
    if (!list) return;

    const searchTerm = state.filters.sinv.toLowerCase();
    const filtered = data || state.saleInvoices.filter(inv => 
        inv.invoiceNo.toLowerCase().includes(searchTerm) || 
        inv.customer.toLowerCase().includes(searchTerm)
    );

    list.innerHTML = filtered.map(inv => `
        <tr>
            <td>${inv.invoiceNo}</td>
            <td>${inv.date}</td>
            <td>${inv.customer}</td>
            <td style="font-weight: bold;">₹ ${parseFloat(inv.total).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td style="color: var(--success-color)">₹ ${parseFloat(inv.receivedAmount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td style="color: var(--danger-color)">₹ ${parseFloat(inv.pendingAmount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td><span class="status-badge status-${inv.status.toLowerCase()}">${inv.status}</span></td>
            <td>
                ${inv.attachment ? `<button class="action-btn" onclick="viewSaleInvoicePDF('${inv.id}')" title="View PDF"><i class="fas fa-file-pdf"></i></button>` : ''}
                <button class="action-btn" onclick="viewSale('${inv.id}')" title="View/Print PDF"><i class="fas fa-eye"></i></button>
                <button class="action-btn" onclick="exportSaleToWord('${inv.id}')" title="Export to Word (.docx)" style="color: #2563eb;"><i class="fas fa-file-word"></i></button>
                <button class="action-btn" onclick="exportSaleToExcelInvoice('${inv.id}')" title="Export to Excel (.xlsx)" style="color: #16a34a;"><i class="fas fa-file-excel"></i></button>
                <button class="action-btn" onclick="openEditSaleInvoiceModal('${inv.id}')" title="Edit"><i class="fas fa-edit"></i></button>
                <button class="action-btn delete-btn" onclick="deleteSaleInvoice('${inv.id}')" title="Delete"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

window.viewInvoicePDF = (id) => {
    const inv = state.purchaseInvoices.find(i => i.id === id);
    if (!inv || !inv.attachment) {
        showToast('No attachment found', 'error');
        return;
    }

    try {
        const base64Data = inv.attachment.split(',')[1] || inv.attachment;
        const bin = atob(base64Data);
        const len = bin.length;
        const arr = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            arr[i] = bin.charCodeAt(i);
        }
        const blob = new Blob([arr], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
    } catch (e) {
        console.error('Error opening PDF:', e);
        showToast('Failed to open PDF document', 'error');
    }
};

window.viewSaleInvoicePDF = (id) => {
    const inv = state.saleInvoices.find(i => i.id === id);
    if (!inv || !inv.attachment) {
        showToast('No attachment found', 'error');
        return;
    }

    try {
        // Handle images differently from PDF
        if (inv.attachment.startsWith('data:image')) {
            // It's an image, create an object URL directly from a fetch, or just open base64
            // Since base64 image urls can be large, we can create a blob
            fetch(inv.attachment)
                .then(res => res.blob())
                .then(blob => {
                    const url = URL.createObjectURL(blob);
                    window.open(url, '_blank');
                });
            return;
        }

        const base64Data = inv.attachment.split(',')[1] || inv.attachment;
        const bin = atob(base64Data);
        const len = bin.length;
        const arr = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            arr[i] = bin.charCodeAt(i);
        }
        const blob = new Blob([arr], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
    } catch (e) {
        console.error('Error opening Attachment:', e);
        showToast('Failed to open attachment document', 'error');
    }
};

// ============================================================
// Document Numbering — Prefix Manager (Settings)
// ============================================================
const DOC_NUMBER_SETTINGS_ID = 'document_number_settings';

const DOC_NUMBER_MODULES = [
    { key: 'sales_invoice',   label: 'Sales Invoice',    icon: 'fa-file-invoice',      defaultPrefix: 'INV-', defaultStart: 1 },
    { key: 'purchase',        label: 'Purchase',         icon: 'fa-truck',             defaultPrefix: 'PUR-', defaultStart: 1 },
    { key: 'quotation',       label: 'Quotations',       icon: 'fa-file-alt',          defaultPrefix: 'QT-',  defaultStart: 1 },
    { key: 'expenses',        label: 'Expenses',         icon: 'fa-receipt',           defaultPrefix: 'EXP-', defaultStart: 1 },
    { key: 'sales_order',     label: 'Sales Orders',     icon: 'fa-shopping-cart',     defaultPrefix: 'SO-',  defaultStart: 1 },
    { key: 'purchase_order',  label: 'Purchase Orders',  icon: 'fa-clipboard-list',    defaultPrefix: 'PO-',  defaultStart: 1 },
    { key: 'credit_note',     label: 'Credit Notes',     icon: 'fa-minus-square',      defaultPrefix: 'CN-',  defaultStart: 1 },
    { key: 'debit_note',      label: 'Debit Notes',      icon: 'fa-plus-square',       defaultPrefix: 'DN-',  defaultStart: 1 },
    { key: 'payment_receipt', label: 'Payment Receipts', icon: 'fa-money-check-alt',   defaultPrefix: 'REC-', defaultStart: 1 },
    { key: 'payment_voucher', label: 'Payment Vouchers', icon: 'fa-money-bill-wave',   defaultPrefix: 'VCH-', defaultStart: 1 }
];

function docNumberModuleMeta(moduleKey) {
    return DOC_NUMBER_MODULES.find(m => m.key === moduleKey) || { key: moduleKey, label: moduleKey, defaultPrefix: '', defaultStart: 1 };
}

function defaultDocNumberConfig(moduleKey) {
    const meta = docNumberModuleMeta(moduleKey);
    return { prefix: meta.defaultPrefix || '', startingNumber: meta.defaultStart || 1, currentNumber: 0, enabled: true };
}

function normalizeDocNumberConfig(cfg, moduleKey) {
    const d = defaultDocNumberConfig(moduleKey);
    if (!cfg) return d;
    return {
        prefix: cfg.prefix ?? d.prefix,
        startingNumber: isNaN(parseInt(cfg.startingNumber)) ? d.startingNumber : parseInt(cfg.startingNumber),
        currentNumber: isNaN(parseInt(cfg.currentNumber)) ? 0 : parseInt(cfg.currentNumber),
        enabled: cfg.enabled !== false
    };
}

function getDocNumberConfig(moduleKey) {
    const saved = (state.documentNumberSettings || {})[moduleKey];
    return normalizeDocNumberConfig(saved, moduleKey);
}

function computeNextDocNumber(cfg) {
    const start = parseInt(cfg.startingNumber);
    const cur = parseInt(cfg.currentNumber) || 0;
    const safeStart = isNaN(start) ? 1 : start;
    return Math.max(safeStart, cur + 1);
}

function formatDocNumber(cfg, n) {
    if (cfg.enabled === false) return String(n);
    return `${cfg.prefix || ''}${n}`;
}

function peekNextDocumentNumber(moduleKey) {
    const cfg = getDocNumberConfig(moduleKey);
    return formatDocNumber(cfg, computeNextDocNumber(cfg));
}

function extractTrailingNumber(str) {
    if (str === null || str === undefined) return 0;
    const m = String(str).match(/(\d+)\s*$/);
    if (!m) return 0;
    // Ignore long timestamp-like digit runs (e.g. INV-1712345678901) so they don't poison sequences
    if (m[1].length > 7) return 0;
    return parseInt(m[1], 10) || 0;
}

function maxTrailingNumber(values) {
    let max = 0;
    (values || []).forEach(v => { const n = extractTrailingNumber(v); if (n > max) max = n; });
    return max;
}

async function loadDocNumberSettingsDoc() {
    try {
        return await db.company.get(DOC_NUMBER_SETTINGS_ID);
    } catch (e) {
        if (e.status === 404) return { _id: DOC_NUMBER_SETTINGS_ID, type: 'document_number_settings', modules: {} };
        throw e;
    }
}

async function updateDocNumberConfig(moduleKey, updater) {
    for (let attempt = 0; attempt < 5; attempt++) {
        try {
            const doc = await loadDocNumberSettingsDoc();
            const modules = doc.modules || {};
            const current = normalizeDocNumberConfig(modules[moduleKey], moduleKey);
            const updated = updater({ ...current }) || current;
            modules[moduleKey] = updated;
            doc.modules = modules;
            doc.type = 'document_number_settings';
            await db.company.put(doc);
            state.documentNumberSettings = modules;
            return updated;
        } catch (e) {
            if (e.status === 409 && attempt < 4) continue;
            throw e;
        }
    }
    throw new Error('Failed to update document number settings');
}

async function seedDocumentNumberDefaults() {
    try {
        const doc = await loadDocNumberSettingsDoc();
        const modules = doc.modules || {};
        let changed = false;

        const seedCurrent = {
            sales_invoice: maxTrailingNumber((state.sales || []).map(s => s.id)),
            purchase: maxTrailingNumber((state.purchases || []).map(p => p.id))
        };

        DOC_NUMBER_MODULES.forEach(meta => {
            if (!modules[meta.key]) {
                const cfg = defaultDocNumberConfig(meta.key);
                if (seedCurrent[meta.key]) cfg.currentNumber = seedCurrent[meta.key];
                modules[meta.key] = cfg;
                changed = true;
            } else {
                modules[meta.key] = normalizeDocNumberConfig(modules[meta.key], meta.key);
            }
        });

        state.documentNumberSettings = modules;
        if (changed) {
            doc.modules = modules;
            doc.type = 'document_number_settings';
            await db.company.put(doc);
        }
    } catch (e) {
        console.error('Failed to seed document number defaults:', e);
    }
}

async function allocateDocumentNumber(moduleKey) {
    let allocated = null;
    try {
        await updateDocNumberConfig(moduleKey, cfg => {
            const next = computeNextDocNumber(cfg);
            cfg.currentNumber = next;
            allocated = formatDocNumber(cfg, next);
            return cfg;
        });
        return allocated;
    } catch (e) {
        console.error(`Failed to allocate document number for ${moduleKey}:`, e);
        // Fallback: derive from in-memory config so document creation never hard-fails
        const cfg = getDocNumberConfig(moduleKey);
        const next = computeNextDocNumber(cfg);
        cfg.currentNumber = next;
        state.documentNumberSettings = state.documentNumberSettings || {};
        state.documentNumberSettings[moduleKey] = cfg;
        return formatDocNumber(cfg, next);
    }
}

async function advanceCounterPastNumber(moduleKey, numberStr) {
    const n = extractTrailingNumber(numberStr);
    if (!n) return;
    try {
        await updateDocNumberConfig(moduleKey, cfg => {
            if (n > (parseInt(cfg.currentNumber) || 0)) cfg.currentNumber = n;
            return cfg;
        });
    } catch (e) {
        console.error(`Failed to advance counter for ${moduleKey}:`, e);
    }
}

// Sales Module Implementation
function getNextInvoiceNumber() {
    return peekNextDocumentNumber('sales_invoice');
}

// ============================================================
// Settings — Prefix Manager UI
// ============================================================
let editingDocNumberModule = null;

function renderSettings() {
    // Default to prefix manager tab
    const prefixTab = document.getElementById('settings-tab-prefix');
    const templateTab = document.getElementById('settings-tab-template');
    const prefixBtn = document.querySelector('.settings-tab-btn[data-tab="settings-tab-prefix"]');
    const templateBtn = document.querySelector('.settings-tab-btn[data-tab="settings-tab-template"]');
    
    if (prefixTab) prefixTab.classList.remove('hidden');
    if (templateTab) templateTab.classList.add('hidden');
    if (prefixBtn) prefixBtn.classList.add('active');
    if (templateBtn) templateBtn.classList.remove('active');
    
    renderPrefixManager();
}

function renderPrefixManager() {
    const tbody = document.getElementById('prefix-manager-list');
    if (!tbody) return;
    tbody.innerHTML = DOC_NUMBER_MODULES.map(meta => prefixManagerRowHtml(meta)).join('');
    if (window.ModernDropdown && window.ModernDropdown.init) {
        window.ModernDropdown.init(tbody);
    }
}

function prefixManagerRowHtml(meta) {
    const cfg = getDocNumberConfig(meta.key);
    const isEditing = editingDocNumberModule === meta.key;
    const currentDisplay = (cfg.currentNumber > 0)
        ? formatDocNumber(cfg, cfg.currentNumber)
        : '<span class="text-muted">Not started</span>';
    const preview = formatDocNumber(cfg, computeNextDocNumber(cfg));

    if (isEditing) {
        return `<tr data-module="${meta.key}">
            <td data-label="Module"><span class="prefix-module-label"><i class="fas ${meta.icon}"></i>${meta.label}</span></td>
            <td data-label="Prefix"><input type="text" class="prefix-input" id="prefix-${meta.key}" value="${escapeHtml(cfg.prefix || '')}" placeholder="(none)" oninput="updateDocNumberPreview('${meta.key}')"></td>
            <td data-label="Starting Number"><input type="number" class="prefix-input prefix-start-input" id="start-${meta.key}" value="${cfg.startingNumber}" min="0" step="1" oninput="updateDocNumberPreview('${meta.key}')"></td>
            <td data-label="Current Number" class="prefix-current-value">${currentDisplay}</td>
            <td data-label="Preview (Next)"><span class="prefix-preview-value" id="preview-${meta.key}">${preview}</span></td>
            <td data-label="Status"><label class="prefix-enable-toggle"><input type="checkbox" id="enabled-${meta.key}" ${cfg.enabled ? 'checked' : ''} onchange="updateDocNumberPreview('${meta.key}')"> Enabled</label></td>
            <td data-label="Action"><div class="prefix-row-actions">
                <button class="btn-primary" style="width:auto;padding:0.4rem 0.8rem;" onclick="saveDocNumberRow('${meta.key}')"><i class="fas fa-save"></i> Save</button>
                <button class="btn-secondary" style="width:auto;padding:0.4rem 0.8rem;" onclick="cancelDocNumberRow('${meta.key}')">Cancel</button>
            </div></td>
        </tr>`;
    }

    const statusBadge = cfg.enabled
        ? '<span class="prefix-status-badge prefix-status-enabled">Enabled</span>'
        : '<span class="prefix-status-badge prefix-status-disabled">Disabled</span>';

    return `<tr data-module="${meta.key}">
        <td data-label="Module"><span class="prefix-module-label"><i class="fas ${meta.icon}"></i>${meta.label}</span></td>
        <td data-label="Prefix">${cfg.prefix ? escapeHtml(cfg.prefix) : '<span class="text-muted">(none)</span>'}</td>
        <td data-label="Starting Number">${cfg.startingNumber}</td>
        <td data-label="Current Number" class="prefix-current-value">${currentDisplay}</td>
        <td data-label="Preview (Next)"><span class="prefix-preview-value">${preview}</span></td>
        <td data-label="Status">${statusBadge}</td>
        <td data-label="Action"><div class="prefix-row-actions">
            <button class="btn-secondary" style="width:auto;padding:0.4rem 0.8rem;" onclick="editDocNumberRow('${meta.key}')"><i class="fas fa-edit"></i> Edit</button>
        </div></td>
    </tr>`;
}

window.editDocNumberRow = (key) => {
    editingDocNumberModule = key;
    renderPrefixManager();
};

window.cancelDocNumberRow = () => {
    editingDocNumberModule = null;
    renderPrefixManager();
};

window.updateDocNumberPreview = (key) => {
    const previewEl = document.getElementById(`preview-${key}`);
    if (!previewEl) return;
    const cfg = getDocNumberConfig(key);
    const prefixEl = document.getElementById(`prefix-${key}`);
    const startEl = document.getElementById(`start-${key}`);
    const enabledEl = document.getElementById(`enabled-${key}`);
    if (prefixEl) cfg.prefix = prefixEl.value;
    if (startEl) cfg.startingNumber = parseInt(startEl.value);
    if (enabledEl) cfg.enabled = enabledEl.checked;
    previewEl.textContent = formatDocNumber(cfg, computeNextDocNumber(cfg));
};

window.saveDocNumberRow = async (key) => {
    const prefixEl = document.getElementById(`prefix-${key}`);
    const startEl = document.getElementById(`start-${key}`);
    const enabledEl = document.getElementById(`enabled-${key}`);
    const meta = docNumberModuleMeta(key);

    const prefix = prefixEl ? prefixEl.value.trim() : '';
    const startingRaw = startEl ? startEl.value.trim() : '';
    const startingNumber = startingRaw === '' ? NaN : parseInt(startingRaw, 10);
    const enabled = enabledEl ? enabledEl.checked : true;

    if (prefix && !/^[A-Za-z0-9\-_\/\. ]+$/.test(prefix)) {
        showToast('Prefix may only contain letters, numbers, hyphens, slashes, underscores, dots and spaces.', 'error');
        return;
    }
    if (isNaN(startingNumber) || startingNumber < 0) {
        showToast('Starting number must be a valid number (0 or greater).', 'error');
        return;
    }

    const existing = getDocNumberConfig(key);
    if (startingNumber !== existing.startingNumber && existing.currentNumber > 0) {
        const ok = confirm(`The ${meta.label} numbering sequence has already started (current: ${formatDocNumber(existing, existing.currentNumber)}). Changing the starting number to ${startingNumber} will affect only new documents. Existing document numbers will not change and duplicates will be prevented. Continue?`);
        if (!ok) return;
    }

    try {
        await updateDocNumberConfig(key, cfg => {
            cfg.prefix = prefix;
            cfg.startingNumber = startingNumber;
            cfg.enabled = enabled;
            // currentNumber is preserved — never reset, to prevent duplicates
            return cfg;
        });
        editingDocNumberModule = null;
        renderPrefixManager();
        showToast(`${meta.label} numbering updated. Next: ${peekNextDocumentNumber(key)}`);
    } catch (e) {
        console.error('Failed to save document number config:', e);
        showToast('Failed to save numbering settings', 'error');
    }
};

// ============================================================
// Template Manager
// ============================================================

// Document Types Configuration
const TEMPLATE_DOC_TYPES = [
    { key: 'sales_invoice', label: 'Sales Invoice', icon: 'fa-file-invoice' },
    { key: 'purchase_invoice', label: 'Purchase Invoice', icon: 'fa-file-invoice-dollar' },
    { key: 'quotation', label: 'Quotation', icon: 'fa-file-alt' },
    { key: 'sales_order', label: 'Sales Order', icon: 'fa-shopping-cart' },
    { key: 'purchase_order', label: 'Purchase Order', icon: 'fa-truck' },
    { key: 'expense_voucher', label: 'Expense Debit Voucher', icon: 'fa-receipt' },
    { key: 'payment_receipt', label: 'Payment Receipt', icon: 'fa-money-check-alt' },
    { key: 'payment_voucher', label: 'Payment Voucher', icon: 'fa-money-bill' },
    { key: 'credit_note', label: 'Credit Note', icon: 'fa-credit-card' },
    { key: 'debit_note', label: 'Debit Note', icon: 'fa-file-contract' }
];

// Template Designs Configuration
const TEMPLATE_DESIGNS = {
    classic_professional: {
        id: 'classic_professional',
        name: 'Classic Professional',
        description: 'Traditional accounting document design with clean white background, structured item table, and professional business appearance.',
        category: 'invoice',
        compatibleTypes: ['sales_invoice', 'purchase_invoice', 'quotation', 'sales_order', 'purchase_order', 'credit_note', 'debit_note'],
        previewIcon: 'fa-file-alt',
        previewColor: '#4f46e5'
    },
    modern_business: {
        id: 'modern_business',
        name: 'Modern Business',
        description: 'Modern layout with clean spacing, professional typography, highlighted invoice number and date, and clearly highlighted grand total.',
        category: 'invoice',
        compatibleTypes: ['sales_invoice', 'purchase_invoice', 'quotation', 'sales_order', 'purchase_order', 'credit_note', 'debit_note'],
        previewIcon: 'fa-file-invoice',
        previewColor: '#06b6d4'
    },
    corporate_premium: {
        id: 'corporate_premium',
        name: 'Corporate Premium',
        description: 'Corporate-style header with strong typography, professional color combinations, structured billing/shipping info, and detailed tax breakdown.',
        category: 'invoice',
        compatibleTypes: ['sales_invoice', 'purchase_invoice', 'quotation', 'sales_order', 'purchase_order', 'credit_note', 'debit_note'],
        previewIcon: 'fa-building',
        previewColor: '#7c3aed'
    },
    minimal_professional: {
        id: 'minimal_professional',
        name: 'Minimal Professional',
        description: 'Simple and clean layout with white background, thin table borders, compact document information, and minimal decorative elements.',
        category: 'invoice',
        compatibleTypes: ['sales_invoice', 'purchase_invoice', 'quotation', 'sales_order', 'purchase_order', 'credit_note', 'debit_note'],
        previewIcon: 'fa-minus',
        previewColor: '#10b981'
    },
    traditional_accounting: {
        id: 'traditional_accounting',
        name: 'Traditional Accounting',
        description: 'Traditional accounting document appearance with clearly divided sections, box-style tables, formal headings, and signature areas.',
        category: 'invoice',
        compatibleTypes: ['sales_invoice', 'purchase_invoice', 'quotation', 'sales_order', 'purchase_order', 'credit_note', 'debit_note'],
        previewIcon: 'fa-calculator',
        previewColor: '#f59e0b'
    },
    expense_voucher_vertical: {
        id: 'expense_voucher_vertical',
        name: 'Professional Expense Debit Voucher (Vertical)',
        description: 'Professional expense debit voucher in A4 portrait (vertical) with a clean structured layout, particulars and amount table, amount in words, and signature sections. Fully customizable.',
        category: 'voucher',
        compatibleTypes: ['expense_voucher'],
        previewIcon: 'fa-receipt',
        previewColor: '#1d4ed8'
    },
    expense_voucher_horizontal: {
        id: 'expense_voucher_horizontal',
        name: 'Professional Expense Debit Voucher (Horizontal)',
        description: 'Professional expense debit voucher in A4 landscape (horizontal) wide layout with a spread-out header, particulars and amount table, amount in words, and signature sections. Fully customizable.',
        category: 'voucher',
        compatibleTypes: ['expense_voucher'],
        previewIcon: 'fa-receipt',
        previewColor: '#0f766e'
    },
    payment_voucher_vertical: {
        id: 'payment_voucher_vertical',
        name: 'Professional Payment Voucher (Vertical)',
        description: 'Professional payment voucher in A4 portrait (vertical) with a polished structured layout, particulars and amount table, amount in words, and signature sections. Fully customizable.',
        category: 'voucher',
        compatibleTypes: ['payment_voucher'],
        previewIcon: 'fa-money-bill',
        previewColor: '#6d28d9'
    },
    payment_voucher_horizontal: {
        id: 'payment_voucher_horizontal',
        name: 'Professional Payment Voucher (Horizontal)',
        description: 'Professional payment voucher in A4 landscape (horizontal) wide layout with a spread-out header, particulars and amount table, amount in words, and signature sections. Fully customizable.',
        category: 'voucher',
        compatibleTypes: ['payment_voucher'],
        previewIcon: 'fa-money-bill',
        previewColor: '#047857'
    }
};


// ─── Template Design Engine ─────────────────────────────────────
// Single source of truth: the SAME builder (buildInvoiceSheet /
// buildReceiptSheet / buildVoucherSheet), the SAME populator and the
// SAME generated CSS are used for the on-screen Preview, for Print
// and for PDF generation, so Preview === PDF === Print by construction.

const DOC_FONT_STACKS = {
    'Inter': "'Inter','Segoe UI',Arial,sans-serif",
    'Georgia': "Georgia,'Times New Roman',serif",
    'Arial': "Arial,Helvetica,sans-serif",
    'Times New Roman': "'Times New Roman',Times,serif",
    'Courier New': "'Courier New',Courier,monospace",
    'Verdana': "Verdana,Geneva,sans-serif",
    'Tahoma': "Tahoma,Geneva,sans-serif",
    'Trebuchet MS': "'Trebuchet MS','Segoe UI',sans-serif",
    'Segoe UI': "'Segoe UI','Segoe UI Variable',Inter,Arial,sans-serif",
    'Calibri': "Calibri,'Segoe UI',Arial,sans-serif",
    'Cambria': "Cambria,'Palatino Linotype',Georgia,serif",
    'Consolas': "Consolas,'Courier New',monospace",
    'Palatino Linotype': "'Palatino Linotype','Book Antiqua',Palatino,Georgia,serif",
    'Poppins': "'Poppins',Inter,'Segoe UI',Arial,sans-serif",
    'Roboto': "'Roboto',Arial,'Segoe UI',sans-serif",
    'Open Sans': "'Open Sans',Inter,Arial,sans-serif",
    'Lato': "'Lato',Inter,Arial,sans-serif",
    'Montserrat': "'Montserrat',Inter,Arial,sans-serif",
    'Playfair Display': "'Playfair Display',Georgia,'Times New Roman',serif",
    'Merriweather': "'Merriweather',Georgia,'Times New Roman',serif",
    'EB Garamond': "'EB Garamond',Georgia,'Times New Roman',serif",
    'Roboto Mono': "'Roboto Mono',Consolas,'Courier New',monospace"
};

const BASE_TEMPLATE_DESIGN = {
    colors: { pageBg: '#ffffff', headerBg: '#f8fafc', sectionBg: '#e2e8f0', text: '#1e293b', muted: '#475569', title: '#0f172a', accent: '#334155', border: '#94a3b8', tableHeaderBg: '#f1f5f9', tableHeaderText: '#334155', totalBg: '#ffffff', totalText: '#0f172a', altRowBg: '#f8fafc' },
    fonts: { family: 'Inter', bodySize: 9, titleSize: 15, companySize: 15, tableSize: 8.5, headerSize: 8, titleWeight: 700, companyWeight: 800, headerWeight: 700 },
    borders: { style: 'solid', width: 1, radius: 4 },
    layout: { pageMarginMm: 8, contentPadding: 0, sectionPadding: 12, lineHeight: 1.4, titleAlign: 'center', headerAlign: 'right', tableAlign: 'center', cellPadY: 7, cellPadX: 5, orientation: 'portrait' },
    voucher: { showCompanyName: true, showLegalName: true, signatureSpaceMm: 8, showCashier: true, showApproved: true, showReceiver: true, detailsPosition: 'right' },
    table: { headerAlign: 'center', descWidth: 0, alternateRows: true, serialWidth: 0, hsnWidth: 0, qtyWidth: 0, rateWidth: 0, taxWidth: 0, amountWidth: 0, particularsWidth: 0, cellLineHeight: 0, headerTransform: 'none', headings: { serial: '#', description: 'Description of Goods', hsn: 'HSN/SAC', qty: 'Qty', rate: 'Rate', cgst: 'CGST %', sgst: 'SGST %', igst: 'IGST %', amount: 'Amount' } },
    headerFooter: { showLogo: true, showBank: true, showQr: true, showSignature: true, logoHeight: 65, companyName: '', legalName: '', address: '', contact: '', website: '', docTitle: '', footerNote: '', signatureLabel: '' }
};

const TEMPLATE_PRESET_DESIGNS = {
    classic_professional: {
        colors: { headerBg: '#ffffff', sectionBg: '#f5f5f5', title: '#1a1a2e', accent: '#333333', border: '#cccccc', tableHeaderBg: '#f5f5f5', tableHeaderText: '#1e293b', totalBg: '#ffffff', altRowBg: '#f5f5f5' },
        fonts: { family: 'Georgia', companyWeight: 700 },
        table: { alternateRows: false }
    },
    modern_business: {
        colors: { title: '#4f46e5', accent: '#4f46e5', headerBg: '#f1f5f9', sectionBg: '#e2e8f0', border: '#e2e8f0', tableHeaderBg: '#1e293b', tableHeaderText: '#ffffff', totalBg: '#4f46e5', totalText: '#ffffff', altRowBg: '#f8fafc' },
        fonts: { titleWeight: 800, companyWeight: 800 },
        borders: { radius: 8 }
    },
    corporate_premium: {
        colors: { title: '#1a1a2e', accent: '#7c3aed', headerBg: '#ffffff', sectionBg: '#ede9fe', border: '#c4b5fd', tableHeaderBg: '#4c1d95', tableHeaderText: '#ffffff', totalBg: '#faf5ff', totalText: '#4c1d95', altRowBg: '#faf5ff' },
        fonts: { family: 'Georgia', titleSize: 16, companySize: 20 }
    },
    minimal_professional: {
        colors: { title: '#64748b', accent: '#94a3b8', headerBg: '#ffffff', sectionBg: '#f8fafc', border: '#e2e8f0', tableHeaderBg: '#ffffff', tableHeaderText: '#64748b', totalBg: '#ffffff', totalText: '#1e293b', altRowBg: '#ffffff' },
        fonts: { titleSize: 12, titleWeight: 400, companyWeight: 600, headerSize: 7.5 },
        borders: { radius: 0 },
        layout: { titleAlign: 'left' },
        table: { alternateRows: false }
    },
    traditional_accounting: {
        colors: { title: '#111111', accent: '#333333', headerBg: '#f5f5f5', sectionBg: '#f5f5f5', border: '#333333', tableHeaderBg: '#333333', tableHeaderText: '#ffffff', totalBg: '#f5f5f5', totalText: '#111111', altRowBg: '#f5f5f5' },
        fonts: { family: 'Courier New', companyWeight: 700 },
        borders: { width: 2, radius: 0 },
        table: { alternateRows: false }
    },
    expense_voucher_vertical: {
        colors: { pageBg: '#ffffff', headerBg: '#f8fafc', sectionBg: '#dbeafe', text: '#1e293b', muted: '#475569', title: '#0f172a', accent: '#1d4ed8', border: '#bfdbfe', tableHeaderBg: '#1d4ed8', tableHeaderText: '#ffffff', totalBg: '#eff6ff', totalText: '#1e3a8a', altRowBg: '#f8fafc' },
        fonts: { family: 'Inter', bodySize: 10, titleSize: 18, companySize: 19, tableSize: 10, headerSize: 9.5, titleWeight: 800, companyWeight: 800, headerWeight: 700 },
        borders: { width: 1, radius: 6 },
        layout: { orientation: 'portrait', headerAlign: 'right', titleAlign: 'center', sectionPadding: 14, cellPadY: 8, cellPadX: 6 },
        table: { headerAlign: 'left', alternateRows: false, particularsWidth: 72, headings: { description: 'PARTICULARS', amount: 'AMOUNT' } }
    },
    expense_voucher_horizontal: {
        colors: { pageBg: '#ffffff', headerBg: '#f0fdfa', sectionBg: '#ccfbf1', text: '#134e4a', muted: '#475569', title: '#042f2e', accent: '#0f766e', border: '#99f6e4', tableHeaderBg: '#0f766e', tableHeaderText: '#ffffff', totalBg: '#f0fdfa', totalText: '#115e59', altRowBg: '#f0fdfa' },
        fonts: { family: 'Poppins', bodySize: 10, titleSize: 17, companySize: 17, tableSize: 10, headerSize: 9.5, titleWeight: 700, companyWeight: 700, headerWeight: 600 },
        borders: { width: 1, radius: 4 },
        layout: { orientation: 'landscape', headerAlign: 'right', titleAlign: 'left', sectionPadding: 12, cellPadY: 7, cellPadX: 8 },
        voucher: { signatureSpaceMm: 5 },
        table: { headerAlign: 'left', alternateRows: true, particularsWidth: 78, headings: { description: 'PARTICULARS', amount: 'AMOUNT' } }
    },
    payment_voucher_vertical: {
        colors: { pageBg: '#ffffff', headerBg: '#faf5ff', sectionBg: '#ede9fe', text: '#2e1065', muted: '#475569', title: '#2e1065', accent: '#6d28d9', border: '#ddd6fe', tableHeaderBg: '#5b21b6', tableHeaderText: '#ffffff', totalBg: '#f5f3ff', totalText: '#4c1d95', altRowBg: '#faf5ff' },
        fonts: { family: 'Lato', bodySize: 10, titleSize: 18, companySize: 18, tableSize: 10, headerSize: 9.5, titleWeight: 800, companyWeight: 800, headerWeight: 700 },
        borders: { width: 1.5, radius: 6 },
        layout: { orientation: 'portrait', headerAlign: 'right', titleAlign: 'center', sectionPadding: 14, cellPadY: 8, cellPadX: 6 },
        table: { headerAlign: 'left', alternateRows: false, particularsWidth: 72, headings: { description: 'PARTICULARS', amount: 'AMOUNT' } }
    },
    payment_voucher_horizontal: {
        colors: { pageBg: '#ffffff', headerBg: '#ecfdf5', sectionBg: '#d1fae5', text: '#064e3b', muted: '#475569', title: '#022c22', accent: '#047857', border: '#a7f3d0', tableHeaderBg: '#047857', tableHeaderText: '#ffffff', totalBg: '#ecfdf5', totalText: '#065f46', altRowBg: '#f0fdf9' },
        fonts: { family: 'Roboto', bodySize: 10, titleSize: 17, companySize: 17, tableSize: 10.5, headerSize: 9.5, titleWeight: 700, companyWeight: 700, headerWeight: 700 },
        borders: { width: 1, radius: 8 },
        layout: { orientation: 'landscape', headerAlign: 'right', titleAlign: 'left', sectionPadding: 12, cellPadY: 7, cellPadX: 8 },
        voucher: { signatureSpaceMm: 5 },
        table: { headerAlign: 'left', alternateRows: true, particularsWidth: 78, headings: { description: 'PARTICULARS', amount: 'AMOUNT' } }
    }
};

function cloneDocDesign(d) { return JSON.parse(JSON.stringify(d)); }

function mergeDocDesign(target, src) {
    if (!src || typeof src !== 'object') return target;
    Object.keys(src).forEach(k => {
        if (src[k] && typeof src[k] === 'object' && !Array.isArray(src[k]) && target[k] && typeof target[k] === 'object') mergeDocDesign(target[k], src[k]);
        else target[k] = src[k];
    });
    return target;
}

function sanitizeDocDesign(d) {
    const hexRe = /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/;
    const num = (v, min, max, fb) => { const n = parseFloat(v); return isFinite(n) ? Math.min(max, Math.max(min, n)) : fb; };
    const col = (v, fb) => (typeof v === 'string' && (hexRe.test(v.trim()) || v.trim() === 'transparent')) ? v.trim() : fb;
    const weights = [300, 400, 500, 600, 700, 800, 900];
    Object.keys(d.colors).forEach(k => { d.colors[k] = col(d.colors[k], BASE_TEMPLATE_DESIGN.colors[k]); });
    if (!(d.fonts.family in DOC_FONT_STACKS)) d.fonts.family = 'Inter';
    d.fonts.bodySize = num(d.fonts.bodySize, 7, 14, 9);
    d.fonts.titleSize = num(d.fonts.titleSize, 10, 28, 15);
    d.fonts.companySize = num(d.fonts.companySize, 10, 30, 15);
    d.fonts.tableSize = num(d.fonts.tableSize, 7, 14, 8.5);
    d.fonts.headerSize = num(d.fonts.headerSize, 7, 12, 8);
    ['titleWeight', 'companyWeight', 'headerWeight'].forEach(k => { if (!weights.includes(Number(d.fonts[k]))) d.fonts[k] = BASE_TEMPLATE_DESIGN.fonts[k]; else d.fonts[k] = Number(d.fonts[k]); });
    if (!['solid', 'dashed', 'dotted', 'double', 'none'].includes(d.borders.style)) d.borders.style = 'solid';
    d.borders.width = num(d.borders.width, 0, 4, 1);
    d.borders.radius = num(d.borders.radius, 0, 20, 4);
    d.layout.pageMarginMm = num(d.layout.pageMarginMm, 0, 25, 8);
    d.layout.contentPadding = num(d.layout.contentPadding, 0, 40, 0);
    d.layout.sectionPadding = num(d.layout.sectionPadding, 4, 32, 12);
    d.layout.lineHeight = num(d.layout.lineHeight, 1, 2, 1.4);
    d.layout.cellPadY = num(d.layout.cellPadY, 2, 16, 7);
    d.layout.cellPadX = num(d.layout.cellPadX, 2, 16, 5);
    ['titleAlign', 'headerAlign', 'tableAlign'].forEach(k => { if (!['left', 'center', 'right'].includes(d.layout[k])) d.layout[k] = BASE_TEMPLATE_DESIGN.layout[k]; });
    if (!['portrait', 'landscape'].includes(d.layout.orientation)) d.layout.orientation = 'portrait';
    if (!d.voucher || typeof d.voucher !== 'object' || Array.isArray(d.voucher)) d.voucher = { ...BASE_TEMPLATE_DESIGN.voucher };
    d.voucher.showLegalName = d.voucher.showLegalName !== false;
    d.voucher.showCompanyName = d.voucher.showCompanyName !== false;
    if (!['right', 'left'].includes(d.voucher.detailsPosition)) d.voucher.detailsPosition = 'right';
    d.voucher.showCashier = d.voucher.showCashier !== false;
    d.voucher.showApproved = d.voucher.showApproved !== false;
    d.voucher.showReceiver = d.voucher.showReceiver !== false;
    d.voucher.signatureSpaceMm = num(d.voucher.signatureSpaceMm, 0, 40, 8);
    if (!['left', 'center', 'right'].includes(d.table.headerAlign)) d.table.headerAlign = 'center';
    d.table.descWidth = num(d.table.descWidth, 0, 60, 0);
    d.table.serialWidth = num(d.table.serialWidth, 0, 15, 0);
    d.table.hsnWidth = num(d.table.hsnWidth, 0, 30, 0);
    d.table.qtyWidth = num(d.table.qtyWidth, 0, 20, 0);
    d.table.rateWidth = num(d.table.rateWidth, 0, 25, 0);
    d.table.taxWidth = num(d.table.taxWidth, 0, 20, 0);
    d.table.amountWidth = num(d.table.amountWidth, 0, 30, 0);
    { const pw = parseFloat(d.table.particularsWidth); d.table.particularsWidth = (isFinite(pw) && pw > 0) ? Math.min(90, Math.max(50, pw)) : 0; }
    d.table.cellLineHeight = num(d.table.cellLineHeight, 0, 2, 0);
    if (!['none', 'uppercase', 'lowercase'].includes(d.table.headerTransform)) d.table.headerTransform = 'none';
    if (!d.table.headings || typeof d.table.headings !== 'object' || Array.isArray(d.table.headings)) {
        d.table.headings = { ...BASE_TEMPLATE_DESIGN.table.headings };
    } else {
        Object.keys(BASE_TEMPLATE_DESIGN.table.headings).forEach(k => {
            const v = d.table.headings[k];
            d.table.headings[k] = (typeof v === 'string') ? v.trim().slice(0, 60) : BASE_TEMPLATE_DESIGN.table.headings[k];
        });
    }
    d.table.alternateRows = d.table.alternateRows === true;
    ['showLogo', 'showBank', 'showQr', 'showSignature'].forEach(k => { d.headerFooter[k] = d.headerFooter[k] !== false; });
    d.headerFooter.logoHeight = num(d.headerFooter.logoHeight, 0, 120, 65);
    ['companyName', 'legalName', 'address', 'contact', 'website', 'docTitle', 'footerNote', 'signatureLabel'].forEach(k => {
        d.headerFooter[k] = typeof d.headerFooter[k] === 'string' ? d.headerFooter[k].slice(0, 500) : '';
    });
    return d;
}

function normalizeDocDesign(raw, basePresetId) {
    const merged = mergeDocDesign(cloneDocDesign(BASE_TEMPLATE_DESIGN), TEMPLATE_PRESET_DESIGNS[basePresetId] || {});
    if (!raw || typeof raw !== 'object') return sanitizeDocDesign(merged);
    return sanitizeDocDesign(mergeDocDesign(merged, raw));
}

function getPresetDesign(presetId) { return normalizeDocDesign(null, presetId); }

function getSavedTemplateEntry(docType) {
    return state.documentTemplateSettings?.templates?.[docType] || null;
}

function getCustomTemplateById(id) {
    return (state.documentTemplateSettings?.customTemplates || []).find(t => t.id === id) || null;
}

function defaultPresetForDocType(docType) {
    if (docType === 'expense_voucher') return 'expense_voucher_vertical';
    if (docType === 'payment_voucher') return 'payment_voucher_vertical';
    return 'classic_professional';
}

function resolveDocTemplate(docType) {
    const saved = getSavedTemplateEntry(docType);
    if (!saved || !saved.selectedTemplate) {
        return { id: null, basePresetId: null, design: cloneDocDesign(BASE_TEMPLATE_DESIGN), custom: null, isCustom: false };
    }
    const cust = getCustomTemplateById(saved.selectedTemplate);
    if (cust) {
        const basePresetId = cust.basePresetId || defaultPresetForDocType(docType);
        return { id: cust.id, basePresetId, design: normalizeDocDesign(saved.design || cust.design, basePresetId), custom: cust, isCustom: true };
    }
    if (TEMPLATE_DESIGNS[saved.selectedTemplate]) {
        return { id: saved.selectedTemplate, basePresetId: saved.selectedTemplate, design: normalizeDocDesign(saved.design, saved.selectedTemplate), custom: null, isCustom: false };
    }
    const fbPreset = defaultPresetForDocType(docType);
    return { id: fbPreset, basePresetId: fbPreset, design: getPresetDesign(fbPreset), custom: null, isCustom: false };
}

function getTemplateMeta(id) {
    if (!id) return null;
    const cust = getCustomTemplateById(id);
    if (cust) {
        const base = TEMPLATE_DESIGNS[cust.basePresetId] || TEMPLATE_DESIGNS.classic_professional;
        return {
            id: cust.id, name: cust.name, isCustom: true, basePresetId: cust.basePresetId || 'classic_professional',
            description: 'Custom template based on ' + base.name + '.',
            previewIcon: base.previewIcon, previewColor: base.previewColor,
            design: normalizeDocDesign(cust.design, cust.basePresetId), docType: cust.docType || null
        };
    }
    const p = TEMPLATE_DESIGNS[id];
    if (!p) return null;
    return { id: p.id, name: p.name, isCustom: false, basePresetId: p.id, description: p.description, previewIcon: p.previewIcon, previewColor: p.previewColor, design: getPresetDesign(p.id) };
}

function effectiveDesignForMeta(meta, docType) {
    if (!meta) return cloneDocDesign(BASE_TEMPLATE_DESIGN);
    const saved = getSavedTemplateEntry(docType);
    if (saved && saved.selectedTemplate === meta.id && saved.design) return normalizeDocDesign(saved.design, meta.basePresetId);
    return cloneDocDesign(meta.design);
}

function isVoucherPreset(presetId) {
    // Includes the legacy removed preset id so previously saved custom
    // templates based on it keep rendering as vouchers.
    return ['expense_voucher_vertical', 'expense_voucher_horizontal', 'payment_voucher_vertical', 'payment_voucher_horizontal', 'dc_traditional_voucher'].includes(presetId);
}

function docOrientation(design) {
    return (design && design.layout && design.layout.orientation === 'landscape') ? 'landscape' : 'portrait';
}

function docKindFor(docType, basePresetId) {
    if (docType === 'expense_voucher') return isVoucherPreset(basePresetId) ? 'voucher' : 'receipt';
    if (docType === 'payment_voucher') return isVoucherPreset(basePresetId) ? 'voucher' : 'invoice';
    return 'invoice';
}

function fmtDocMoney(v) {
    const n = parseFloat(v) || 0;
    return '₹ ' + n.toLocaleString('en-IN');
}

function defaultDocTitle(docType, isPurchase, billType) {
    switch (docType) {
        case 'quotation': return 'QUOTATION';
        case 'sales_order': return 'Sales Order';
        case 'purchase_order': return 'Purchase Order';
        case 'credit_note': return 'Credit Note';
        case 'debit_note': return 'Debit Note';
        case 'payment_receipt': return 'Payment Receipt';
        case 'payment_voucher': return 'Payment Voucher';
        default:
            if (isPurchase) return 'Purchase Bill';
            return billType === 'Non-GST Bill' ? 'Invoice' : 'Tax Invoice';
    }
}

function designToCSS(design, scope, kind) {
    const c = design.colors, f = design.fonts, b = design.borders, l = design.layout, t = design.table;
    const font = DOC_FONT_STACKS[f.family] || DOC_FONT_STACKS.Inter;
    const bw = b.style === 'none' ? '0px' : b.width + 'px';
    const border = bw + ' ' + b.style + ' ' + c.border;
    const accentBorder = bw + ' ' + b.style + ' ' + c.accent;
    const S = '.' + scope;
    const small = Math.max(f.bodySize - 0.5, 7);
    if (kind === 'receipt') {
        return [
            S + '.exp-receipt-container{font-family:' + font + ';font-size:' + f.bodySize + 'pt;color:' + c.text + ';background:' + c.pageBg + ';max-width:720px;margin:0 auto;padding:' + (l.contentPadding + 16) + 'px;line-height:' + l.lineHeight + ';border:' + border + ';border-radius:' + b.radius + 'px;box-sizing:border-box;}',
            S + ' .exp-receipt-header{display:table;width:100%;border-bottom:' + accentBorder + ';padding-bottom:10px;margin-bottom:14px;}',
            S + ' .exp-company{display:table-cell;vertical-align:top;padding-right:12px;}',
            S + ' .exp-company-name{font-size:' + f.companySize + 'pt;font-weight:' + f.companyWeight + ';color:' + c.title + ';letter-spacing:1px;margin:0 0 2px 0;overflow-wrap:anywhere;}',
            S + ' .exp-company-address{font-size:' + small + 'pt;margin:0 0 2px 0;color:' + c.muted + ';overflow-wrap:anywhere;}',
            S + ' .exp-company-contact{font-size:' + Math.max(f.bodySize - 1, 7) + 'pt;color:' + c.muted + ';margin:0;overflow-wrap:anywhere;}',
            S + ' .exp-receipt-title{display:table-cell;vertical-align:top;text-align:' + l.titleAlign + ';}',            S + ' .exp-doc-title{font-size:' + f.titleSize + 'pt;font-weight:' + f.titleWeight + ';color:' + c.title + ';text-transform:uppercase;letter-spacing:2px;margin:0 0 4px 0;}',
            S + ' .exp-doc-meta div{font-size:' + f.tableSize + 'pt;margin:0 0 2px 0;color:' + c.text + ';}',
            S + ' .exp-receipt-body{margin-bottom:14px;}',
            S + ' .exp-details-grid{border:' + border + ';border-radius:' + b.radius + 'px;padding:' + l.sectionPadding + 'px;background:' + c.headerBg + ';}',
            S + ' .exp-detail-row{display:table;width:100%;padding:' + Math.max(l.cellPadY - 3, 2) + 'px 0;border-bottom:' + border + ';font-size:' + f.tableSize + 'pt;}',
            S + ' .exp-detail-row:last-child{border-bottom:none;}',
            (t.alternateRows ? S + ' .exp-detail-row:nth-child(even){background:' + c.altRowBg + ';}' : ''),
            S + ' .exp-label{display:table-cell;vertical-align:top;color:' + c.muted + ';font-weight:600;width:150px;padding-right:12px;overflow-wrap:anywhere;}',
            S + ' .exp-detail-row>span:last-child{display:table-cell;vertical-align:top;min-width:0;overflow-wrap:anywhere;white-space:pre-wrap;}',
            S + ' .exp-total-row{font-weight:700;font-size:' + (f.tableSize + 1.5) + 'pt;color:' + c.title + ';border-top:' + accentBorder + ';padding-top:6px;margin-top:4px;}',
            S + ' .exp-attachment-section{margin-top:10px;border:' + border + ';padding:' + Math.max(l.sectionPadding - 4, 4) + 'px;background:' + c.headerBg + ';}',
            S + ' .exp-receipt-footer{margin-top:14px;border-top:' + border + ';padding-top:10px;font-size:' + small + 'pt;color:' + c.muted + ';}',
            S + ' .exp-terms{font-size:' + small + 'pt;color:' + c.text + ';margin-bottom:10px;}',
            S + ' .exp-signature{margin-top:10px;}',
            S + ' .exp-footer-note{font-size:9px;color:' + c.muted + ';margin-top:10px;text-align:center;}'
        ].join('\n');
    }
    if (kind === 'voucher') {
        const isLandscape = l.orientation === 'landscape';
        const partW = parseFloat(t.particularsWidth) > 0 ? parseFloat(t.particularsWidth) : 76;
        const sigSpaceVal = parseFloat((design.voucher || {}).signatureSpaceMm);
        const sigMargin = isFinite(sigSpaceVal) ? sigSpaceVal + 'mm' : (isLandscape ? '5mm' : '8mm');
        const detailsLeft = (design.voucher || {}).detailsPosition === 'left';
        return [
            S + '.dv-outer{font-family:' + font + ';color:' + c.text + ';background:' + c.pageBg + ';border:' + border + ';border-radius:' + b.radius + 'px;padding:' + (l.contentPadding > 0 ? l.contentPadding + 'px' : '14mm') + ';line-height:' + l.lineHeight + ';font-size:' + f.bodySize + 'pt;width:' + (isLandscape ? '297mm' : '210mm') + ';min-height:' + (isLandscape ? '210mm' : '297mm') + ';box-sizing:border-box;}',
            S + ' .dv-header-company{display:flex;align-items:flex-start;margin-bottom:6mm;' + (detailsLeft ? 'flex-direction:row-reverse;' : '') + '}',
            S + ' .dv-company-left{flex:0 0 42%;min-width:0;}',
            S + ' .dv-company-right{text-align:' + l.headerAlign + ';min-width:0;flex:1 1 auto;padding-left:6mm;}',
            S + ' .dv-company-name{font-size:' + f.companySize + 'pt;font-weight:' + f.companyWeight + ';color:' + c.title + ';letter-spacing:1px;margin:0 0 1mm 0;text-transform:uppercase;text-align:left;}',
            S + ' .dv-company-addr{font-size:' + f.tableSize + 'pt;margin:0.5mm 0;color:' + c.text + ';line-height:1.4;}',
            S + ' .dv-company-contact{font-size:' + f.headerSize + 'pt;margin:0.5mm 0;color:' + c.muted + ';}',
            S + ' .dv-company-logo{width:auto;max-width:170px;height:auto;object-fit:contain;margin:0;}',
            S + ' .dv-title-bar{text-align:center;margin:8mm 0 6mm 0;position:relative;}',
            S + ' .dv-title{display:inline-block;font-size:' + f.titleSize + 'pt;font-weight:' + f.titleWeight + ';color:' + c.title + ';text-transform:uppercase;letter-spacing:2px;border-bottom:' + accentBorder + ';padding-bottom:2px;}',
            S + ' .dv-meta-row{display:table;width:100%;margin-bottom:6mm;font-size:' + f.tableSize + 'pt;border-bottom:' + border + ';padding-bottom:2mm;}',
            S + ' .dv-meta-row>div{display:table-cell;vertical-align:top;overflow-wrap:anywhere;}',
            S + ' .dv-meta-label{font-weight:' + f.headerWeight + ';color:' + c.title + ';}',
            S + ' .dv-date-right{text-align:right;}',
            S + ' .dv-lines{border-top:' + border + ';border-bottom:' + border + ';padding:2mm 0;margin-bottom:5mm;font-size:' + f.tableSize + 'pt;}',
            S + ' .dv-line-row{display:table;width:100%;margin:1.5mm 0;}',
            S + ' .dv-lab{display:table-cell;vertical-align:top;width:40%;font-weight:' + f.headerWeight + ';color:' + c.title + ';padding-right:4mm;overflow-wrap:anywhere;}',
            S + ' .dv-val{display:table-cell;vertical-align:top;width:56%;border-bottom:' + border + ';padding-bottom:0.5mm;overflow-wrap:anywhere;white-space:pre-wrap;}',
            S + ' #expense-debit-voucher-table{width:100%;border-collapse:collapse;margin-bottom:5mm;font-size:' + f.tableSize + 'pt;}',
            S + ' #expense-debit-voucher-table th{background:' + c.tableHeaderBg + ';border:' + border + ';padding:' + l.cellPadY + 'px ' + l.cellPadX + 'px;text-align:' + t.headerAlign + ';text-transform:' + (['uppercase', 'lowercase'].includes(t.headerTransform) ? t.headerTransform : 'none') + ';font-weight:' + f.headerWeight + ';color:' + c.tableHeaderText + ';font-size:' + f.headerSize + 'pt;}',
            S + ' #expense-debit-voucher-table td{border:' + border + ';padding:' + l.cellPadY + 'px ' + l.cellPadX + 'px;vertical-align:top;color:' + c.text + ';font-size:' + f.tableSize + 'pt;}',
            (t.alternateRows ? S + ' #expense-debit-voucher-table tbody tr:nth-child(even) td{background:' + c.altRowBg + ';}' : ''),
            S + ' #expense-debit-voucher-table td.dv-amount-col{vertical-align:middle;}',
            S + ' .dv-particulars-col{width:' + partW + '%;}',
            S + ' .dv-amount-col{width:' + (100 - partW) + '%;}',
            S + ' .dv-amt-inner{display:table;width:100%;table-layout:fixed;}',
            S + ' .dv-amt-rs{display:table-cell;width:62%;text-align:right;padding-right:2mm;border-bottom:' + border + ';padding-bottom:0.5mm;}',
            S + ' .dv-amt-ps{display:table-cell;width:38%;text-align:center;border-bottom:' + border + ';padding-bottom:0.5mm;}',
            S + ' .dv-amt-label{display:table;width:100%;table-layout:fixed;font-size:9px;color:' + c.muted + ';margin-top:0.5mm;}',
            S + ' .dv-amt-rs-lab{display:table-cell;width:62%;text-align:right;padding-right:2mm;}',
            S + ' .dv-amt-ps-lab{display:table-cell;width:38%;text-align:center;}',
            S + ' .dv-total-row{width:100%;border-collapse:collapse;margin-bottom:5mm;font-size:' + f.tableSize + 'pt;}',
            S + ' .dv-total-row td{border:' + border + ';padding:' + l.cellPadY + 'px ' + l.cellPadX + 'px;}',
            S + ' .dv-total-label{font-weight:700;color:' + c.title + ';text-align:right;}',
            S + ' .dv-total-amt{font-weight:700;text-align:center;background:' + c.totalBg + ';color:' + c.totalText + ';}',
            S + ' .dv-words{font-size:' + f.tableSize + 'pt;margin-bottom:5mm;padding:2mm 0;border-top:' + border + ';border-bottom:' + border + ';}',
            S + ' .dv-words-label{font-weight:' + f.headerWeight + ';color:' + c.title + ';}',
            S + ' .dv-signatures{display:table;width:100%;table-layout:fixed;margin-top:' + sigMargin + ';font-size:' + f.tableSize + 'pt;}',
            S + ' .dv-sig-col{display:table-cell;text-align:center;vertical-align:top;padding:0 3mm;}',
            S + ' .dv-sig-line{border-bottom:' + accentBorder + ';width:60%;margin:0 auto 1mm auto;padding-bottom:0.5mm;}',
            S + ' .dv-sig-role{font-weight:' + f.headerWeight + ';color:' + c.title + ';font-size:' + f.headerSize + 'pt;}',
            S + ' .dv-sig-name{font-size:' + Math.max(f.headerSize - 0.5, 7) + 'pt;color:' + c.muted + ';}',
            S + ' .doc-footer-note{font-size:9px;color:' + c.muted + ';margin-top:10px;text-align:center;}'
        ].join('\n');
    }
    return [
        S + '.gst-invoice-container{font-family:' + font + ';font-size:' + f.bodySize + 'pt;color:' + c.text + ';background:' + c.pageBg + ';padding:' + l.contentPadding + 'px;line-height:' + l.lineHeight + ';border:' + border + ';border-radius:' + b.radius + 'px;}',
        S + ' .gst-invoice-title{text-align:' + l.titleAlign + ';color:' + c.title + ';font-size:' + f.titleSize + 'pt;font-weight:' + f.titleWeight + ';border-bottom:' + accentBorder + ';padding-bottom:4px;}',
        S + ' .gst-header-section{background:' + c.headerBg + ';border:' + border + ';border-radius:' + b.radius + 'px ' + b.radius + 'px 0 0;padding:' + l.sectionPadding + 'px;}',
        S + ' .gst-company-name-main{font-size:' + f.companySize + 'pt;font-weight:' + f.companyWeight + ';color:' + c.title + ';}',
        S + ' .gst-company-details{text-align:' + l.headerAlign + ';color:' + c.muted + ';font-size:' + small + 'pt;}',
        S + ' .gst-company-name-header{color:' + c.text + ';font-weight:' + f.companyWeight + ';}',
        S + ' .gst-bill-ship-row{border:' + border + ';border-top:none;background:' + c.pageBg + ';}',
        S + ' .gst-bill-to,' + S + ' .gst-ship-to,' + S + ' .gst-invoice-details{padding:' + Math.max(l.sectionPadding - 2, 4) + 'px ' + l.sectionPadding + 'px;border-right:' + border + ';}',
        S + ' .gst-invoice-details{border-right:none;}',
        S + ' .gst-section-label{background:' + c.sectionBg + ';color:' + c.text + ';border-bottom:' + border + ';margin:-' + Math.max(l.sectionPadding - 2, 4) + 'px -' + l.sectionPadding + 'px 8px;padding:5px ' + l.sectionPadding + 'px;}',
        S + ' .gst-customer-name-bold{color:' + c.title + ';}',
        S + ' .gst-detail-item .gst-label{color:' + c.muted + ';}',
        S + ' .gst-detail-item .gst-value{color:' + c.text + ';}',
        S + ' .gst-items-table{border:' + border + ';background:' + c.pageBg + ';}',
        S + ' .gst-items-table th{background:' + c.tableHeaderBg + ';color:' + c.tableHeaderText + ';font-size:' + f.headerSize + 'pt;font-weight:' + f.headerWeight + ';text-align:' + t.headerAlign + ';text-transform:' + (['uppercase', 'lowercase'].includes(t.headerTransform) ? t.headerTransform : 'none') + ';border:' + border + ';padding:' + l.cellPadY + 'px ' + l.cellPadX + 'px;}',
        S + ' .gst-items-table td{border:' + border + ';padding:' + l.cellPadY + 'px ' + l.cellPadX + 'px;font-size:' + f.tableSize + 'pt;text-align:' + l.tableAlign + ';color:' + c.text + ';line-height:' + (parseFloat(t.cellLineHeight) > 0 ? parseFloat(t.cellLineHeight) : l.lineHeight) + ';}',
        (t.alternateRows ? S + ' .gst-items-table tbody tr:nth-child(even) td{background:' + c.altRowBg + ';}' : ''),
        S + ' .gst-tax-summary-row{border:' + border + ';border-top:none;background:' + c.pageBg + ';}',
        S + ' .gst-tax-details-col{border-right:' + border + ';padding:' + Math.max(l.sectionPadding - 2, 4) + 'px ' + l.sectionPadding + 'px;}',
        S + ' .gst-amounts-col{padding:' + Math.max(l.sectionPadding - 2, 4) + 'px ' + l.sectionPadding + 'px;}',
        S + ' .gst-tax-label,' + S + ' .gst-amounts-label,' + S + ' .gst-footer-label,' + S + ' .gst-info-label{color:' + c.muted + ';}',
        S + ' .gst-total-row{background:' + c.totalBg + ';color:' + c.totalText + ';border-top:' + accentBorder + ';border-radius:' + Math.round(b.radius / 2) + 'px;padding:8px;}',
        S + ' .gst-payment-info-row{border:' + border + ';border-top:none;background:' + c.headerBg + ';padding:' + Math.max(l.sectionPadding - 2, 4) + 'px ' + l.sectionPadding + 'px;}',
        S + ' .gst-terms-section{border:' + border + ';border-top:none;background:' + c.pageBg + ';padding:' + Math.max(l.sectionPadding - 2, 4) + 'px ' + l.sectionPadding + 'px;}',
        S + ' .gst-info-val{color:' + c.text + ';}',
        S + ' .gst-footer-section{border:' + border + ';border-top:none;background:' + c.pageBg + ';border-radius:0 0 ' + b.radius + 'px ' + b.radius + 'px;}',
        S + ' .gst-bank-details{border-right:' + border + ';}',
        S + ' .gst-bank-text{color:' + c.muted + ';font-size:' + Math.max(f.bodySize - 1, 7) + 'pt;}',
        S + ' .gst-signature-label{color:' + c.text + ';}',
        S + ' .gst-auth-label{border-top:' + border + ';color:' + c.muted + ';}',
        S + ' .doc-footer-note{text-align:center;color:' + c.muted + ';font-size:' + Math.max(f.bodySize - 1, 7) + 'pt;margin-top:10px;}'
    ].join('\n');
}

let __docSheetUid = 0;
function applyDesignToSheet(sheet, design, kind) {
    const scope = 'docsheet' + (++__docSheetUid);
    sheet.classList.add(scope);
    sheet.setAttribute('data-doc-kind', kind);
    const css = designToCSS(design, scope, kind);
    const styleEl = document.createElement('style');
    styleEl.setAttribute('data-doc-design', '');
    styleEl.textContent = css;
    sheet.appendChild(styleEl);
    sheet._docDesign = cloneDocDesign(design);
    sheet._docCss = css;
    sheet._docKind = kind;
    return sheet;
}

const PRISTINE_TEMPLATES = {};
function capturePristineTemplates() {
    ['invoice-template', 'expense-receipt-template', 'expense-debit-voucher-template'].forEach(id => {
        const el = document.getElementById(id);
        if (el && !PRISTINE_TEMPLATES[id]) PRISTINE_TEMPLATES[id] = el.innerHTML;
    });
}
capturePristineTemplates();

function sheetFromTemplate(templateId, innerSelector) {
    capturePristineTemplates();
    const wrap = document.createElement('div');
    wrap.innerHTML = PRISTINE_TEMPLATES[templateId] || '';
    const sheet = wrap.querySelector(innerSelector);
    return sheet;
}

function populateInvoiceSheet(root, data, design) {
    const q = sel => root.querySelector(sel);
    const setText = (sel, val) => { const el = q(sel); if (el) el.textContent = val == null ? '' : String(val); };
    const hf = (design && design.headerFooter) || {};
    const comp = data.company || {};
    const party = data.party || {};
    const isPurchase = !!data.isPurchase;
    const billType = data.billType || 'GST Bill';
    const gstType = data.gstType || 'Local';

    const titleEl = q('.gst-invoice-title');
    if (titleEl) titleEl.textContent = hf.docTitle || data.title || data.heading || defaultDocTitle(data.docType, isPurchase, billType);

    const logoImg = q('#gst-company-logo-img');
    if (logoImg) {
        if (hf.showLogo !== false && comp.logoUrl) {
            logoImg.src = comp.logoUrl;
            logoImg.style.display = 'block';
            logoImg.style.maxHeight = (hf.logoHeight || 65) + 'px';
        } else { logoImg.style.display = 'none'; logoImg.removeAttribute('src'); }
    }
    setText('#gst-company-name', hf.companyName || comp.name || '');
    setText('#gst-company-legal-name', hf.legalName || comp.legalName || '');
    const addrEl = q('#gst-company-address');
    if (addrEl) addrEl.innerHTML = escapeHtml(hf.address || comp.address || '').replace(/\n/g, '<br>');
    setText('#gst-company-contact', hf.contact || ('Phone no.: ' + (comp.phone || '') + ' Email: ' + (comp.email || '')));
    const webEl = q('#gst-company-website');
    if (webEl) {
        const w = hf.website || comp.website || '';
        if (w && String(w).trim()) { webEl.textContent = 'Website: ' + String(w).trim(); webEl.style.display = 'block'; }
        else webEl.style.display = 'none';
    }
    const gstinSpan = q('#gst-company-gstin');
    if (gstinSpan) {
        gstinSpan.textContent = comp.gstin || '';
        if (gstinSpan.parentElement) gstinSpan.parentElement.style.display = billType === 'Non-GST Bill' ? 'none' : 'block';
    }
    setText('#gst-company-state', comp.state || '');

    setText('#gst-inv-no', data.no || '');
    setText('#gst-inv-date', data.date || '');
    const supply = data.placeOfSupply || party.state || (party.address ? String(party.address).split(',').pop().trim() : '') || comp.state || '';
    setText('#gst-inv-supply', supply);

    setText('#gst-bill-name', party.name || '');
    const billAddr = q('#gst-bill-address');
    if (billAddr) billAddr.innerHTML = party.address ? escapeHtml(String(party.address)).replace(/\n/g, '<br>') : '';
    const partyGstin = String(party.gstin || party.gstNumber || '').trim();
    setText('#gst-bill-gstin', partyGstin || 'N/A');
    const billGstinEl = q('#gst-bill-gstin');
    if (billGstinEl && billGstinEl.parentElement) billGstinEl.parentElement.style.display = (billType === 'Non-GST Bill' || !partyGstin || partyGstin.toUpperCase() === 'N/A') ? 'none' : 'block';
    setText('#gst-bill-state', party.state || 'N/A');

    const shipSection = q('#gst-ship-to-section') || q('.gst-ship-to');
    const shipTo = (data.shipTo || '').trim();
    if (shipSection && shipTo) {
        shipSection.style.display = 'block';
        const lines = shipTo.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
        const shipNameEl = q('#gst-ship-name'), shipAddrEl = q('#gst-ship-address');
        if (lines.length > 1) {
            if (shipNameEl) { shipNameEl.textContent = lines[0]; shipNameEl.style.display = 'block'; }
            if (shipAddrEl) { shipAddrEl.innerHTML = escapeHtml(lines.slice(1).join('\n')).replace(/\n/g, '<br>'); shipAddrEl.style.display = 'block'; }
        } else if (shipTo.includes(',')) {
            const idx = shipTo.indexOf(',');
            if (shipNameEl) { shipNameEl.textContent = shipTo.substring(0, idx).trim(); shipNameEl.style.display = 'block'; }
            if (shipAddrEl) { shipAddrEl.innerHTML = escapeHtml(shipTo.substring(idx + 1).split(',').map(x => x.trim()).filter(Boolean).join('\n')).replace(/\n/g, '<br>'); shipAddrEl.style.display = 'block'; }
        } else {
            if (shipNameEl) { shipNameEl.textContent = shipTo; shipNameEl.style.display = 'block'; }
            if (shipAddrEl) { shipAddrEl.innerHTML = ''; shipAddrEl.style.display = 'none'; }
        }
    } else if (shipSection) {
        shipSection.style.display = 'none';
    }

    const items = (data.items || []).map(it => {
        const qty = parseFloat(it.qty) || 0;
        const price = parseFloat(it.price != null ? it.price : it.rate) || 0;
        const tax = parseFloat(it.tax != null ? it.tax : it.taxRate) || 0;
        const total = it.total != null ? (parseFloat(it.total) || 0) : qty * price * (1 + tax / 100);
        return { name: it.name || it.productName || it.description || '', hsn: it.hsn || '', qty, price, tax, total };
    });
    const subtotal = data.subtotal != null ? parseFloat(data.subtotal) || 0 : items.reduce((sum, i) => sum + i.qty * i.price, 0);
    const taxTotal = data.tax != null ? parseFloat(data.tax) || 0 : items.reduce((sum, i) => sum + i.qty * i.price * i.tax / 100, 0);
    const grandTotal = data.grandTotal != null ? parseFloat(data.grandTotal) || 0 : subtotal + taxTotal;

    const descW = (design && design.table && design.table.descWidth > 0) ? design.table.descWidth + '%' : (billType === 'Non-GST Bill' ? '45%' : gstType === 'Local' ? '35%' : '45%');
    const tblCfg = (design && design.table) || {};
    const hd = tblCfg.headings || {};
    const H = (key, fallback) => escapeHtml(String(hd[key] || '').trim() || fallback);
    const W = (val, fallback) => (parseFloat(val) > 0 ? parseFloat(val) : fallback) + '%';
    const thead = q('.gst-items-table thead tr');
    if (thead) {
        if (billType === 'Non-GST Bill') {
            thead.innerHTML = '<th width="' + W(tblCfg.serialWidth, 5) + '">' + H('serial', '#') + '</th><th width="' + descW + '">' + H('description', 'Description of Goods') + '</th><th width="' + W(tblCfg.hsnWidth, 15) + '">' + H('hsn', 'HSN/SAC') + '</th><th width="' + W(tblCfg.qtyWidth, 10) + '">' + H('qty', 'Qty') + '</th><th width="' + W(tblCfg.rateWidth, 10) + '">' + H('rate', 'Rate') + '</th><th width="' + W(tblCfg.amountWidth, 15) + '">' + H('amount', 'Amount') + '</th>';
        } else if (gstType === 'Local') {
            thead.innerHTML = '<th width="' + W(tblCfg.serialWidth, 5) + '">' + H('serial', '#') + '</th><th width="' + descW + '">' + H('description', 'Description of Goods') + '</th><th width="' + W(tblCfg.hsnWidth, 10) + '">' + H('hsn', 'HSN/SAC') + '</th><th width="' + W(tblCfg.qtyWidth, 8) + '">' + H('qty', 'Qty') + '</th><th width="' + W(tblCfg.rateWidth, 12) + '">' + H('rate', 'Rate') + '</th><th width="' + W(tblCfg.taxWidth, 10) + '">' + H('cgst', 'CGST %') + '</th><th width="' + W(tblCfg.taxWidth, 10) + '">' + H('sgst', 'SGST %') + '</th><th width="' + W(tblCfg.amountWidth, 10) + '">' + H('amount', 'Amount') + '</th>';
        } else {
            thead.innerHTML = '<th width="' + W(tblCfg.serialWidth, 5) + '">' + H('serial', '#') + '</th><th width="' + descW + '">' + H('description', 'Description of Goods') + '</th><th width="' + W(tblCfg.hsnWidth, 10) + '">' + H('hsn', 'HSN/SAC') + '</th><th width="' + W(tblCfg.qtyWidth, 10) + '">' + H('qty', 'Qty') + '</th><th width="' + W(tblCfg.rateWidth, 10) + '">' + H('rate', 'Rate') + '</th><th width="' + W(tblCfg.taxWidth, 10) + '">' + H('igst', 'IGST %') + '</th><th width="' + W(tblCfg.amountWidth, 10) + '">' + H('amount', 'Amount') + '</th>';
        }
    }
    const itemsList = q('#gst-items-list');
    if (itemsList) {
        itemsList.innerHTML = items.map((item, index) => {
            const name = escapeHtml(item.name), hsn = escapeHtml(item.hsn);
            if (billType === 'Non-GST Bill') {
                return '<tr><td>' + (index + 1) + '</td><td>' + name + '</td><td>' + hsn + '</td><td>' + item.qty + '</td><td>' + fmtDocMoney(item.price) + '</td><td>' + fmtDocMoney(item.total) + '</td></tr>';
            } else if (gstType === 'Local') {
                const halfTax = (item.tax / 2).toFixed(2);
                return '<tr><td>' + (index + 1) + '</td><td>' + name + '</td><td>' + hsn + '</td><td>' + item.qty + '</td><td>' + fmtDocMoney(item.price) + '</td><td>' + halfTax + '%</td><td>' + halfTax + '%</td><td>' + fmtDocMoney(item.total) + '</td></tr>';
            }
            return '<tr><td>' + (index + 1) + '</td><td>' + name + '</td><td>' + hsn + '</td><td>' + item.qty + '</td><td>' + fmtDocMoney(item.price) + '</td><td>' + item.tax + '%</td><td>' + fmtDocMoney(item.total) + '</td></tr>';
        }).join('');
    }

    const totalsCol = q('.gst-amounts-col');
    if (totalsCol) {
        if (billType === 'Non-GST Bill') {
            totalsCol.innerHTML = '<div class="gst-amounts-label">Amounts</div><div class="gst-amount-row"><span>Sub Total</span> <span id="gst-subtotal">' + fmtDocMoney(subtotal) + '</span></div><div class="gst-total-row"><span>Total</span> <span id="gst-grand-total">' + fmtDocMoney(grandTotal) + '</span></div>';
        } else if (gstType === 'Local') {
            const halfTaxVal = (taxTotal / 2).toFixed(2);
            totalsCol.innerHTML = '<div class="gst-amounts-label">Amounts</div><div class="gst-amount-row"><span>Sub Total</span> <span id="gst-subtotal">' + fmtDocMoney(subtotal) + '</span></div><div class="gst-amount-row"><span>CGST</span> <span>' + fmtDocMoney(halfTaxVal) + '</span></div><div class="gst-amount-row"><span>SGST</span> <span>' + fmtDocMoney(halfTaxVal) + '</span></div><div class="gst-total-row"><span>Total</span> <span id="gst-grand-total">' + fmtDocMoney(grandTotal) + '</span></div>';
        } else {
            totalsCol.innerHTML = '<div class="gst-amounts-label">Amounts</div><div class="gst-amount-row"><span>Sub Total</span> <span id="gst-subtotal">' + fmtDocMoney(subtotal) + '</span></div><div class="gst-amount-row"><span>IGST</span> <span id="gst-igst-total">' + fmtDocMoney(taxTotal) + '</span></div><div class="gst-total-row"><span>Total</span> <span id="gst-grand-total">' + fmtDocMoney(grandTotal) + '</span></div>';
        }
    }

    const taxDetailsCol = q('.gst-tax-details-col');
    if (taxDetailsCol) {
        if (billType === 'Non-GST Bill') {
            taxDetailsCol.style.display = 'none';
        } else {
            taxDetailsCol.style.display = 'block';
            const taxMap = {};
            items.forEach(item => {
                const rate = parseFloat(item.tax) || 0;
                if (rate > 0) {
                    if (!taxMap[rate]) taxMap[rate] = 0;
                    taxMap[rate] += item.qty * item.price * rate / 100;
                }
            });
            const taxLines = Object.entries(taxMap).map(([rate, amt]) => {
                if (gstType === 'Local') {
                    const half = (parseFloat(rate) / 2).toFixed(1);
                    return '<div style="margin-bottom:4px;"><strong>' + rate + '% GST</strong> (CGST ' + half + '% + SGST ' + half + '%): ₹' + amt.toLocaleString('en-IN', { minimumFractionDigits: 2 }) + '</div>';
                }
                return '<div style="margin-bottom:4px;"><strong>IGST ' + rate + '%</strong>: ₹' + amt.toLocaleString('en-IN', { minimumFractionDigits: 2 }) + '</div>';
            }).join('');
            taxDetailsCol.innerHTML = '<div class="gst-tax-label">Tax Details</div>' + (taxLines || '<div style="color:#64748b;">No tax applied</div>');
        }
    }

    setText('#gst-amount-words', amountToWords(grandTotal));

    const paymentContainer = q('#gst-payment-container');
    const paymentModeEl = q('#gst-payment-mode');
    if (paymentContainer && paymentModeEl && data.paymentMode) {
        paymentModeEl.textContent = data.paymentMode;
        paymentContainer.style.display = 'block';
    } else if (paymentContainer) {
        paymentContainer.style.display = 'none';
    }

    const termsSection = q('#gst-terms-section');
    const termsTextEl = q('#gst-company-terms');
    const termsText = (data.terms != null ? String(data.terms).trim() : '');
    if (termsSection && termsTextEl && termsText) {
        termsTextEl.textContent = termsText;
        termsSection.style.display = 'block';
    } else if (termsSection) {
        termsSection.style.display = 'none';
    }

    const bankBox = q('.gst-bank-details');
    if (bankBox) {
        bankBox.style.visibility = isPurchase ? 'hidden' : '';
        bankBox.style.display = hf.showBank === false ? 'none' : '';
    }
    setText('#gst-bank-name', 'Name : ' + (comp.bankName || ''));
    const branchEl = q('#gst-bank-branch');
    if (branchEl) {
        if (comp.branchAddress && String(comp.branchAddress).trim()) {
            branchEl.textContent = 'Branch Address : ' + String(comp.branchAddress).trim();
            branchEl.style.display = 'block';
        } else branchEl.style.display = 'none';
    }
    setText('#gst-bank-acc', 'Account No. : ' + (comp.accountNo || ''));
    setText('#gst-bank-ifsc', 'IFSC code : ' + (comp.ifscCode || ''));
    setText('#gst-bank-holder', "Account holder's name : " + (comp.accountHolder || ''));

    const qrSection = q('#gst-qr-section');
    const qrImg = q('#gst-bank-qr-img'), qrIcon = q('#gst-bank-qr-icon');
    if (comp.qrUrl && hf.showQr !== false) {
        if (qrImg) { qrImg.src = comp.qrUrl; qrImg.style.display = 'inline-block'; }
        if (qrIcon) qrIcon.style.display = 'none';
        if (qrSection) qrSection.style.display = 'flex';
    } else if (qrSection) {
        qrSection.style.display = 'none';
    }

    if (hf.showSignature === false) {
        const sig = q('.gst-signature');
        if (sig) sig.style.display = 'none';
    } else {
        const sigMock = q('#gst-sig-mock'), sigImg = q('#gst-sig-img');
        if (comp.sigUrl) {
            if (sigImg) { sigImg.src = comp.sigUrl; sigImg.style.display = 'inline-block'; }
            if (sigMock) sigMock.style.display = 'none';
        } else {
            if (sigImg) sigImg.style.display = 'none';
            if (sigMock) sigMock.style.display = 'none';
        }
    }
    setText('#gst-sig-label', hf.signatureLabel || (isPurchase ? ('For : ' + (party.name || '')) : ('For : ' + (comp.legalName || comp.name || ''))));

    if (hf.footerNote && hf.footerNote.trim()) {
        const note = document.createElement('div');
        note.className = 'doc-footer-note';
        note.textContent = hf.footerNote;
        root.appendChild(note);
    }
}

function populateReceiptSheet(root, data, design) {
    const q = sel => root.querySelector(sel);
    const setText = (sel, val) => { const el = q(sel); if (el) el.textContent = val == null ? '-' : String(val); };
    const hf = (design && design.headerFooter) || {};
    const comp = data.company || {};
    setText('#exp-receipt-company-name', hf.companyName || comp.name || 'Company Name');
    const addrEl = q('#exp-receipt-company-address');
    if (addrEl) addrEl.innerHTML = escapeHtml(hf.address || comp.address || '').replace(/\n/g, '<br>');
    setText('#exp-receipt-company-contact', hf.contact || (('Phone: ' + (comp.phone || '-')) + ' | Email: ' + (comp.email || '-')));
    const titleEl = q('.exp-doc-title');
    if (titleEl) titleEl.textContent = hf.docTitle || data.title || 'Expense Receipt';
    setText('#exp-receipt-no', data.no || '');
    setText('#exp-receipt-date', data.date || '');
    setText('#exp-receipt-vendor', data.vendor || '-');
    setText('#exp-receipt-category', data.category || '-');
    setText('#exp-receipt-ref', data.reference || '-');
    setText('#exp-receipt-employee', data.employee || '-');
    setText('#exp-receipt-payment', data.payment || '-');
    setText('#exp-receipt-advance', data.advanceText || '₹ 0.00');
    setText('#exp-receipt-desc', data.description || '-');
    setText('#exp-receipt-amount', data.amountText || '');
    const attachSection = q('#exp-receipt-attachment-section');
    const attachImg = q('#exp-receipt-attachment-img');
    if (data.attachment) {
        if (attachSection) attachSection.style.display = 'block';
        if (attachImg) attachImg.src = data.attachment;
    } else {
        if (attachSection) attachSection.style.display = 'none';
        if (attachImg) attachImg.src = '';
    }
    setText('#exp-receipt-terms', data.terms || '');
    if (hf.footerNote && hf.footerNote.trim()) setText('.exp-footer-note', hf.footerNote);
}

function populateVoucherSheet(root, data, design) {
    const q = sel => root.querySelector(sel);
    const setText = (sel, val) => { const el = q(sel); if (el) el.textContent = val == null ? '' : String(val); };
    const hf = (design && design.headerFooter) || {};
    const comp = data.company || {};
    const logoImg = q('#dv-company-logo-img');
    if (logoImg) {
        if (hf.showLogo !== false && comp.logoUrl) {
            logoImg.src = comp.logoUrl;
            logoImg.style.display = 'block';
            logoImg.style.maxHeight = (hf.logoHeight || 65) + 'px';
        } else { logoImg.style.display = 'none'; logoImg.removeAttribute('src'); }
    }
    const companyDisplayName = hf.companyName || comp.name || hf.legalName || comp.legalName || 'DIGITAL CONSORTIUM';
    setText('#dv-company-name', companyDisplayName);
    const companyNameEl = q('#dv-company-name');
    if (companyNameEl) companyNameEl.style.display = ((design && design.voucher) || {}).showCompanyName === false ? 'none' : 'block';
    const legalEl = q('#dv-company-legal-name');
    if (legalEl) {
        const legalNameVal = String(hf.legalName || comp.legalName || '').trim();
        const vchLegal = (design && design.voucher) || {};
        const showLegal = vchLegal.showLegalName !== false && !!legalNameVal && legalNameVal.toUpperCase() !== String(companyDisplayName).trim().toUpperCase();
        legalEl.textContent = showLegal ? legalNameVal : '';
        legalEl.style.display = showLegal ? 'block' : 'none';
    }
    const addrEl = q('#dv-company-address');
    if (addrEl) addrEl.innerHTML = escapeHtml(hf.address || comp.address || '').replace(/\n/g, '<br>');
    const contactEl = q('#dv-company-contact');
    if (contactEl) {
        let contact = hf.contact || (('Phone: ' + (comp.phone || '-')) + '  |  Email: ' + (comp.email || '-'));
        const site = String(comp.website || '').trim();
        if (!hf.contact && site) contact += '  |  Website: ' + site;
        contactEl.textContent = contact;
    }
    const gstinEl = q('#dv-company-gstin');
    if (gstinEl) {
        const gv = String(comp.gstin || '').trim();
        gstinEl.textContent = gv ? 'GSTIN: ' + gv : '';
        gstinEl.style.display = gv ? 'block' : 'none';
    }
    const hd = (design && design.table && design.table.headings) || {};
    const partTh = q('#expense-debit-voucher-table thead th.dv-particulars-col');
    if (partTh) partTh.textContent = String(hd.description || '').trim() || 'PARTICULARS';
    const amtTh = q('#expense-debit-voucher-table thead th.dv-amount-col');
    if (amtTh) amtTh.textContent = String(hd.amount || '').trim() || 'AMOUNT';
    const titleEl = q('.dv-title');
    if (titleEl) titleEl.textContent = hf.docTitle || data.title || 'Debit Voucher';
    setText('#dv-voucher-no', data.voucherNo || '');
    setText('#dv-date', data.date || '');
    const advanceAmt = Number(data.advance || 0);
    setText('#dv-account', advanceAmt > 0 ? '₹ ' + advanceAmt.toLocaleString('en-IN', { minimumFractionDigits: 2 }) : '');
    const accountRow = q('#dv-account-row');
    if (accountRow) accountRow.style.display = advanceAmt > 0 ? '' : 'none';
    setText('#dv-paid-to', data.paidTo || '-');
    setText('#dv-particulars', data.particulars || '-');
    setText('#dv-amount-rs', data.amountRs || '');
    setText('#dv-amount-ps', data.amountPs || '');
    if (Array.isArray(data.lines) && data.lines.length) {
        const tbody = q('#expense-debit-voucher-table tbody');
        if (tbody) {
            tbody.innerHTML = data.lines.map(l => `<tr><td class="dv-particulars-col">${escapeHtml(l.particulars || '-')}</td><td class="dv-amount-col"><div class="dv-amt-inner"><span class="dv-amt-rs">${escapeHtml(l.amountRs || '')}</span><span class="dv-amt-ps">${escapeHtml(l.amountPs || '')}</span></div><div class="dv-amt-label"><span class="dv-amt-rs-lab">Rs.</span><span class="dv-amt-ps-lab">Ps.</span></div></td></tr>`).join('');
        }
    }
    setText('#dv-total-amt', data.totalText || '');
    setText('#dv-words', data.words || '');
    setText('#dv-sig-cashier', data.cashier || '');
    setText('#dv-sig-approved', data.approved || '');
    setText('#dv-sig-receiver', data.receiver || '');
    const vch = (design && design.voucher) || {};
    const sigToggle = (sel, show) => { const el = q(sel); if (el) el.style.display = show === false ? 'none' : ''; };
    sigToggle('.dv-sig-cashier-col', vch.showCashier !== false);
    sigToggle('.dv-sig-approved-col', vch.showApproved !== false);
    sigToggle('.dv-sig-receiver-col', vch.showReceiver !== false);
    if (hf.footerNote && hf.footerNote.trim()) {
        const note = document.createElement('div');
        note.className = 'doc-footer-note';
        note.textContent = hf.footerNote;
        root.appendChild(note);
    }
}

function buildInvoiceSheet(data, design) {
    const sheet = sheetFromTemplate('invoice-template', '.gst-invoice-container');
    if (!sheet) throw new Error('Invoice template not found');
    populateInvoiceSheet(sheet, data, design);
    return applyDesignToSheet(sheet, design, 'invoice');
}

function buildReceiptSheet(data, design) {
    const sheet = sheetFromTemplate('expense-receipt-template', '.exp-receipt-container');
    if (!sheet) throw new Error('Expense receipt template not found');
    populateReceiptSheet(sheet, data, design);
    return applyDesignToSheet(sheet, design, 'receipt');
}

function buildVoucherSheet(data, design) {
    const sheet = sheetFromTemplate('expense-debit-voucher-template', '.dv-outer');
    if (!sheet) throw new Error('Debit voucher template not found');
    populateVoucherSheet(sheet, data, design);
    return applyDesignToSheet(sheet, design, 'voucher');
}

function renderDocumentSheet(docType, data, design, basePresetId) {
    const kind = docKindFor(docType, basePresetId);
    if (kind === 'voucher') return buildVoucherSheet(data, design);
    if (kind === 'receipt') return buildReceiptSheet(data, design);
    return buildInvoiceSheet(data, design);
}

function ensurePdfStage() {
    let stage = document.getElementById('doc-pdf-stage');
    if (!stage) {
        stage = document.createElement('div');
        stage.id = 'doc-pdf-stage';
        document.body.appendChild(stage);
    }
    return stage;
}

async function renderSheetToPDF(sheet, design, opts) {
    const o = opts || {};
    const stage = ensurePdfStage();
    stage.innerHTML = '';
    stage.appendChild(sheet);
    const margin = design && design.layout ? design.layout.pageMarginMm : 8;
    // Expense Debit Voucher sheets are sized to a full A4 page (210mm x 297mm,
    // or landscape 297mm x 210mm), so with page margins they overflow the
    // printable area and get split/clipped in the PDF. Fit the sheet to the
    // printable width and drop the forced full-page min-height — voucher
    // sheets only. (No CSS zoom: html2canvas distorts zoomed text and makes
    // lines overlap in the PDF.)
    if (sheet.classList && sheet.classList.contains('dv-outer')) {
        const isLandscape = (o.orientation || 'portrait') === 'landscape';
        const pageWmm = isLandscape ? 297 : 210;
        const pxPerMm = 96 / 25.4;
        const natW = sheet.offsetWidth;
        if (natW > 0) {
            const scale = Math.min(((pageWmm - margin * 2) * pxPerMm) / natW, 1);
            if (scale < 1) sheet.style.width = (natW * scale / pxPerMm) + 'mm';
        }
        sheet.style.minHeight = 'auto';
    }
    const opt = {
        margin: [margin, margin, margin, margin],
        filename: o.filename || 'Document.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false, scrollY: 0 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: o.orientation || 'portrait' },
        pagebreak: {
            mode: ['css', 'legacy'],
            avoid: ['tr', '.gst-header-section', '.gst-bill-ship-row', '.gst-tax-summary-row', '.gst-payment-info-row', '.gst-terms-section', '.gst-footer-section', '.exp-receipt-header', '.dv-meta-row', '.dv-signatures']
        }
    };
    try {
        const worker = html2pdf().set(opt).from(sheet);
        if (o.returnBlob) {
            if (typeof worker.outputPdf === 'function') return await worker.outputPdf('blob');
            if (typeof worker.output === 'function') return await worker.output('blob');
            return await worker.toPdf().get('pdf').then(pdf => pdf.output('blob'));
        }
        await worker.save();
        return undefined;
    } finally {
        stage.innerHTML = '';
    }
}

function collectBaseCSS() {
    let css = '';
    try {
        for (const sheet of document.styleSheets) {
            try {
                for (const rule of sheet.cssRules) css += rule.cssText + '\n';
            } catch (e) { /* cross-origin sheet (fonts/icons): skip, not needed for the sheet */ }
        }
    } catch (e) { /* ignore */ }
    return css;
}

function printDocumentSheet(sheetEl, design, title, orientation) {
    const margin = design && design.layout ? design.layout.pageMarginMm : 8;
    const win = window.open('', '_blank');
    if (!win) { showToast('Please allow pop-ups to print', 'error'); return; }
    const css = collectBaseCSS();
    win.document.write(
        '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>' + escapeHtml(title || 'Document') + '</title>' +
        '<style>' + css + '</style>' +
        '<style>@page{size:A4 ' + (orientation || 'portrait') + ';margin:' + margin + 'mm;}html,body{margin:0;padding:0;background:#fff;}body *{visibility:visible !important;}.hidden{display:block !important;}</style>' +
        '</head><body>' + sheetEl.outerHTML + '</body></html>'
    );
    win.document.close();
    win.focus();
    setTimeout(() => { try { win.print(); } catch (e) { console.error(e); } }, 400);
}


// State for template manager
let currentTemplateDocType = 'sales_invoice';
let selectedTemplateId = null;

// Initialize Template Manager
async function initTemplateManager() {
    // Load saved template settings from PouchDB
    await loadTemplateSettings();
    
    // Render document type selector
    renderTemplateDocTypeSelector();
    
    // Load templates for default document type
    loadTemplatesForDocType(currentTemplateDocType);
}

// Render Document Type Selector
function renderTemplateDocTypeSelector() {
    const select = document.getElementById('template-doc-type-select');
    if (!select) return;
    
    // The select is already in HTML, just ensure it has the right value
    select.value = currentTemplateDocType;
}


// Load Templates for Document Type
function loadTemplatesForDocType(docType) {
    currentTemplateDocType = docType;
    const select = document.getElementById('template-doc-type-select');
    if (select) select.value = docType;

    const grid = document.getElementById('template-cards-grid');
    if (!grid) return;

    const savedTemplateRaw = getSavedTemplateEntry(docType)?.selectedTemplate || null;

    const metas = [];
    Object.values(TEMPLATE_DESIGNS)
        .filter(t => t.compatibleTypes.includes(docType))
        .forEach(t => metas.push({ id: t.id, name: t.name, description: t.description, isCustom: false, basePresetId: t.id, design: getPresetDesign(t.id), previewIcon: t.previewIcon, previewColor: t.previewColor }));
    (state.documentTemplateSettings?.customTemplates || [])
        .filter(c => c.docType === docType)
        .forEach(cust => {
            const meta = getTemplateMeta(cust.id);
            if (meta) metas.push({ ...meta, docType: cust.docType });
        });

    // Ignore stale selections pointing at removed templates (e.g. the old voucher preset)
    const savedTemplate = metas.some(m => m.id === savedTemplateRaw) ? savedTemplateRaw : null;
    selectedTemplateId = savedTemplate;

    if (!metas.length) {
        grid.innerHTML = '<div class="template-empty-state"><i class="fas fa-file-alt"></i><p>No templates available for this document type yet. You can create one with <strong>Customize</strong>.</p></div>';
    } else {
        grid.innerHTML = metas.map(template => {
            const isSelected = template.id === savedTemplate;
            const effective = effectiveDesignForMeta(template, docType);
            return `
            <div class="template-card ${isSelected ? 'selected' : ''}" data-template-id="${template.id}" onclick="selectTemplate('${template.id}')">
                <div class="template-card-preview" data-mini-sheet="${template.id}">
                    <div class="template-preview-placeholder" style="background: linear-gradient(135deg, ${template.previewColor}22, ${template.previewColor}44);">
                        <i class="fas ${template.previewIcon}"></i>
                        <span>${template.name}</span>
                    </div>
                    <div class="template-card-selected-badge"><i class="fas fa-check"></i> Selected</div>
                    ${template.isCustom ? '<div class="template-card-custom-badge">Custom</div>' : ''}
                </div>
                <div class="template-card-body">
                    <div class="template-card-name">${escapeHtml(template.name)}</div>
                    <div class="template-card-desc">${escapeHtml(template.description)}</div>
                    <div class="template-card-swatches" aria-hidden="true">
                        <span style="background:${effective.colors.pageBg}"></span><span style="background:${effective.colors.headerBg}"></span><span style="background:${effective.colors.title}"></span><span style="background:${effective.colors.tableHeaderBg}"></span><span style="background:${effective.colors.totalBg}"></span><span style="background:${effective.colors.border}"></span>
                    </div>
                    <div class="template-card-actions">
                        <button class="template-card-btn template-card-btn-secondary" onclick="event.stopPropagation(); previewTemplate('${template.id}')">
                            <i class="fas fa-eye"></i> Preview
                        </button>
                        <button class="template-card-btn template-card-btn-secondary" onclick="event.stopPropagation(); openTemplateDesignerById('${template.id}')">
                            <i class="fas fa-pen"></i> Customize
                        </button>
                        <button class="template-card-btn ${isSelected ? 'template-card-btn-secondary' : 'template-card-btn-primary'}" data-select-btn="1"
                                onclick="event.stopPropagation(); ${isSelected ? '' : `selectTemplate('${template.id}')`}"
                                ${isSelected ? 'disabled' : ''}>
                            <i class="fas ${isSelected ? 'fa-check' : 'fa-plus'}"></i> ${isSelected ? 'Selected' : 'Select'}
                        </button>
                        ${template.isCustom ? `<button class="template-card-btn template-card-btn-danger" title="Delete custom template" onclick="event.stopPropagation(); deleteCustomTemplate('${template.id}')"><i class="fas fa-trash-alt"></i></button>` : ''}
                    </div>
                </div>
            </div>`;
        }).join('');

        // Mount real mini sheet previews (same builder as Preview/PDF, visually scaled in the thumbnail only)
        const sample = generateSampleData(docType);
        grid.querySelectorAll('[data-mini-sheet]').forEach(elm => {
            const id = elm.dataset.miniSheet;
            const meta = metas.find(m => m.id === id);
            if (!meta) return;
            const effective = effectiveDesignForMeta(meta, docType);
            try {
                const sheet = renderDocumentSheet(docType, cloneSampleForSheet(docType, sample), effective, meta.basePresetId);
                sheet.classList.add('mini-sheet-root');
                if (effective.layout && effective.layout.orientation === 'landscape') sheet.style.transform = 'scale(0.24)';
                const ph = elm.querySelector('.template-preview-placeholder');
                if (ph) ph.remove();
                elm.appendChild(sheet);
            } catch (e) { /* keep icon placeholder fallback */ }
        });
    }

    updateSelectedTemplateInfo();

    const saveBtn = document.getElementById('template-save-btn');
    if (saveBtn) saveBtn.style.display = selectedTemplateId ? 'inline-flex' : 'none';
}

function cloneSampleForSheet(docType, sample) {
    // generateSampleData returns a superset object understood by all three populator kinds
    return sample;
}

// Select Template (updates the cards, persists immediately so new invoices
// use the chosen design, and shows the Save Template button)
window.selectTemplate = async (templateId) => {
    selectedTemplateId = templateId;

    document.querySelectorAll('.template-card').forEach(card => {
        const isSelected = card.dataset.templateId === templateId;
        card.classList.toggle('selected', isSelected);
        const selectBtn = card.querySelector('[data-select-btn]');
        if (selectBtn) {
            selectBtn.disabled = isSelected;
            selectBtn.className = `template-card-btn ${isSelected ? 'template-card-btn-secondary' : 'template-card-btn-primary'}`;
            selectBtn.innerHTML = `<i class="fas ${isSelected ? 'fa-check' : 'fa-plus'}"></i> ${isSelected ? 'Selected' : 'Select'}`;
            selectBtn.setAttribute('onclick', `event.stopPropagation(); ${isSelected ? '' : `selectTemplate('${card.dataset.templateId}')`}`);
        }
    });

    updateSelectedTemplateInfo();

    const saveBtn = document.getElementById('template-save-btn');
    if (saveBtn) saveBtn.style.display = templateId ? 'inline-flex' : 'none';

    if (currentTemplateDocType && templateId) {
        try {
            if (!state.documentTemplateSettings) {
                state.documentTemplateSettings = { _id: 'document_template_settings', type: 'document_template_settings', templates: {}, customTemplates: [] };
            }
            if (!state.documentTemplateSettings.templates) state.documentTemplateSettings.templates = {};
            const prev = state.documentTemplateSettings.templates[currentTemplateDocType];
            const entry = { selectedTemplate: templateId, updatedAt: new Date().toISOString() };
            if (prev && prev.selectedTemplate === templateId && prev.design) entry.design = prev.design;
            state.documentTemplateSettings.templates[currentTemplateDocType] = entry;
            await persistTemplateSettings();
        } catch (e) {
            console.error('Failed to persist selected template:', e);
            if (saveBtn) saveBtn.style.display = 'inline-flex';
        }
    }
};

// Update Selected Template Info
function updateSelectedTemplateInfo() {
    const infoEl = document.getElementById('template-selected-info');
    const nameEl = document.getElementById('selected-template-name');
    if (!infoEl || !nameEl) return;

    if (selectedTemplateId) {
        const meta = getTemplateMeta(selectedTemplateId);
        if (meta) {
            nameEl.textContent = meta.name + (meta.isCustom ? ' (Custom)' : '');
            infoEl.classList.remove('hidden');
            return;
        }
    }
    infoEl.classList.add('hidden');
}

// ─── Template Designer (Edit / Customize with Live Preview) ───
let designerState = null;

const DESIGNER_CONTROL_GROUPS = [
    { title: 'Colours', icon: 'fa-palette', fields: [
        ['colors.accent', 'Accent / heading underline', 'color'],
        ['colors.border', 'Border colour', 'color']
    ]},
    { title: 'Fonts', icon: 'fa-font', fields: [
        ['fonts.family', 'Font style', 'select', { options: Object.keys(DOC_FONT_STACKS) }],
        ['fonts.bodySize', 'Body size', 'range', { min: 7, max: 14, step: 0.5, unit: 'pt' }],
        ['fonts.titleSize', 'Title size', 'range', { min: 10, max: 28, step: 1, unit: 'pt' }],
        ['fonts.companySize', 'Company name size', 'range', { min: 10, max: 30, step: 1, unit: 'pt' }],
        ['fonts.tableSize', 'Table text size', 'range', { min: 7, max: 14, step: 0.5, unit: 'pt' }],
        ['fonts.headerSize', 'Table header size', 'range', { min: 7, max: 12, step: 0.5, unit: 'pt' }],
        ['fonts.titleWeight', 'Title weight', 'select', { options: [300, 400, 500, 600, 700, 800] }],
        ['fonts.companyWeight', 'Company name weight', 'select', { options: [300, 400, 500, 600, 700, 800] }],
        ['fonts.headerWeight', 'Table header weight', 'select', { options: [300, 400, 500, 600, 700, 800] }]
    ]},
    { title: 'Borders', icon: 'fa-border-all', fields: [
        ['borders.style', 'Border style', 'select', { options: ['solid', 'dashed', 'dotted', 'double', 'none'] }],
        ['borders.width', 'Border thickness', 'range', { min: 0, max: 4, step: 0.5, unit: 'px' }],
        ['borders.radius', 'Corner radius', 'range', { min: 0, max: 20, step: 1, unit: 'px' }]
    ]},
    { title: 'Layout', icon: 'fa-ruler-combined', fields: [
        ['layout.orientation', 'Page orientation', 'select', { options: ['portrait', 'landscape'], kinds: ['voucher'], hint: 'Vertical (portrait) or Horizontal (landscape) page. Applies to PDF/Print.' }],
        ['layout.pageMarginMm', 'Page margin (PDF)', 'range', { min: 0, max: 25, step: 1, unit: 'mm' }],
        ['layout.contentPadding', 'Page padding inside sheet', 'range', { min: 0, max: 40, step: 1, unit: 'px' }],
        ['layout.sectionPadding', 'Section padding', 'range', { min: 4, max: 32, step: 1, unit: 'px' }],
        ['layout.lineHeight', 'Line spacing', 'range', { min: 1, max: 2, step: 0.05, unit: '' }],
        ['layout.cellPadY', 'Cell padding (vertical)', 'range', { min: 2, max: 16, step: 1, unit: 'px' }],
        ['layout.cellPadX', 'Cell padding (horizontal)', 'range', { min: 2, max: 16, step: 1, unit: 'px' }],
        ['layout.titleAlign', 'Title alignment', 'select', { options: ['left', 'center', 'right'] }],
        ['layout.headerAlign', 'Header details alignment', 'select', { options: ['left', 'center', 'right'], kinds: ['invoice', 'voucher'], hint: 'Company details block (address/contact/GSTIN). Invoices & vouchers: right corner by default.' }],
        ['layout.tableAlign', 'Table text alignment', 'select', { options: ['left', 'center', 'right'], kinds: ['invoice'] }]
    ]},
    { title: 'Header & Footer', icon: 'fa-heading', fields: [
        ['headerFooter.docTitle', 'Document title override', 'text', { hint: 'Blank = automatic (Tax Invoice / Quotation / …)' }],
        ['headerFooter.companyName', 'Company display name override', 'text', { hint: 'Blank = Company Profile' }],
        ['headerFooter.legalName', 'Legal name override', 'text', { hint: 'Blank = Company Profile' }],
        ['headerFooter.address', 'Address override', 'textarea', { hint: 'Blank = Company Profile. One line per row.' }],
        ['headerFooter.contact', 'Phone / email line override', 'text', { hint: 'Blank = Company Profile' }],
        ['headerFooter.website', 'Website override', 'text', { kinds: ['invoice'], hint: 'Blank = Company Profile' }],
        ['headerFooter.footerNote', 'Footer note', 'textarea', { hint: 'Printed at the bottom of every document using this design.' }],
        ['headerFooter.signatureLabel', 'Signature label override', 'text', { kinds: ['invoice'], hint: 'Blank = automatic “For : Company”' }],
        ['headerFooter.logoHeight', 'Logo height', 'range', { min: 0, max: 120, step: 1, unit: 'px' }],
        ['headerFooter.showLogo', 'Show company logo', 'checkbox', { kinds: ['invoice', 'voucher'] }],
        ['headerFooter.showBank', 'Show bank details', 'checkbox', { kinds: ['invoice'] }],
        ['headerFooter.showQr', 'Show QR code', 'checkbox', { kinds: ['invoice'] }],
        ['headerFooter.showSignature', 'Show signature block', 'checkbox', { kinds: ['invoice'] }]
    ]},
    { title: 'Voucher Options', icon: 'fa-receipt', kinds: ['voucher'], fields: [
        ['voucher.showCompanyName', 'Show company name', 'checkbox', { kinds: ['voucher'] }],
        ['voucher.detailsPosition', 'Company details position', 'select', { options: ['right', 'left'], kinds: ['voucher'], hint: 'Right = address/contact/GSTIN at the right corner (like invoices); Left = at the left corner' }],
        ['voucher.showLegalName', 'Show legal name', 'checkbox', { kinds: ['voucher'] }],
        ['voucher.signatureSpaceMm', 'Space above signatures', 'range', { min: 0, max: 40, step: 1, unit: ' mm', kinds: ['voucher'] }],
        ['voucher.showCashier', 'Show Cashier signature', 'checkbox', { kinds: ['voucher'] }],
        ['voucher.showApproved', 'Show Approved signature', 'checkbox', { kinds: ['voucher'] }],
        ['voucher.showReceiver', "Show Receiver's signature", 'checkbox', { kinds: ['voucher'] }]
    ]},
    { title: 'Table & Totals', icon: 'fa-table', fields: [
        ['colors.tableHeaderBg', 'Table header background', 'color'],
        ['colors.tableHeaderText', 'Table header text', 'color'],
        ['colors.totalBg', 'Total row background', 'color'],
        ['colors.totalText', 'Total row text', 'color'],
        ['colors.altRowBg', 'Alternate row colour', 'color'],
        ['table.headerAlign', 'Table header alignment', 'select', { options: ['left', 'center', 'right'] }],
        ['table.headerTransform', 'Header text case', 'select', { options: ['none', 'uppercase', 'lowercase'] }],
        ['table.descWidth', 'Description column width', 'range', { min: 0, max: 60, step: 1, unit: '%', kinds: ['invoice'], hint: '0 = automatic per GST type' }],
        ['table.serialWidth', 'Serial (#) column width', 'range', { min: 0, max: 15, step: 1, unit: '%', kinds: ['invoice'], hint: '0 = automatic' }],
        ['table.hsnWidth', 'HSN/SAC column width', 'range', { min: 0, max: 30, step: 1, unit: '%', kinds: ['invoice'], hint: '0 = automatic' }],
        ['table.qtyWidth', 'Qty column width', 'range', { min: 0, max: 20, step: 1, unit: '%', kinds: ['invoice'], hint: '0 = automatic' }],
        ['table.rateWidth', 'Rate column width', 'range', { min: 0, max: 25, step: 1, unit: '%', kinds: ['invoice'], hint: '0 = automatic' }],
        ['table.taxWidth', 'Tax (CGST/SGST/IGST) column width', 'range', { min: 0, max: 20, step: 1, unit: '%', kinds: ['invoice'], hint: '0 = automatic' }],
        ['table.amountWidth', 'Amount column width', 'range', { min: 0, max: 30, step: 1, unit: '%', kinds: ['invoice'], hint: '0 = automatic' }],
        ['table.particularsWidth', 'Particulars column width', 'range', { min: 50, max: 90, step: 1, unit: '%', kinds: ['voucher'], hint: 'Voucher table: Particulars vs Amount columns' }],
        ['table.cellLineHeight', 'Table row line spacing', 'range', { min: 0, max: 2, step: 0.05, unit: '', kinds: ['invoice'], hint: '0 = use Line spacing (Layout)' }],
        ['table.headings.serial', 'Heading: Serial (#)', 'text', { kinds: ['invoice'], hint: 'Blank = “#”. Applies to invoice tables.' }],
        ['table.headings.description', 'Heading: Description / Particulars', 'text', { hint: 'Invoice: blank = “Description of Goods”. Voucher: blank = “PARTICULARS”' }],
        ['table.headings.hsn', 'Heading: HSN/SAC', 'text', { kinds: ['invoice'], hint: 'Blank = “HSN/SAC”' }],
        ['table.headings.qty', 'Heading: Qty', 'text', { kinds: ['invoice'], hint: 'Blank = “Qty”' }],
        ['table.headings.rate', 'Heading: Rate', 'text', { kinds: ['invoice'], hint: 'Blank = “Rate”' }],
        ['table.headings.cgst', 'Heading: CGST', 'text', { kinds: ['invoice'], hint: 'Blank = “CGST %” (Local GST bills)' }],
        ['table.headings.sgst', 'Heading: SGST', 'text', { kinds: ['invoice'], hint: 'Blank = “SGST %” (Local GST bills)' }],
        ['table.headings.igst', 'Heading: IGST', 'text', { kinds: ['invoice'], hint: 'Blank = “IGST %” (Non-Local GST bills)' }],
        ['table.headings.amount', 'Heading: Amount', 'text', { hint: 'Invoice: blank = “Amount”. Voucher: blank = “AMOUNT”' }],
        ['table.alternateRows', 'Alternate row shading', 'checkbox', { kinds: ['invoice', 'receipt', 'voucher'] }]
    ]},
    { title: 'Page & Text Colours', icon: 'fa-fill-drip', fields: [
        ['colors.pageBg', 'Page background', 'color'],
        ['colors.headerBg', 'Header background', 'color'],
        ['colors.sectionBg', 'Section label background', 'color'],
        ['colors.text', 'Body text', 'color'],
        ['colors.muted', 'Muted text', 'color'],
        ['colors.title', 'Title / company heading', 'color']
    ]}
];

function getDesignPath(obj, path) { return path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj); }
function setDesignPath(obj, path, val) {
    const parts = path.split('.');
    let o = obj;
    for (let i = 0; i < parts.length - 1; i++) o = o[parts[i]];
    o[parts[parts.length - 1]] = val;
}

window.openTemplateDesignerById = (templateId) => {
    const docType = currentTemplateDocType;
    const cust = getCustomTemplateById(templateId);
    let basePresetId, design, metaName;
    if (cust) {
        basePresetId = cust.basePresetId || defaultPresetForDocType(docType);
        design = normalizeDocDesign(cust.design, basePresetId);
        metaName = cust.name;
    } else {
        basePresetId = templateId;
        const active = resolveDocTemplate(docType);
        design = (active.id === templateId && getSavedTemplateEntry(docType)?.design) ? active.design : getPresetDesign(templateId);
        metaName = TEMPLATE_DESIGNS[templateId]?.name || templateId;
    }
    designerState = { docType, basePresetId, customId: cust ? cust.id : null, design: cloneDocDesign(design), metaName, dirty: false, kind: docKindFor(docType, basePresetId) };
    renderDesignerModal();
};

window.openTemplateDesignerFromPreview = () => {
    if (!templatePreviewState) return;
    const { meta } = templatePreviewState;
    closeTemplatePreview();
    window.openTemplateDesignerById(meta.id);
};

function designerFieldHtml(field) {
    const [path, label, type, opts = {}] = field;
    const val = getDesignPath(designerState.design, path);
    const id = 'df-' + path.replace(/\./g, '-');
    let control = '';
    if (type === 'color') {
        const v = /^#[0-9a-fA-F]{6}$/.test(val || '') ? val : '#ffffff';
        control = `<input type="color" id="${id}" data-dpath="${path}" data-dtype="color" value="${v}" oninput="onDesignerField(this)">`;
    } else if (type === 'range') {
        control = `<input type="range" id="${id}" data-dpath="${path}" data-dtype="range" min="${opts.min}" max="${opts.max}" step="${opts.step}" value="${val}" oninput="onDesignerField(this)"><span class="designer-range-val" id="dv-${id}">${val}${opts.unit || ''}</span>`;
    } else if (type === 'select') {
        control = `<select id="${id}" data-dpath="${path}" data-dtype="select" onchange="onDesignerField(this)">` +
            opts.options.map(o => `<option value="${o}" ${String(o) === String(val) ? 'selected' : ''}>${o}</option>`).join('') + '</select>';
    } else if (type === 'checkbox') {
        control = `<label class="designer-check"><input type="checkbox" id="${id}" data-dpath="${path}" data-dtype="checkbox" ${val ? 'checked' : ''} onchange="onDesignerField(this)"> ${label}</label>`;
        return `<div class="template-custom-field designer-field-checkbox">${control}</div>`;
    } else if (type === 'textarea') {
        control = `<textarea id="${id}" data-dpath="${path}" data-dtype="text" rows="2" oninput="onDesignerField(this)">${escapeHtml(val || '')}</textarea>`;
    } else {
        control = `<input type="text" id="${id}" data-dpath="${path}" data-dtype="text" value="${escapeHtml(val || '')}" oninput="onDesignerField(this)">`;
    }
    return `<div class="template-custom-field"><label for="${id}">${label}</label>${control}${opts.hint ? `<small class="designer-hint">${opts.hint}</small>` : ''}</div>`;
}

function renderDesignerControls() {
    const host = document.getElementById('designer-controls');
    if (!host) return;
    const kind = designerState && designerState.kind;
    host.innerHTML = DESIGNER_CONTROL_GROUPS.map(g => {
        if (g.kinds && kind && !g.kinds.includes(kind)) return '';
        const fields = g.fields.filter(f => {
            const kinds = f[3] && f[3].kinds;
            return !kinds || !kind || kinds.includes(kind);
        });
        if (!fields.length) return '';
        return `<details class="designer-group" open><summary><i class="fas ${g.icon}"></i> ${g.title}</summary><div class="template-customization-grid">${fields.map(designerFieldHtml).join('')}</div></details>`;
    }).join('');
}

function renderDesignerPreview() {
    const host = document.getElementById('designer-preview-sheet');
    if (!host || !designerState) return;
    try {
        const sheet = renderDocumentSheet(designerState.docType, generateSampleData(designerState.docType), designerState.design, designerState.basePresetId);
        host.innerHTML = '';
        host.appendChild(sheet);
        host.style.padding = designerState.design.layout.pageMarginMm + 'mm';
    } catch (e) {
        console.error('Designer preview failed', e);
    }
}

window.onDesignerField = (el) => {
    if (!designerState) return;
    const path = el.dataset.dpath, dtype = el.dataset.dtype;
    let val;
    if (dtype === 'checkbox') val = el.checked;
    else if (dtype === 'range') {
        val = parseFloat(el.value);
        const badge = document.getElementById('dv-' + el.id);
        const fieldDef = DESIGNER_CONTROL_GROUPS.flatMap(g => g.fields).find(f => f[0] === path);
        if (badge) badge.textContent = val + ((fieldDef && fieldDef[3] && fieldDef[3].unit) || '');
    } else val = el.value;
    setDesignPath(designerState.design, path, val);
    designerState.design = normalizeDocDesign(designerState.design, designerState.basePresetId);
    designerState.dirty = true;
    renderDesignerPreview();
};

window.resetDesignerDesign = () => {
    if (!designerState) return;
    designerState.design = getPresetDesign(designerState.basePresetId);
    designerState.dirty = true;
    renderDesignerControls();
    renderDesignerPreview();
    showToast('Design reset to the preset defaults (not saved yet)');
};

window.closeTemplateDesigner = () => {
    const m = document.getElementById('template-designer-modal');
    if (m) m.remove();
    designerState = null;
};

function renderDesignerModal() {
    const existing = document.getElementById('template-designer-modal');
    if (existing) existing.remove();
    const docLabel = TEMPLATE_DOC_TYPES.find(t => t.key === designerState.docType)?.label || designerState.docType;
    const presetName = TEMPLATE_DESIGNS[designerState.basePresetId]?.name || designerState.basePresetId;
    const suggestedName = designerState.customId
        ? (getCustomTemplateById(designerState.customId)?.name || designerState.metaName)
        : (presetName + ' — My Design');
    const modal = document.createElement('div');
    modal.id = 'template-designer-modal';
    modal.className = 'template-preview-modal template-designer-modal';
    modal.innerHTML = `
        <div class="template-preview-box designer-box">
            <div class="template-preview-header">
                <h3><i class="fas fa-pen-ruler"></i> Customize Template — ${escapeHtml(docLabel)} <span class="designer-based-on">based on ${escapeHtml(presetName)}</span></h3>
                <button type="button" class="template-preview-btn template-preview-btn-secondary" onclick="closeTemplateDesigner()"><i class="fas fa-times"></i> Close</button>
            </div>
            <div class="designer-body">
                <div class="designer-controls-wrap">
                    <div class="template-custom-field designer-name-field">
                        <label for="designer-template-name">Template name (used when saving as a new custom template${designerState.customId ? ' / renaming this custom template' : ''})</label>
                        <input type="text" id="designer-template-name" value="${escapeHtml(suggestedName)}">
                    </div>
                    <div id="designer-controls"></div>
                    <p class="designer-note"><i class="fas fa-info-circle"></i> Every change updates the preview instantly, and the preview is generated by the exact same code that generates the PDF — what you see is what the PDF will contain.</p>
                </div>
                <div class="designer-preview-pane">
                    <div class="designer-preview-title"><i class="fas fa-eye"></i> Live Preview <span>(sample ${escapeHtml(docLabel)} data)</span>
                        <button type="button" class="template-card-btn template-card-btn-secondary designer-zoom-btn" onclick="cycleDesignerZoom(this)"><i class="fas fa-search"></i> Zoom: <span id="designer-zoom-label">Fit</span></button>
                    </div>
                    <div class="designer-preview-scroll">
                        <div id="designer-preview-sheet" class="designer-preview-sheet"></div>
                    </div>
                </div>
            </div>
            <div class="designer-footer">
                <button type="button" class="btn-secondary" onclick="window.resetDesignerDesign()"><i class="fas fa-undo"></i> Reset to Preset</button>
                <button type="button" class="btn-secondary" onclick="downloadDesignerTestPDF()"><i class="fas fa-download"></i> Download Test PDF</button>
                <span class="designer-footer-spacer"></span>
                <button type="button" class="btn-secondary" onclick="closeTemplateDesigner()">Cancel</button>
                <button type="button" class="btn-secondary" onclick="saveDesignerAsCustom()"><i class="fas fa-copy"></i> Save as Custom Template</button>
                <button type="button" class="btn-primary" onclick="saveDesignerAsActive()"><i class="fas fa-save"></i> Save &amp; Apply</button>
            </div>
        </div>`;
    document.body.appendChild(modal);
    renderDesignerControls();
    renderDesignerPreview();
}

let __designerZoomIdx = 0;
window.cycleDesignerZoom = (btn) => {
    const zooms = [['Fit', ''], ['50%', '0.5'], ['75%', '0.75'], ['100%', '1']];
    __designerZoomIdx = (__designerZoomIdx + 1) % zooms.length;
    const [label, val] = zooms[__designerZoomIdx];
    const sheetHost = document.getElementById('designer-preview-sheet');
    const lbl = document.getElementById('designer-zoom-label');
    if (lbl) lbl.textContent = label;
    if (sheetHost) {
        sheetHost.style.zoom = val || '';
        sheetHost.style.transform = '';
    }
};

window.downloadDesignerTestPDF = async () => {
    if (!designerState) return;
    const docLabel = (TEMPLATE_DOC_TYPES.find(t => t.key === designerState.docType)?.label || 'Document').replace(/\s+/g, '_');
    const sheet = renderDocumentSheet(designerState.docType, generateSampleData(designerState.docType), designerState.design, designerState.basePresetId);
    await renderSheetToPDF(sheet, designerState.design, { filename: 'Test_' + docLabel + '.pdf', orientation: docOrientation(designerState.design) });
    showToast('Test PDF downloaded — it uses the same design as the preview');
};

async function applyDesignerSettings(entry) {
    if (!state.documentTemplateSettings) {
        state.documentTemplateSettings = { _id: 'document_template_settings', type: 'document_template_settings', templates: {}, customTemplates: [] };
    }
    if (!state.documentTemplateSettings.templates) state.documentTemplateSettings.templates = {};
    if (!Array.isArray(state.documentTemplateSettings.customTemplates)) state.documentTemplateSettings.customTemplates = [];
    state.documentTemplateSettings.templates[designerState.docType] = entry;
    await persistTemplateSettings();
    selectedTemplateId = entry.selectedTemplate;
    loadTemplatesForDocType(designerState.docType);
}

window.saveDesignerAsActive = async () => {
    if (!designerState) return;
    try {
        let selectedId;
        if (designerState.customId) {
            const cust = getCustomTemplateById(designerState.customId);
            const nameInput = document.getElementById('designer-template-name');
            if (cust) {
                cust.design = cloneDocDesign(designerState.design);
                const nm = nameInput && nameInput.value.trim();
                if (nm) cust.name = nm;
            }
            selectedId = designerState.customId;
        } else {
            selectedId = designerState.basePresetId;
        }
        await applyDesignerSettings({ selectedTemplate: selectedId, design: cloneDocDesign(designerState.design), updatedAt: new Date().toISOString() });
        window.closeTemplateDesigner();
        showToast('Template saved & applied — new documents will use this design');
    } catch (e) {
        console.error('Failed to save template design', e);
        showToast('Failed to save template design', 'error');
    }
};

window.saveDesignerAsCustom = async () => {
    if (!designerState) return;
    const nameInput = document.getElementById('designer-template-name');
    const name = nameInput ? nameInput.value.trim() : '';
    if (!name) { showToast('Please enter a name for the custom template', 'error'); if (nameInput) nameInput.focus(); return; }
    try {
        if (!state.documentTemplateSettings) {
            state.documentTemplateSettings = { _id: 'document_template_settings', type: 'document_template_settings', templates: {}, customTemplates: [] };
        }
        if (!Array.isArray(state.documentTemplateSettings.customTemplates)) state.documentTemplateSettings.customTemplates = [];
        const cust = {
            id: 'custom_' + Date.now().toString(36) + Math.floor(Math.random() * 1000),
            name, docType: designerState.docType, basePresetId: designerState.basePresetId,
            design: cloneDocDesign(designerState.design), createdAt: new Date().toISOString()
        };
        state.documentTemplateSettings.customTemplates.push(cust);
        await applyDesignerSettings({ selectedTemplate: cust.id, design: cloneDocDesign(designerState.design), updatedAt: new Date().toISOString() });
        window.closeTemplateDesigner();
        showToast('Custom template “' + name + '” saved & applied');
    } catch (e) {
        console.error('Failed to save custom template', e);
        showToast('Failed to save custom template', 'error');
    }
};

window.deleteCustomTemplate = async (customId) => {
    const cust = getCustomTemplateById(customId);
    if (!cust) return;
    if (!confirm('Delete custom template “' + cust.name + '”? Documents already generated are not affected.')) return;
    try {
        state.documentTemplateSettings.customTemplates = (state.documentTemplateSettings.customTemplates || []).filter(t => t.id !== customId);
        const docType = cust.docType || currentTemplateDocType;
        const entry = getSavedTemplateEntry(docType);
        if (entry && entry.selectedTemplate === customId) {
            state.documentTemplateSettings.templates[docType] = { selectedTemplate: cust.basePresetId || defaultPresetForDocType(docType), updatedAt: new Date().toISOString() };
        }
        await persistTemplateSettings();
        loadTemplatesForDocType(docType);
        showToast('Custom template deleted');
    } catch (e) {
        console.error('Failed to delete custom template', e);
        showToast('Failed to delete custom template', 'error');
    }
};



// Preview Template
window.previewTemplate = async (templateId) => {
    const meta = getTemplateMeta(templateId);
    if (!meta) return;
    openTemplatePreview({ docType: currentTemplateDocType, meta });
};

let templatePreviewState = null;

function openTemplatePreview({ docType, meta }) {
    const design = effectiveDesignForMeta(meta, docType);
    const sample = generateSampleData(docType);
    let sheet;
    try {
        sheet = renderDocumentSheet(docType, sample, design, meta.basePresetId);
    } catch (e) {
        console.error('Preview render failed', e);
        showToast('Failed to render preview', 'error');
        return;
    }
    templatePreviewState = { docType, meta, design, sheetEl: sheet };
    showTemplatePreviewModalWithSheet(meta, sheet, design);
}

// Generate Sample Data for Preview (superset understood by invoice / receipt / voucher populators)
function generateSampleData(docType) {
    const comp = { ...(state.company || {}) };
    if (!comp.name && !comp.legalName) {
        comp.name = 'Digital Consortium';
        comp.legalName = 'DIGITAL CONSORTIUM';
        comp.address = comp.address || 'Plot 1/C | Level 6 | T Hub | Raidurgam | Hyderabad | Telangana 500081';
        comp.phone = comp.phone || '8179232111';
        comp.email = comp.email || 'info@dcindia.co';
        comp.gstin = comp.gstin || '36AFQPC8107F2ZH';
        comp.state = comp.state || '36-Telangana';
        comp.bankName = comp.bankName || 'IDBI BANK, GACHIBOWLI';
        comp.accountNo = comp.accountNo || '0432102000007313';
        comp.ifscCode = comp.ifscCode || 'IBKL0000432';
        comp.accountHolder = comp.accountHolder || 'DIGITAL CONSORTIUM';
    }
    const customer = (state.customers && state.customers[0]) || { name: 'Sample Customer Pvt Ltd', address: '123 Business Street, City', gstin: '27AAAAA0000A1Z5', state: '27-Maharashtra' };
    const supplier = (state.suppliers && state.suppliers[0]) || { name: 'Sample Supplier Ltd', address: '456 Industrial Area, City', gstin: '27BBBBB0000B1Z5', state: '27-Maharashtra' };
    const rawItems = [
        { name: 'Professional Services - Consulting', hsn: '998314', qty: 10, price: 5000, tax: 18 },
        { name: 'Software License - Annual', hsn: '997331', qty: 5, price: 12000, tax: 18 },
        { name: 'Hardware - Laptop', hsn: '847130', qty: 2, price: 65000, tax: 18 }
    ];
    const items = rawItems.map(i => ({ ...i, total: i.qty * i.price * (1 + i.tax / 100) }));
    const subtotal = items.reduce((sum, i) => sum + i.qty * i.price, 0);
    const taxTotal = items.reduce((sum, i) => sum + i.qty * i.price * i.tax / 100, 0);
    const grandTotal = subtotal + taxTotal;

    const isPurchase = docType === 'purchase_invoice' || docType === 'purchase_order' || docType === 'debit_note';
    const party = isPurchase ? supplier : customer;
    const noMap = {
        sales_invoice: 'INV-2024-001', purchase_invoice: 'PUR-2024-001', quotation: 'QT-2024-001',
        sales_order: 'SO-2024-001', purchase_order: 'PO-2024-001', payment_receipt: 'RCT-2024-001',
        payment_voucher: 'PV-2024-001', credit_note: 'CN-2024-001', debit_note: 'DN-2024-001'
    };
    return {
        company: comp,
        docType,
        title: defaultDocTitle(docType, isPurchase, 'GST Bill'),
        no: noMap[docType] || 'INV-2024-001',
        date: new Date().toISOString().split('T')[0],
        placeOfSupply: party.state || comp.state || '',
        party,
        isPurchase,
        gstType: 'Local',
        billType: 'GST Bill',
        paymentMode: 'Bank Transfer',
        shipTo: '',
        terms: '1. Payment due within 30 days.\n2. Goods once sold cannot be returned.\n3. Subject to local jurisdiction.',
        items, subtotal, tax: taxTotal, grandTotal,
        validUntil: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
        // Expense receipt fields
        vendor: 'ABC Property Management', category: 'Office Rent', reference: 'REF-2024-001',
        employee: 'John Doe', payment: 'Bank Transfer',
        advanceText: '₹ 0.00', description: 'Monthly office rent for December 2024',
        amountText: '₹ ' + (50000).toLocaleString('en-IN', { minimumFractionDigits: 2 }),
        attachment: '',
        // Debit voucher fields
        voucherNo: 'DV-2024-001', account: 'Office Rent', paidTo: 'ABC Property Management', advance: 5000,
        particulars: 'Monthly office rent for December 2024',
        amountRs: '50,000', amountPs: '00',
        totalText: '₹ 45,000.00',
        words: amountToWords(45000),
        lines: [
            { particulars: 'Office Rent — Monthly office rent for December 2024 — Vendor: ABC Property Management — Ref: REF-2024-001', amountRs: '40,000', amountPs: '00' },
            { particulars: 'Office Maintenance — Cleaning and upkeep — Vendor: ABC Property Management', amountRs: '10,000', amountPs: '00' }
        ],
        cashier: 'John Doe', approved: 'Jane Smith', receiver: 'ABC Property Management'
    };
}

// Show Template Preview Modal — contains the exact sheet node built by the shared builder
function showTemplatePreviewModalWithSheet(meta, sheet, design) {
    const existing = document.getElementById('template-preview-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'template-preview-modal';
    modal.className = 'template-preview-modal';
    modal.innerHTML = `
        <div class="template-preview-box">
            <div class="template-preview-header">
                <h3><i class="fas fa-eye"></i> Preview: ${escapeHtml(meta.name)}${meta.isCustom ? ' (Custom)' : ''}</h3>
                <div class="template-preview-actions">
                    <button type="button" class="template-preview-btn template-preview-btn-secondary" onclick="openTemplateDesignerFromPreview()">
                        <i class="fas fa-pen"></i> Customize
                    </button>
                    <button type="button" class="template-preview-btn template-preview-btn-secondary" onclick="closeTemplatePreview()">
                        <i class="fas fa-times"></i> Close
                    </button>
                    <button type="button" class="template-preview-btn template-preview-btn-primary" onclick="printTemplatePreview()">
                        <i class="fas fa-print"></i> Print
                    </button>
                    <button type="button" class="template-preview-btn template-preview-btn-primary" onclick="downloadTemplatePreviewPDF()">
                        <i class="fas fa-download"></i> Download PDF
                    </button>
                </div>
            </div>
            <div class="template-preview-zoombar">
                <span><i class="fas fa-search"></i> Zoom:</span>
                <button type="button" class="zoom-btn" data-zoom="0.5" onclick="setTemplatePreviewZoom(this)">50%</button>
                <button type="button" class="zoom-btn" data-zoom="0.75" onclick="setTemplatePreviewZoom(this)">75%</button>
                <button type="button" class="zoom-btn active" data-zoom="1" onclick="setTemplatePreviewZoom(this)">100%</button>
                <span class="zoom-note">Zoom only changes this on-screen view — the PDF is always generated at 100% from the same sheet.</span>
            </div>
            <div class="template-preview-body">
                <div id="template-preview-content" class="template-preview-content" style="padding:${design.layout.pageMarginMm}mm;"></div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    document.getElementById('template-preview-content').appendChild(sheet);
}

window.setTemplatePreviewZoom = (btn) => {
    const content = document.getElementById('template-preview-content');
    if (!content) return;
    document.querySelectorAll('#template-preview-modal .zoom-btn').forEach(b => b.classList.toggle('active', b === btn));
    content.style.zoom = btn.dataset.zoom || '1';
};

// Close Template Preview
window.closeTemplatePreview = () => {
    const modal = document.getElementById('template-preview-modal');
    if (modal) modal.remove();
    templatePreviewState = null;
};

// Print Template Preview — same sheet node, same design CSS, same page margins as the PDF
window.printTemplatePreview = () => {
    if (!templatePreviewState || !templatePreviewState.sheetEl) return;
    const kind = templatePreviewState.sheetEl._docKind;
    const orientation = docOrientation(templatePreviewState.design);
    printDocumentSheet(templatePreviewState.sheetEl, templatePreviewState.design, 'Template Preview — ' + templatePreviewState.meta.name, orientation);
};

// Download Template Preview as PDF — rebuilds the identical sheet via the shared builder and captures it unzoomed
window.downloadTemplatePreviewPDF = async () => {
    if (!templatePreviewState) { showToast('No template preview to download', 'error'); return; }
    try {
        const sheet = renderDocumentSheet(templatePreviewState.docType, generateSampleData(templatePreviewState.docType), templatePreviewState.design, templatePreviewState.meta.basePresetId);
        await renderSheetToPDF(sheet, templatePreviewState.design, { filename: 'Template_Preview_' + Date.now() + '.pdf', orientation: docOrientation(templatePreviewState.design) });
        showToast('Preview downloaded as PDF — identical to the preview shown');
    } catch (e) {
        console.error('PDF download error:', e);
        showToast('Failed to download PDF', 'error');
    }
};



// Persist Template Settings to PouchDB (single document_template_settings doc)
async function persistTemplateSettings() {
    if (!state.documentTemplateSettings) {
        state.documentTemplateSettings = { _id: 'document_template_settings', type: 'document_template_settings', templates: {}, customTemplates: [] };
    }
    if (!state.documentTemplateSettings.templates) state.documentTemplateSettings.templates = {};
    if (!Array.isArray(state.documentTemplateSettings.customTemplates)) state.documentTemplateSettings.customTemplates = [];
    const payload = { ...state.documentTemplateSettings, _id: 'document_template_settings', type: 'document_template_settings' };
    delete payload._rev;
    try {
        const doc = await db.company.get('document_template_settings');
        const res = await db.company.put({ ...doc, ...payload });
        state.documentTemplateSettings._rev = res.rev;
    } catch (e) {
        if (e.status === 404) {
            const res = await db.company.put(payload);
            state.documentTemplateSettings._rev = res.rev;
        } else if (e.status === 409) {
            const doc = await db.company.get('document_template_settings');
            const res = await db.company.put({ ...doc, ...payload });
            state.documentTemplateSettings._rev = res.rev;
        } else {
            throw e;
        }
    }
}

// Save Template Settings (selection made on the cards; design edits go through the Designer)
window.saveTemplateSettings = async () => {
    if (!selectedTemplateId || !currentTemplateDocType) {
        showToast('Please select a template first', 'error');
        return;
    }

    const btn = document.getElementById('template-save-btn');
    const originalText = btn ? btn.innerHTML : '';
    if (btn) setBtnLoading(btn, true, originalText);

    try {
        if (!state.documentTemplateSettings) {
            state.documentTemplateSettings = { _id: 'document_template_settings', type: 'document_template_settings', templates: {}, customTemplates: [] };
        }
        if (!state.documentTemplateSettings.templates) state.documentTemplateSettings.templates = {};
        const prev = state.documentTemplateSettings.templates?.[currentTemplateDocType];
        const entry = { selectedTemplate: selectedTemplateId, updatedAt: new Date().toISOString() };
        // Keep a previously saved custom design only when re-saving the same template
        if (prev && prev.selectedTemplate === selectedTemplateId && prev.design) entry.design = prev.design;
        state.documentTemplateSettings.templates[currentTemplateDocType] = entry;

        await persistTemplateSettings();
        showToast(`Template saved for ${TEMPLATE_DOC_TYPES.find(t => t.key === currentTemplateDocType)?.label || currentTemplateDocType}`);
        if (btn) btn.style.display = 'none';
    } catch (e) {
        console.error('Failed to save template settings:', e);
        showToast('Failed to save template settings', 'error');
    } finally {
        if (btn) setBtnLoading(btn, false, originalText);
    }
};

// Load Template Settings from PouchDB
async function loadTemplateSettings() {
    try {
        const doc = await db.company.get('document_template_settings');
        state.documentTemplateSettings = doc;
        if (!state.documentTemplateSettings.templates) state.documentTemplateSettings.templates = {};
        if (!Array.isArray(state.documentTemplateSettings.customTemplates)) state.documentTemplateSettings.customTemplates = [];
    } catch (e) {
        if (e.status === 404) {
            state.documentTemplateSettings = {
                _id: 'document_template_settings',
                type: 'document_template_settings',
                templates: {},
                customTemplates: []
            };
        } else {
            console.error('Failed to load template settings:', e);
            state.documentTemplateSettings = {
                _id: 'document_template_settings',
                type: 'document_template_settings',
                templates: {},
                customTemplates: []
            };
        }
    }
}

// Get Selected Template for Document Type (preset id or custom template id; null = built-in default design)
function getSelectedTemplate(docType) {
    return state.documentTemplateSettings?.templates?.[docType]?.selectedTemplate || null;
}


// Switch Settings Tab
window.switchSettingsTab = (tabId, btn) => {
    // Hide all panels
    document.querySelectorAll('.settings-tab-panel').forEach(panel => {
        panel.classList.add('hidden');
    });
    
    // Deactivate all buttons
    document.querySelectorAll('.settings-tab-btn').forEach(b => {
        b.classList.remove('active');
    });
    
    // Show selected panel
    const panel = document.getElementById(tabId);
    if (panel) panel.classList.remove('hidden');
    
    // Activate button
    if (btn) btn.classList.add('active');
    
    // Initialize template manager when template tab is opened
    if (tabId === 'settings-tab-template') {
        initTemplateManager();
    }
};

// Add template-specific CSS styles
function injectTemplateStyles() {
    const style = document.createElement('style');
    style.textContent = `
        /* Template: Classic Professional */
        .template-classic .gst-invoice-container { font-family: 'Georgia', 'Times New Roman', serif; }
        .template-classic .gst-invoice-title { font-weight: 700; letter-spacing: 2px; border-bottom: 2px solid #333; padding-bottom: 4px; }
        .template-classic .gst-header-section { border-bottom: 1px solid #ccc; padding-bottom: 12px; margin-bottom: 12px; }
        .template-classic .gst-company-name-main { font-size: 18px; font-weight: 700; color: #1a1a2e; }
        .template-classic .gst-items-table th { background: #f5f5f5; border: 1px solid #ddd; font-weight: 700; }
        .template-classic .gst-items-table td { border: 1px solid #eee; }
        .template-classic .gst-tax-summary-row { border-top: 2px solid #333; border-bottom: 2px solid #333; }
        .template-classic .gst-total-row { font-weight: 700; font-size: 1.1em; }
        .template-classic .gst-signature { border-top: 1px solid #ccc; padding-top: 12px; }
        
        /* Template: Modern Business */
        .template-modern .gst-invoice-container { font-family: 'Inter', 'Segoe UI', sans-serif; }
        .template-modern .gst-invoice-title { 
            background: linear-gradient(135deg, #4f46e5, #7c3aed); 
            -webkit-background-clip: text; 
            -webkit-text-fill-color: transparent; 
            background-clip: text;
            font-weight: 800; 
            letter-spacing: 1px;
        }
        .template-modern .gst-header-section { 
            background: linear-gradient(135deg, #f8fafc, #f1f5f9); 
            border-radius: 8px; 
            padding: 16px; 
            margin-bottom: 16px;
        }
        .template-modern .gst-company-name-main { font-size: 20px; font-weight: 800; color: #1e293b; }
        .template-modern .gst-items-table th { 
            background: #1e293b; 
            color: white; 
            border: none; 
            font-weight: 600;
        }
        .template-modern .gst-items-table td { border-bottom: 1px solid #e2e8f0; }
        .template-modern .gst-items-table tr:last-child td { border-bottom: 2px solid #1e293b; }
        .template-modern .gst-tax-summary-row { 
            background: #f8fafc; 
            border-radius: 8px; 
            padding: 16px;
        }
        .template-modern .gst-total-row { 
            background: linear-gradient(135deg, #4f46e5, #7c3aed); 
            color: white; 
            border-radius: 6px; 
            padding: 12px; 
            font-weight: 700;
        }
        .template-modern .gst-amount-row, .template-modern .gst-tax-details-col { color: #334155; }
        
        /* Template: Corporate Premium */
        .template-corporate .gst-invoice-container { font-family: 'Georgia', 'Times New Roman', serif; }
        .template-corporate .gst-invoice-title { 
            font-family: 'Georgia', serif; 
            font-weight: 700; 
            color: #1a1a2e; 
            text-transform: uppercase; 
            letter-spacing: 3px;
            border-bottom: 3px double #8b5cf6;
            padding-bottom: 6px;
        }
        .template-corporate .gst-header-section { 
            border-bottom: 2px solid #8b5cf6; 
            padding-bottom: 16px; 
            margin-bottom: 16px;
        }
        .template-corporate .gst-company-name-main { 
            font-size: 22px; 
            font-weight: 700; 
            color: #1a1a2e; 
            font-family: 'Georgia', serif;
        }
        .template-corporate .gst-company-legal-name { 
            font-family: 'Georgia', serif; 
            font-weight: 600; 
            color: #4c1d95;
            font-size: 16px;
        }
        .template-corporate .gst-items-table th { 
            background: #4c1d95; 
            color: white; 
            border: 1px solid #6d28d9; 
            font-family: 'Georgia', serif;
        }
        .template-corporate .gst-items-table td { 
            border: 1px solid #e9d5ff; 
            font-family: 'Georgia', serif;
        }
        .template-corporate .gst-tax-summary-row { 
            background: #faf5ff; 
            border: 1px solid #e9d5ff; 
            border-radius: 8px;
        }
        .template-corporate .gst-total-row { 
            font-family: 'Georgia', serif; 
            font-weight: 700; 
            font-size: 1.2em; 
            color: #4c1d95;
        }
        .template-corporate .gst-signature { 
            border-top: 2px solid #8b5cf6; 
            padding-top: 16px; 
        }
        
        /* Template: Minimal Professional */
        .template-minimal .gst-invoice-container { font-family: 'Inter', 'Segoe UI', sans-serif; }
        .template-minimal .gst-invoice-title { 
            font-weight: 400; 
            color: #64748b; 
            font-size: 1.1rem;
            border: none;
            margin-bottom: 16px;
        }
        .template-minimal .gst-header-section { 
            border: none; 
            padding: 0; 
            margin-bottom: 16px;
        }
        .template-minimal .gst-company-name-main { 
            font-size: 18px; 
            font-weight: 600; 
            color: #1e293b;
        }
        .template-minimal .gst-items-table th { 
            background: transparent; 
            border-bottom: 1px solid #e2e8f0; 
            border-top: none; 
            border-left: none; 
            border-right: none; 
            font-weight: 600; 
            color: #64748b; 
            font-size: 0.75rem; 
            text-transform: uppercase; 
            letter-spacing: 0.05em;
        }
        .template-minimal .gst-items-table td { 
            border: none; 
            border-bottom: 1px solid #f1f5f9; 
            padding: 8px 0;
        }
        .template-minimal .gst-items-table tr:last-child td { 
            border-bottom: 1px solid #e2e8f0; 
        }
        .template-minimal .gst-tax-summary-row { 
            border: none; 
            background: transparent; 
        }
        .template-minimal .gst-total-row { 
            font-weight: 600; 
            color: #1e293b; 
            border-top: 1px solid #e2e8f0; 
            padding-top: 8px;
        }
        .template-minimal .gst-signature { 
            border-top: 1px solid #e2e8f0; 
            padding-top: 16px; 
        }
        .template-minimal .gst-bank-details { 
            border-top: 1px solid #e2e8f0; 
            padding-top: 16px; 
        }
        
        /* Template: Traditional Accounting */
        .template-traditional .gst-invoice-container { font-family: 'Courier New', monospace; }
        .template-traditional .gst-invoice-title { 
            font-weight: 700; 
            text-align: center; 
            text-decoration: underline; 
            letter-spacing: 2px;
            border: 2px solid #333; 
            padding: 8px; 
            margin-bottom: 16px;
            background: #f5f5f5;
        }
        .template-traditional .gst-header-section { 
            border: 2px solid #333; 
            padding: 12px; 
            margin-bottom: 12px;
        }
        .template-traditional .gst-company-name-main { 
            font-size: 18px; 
            font-weight: 700; 
            text-align: center; 
            text-decoration: underline;
        }
        .template-traditional .gst-items-table { border: 2px solid #333; }
        .template-traditional .gst-items-table th { 
            background: #333; 
            color: white; 
            border: 1px solid #333; 
            font-weight: 700;
        }
        .template-traditional .gst-items-table td { 
            border: 1px solid #333; 
        }
        .template-traditional .gst-tax-summary-row { 
            border: 2px solid #333; 
            background: #f5f5f5;
        }
        .template-traditional .gst-total-row { 
            font-weight: 700; 
            border-top: 2px solid #333; 
            background: #f5f5f5;
        }
        .template-traditional .gst-signature { 
            border-top: 2px solid #333; 
            padding-top: 12px; 
        }
        .template-traditional .gst-bank-details { 
            border: 1px solid #333; 
            padding: 12px; 
            margin-top: 12px;
        }
        
        /* Template: DC Traditional Voucher */
        .template-dc-voucher .dv-outer { 
            width: 100%; 
            min-height: auto; 
            max-width: 100%; 
        }
        
        /* (Preview uses the sheet at natural size; zoom is a wrapper-only view control.) */
    `;
    document.head.appendChild(style);
}

// Initialize template styles on load
document.addEventListener('DOMContentLoaded', () => {
    injectTemplateStyles();
});

// Switch Users Tab (existing function, ensure it works)
window.switchUsersTab = (tabId, btn) => {
    document.querySelectorAll('.users-tab-panel').forEach(panel => panel.classList.add('hidden'));
    document.querySelectorAll('.users-tab-btn').forEach(b => b.classList.remove('active'));
    const panel = document.getElementById(tabId);
    if (panel) panel.classList.remove('hidden');
    if (btn) btn.classList.add('active');
};

// ─── Modern Truncated & Responsive Dropdown Options Helpers ───
window.getProductSelectOptions = (selectedVal = '') => {
    if (!state.inventory || !Array.isArray(state.inventory)) return '';
    return state.inventory.map(p => {
        const isSel = selectedVal && (String(p.id) === String(selectedVal) || p.name === selectedVal || (p.sku && p.sku === selectedVal));
        const fullName = p.name || 'Unnamed Product';
        const maxLen = 48;
        const shortName = fullName.length > maxLen ? fullName.substring(0, maxLen - 3) + '...' : fullName;
        const display = p.sku ? `[${p.sku}] ${shortName}` : shortName;
        const safeTitle = fullName.replace(/"/g, '&quot;');
        return `<option value="${p.id}" title="${safeTitle}" ${isSel ? 'selected' : ''}>${display}</option>`;
    }).join('');
};

window.getCustomerSelectOptions = (selectedVal = '') => {
    if (!state.customers || !Array.isArray(state.customers)) return '';
    return state.customers.map(c => {
        const isSel = selectedVal && (String(c.id) === String(selectedVal) || c.name === selectedVal);
        const fullName = c.name || 'Unnamed Customer';
        const maxLen = 45;
        const shortName = fullName.length > maxLen ? fullName.substring(0, maxLen - 3) + '...' : fullName;
        const safeTitle = fullName.replace(/"/g, '&quot;');
        return `<option value="${c.id}" title="${safeTitle}" ${isSel ? 'selected' : ''}>${shortName}</option>`;
    }).join('');
};

window.getCustomerShipToSelectOptions = (selectedVal = '') => {
    if (!state.customers || !Array.isArray(state.customers)) return '';
    return state.customers.map(c => {
        const isSel = selectedVal && (String(c.id) === String(selectedVal) || c.name === selectedVal);
        const addr = [c.address, c.state].filter(Boolean).join(', ');
        const fullName = c.name + (addr ? ` — ${addr}` : '');
        const maxLen = 50;
        const shortName = fullName.length > maxLen ? fullName.substring(0, maxLen - 3) + '...' : fullName;
        const safeTitle = fullName.replace(/"/g, '&quot;');
        return `<option value="${c.id}" title="${safeTitle}" ${isSel ? 'selected' : ''}>${shortName}</option>`;
    }).join('');
};

window.getSupplierSelectOptions = (selectedVal = '') => {
    if (!state.suppliers || !Array.isArray(state.suppliers)) return '';
    return state.suppliers.map(s => {
        const isSel = selectedVal && (String(s.id) === String(selectedVal) || s.name === selectedVal);
        const fullName = s.name || 'Unnamed Supplier';
        const maxLen = 45;
        const shortName = fullName.length > maxLen ? fullName.substring(0, maxLen - 3) + '...' : fullName;
        const safeTitle = fullName.replace(/"/g, '&quot;');
        return `<option value="${s.id}" title="${safeTitle}" ${isSel ? 'selected' : ''}>${shortName}</option>`;
    }).join('');
};

window.openNewSaleModal = () => {
    const customerOptions = getCustomerSelectOptions();
    const shipToOptions = getCustomerShipToSelectOptions();
    const content = `
        <form id="new-sale-form">
            <div class="form-row">
                <div class="form-group">
                    <label>Invoice Number</label>
                    <input type="text" id="sale-invoice-no" placeholder="Leave empty for auto-generation">
                </div>
                <div class="form-group">
                    <label>Date</label>
                    <input type="date" id="sale-date" value="${new Date().toISOString().split('T')[0]}" required>
                </div>
                <div class="form-group">
                    <label>Due Date</label>
                    <input type="date" id="sale-due-date">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Customer</label>
                    <select id="sale-customer" onchange="handleSaleCustomerChange()" required>
                        <option value="">Select Customer</option>
                        ${customerOptions}
                    </select>
                    <div id="sale-cust-info" style="font-size: 0.8em; color: var(--text-light); margin-top: 4px;"></div>
                </div>
                <div class="form-group">
                    <label>Bill Type</label>
                    <select id="sale-bill-type" onchange="calculateSaleTotals()" required>
                        <option value="GST Bill">GST Bill</option>
                        <option value="Non-GST Bill">Non-GST Bill</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Invoice Heading</label>
                    <select id="sale-invoice-heading" required>
                        <option value="TAX INVOICE">TAX INVOICE</option>
                        <option value="PROFORMA INVOICE">PROFORMA INVOICE</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Ship To Customer <span class="label-optional">(Optional)</span></label>
                    <select id="sale-ship-to-select" onchange="handleSaleShipToSelectChange()">
                        <option value="">— Select to auto-fill —</option>
                        <option value="same_as_billing">Same as Billing Customer</option>
                        ${shipToOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label>Shipping Address <span class="label-optional">(displayed in invoice only when filled)</span></label>
                    <input type="text" id="sale-ship-to" placeholder="Name, address, city, state...">
                </div>
            </div>
            <div class="form-row form-row-3">
                <div class="form-group">
                    <label>GST Type</label>
                    <select id="sale-gst-type" onchange="calculateSaleTotals()" required>
                        <option value="Local">Local (CGST + SGST)</option>
                        <option value="Non-Local">Non-Local (IGST)</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Payment Mode</label>
                    <select id="sale-payment-mode">
                        <option value="">(None)</option>
                        <option value="Cash">Cash</option>
                        <option value="Cheque">Cheque</option>
                        <option value="Bank Transfer">Bank Transfer</option>
                        <option value="UPI">UPI</option>
                        <option value="Credit Card">Credit Card</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Status</label>
                    <select id="sale-status">
                        <option value="Paid">Paid</option>
                        <option value="Pending" selected>Pending</option>
                        <option value="Overdue">Overdue</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Received Amount (₹)</label>
                    <input type="number" id="sale-received-amount" step="0.01" value="0.00" oninput="calculateSaleTotals()">
                </div>
                <div class="form-group">
                    <label>Pending Amount (₹)</label>
                    <input type="text" id="sale-pending-display" value="0.00" readonly>
                </div>
            </div>
            <div class="modal-table-wrapper">
                <table class="sale-items-table">
                    <thead>
                        <tr>
                            <th width="300">Product</th>
                            <th width="120">HSN/SAC</th>
                            <th width="100">Qty</th>
                            <th width="130">Price</th>
                            <th width="110">Tax %</th>
                            <th width="140">Total</th>
                            <th width="50"></th>
                        </tr>
                    </thead>
                    <tbody id="sale-items-list"></tbody>
                </table>
            </div>
            <div class="modal-items-footer">
                <button type="button" class="btn-primary" style="width: auto;" onclick="addSaleItemRow()">
                    <i class="fas fa-plus"></i> Add Item
                </button>
                <div class="totals-section">
                    <div><span>Subtotal:</span> <span id="sale-subtotal">₹ 0.00</span></div>
                    <div><span>Tax Total:</span> <span id="sale-tax-total">₹ 0.00</span></div>
                    <div class="grand-total"><span>Grand Total:</span> <span id="sale-grand-total">₹ 0.00</span></div>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Terms &amp; Conditions Template <span class="label-optional">(Select to auto-fill)</span></label>
                    <select id="sale-terms-template" onchange="handleSaleTermsTemplateChange()">
                        ${getTermsTemplateOptions('sales')}
                    </select>
                </div>
                <div class="form-group">
                    <label>Terms and Conditions <span class="label-optional">(shown on invoice only when filled)</span></label>
                    <textarea id="sale-terms" class="terms-textarea" rows="3" placeholder="Enter terms &amp; conditions or pick a template above..."></textarea>
                </div>
            </div>
            ${getRenewalReminderFields()}
            <div class="form-group">
                <label>Order Completion Document (PDF/JPG Optional)</label>
                <div style="display: flex; gap: 0.5rem; align-items: center;">
                    <input type="file" id="sale-attachment" accept="application/pdf,image/jpeg,image/jpg,image/png" onchange="handleAttachmentFileSelect('sale')">
                    <button type="button" id="sale-clear-file-btn" class="action-btn delete-btn" onclick="clearNewAttachment('sale')" title="Remove selected file" style="display: none; padding: 0.55rem; color: #ef4444; border: 1px solid var(--border); border-radius: var(--radius-sm);"><i class="fas fa-trash-alt"></i></button>
                </div>
                <div id="sale-new-attachment-preview" style="display: none; margin-top: 6px;"></div>
            </div>
            <div class="modal-form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <div style="display: flex; gap: 0.5rem;">
                    <button type="submit" class="btn-primary" style="width: auto; background-color: var(--secondary-color);" onclick="this.form.dataset.action='save'">Save Only</button>
                    <button type="submit" class="btn-primary" style="width: auto;" onclick="this.form.dataset.action='generate'">Save & Generate</button>
                </div>
            </div>
        </form>
    `;
    openModal('Create New Sale', content);
    document.getElementById('new-sale-form').addEventListener('submit', handleSaleSubmit);
    addSaleItemRow();
};

window.addSaleItemRow = () => {
    const tbody = document.getElementById('sale-items-list');
    const rowId = Date.now();
    const productOptions = getProductSelectOptions();
    const tr = document.createElement('tr');
    tr.id = `row-${rowId}`;
    tr.innerHTML = `
        <td width="300" data-label="Product" class="item-product-cell"><select class="item-product" onchange="updateSaleRowDetails('${rowId}')"><option value="">Select Product</option>${productOptions}</select><input type="text" class="item-display-name" placeholder="Product name on invoice" title="Product name shown on this invoice. Editable after selecting a product; saved only on this invoice (master product is not changed)." disabled></td>
        <td width="120" data-label="HSN/SAC"><input type="text" class="item-hsn" placeholder="HSN/SAC"></td>
        <td width="100" data-label="Qty"><input type="number" class="item-qty" value="1" min="1" oninput="calculateSaleTotals()" required></td>
        <td width="130" data-label="Price"><input type="number" class="item-price" step="0.01" oninput="calculateSaleTotals()" required></td>
        <td class="item-tax-cell" width="110" data-label="Tax %"><input type="number" class="item-tax" data-total-tax="0" value="0" readonly></td>
        <td width="140" data-label="Total"><input type="text" class="item-total" readonly value="0.00"></td>
        <td width="50"><button type="button" class="action-btn" onclick="removeSaleRow('${rowId}')"><i class="fas fa-times"></i></button></td>
    `;
    tbody.appendChild(tr);
    if (window.ModernDropdown && window.ModernDropdown.init) {
        window.ModernDropdown.init(tr);
    }
    calculateSaleTotals();
};

window.removeSaleRow = (id) => {
    const row = document.getElementById(`row-${id}`);
    if (row) row.remove();
    calculateSaleTotals();
};

window.updateSaleRowDetails = (rowId) => {
    const row = document.getElementById(`row-${rowId}`);
    const productId = row.querySelector('.item-product').value;
    const product = state.inventory.find(p => p.id == productId);
    const displayNameInput = row.querySelector('.item-display-name');
    if (product) {
        row.querySelector('.item-price').value = product.price;
        row.querySelector('.item-hsn').value = product.hsn || '';
        const taxInput = row.querySelector('.item-tax');
        taxInput.dataset.totalTax = product.taxRate;
        if (displayNameInput) {
            displayNameInput.value = product.name || '';
            displayNameInput.disabled = false;
        }
        calculateSaleTotals();
    } else if (displayNameInput) {
        displayNameInput.value = '';
        displayNameInput.disabled = true;
    }
};

window.calculateSaleTotals = () => {
    const billType = document.getElementById('sale-bill-type')?.value || 'GST Bill';
    const gstTypeSelect = document.getElementById('sale-gst-type');
    const gstType = gstTypeSelect?.value || 'Local';
    
    if (gstTypeSelect) {
        gstTypeSelect.disabled = (billType === 'Non-GST Bill');
        if (window.ModernDropdown && window.ModernDropdown.sync) {
            window.ModernDropdown.sync(gstTypeSelect);
        }
    }
    
    const headerRow = document.querySelector('.sale-items-table thead tr');
    
    if (headerRow) {
        if (billType === 'Non-GST Bill') {
            headerRow.innerHTML = `
                <th width="300">Product</th>
                <th width="120">HSN/SAC</th>
                <th width="100">Qty</th>
                <th width="130">Price</th>
                <th width="140">Total</th>
                <th width="50"></th>
            `;
        } else if (gstType === 'Local') {
            headerRow.innerHTML = `
                <th width="300">Product</th>
                <th width="120">HSN/SAC</th>
                <th width="100">Qty</th>
                <th width="130">Price</th>
                <th width="110">CGST %</th>
                <th width="110">SGST %</th>
                <th width="140">Total</th>
                <th width="50"></th>
            `;
        } else {
            headerRow.innerHTML = `
                <th width="300">Product</th>
                <th width="120">HSN/SAC</th>
                <th width="100">Qty</th>
                <th width="130">Price</th>
                <th width="110">IGST %</th>
                <th width="140">Total</th>
                <th width="50"></th>
            `;
        }
    }

    const rows = document.querySelectorAll('#sale-items-list tr');
    let subtotal = 0, taxTotal = 0;
    
    rows.forEach(row => {
        const qty = parseFloat(row.querySelector('.item-qty').value) || 0;
        const price = parseFloat(row.querySelector('.item-price').value) || 0;
        let totalTaxRate = 0;
        
        if (billType === 'GST Bill') {
            totalTaxRate = parseFloat(row.querySelector('.item-tax')?.dataset?.totalTax || 0);
        }
        
        const lineSubtotal = qty * price;
        const lineTax = billType === 'GST Bill' ? lineSubtotal * (totalTaxRate / 100) : 0;
        
        // Update row display
        if (billType === 'Non-GST Bill') {
            const taxCell = row.querySelector('.item-tax-cell');
            if (taxCell) taxCell.innerHTML = '';
            const sgstCell = row.querySelector('.item-tax-sgst-cell');
            if (sgstCell) sgstCell.remove();
        } else if (gstType === 'Local') {
            const halfTax = (totalTaxRate / 2).toFixed(2);
            const taxCell = row.querySelector('.item-tax-cell');
            if (taxCell) {
                taxCell.innerHTML = `
                    <input type="number" class="item-tax" data-total-tax="${totalTaxRate}" value="${halfTax}" readonly>
                `;
            }
            // Add second tax cell if missing
            if (!row.querySelector('.item-tax-sgst-cell')) {
                const td = document.createElement('td');
                td.className = 'item-tax-sgst-cell';
                td.setAttribute('data-label', 'SGST %');
                td.innerHTML = `<input type="number" class="item-tax-sgst" value="${halfTax}" readonly>`;
                row.insertBefore(td, row.querySelector('.item-total').parentElement);
            } else {
                row.querySelector('.item-tax-sgst').value = halfTax;
            }
        } else {
            const taxCell = row.querySelector('.item-tax-cell');
            if (taxCell) {
                taxCell.innerHTML = `
                    <input type="number" class="item-tax" data-total-tax="${totalTaxRate}" value="${totalTaxRate}" readonly>
                `;
            }
            const sgstCell = row.querySelector('.item-tax-sgst-cell');
            if (sgstCell) sgstCell.remove();
        }

        row.querySelector('.item-total').value = (lineSubtotal + lineTax).toFixed(2);
        subtotal += lineSubtotal;
        taxTotal += lineTax;
    });

    document.getElementById('sale-subtotal').textContent = `₹ ${subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
    
    if (billType === 'Non-GST Bill') {
        document.getElementById('sale-tax-total').parentElement.style.display = 'none';
    } else {
        document.getElementById('sale-tax-total').parentElement.style.display = 'block';
        const taxLabel = gstType === 'Local' ? 'CGST + SGST' : 'IGST';
        document.getElementById('sale-tax-total').parentElement.firstChild.textContent = `${taxLabel} Total:`;
        document.getElementById('sale-tax-total').textContent = `₹ ${taxTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
    }
    
    const grandTotal = subtotal + taxTotal;
    document.getElementById('sale-grand-total').textContent = `₹ ${grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
    
    // Calculate Pending
    const received = parseFloat(document.getElementById('sale-received-amount')?.value) || 0;
    const pending = grandTotal - received;
    const pendingDisp = document.getElementById('sale-pending-display');
    if (pendingDisp) pendingDisp.value = pending.toFixed(2);
};

// Amount to Words conversion utility
function amountToWords(amount) {
    const units = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    const scales = ['', 'Thousand', 'Lakh', 'Crore'];

    function convertGroup(n) {
        if (n < 20) return units[n];
        let s = tens[Math.floor(n / 10)];
        if (n % 10 > 0) s += ' ' + units[n % 10];
        return s;
    }

    function convertHundred(n) {
        let s = '';
        if (n >= 100) {
            s += units[Math.floor(n / 100)] + ' Hundred';
            n %= 100;
            if (n > 0) s += ' ';
        }
        if (n > 0) s += convertGroup(n);
        return s;
    }

    if (amount === 0) return 'Zero Rupees only';

    let n = Math.floor(amount);
    let parts = [];
    
    // Crore
    if (n >= 10000000) {
        parts.push(convertHundred(Math.floor(n / 10000000)) + ' Crore');
        n %= 10000000;
    }
    // Lakh
    if (n >= 100000) {
        parts.push(convertHundred(Math.floor(n / 100000)) + ' Lakh');
        n %= 100000;
    }
    // Thousand
    if (n >= 1000) {
        parts.push(convertHundred(Math.floor(n / 1000)) + ' Thousand');
        n %= 1000;
    }
    // Hundred
    if (n > 0) {
        parts.push(convertHundred(n));
    }

    return parts.join(' ') + ' Rupees only';
}

async function handleSaleSubmit(e) {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    setBtnLoading(submitBtn, true, originalText);

    try {
        const customerId = document.getElementById('sale-customer').value;
        const customer = state.customers.find(c => c.id == customerId);
        const date = document.getElementById('sale-date').value;
        const billType = document.getElementById('sale-bill-type').value;
        const gstType = document.getElementById('sale-gst-type').value;
        const paymentMode = document.getElementById('sale-payment-mode').value;
        const invoiceHeading = document.getElementById('sale-invoice-heading') ? document.getElementById('sale-invoice-heading').value : 'TAX INVOICE';
        const items = [];
        document.querySelectorAll('#sale-items-list tr').forEach(row => {
            const productId = row.querySelector('.item-product').value;
            const product = state.inventory.find(p => p.id == productId);
            const qty = parseInt(row.querySelector('.item-qty').value);
            const displayNameInput = row.querySelector('.item-display-name');
            const displayName = displayNameInput ? displayNameInput.value.trim() : '';
            
            // Safe access — tax input may not exist for Non-GST bills
            const taxInput = row.querySelector('.item-tax');
            const totalTaxRate = taxInput ? parseFloat(taxInput.dataset.totalTax || 0) : 0;

            items.push({ 
                name: displayName || product.name, 
                code: product.sku,
                hsn: row.querySelector('.item-hsn').value || product.hsn || '84716050',
                qty, 
                price: row.querySelector('.item-price').value, 
                tax: totalTaxRate, 
                total: row.querySelector('.item-total').value 
            });
        });
        
        const grandTotalRaw = document.getElementById('sale-grand-total').textContent.replace('₹', '').replace(/,/g, '').trim();
        const subtotalRaw = document.getElementById('sale-subtotal').textContent.replace('₹', '').replace(/,/g, '').trim();
        const taxRaw = document.getElementById('sale-tax-total').textContent.replace('₹', '').replace(/,/g, '').trim();
        
        let invoiceNo = document.getElementById('sale-invoice-no').value.trim();
        if (!invoiceNo) {
            invoiceNo = await allocateDocumentNumber('sales_invoice');
        } else {
            await advanceCounterPastNumber('sales_invoice', invoiceNo);
        }

        // Check for duplicates
        if (state.sales.some(s => s.id === invoiceNo)) {
            showToast(`Invoice number ${invoiceNo} already exists!`, 'error');
            setBtnLoading(submitBtn, false, originalText);
            return;
        }

        let attachmentBase64 = null;
        const fileInput = document.getElementById('sale-attachment');
        if (fileInput && fileInput.files.length > 0) {
            const file = fileInput.files[0];
            attachmentBase64 = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = reject;
                reader.readAsDataURL(file);
            });
        }

        const receivedAmount = parseFloat(document.getElementById('sale-received-amount').value) || 0;
        const status = document.getElementById('sale-status').value;
        const pendingAmount = parseFloat(grandTotalRaw) - receivedAmount;
        const shipTo = document.getElementById('sale-ship-to') ? document.getElementById('sale-ship-to').value.trim() : '';
        const shipToCustomerId = document.getElementById('sale-ship-to-select') ? document.getElementById('sale-ship-to-select').value : '';
        const terms = document.getElementById('sale-terms') ? document.getElementById('sale-terms').value.trim() : '';
        const renewalReminder = getRenewalReminderData();
        const action = e.target.dataset.action || 'save';
        const isDraft = action === 'draft';
        const lifecycleStatus = isDraft ? 'Draft' : 'Issued';
        const dueDate = document.getElementById('sale-due-date')?.value || '';
        const now = new Date().toISOString();

        const saleDoc = { 
            _id: invoiceNo,
            id: invoiceNo, 
            docType: 'sales_invoice',
            schemaVersion: 1,
            date, 
            dueDate,
            customer: customer.name, 
            customerObj: customer,
            shipTo,
            shipToCustomerId,
            billType,
            gstType,
            items, 
            subtotal: subtotalRaw, 
            tax: taxRaw, 
            total: parseFloat(grandTotalRaw),
            receivedAmount,
            pendingAmount,
            paymentMode, 
            status: lifecycleStatus, // Draft, Issued, Partially Paid, Paid, Overdue, Void
            lifecycleStatus,
            attachment: attachmentBase64,
            terms,
            invoiceHeading,
            renewalReminder,
            createdAt: now,
            updatedAt: now,
            createdBy: state.currentUser?.id || 'unknown',
            issuedAt: isDraft ? null : now
        };
        // Save Sale to PouchDB
        await db.sales.put(saleDoc);

        // Save renewal reminder to separate database
        if (renewalReminder && renewalReminder.enabled) {
            await saveRenewalReminder(invoiceNo, 'sales', renewalReminder);
        }

        // Update Inventory & Record Stock Movements
        for (const item of items) {
            const product = state.inventory.find(p => p.sku === item.code);
            if (product) {
                await recordStockMovement({
                    productId: product._id,
                    productSku: product.sku,
                    productName: product.name,
                    movementType: STOCK_MOVEMENT_TYPES.SALES_ISSUE,
                    qtyChange: -item.qty,
                    referenceModule: 'sales',
                    referenceId: invoiceNo,
                    unitCost: Number(item.price) || 0,
                    reason: `Sales Invoice ${invoiceNo}`
                });
            }
        }

        // Update local state for immediate UI update
        state.sales.unshift({ ...saleDoc });
        
        // Sync payment to payment module (no duplicates)
        if (saleDoc.receivedAmount > 0) {
            await syncInvoicePayment(saleDoc, 'Customer Receipt');
        }
        
        await saveAppState(); // Updates stats and charts
        if (e.target.dataset.action === 'generate') {
            await generateInvoicePDF(invoiceNo, date, customer, items, subtotalRaw, taxRaw, grandTotalRaw, gstType, billType, 'Sales', paymentMode, shipTo, terms, invoiceHeading, false, 'sales_invoice');
            showToast(`Sale saved! Invoice ${invoiceNo} generated.`);
        } else {
            showToast(`Sale saved!`);
        }
        closeModal();
        applyModuleFilters('sales');
        updateDashboardStats();
    } catch (err) {
        showToast(`Error saving sale: ${err.message}`, 'error');
    } finally {
        setBtnLoading(submitBtn, false, originalText);
    }
}

async function handleSaleUpdate(e) {
    e.preventDefault();
    const invoiceNo = document.getElementById('edit-sale-id').value;
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    setBtnLoading(submitBtn, true, originalText);

    try {
        const customerId = document.getElementById('sale-customer').value;
        const customer = state.customers.find(c => c.id == customerId);
        const date = document.getElementById('sale-date').value;
        const billType = document.getElementById('sale-bill-type').value;
        const gstType = document.getElementById('sale-gst-type').value;
        const paymentMode = document.getElementById('sale-payment-mode').value;
        const invoiceHeading = document.getElementById('sale-invoice-heading') ? document.getElementById('sale-invoice-heading').value : 'TAX INVOICE';
        const items = [];
        
        document.querySelectorAll('#sale-items-list tr').forEach(row => {
            const productId = row.querySelector('.item-product').value;
            const product = state.inventory.find(p => p.id == productId);
            const qty = parseInt(row.querySelector('.item-qty').value);
            const displayNameInput = row.querySelector('.item-display-name');
            const displayName = displayNameInput ? displayNameInput.value.trim() : '';
            const taxInput = row.querySelector('.item-tax');
            const totalTaxRate = taxInput ? parseFloat(taxInput.dataset.totalTax || 0) : 0;

            items.push({ 
                name: displayName || product.name, 
                code: product.sku,
                hsn: (row.querySelector('.pur-item-hsn') || row.querySelector('.item-hsn')).value || (product ? product.hsn : '') || '84716050',
                qty, 
                price: row.querySelector('.item-price').value, 
                tax: totalTaxRate, 
                total: row.querySelector('.item-total').value 
            });
        });

        const grandTotalRaw = document.getElementById('sale-grand-total').textContent.replace('₹', '').replace(/,/g, '').trim();
        const subtotalRaw = document.getElementById('sale-subtotal').textContent.replace('₹', '').replace(/,/g, '').trim();
        const taxRaw = document.getElementById('sale-tax-total').textContent.replace('₹', '').replace(/,/g, '').trim();

        const saleIndex = state.sales.findIndex(s => s.id === invoiceNo);
        if (saleIndex !== -1) {
            // Restore old stock
            const oldSale = state.sales[saleIndex];
            for (const item of oldSale.items) {
                const product = state.inventory.find(p => p.sku === item.code);
                if (product) {
                    product.stock += item.qty;
                    const latest = await db.inventory.get(product._id);
                    await db.inventory.put({ ...latest, stock: product.stock });
                }
            }
            // Subtract new stock
            for (const item of items) {
                const product = state.inventory.find(p => p.sku === item.code);
                if (product) {
                    product.stock -= item.qty;
                    const latest = await db.inventory.get(product._id);
                    await db.inventory.put({ ...latest, stock: product.stock });
                }
            }

            const receivedAmount = parseFloat(document.getElementById('sale-received-amount').value) || 0;
            const status = document.getElementById('sale-status').value;
            const pendingAmount = parseFloat(grandTotalRaw) - receivedAmount;
            const shipTo = document.getElementById('sale-ship-to') ? document.getElementById('sale-ship-to').value.trim() : '';
            const shipToCustomerId = document.getElementById('sale-ship-to-select') ? document.getElementById('sale-ship-to-select').value : '';
            const terms = document.getElementById('sale-terms') ? document.getElementById('sale-terms').value.trim() : '';
            const renewalReminder = getRenewalReminderData();

            let attachmentBase64 = oldSale.attachment; // Corrected: use oldSale instead of sale
            const fileInput = document.getElementById('sale-attachment');
            if (fileInput && fileInput.files.length > 0) {
                const file = fileInput.files[0];
                attachmentBase64 = await new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(reader.result);
                    reader.onerror = reject;
                    reader.readAsDataURL(file);
                });
            }

            const updatedSale = { 
                ...state.sales[saleIndex],
                date, 
                customer: customer.name, 
                customerObj: customer,
                shipTo,
                shipToCustomerId,
                billType,
                gstType,
                items, 
                subtotal: subtotalRaw, 
                tax: taxRaw, 
                total: parseFloat(grandTotalRaw),
                receivedAmount,
                pendingAmount,
                paymentMode,
                status,
                attachment: attachmentBase64,
                terms,
                invoiceHeading,
                renewalReminder
            };

            const latestDoc = await db.sales.get(invoiceNo);
            await db.sales.put({ ...latestDoc, ...updatedSale });
            state.sales[saleIndex] = updatedSale;

            // Sync payment to payment module (no duplicates)
            if (updatedSale.receivedAmount > 0) {
                await syncInvoicePayment(updatedSale, 'Customer Receipt');
            }

            // Save renewal reminder to separate database
            if (renewalReminder && renewalReminder.enabled) {
                await saveRenewalReminder(invoiceNo, 'sales', renewalReminder);
            }

            await saveAppState();
            
            if (e.target.dataset.action === 'generate') {
                await generateInvoicePDF(invoiceNo, date, customer, items, subtotalRaw, taxRaw, grandTotalRaw, gstType, billType, 'Sales', paymentMode, shipTo, terms, invoiceHeading, false, 'sales_invoice');
                showToast(`Invoice ${invoiceNo} updated and re-generated.`);
            } else {
                showToast(`Invoice ${invoiceNo} updated.`);
            }
            closeModal();
            applyModuleFilters('sales');
        }
    } catch (err) {
        showToast(`Error updating sale: ${err.message}`, 'error');
    } finally {
        setBtnLoading(submitBtn, false, originalText);
    }
}

window.openEditSaleModal = (id) => {
    const sale = state.sales.find(s => s.id === id);
    if (!sale) {
        showToast('Sale not found', 'error');
        return;
    }

    const customerOptions = getCustomerSelectOptions(sale.customer);
    const shipToOptions = getCustomerShipToSelectOptions(sale.shipToCustomerId);
    
    const content = `
        <form id="edit-sale-form">
            <div class="form-row">
                <div class="form-group">
                    <label>Invoice Number</label>
                    <input type="text" id="edit-sale-id" value="${sale.id}" readonly style="background-color: #f1f5f9;">
                </div>
                <div class="form-group">
                    <label>Date</label>
                    <input type="date" id="sale-date" value="${sale.date}" required>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Customer</label>
                    <select id="sale-customer" onchange="handleSaleCustomerChange()" required>
                        <option value="">Select Customer</option>
                        ${customerOptions}
                    </select>
                    <div id="sale-cust-info" style="font-size: 0.8em; color: var(--text-light); margin-top: 4px;"></div>
                </div>
                <div class="form-group">
                    <label>Bill Type</label>
                    <select id="sale-bill-type" onchange="calculateSaleTotals()" required>
                        <option value="GST Bill" ${sale.billType === 'GST Bill' || !sale.billType ? 'selected' : ''}>GST Bill</option>
                        <option value="Non-GST Bill" ${sale.billType === 'Non-GST Bill' ? 'selected' : ''}>Non-GST Bill</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Invoice Heading</label>
                    <select id="sale-invoice-heading" required>
                        <option value="TAX INVOICE" ${sale.invoiceHeading === 'TAX INVOICE' || !sale.invoiceHeading ? 'selected' : ''}>TAX INVOICE</option>
                        <option value="PROFORMA INVOICE" ${sale.invoiceHeading === 'PROFORMA INVOICE' ? 'selected' : ''}>PROFORMA INVOICE</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Ship To Customer <span class="label-optional">(Optional)</span></label>
                    <select id="sale-ship-to-select" onchange="handleSaleShipToSelectChange()">
                        <option value="">— Select to auto-fill —</option>
                        <option value="same_as_billing">Same as Billing Customer</option>
                        ${shipToOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label>Shipping Address <span class="label-optional">(displayed in invoice only when filled)</span></label>
                    <input type="text" id="sale-ship-to" placeholder="Name, address, city, state..." value="${sale.shipTo ? sale.shipTo.replace(/"/g, '&quot;') : ''}">
                </div>
            </div>
            <div class="form-row form-row-3">
                <div class="form-group">
                    <label>GST Type</label>
                    <select id="sale-gst-type" onchange="calculateSaleTotals()" required>
                        <option value="Local" ${sale.gstType === 'Local' ? 'selected' : ''}>Local (CGST + SGST)</option>
                        <option value="Non-Local" ${sale.gstType === 'Non-Local' ? 'selected' : ''}>Non-Local (IGST)</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Payment Mode</label>
                    <select id="sale-payment-mode">
                        <option value="" ${!sale.paymentMode ? 'selected' : ''}>(None)</option>
                        <option value="Cash" ${sale.paymentMode === 'Cash' ? 'selected' : ''}>Cash</option>
                        <option value="Cheque" ${sale.paymentMode === 'Cheque' ? 'selected' : ''}>Cheque</option>
                        <option value="Bank Transfer" ${sale.paymentMode === 'Bank Transfer' ? 'selected' : ''}>Bank Transfer</option>
                        <option value="UPI" ${sale.paymentMode === 'UPI' ? 'selected' : ''}>UPI</option>
                        <option value="Credit Card" ${sale.paymentMode === 'Credit Card' ? 'selected' : ''}>Credit Card</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Status</label>
                    <select id="sale-status">
                        <option value="Paid" ${sale.status === 'Paid' ? 'selected' : ''}>Paid</option>
                        <option value="Pending" ${sale.status === 'Pending' ? 'selected' : ''}>Pending</option>
                        <option value="Overdue" ${sale.status === 'Overdue' ? 'selected' : ''}>Overdue</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Received Amount (₹)</label>
                    <input type="number" id="sale-received-amount" step="0.01" value="${sale.receivedAmount || 0}" oninput="calculateSaleTotals()">
                </div>
                <div class="form-group">
                    <label>Pending Amount (₹)</label>
                    <input type="text" id="sale-pending-display" value="${sale.pendingAmount || 0}" readonly>
                </div>
            </div>
            <div class="modal-table-wrapper">
                <table class="sale-items-table">
                    <thead>
                        <tr>
                            <th width="300">Product</th>
                            <th width="120">HSN/SAC</th>
                            <th width="100">Qty</th>
                            <th width="130">Price</th>
                            <th width="110">Tax %</th>
                            <th width="140">Total</th>
                            <th width="50"></th>
                        </tr>
                    </thead>
                    <tbody id="sale-items-list"></tbody>
                </table>
            </div>
            <div class="modal-items-footer">
                <button type="button" class="btn-primary" style="width: auto;" onclick="addSaleItemRow()">
                    <i class="fas fa-plus"></i> Add Item
                </button>
                <div class="totals-section">
                    <div><span>Subtotal:</span> <span id="sale-subtotal">₹ 0.00</span></div>
                    <div><span>Tax Total:</span> <span id="sale-tax-total">₹ 0.00</span></div>
                    <div class="grand-total"><span>Grand Total:</span> <span id="sale-grand-total">₹ 0.00</span></div>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Terms &amp; Conditions Template <span class="label-optional">(Select to auto-fill)</span></label>
                    <select id="sale-terms-template" onchange="handleSaleTermsTemplateChange()">
                        ${getTermsTemplateOptions('sales')}
                    </select>
                </div>
                <div class="form-group">
                    <label>Terms and Conditions <span class="label-optional">(shown on invoice only when filled)</span></label>
                    <textarea id="sale-terms" class="terms-textarea" rows="3" placeholder="Enter terms &amp; conditions or pick a template above...">${escapeHtml(sale.terms || '')}</textarea>
                </div>
            </div>
            ${getRenewalReminderFields(sale.renewalReminder || {})}
            <div class="form-group">
                <label>Order Completion Document (Optional)</label>
                <div id="sale-existing-attachment-container">
                    ${sale.attachment ? `
                    <div style="display: flex; align-items: center; justify-content: space-between; padding: 0.5rem 0.75rem; background: var(--surface-hover); border: 1px solid var(--border); border-radius: var(--radius-sm); margin-bottom: 8px;">
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <i class="fas fa-paperclip" style="color: var(--primary);"></i>
                            <span style="font-size: 0.88rem; font-weight: 500;">Attached Document</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 6px;">
                            <button type="button" class="action-btn" onclick="viewSaleAttachment('${sale.id}')" title="View Document" style="color: var(--primary);"><i class="fas fa-eye"></i></button>
                            <button type="button" class="action-btn delete-btn" onclick="deleteExistingSaleAttachment('${sale.id}')" title="Delete Attachment" style="color: #ef4444;"><i class="fas fa-trash-alt"></i></button>
                        </div>
                    </div>
                    ` : '<small style="color:var(--text-muted);display:block;margin-bottom:6px;">No attachment</small>'}
                </div>
                <div style="display: flex; gap: 0.5rem; align-items: center;">
                    <input type="file" id="sale-attachment" accept="application/pdf,image/jpeg,image/jpg,image/png" onchange="handleAttachmentFileSelect('sale')">
                    <button type="button" id="sale-clear-file-btn" class="action-btn delete-btn" onclick="clearNewAttachment('sale')" title="Remove selected file" style="display: none; padding: 0.55rem; color: #ef4444; border: 1px solid var(--border); border-radius: var(--radius-sm);"><i class="fas fa-trash-alt"></i></button>
                </div>
                <div id="sale-new-attachment-preview" style="display: none; margin-top: 6px;"></div>
            </div>
            <div class="modal-form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <div style="display: flex; gap: 0.5rem;">
                    <button type="submit" class="btn-primary" style="width: auto; background-color: var(--secondary-color);" onclick="this.form.dataset.action='save'">Update Only</button>
                    <button type="submit" class="btn-primary" style="width: auto;" onclick="this.form.dataset.action='generate'">Update & Re-generate</button>
                </div>
            </div>
        </form>
    `;
    
    openModal('Edit Sale', content);
    
    // Populate items
    if (sale.items && sale.items.length > 0) {
        sale.items.forEach(item => {
            addSaleItemRowWithData(item);
        });
    } else {
        addSaleItemRow();
    }
    
    calculateSaleTotals();
    handleSaleCustomerChange(); // Populate info on open
    document.getElementById('edit-sale-form').addEventListener('submit', handleSaleUpdate);
};

window.addSaleItemRowWithData = (item) => {
    const tbody = document.getElementById('sale-items-list');
    const rowId = Date.now() + Math.random();
    const productOptions = getProductSelectOptions(item.code || item.name);
    const tr = document.createElement('tr');
    tr.id = `row-${rowId}`;
    tr.innerHTML = `
        <td width="300" data-label="Product" class="item-product-cell"><select class="item-product" onchange="updateSaleRowDetails('${rowId}')"><option value="">Select Product</option>${productOptions}</select><input type="text" class="item-display-name" placeholder="Product name on invoice" title="Product name shown on this invoice. Editable after selecting a product; saved only on this invoice (master product is not changed)." value="${escapeHtml(item.name || '')}" ${item.name ? '' : 'disabled'}></td>
        <td width="120" data-label="HSN/SAC"><input type="text" class="item-hsn" value="${item.hsn || ''}" placeholder="HSN/SAC"></td>
        <td width="100" data-label="Qty"><input type="number" class="item-qty" value="${item.qty}" min="1" oninput="calculateSaleTotals()" required></td>
        <td width="130" data-label="Price"><input type="number" class="item-price" value="${item.price}" step="0.01" oninput="calculateSaleTotals()" required></td>
        <td class="item-tax-cell" width="110" data-label="Tax %"><input type="number" class="item-tax" data-total-tax="${item.tax}" value="${item.tax}" readonly></td>
        <td width="140" data-label="Total"><input type="text" class="item-total" readonly value="${item.total}"></td>
        <td width="50"><button type="button" class="action-btn" onclick="removeSaleRow('${rowId}')"><i class="fas fa-times"></i></button></td>
    `;
    tbody.appendChild(tr);
    if (window.ModernDropdown && window.ModernDropdown.init) {
        window.ModernDropdown.init(tr);
    }
};



window.viewSale = async (id) => {
    const sale = state.sales.find(s => s.id === id);
    if (!sale) {
        showToast('Sale not found', 'error');
        return;
    }
    
    if (sale.customerObj && sale.items) {
        await generateInvoicePDF(sale.id, sale.date, sale.customerObj, sale.items, sale.subtotal, sale.tax, sale.total, sale.gstType || 'Local', sale.billType || 'GST Bill', 'Sales', sale.paymentMode || '', sale.shipTo || '', sale.terms || '', sale.invoiceHeading || 'TAX INVOICE', false, 'sales_invoice');
        showToast('Invoice re-generated');
    } else {
        showToast('Invoice detail not available for this record.', 'warning');
    }
};

window.deleteSale = async (id) => {
    if (confirm(`Are you sure you want to delete sale ${id}? This will reverse stock movements.`)) {
        try {
            const sale = state.sales.find(s => s.id === id);
            if (sale && sale.items) {
                for (const item of sale.items) {
                    const product = state.inventory.find(p => p.sku === item.code);
                    if (product) {
                        await recordStockMovement({
                            productId: product._id,
                            productSku: product.sku,
                            productName: product.name,
                            movementType: STOCK_MOVEMENT_TYPES.CORRECTION_REVERSAL,
                            qtyChange: item.qty,
                            referenceModule: 'sales',
                            referenceId: id,
                            unitCost: Number(item.price) || 0,
                            reason: `Reversal of deleted Sale ${id}`
                        });
                    }
                }
            }

            // Delete from PouchDB
            const doc = await db.sales.get(id);
            await db.sales.remove(doc);

            // Remove associated renewal reminder
            await removeRenewalReminder(id, 'sales');

            state.sales = state.sales.filter(s => s.id !== id);
            await saveAppState();
            applyModuleFilters('sales');
            updateDashboardStats();
            renderRenewalsDashboard();
            showToast('Sale deleted');
        } catch (err) {
            console.error('Error deleting sale:', err);
            showToast('Failed to delete sale', 'error');
        }
    }
};

function buildInvoiceDocData(no, date, party, items, subtotal, tax, grandTotal, gstType = 'Local', billType = 'GST Bill', type = 'Sales', paymentMode = '', shipTo = '', terms = '', invoiceHeading = 'TAX INVOICE', docType = null) {
    const isPurchase = type === 'Purchases';

    let documentType = docType;
    if (!documentType) {
        if (type === 'Sales') documentType = 'sales_invoice';
        else if (type === 'Purchases') documentType = 'purchase_invoice';
        else if (type === 'Quotations') documentType = 'quotation';
        else documentType = 'sales_invoice';
    }

    const resolved = resolveDocTemplate(documentType);

    // Dynamically refresh party info to ensure it's not stale
    let currentParty = party || {};
    if (isPurchase) {
        const freshSupplier = state.suppliers.find(s => s.name === currentParty.name || (currentParty.id && s.id == currentParty.id));
        if (freshSupplier) currentParty = freshSupplier;
    } else {
        const freshCustomer = state.customers.find(c => c.name === currentParty.name || (currentParty.id && c.id == currentParty.id));
        if (freshCustomer) currentParty = freshCustomer;
    }

    const heading = typeof invoiceHeading === 'string' ? invoiceHeading.trim() : '';
    const data = {
        docType: documentType,
        title: heading,
        isPurchase,
        no, date,
        party: currentParty,
        company: state.company || {},
        shipTo: shipTo || '',
        paymentMode: paymentMode || '',
        terms: terms || '',
        items: items || [],
        subtotal, tax, grandTotal,
        gstType: gstType || 'Local',
        billType: billType || 'GST Bill'
    };
    return { data, resolved, isPurchase, documentType };
}

async function generateInvoicePDF(no, date, party, items, subtotal, tax, grandTotal, gstType = 'Local', billType = 'GST Bill', type = 'Sales', paymentMode = '', shipTo = '', terms = '', invoiceHeading = 'TAX INVOICE', returnBlob = false, docType = null) {
    try { await loadTemplateSettings(); } catch (_) {}
    const { data, resolved, isPurchase, documentType } = buildInvoiceDocData(no, date, party, items, subtotal, tax, grandTotal, gstType, billType, type, paymentMode, shipTo, terms, invoiceHeading, docType);

    const sheet = buildInvoiceSheet(data, resolved.design);
    return renderSheetToPDF(sheet, resolved.design, {
        filename: `${isPurchase ? 'Purchase_Bill' : (documentType === 'quotation' ? 'Quotation' : 'Invoice')}_${no}.pdf`,
        returnBlob: !!returnBlob
    });
}

// ─── Sale/Purchase Invoice Viewer (View before download; invoice + attachment, page-by-page scroll) ───
function docViewerAttachmentUrl(dataUrl) {
    if (!dataUrl || typeof dataUrl !== 'string') return null;
    try {
        const mime = dataUrl.substring(5, dataUrl.indexOf(';')) || 'application/pdf';
        if (mime.startsWith('image/')) return { kind: 'image', url: dataUrl };
        const base64Data = dataUrl.split(',')[1] || dataUrl;
        const bin = atob(base64Data);
        const arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        const url = URL.createObjectURL(new Blob([arr], { type: mime }));
        if (mime === 'application/pdf') return { kind: 'pdf', url };
        return { kind: 'other', url, mime };
    } catch (e) {
        console.warn('Could not prepare attachment for viewer:', e);
        return null;
    }
}

function fitDocViewerSheet() {
    const host = document.querySelector('#invoice-viewer-modal .doc-viewer-sheet-host');
    const sheet = host ? host.firstElementChild : null;
    if (!host || !sheet) return;
    sheet.style.zoom = '';
    const avail = host.clientWidth - 16;
    const natural = sheet.getBoundingClientRect().width || 760;
    if (avail > 0 && natural > avail) sheet.style.zoom = Math.max(avail / natural, 0.2);
}

window.closeInvoiceViewer = () => {
    const modal = document.getElementById('invoice-viewer-modal');
    if (!modal) return;
    if (modal._docViewerUrls) modal._docViewerUrls.forEach(u => { try { URL.revokeObjectURL(u); } catch (e) {} });
    if (modal._onScroll) {
        const body = modal.querySelector('.doc-viewer-body');
        if (body) body.removeEventListener('scroll', modal._onScroll);
    }
    if (modal._onResize) window.removeEventListener('resize', modal._onResize);
    if (modal._onKey) document.removeEventListener('keydown', modal._onKey);
    modal.remove();
};

window.docViewerGoToPage = (delta) => {
    const modal = document.getElementById('invoice-viewer-modal');
    if (!modal) return;
    const pages = modal.querySelectorAll('.doc-viewer-page');
    const next = Math.min(Math.max((modal._pageIndex || 0) + delta, 0), pages.length - 1);
    modal._pageIndex = next;
    pages[next].scrollIntoView({ behavior: 'smooth', block: 'start' });
    const label = modal.querySelector('.doc-viewer-page-label');
    if (label) label.textContent = 'Page ' + (next + 1) + ' of ' + pages.length;
};

window.downloadViewerInvoice = async () => {
    const modal = document.getElementById('invoice-viewer-modal');
    if (!modal || !modal._dlArgs) return;
    const a = modal._dlArgs;
    await generateInvoicePDF(a.no, a.date, a.party, a.items, a.subtotal, a.tax, a.grandTotal, a.gstType, a.billType, a.type, a.paymentMode, a.shipTo, a.terms, a.heading, false, a.docType);
    showToast(a.isPurchase ? 'Bill PDF downloaded' : 'Invoice PDF downloaded');
};

window.printViewerInvoice = () => {
    const modal = document.getElementById('invoice-viewer-modal');
    if (!modal || !modal._sheet) return;
    printDocumentSheet(modal._sheet, modal._design, modal._title);
};

async function openInvoiceViewer(kind, id) {
    try { await loadTemplateSettings(); } catch (_) {}
    const isPurchase = kind === 'purchase';
    const record = isPurchase ? state.purchases.find(p => p.id === id) : state.sales.find(s => s.id === id);
    if (!record) {
        showToast(isPurchase ? 'Purchase not found' : 'Sale not found', 'error');
        return;
    }
    const party = isPurchase ? record.supplierObj : record.customerObj;
    if (!party || !record.items) {
        showToast(isPurchase ? 'Bill detail not available.' : 'Invoice detail not available for this record.', 'warning');
        return;
    }

    const type = isPurchase ? 'Purchases' : 'Sales';
    const docType = isPurchase ? 'purchase_invoice' : 'sales_invoice';
    const heading = isPurchase ? '' : (record.invoiceHeading || 'TAX INVOICE');
    const dlArgs = {
        no: record.id, date: record.date, party, items: record.items,
        subtotal: record.subtotal, tax: record.tax, grandTotal: record.total,
        gstType: record.gstType || 'Local', billType: record.billType || 'GST Bill',
        type, paymentMode: record.paymentMode || '', shipTo: record.shipTo || '',
        terms: record.terms || '', heading, docType, isPurchase
    };

    let sheet;
    try {
        const built = buildInvoiceDocData(dlArgs.no, dlArgs.date, dlArgs.party, dlArgs.items, dlArgs.subtotal, dlArgs.tax, dlArgs.grandTotal, dlArgs.gstType, dlArgs.billType, dlArgs.type, dlArgs.paymentMode, dlArgs.shipTo, dlArgs.terms, dlArgs.heading, dlArgs.docType);
        sheet = buildInvoiceSheet(built.data, built.resolved.design);
        var viewerDesign = built.resolved.design;
    } catch (e) {
        console.error('Invoice viewer failed', e);
        showToast('Failed to open invoice viewer', 'error');
        return;
    }

    const existing = document.getElementById('invoice-viewer-modal');
    if (existing) existing.remove();

    const partyNameRaw = party.name || record.customer || record.supplier || '';
    const titleText = (isPurchase ? 'Purchase Bill ' : 'Invoice ') + record.id + (partyNameRaw ? ' — ' + partyNameRaw : '');

    const modal = document.createElement('div');
    modal.id = 'invoice-viewer-modal';
    modal.className = 'template-preview-modal doc-viewer-modal';
    modal.innerHTML = `
        <div class="template-preview-box doc-viewer-box">
            <div class="template-preview-header doc-viewer-head">
                <h3><i class="fas fa-eye"></i> ${escapeHtml(titleText)}</h3>
                <div class="template-preview-actions doc-viewer-actions">
                    <button type="button" class="template-preview-btn template-preview-btn-secondary" onclick="docViewerGoToPage(-1)"><i class="fas fa-chevron-left"></i> Prev</button>
                    <span class="doc-viewer-page-label">Page 1 of 1</span>
                    <button type="button" class="template-preview-btn template-preview-btn-secondary" onclick="docViewerGoToPage(1)">Next <i class="fas fa-chevron-right"></i></button>
                    <button type="button" class="template-preview-btn template-preview-btn-primary" onclick="downloadViewerInvoice()"><i class="fas fa-file-pdf"></i> Download PDF</button>
                    <button type="button" class="template-preview-btn template-preview-btn-primary" onclick="printViewerInvoice()"><i class="fas fa-print"></i> Print</button>
                    <button type="button" class="template-preview-btn template-preview-btn-secondary" onclick="closeInvoiceViewer()"><i class="fas fa-times"></i> Close</button>
                </div>
            </div>
            <div class="template-preview-body doc-viewer-body">
                <section class="doc-viewer-page">
                    <div class="doc-viewer-page-head"><i class="fas fa-file-invoice"></i> Page 1 — ${isPurchase ? 'Purchase Bill' : 'Invoice'} ${escapeHtml(record.id)}</div>
                    <div class="doc-viewer-sheet-host" style="padding:${viewerDesign.layout.pageMarginMm}mm;"></div>
                </section>
            </div>
        </div>`;
    document.body.appendChild(modal);

    modal._dlArgs = dlArgs;
    modal._sheet = sheet;
    modal._design = viewerDesign;
    modal._title = titleText;
    modal._pageIndex = 0;
    modal._docViewerUrls = [];

    const host = modal.querySelector('.doc-viewer-sheet-host');
    host.appendChild(sheet);

    // Attachment as the following page(s), when present on the record
    const body = modal.querySelector('.doc-viewer-body');
    if (record.attachment) {
        const att = docViewerAttachmentUrl(record.attachment);
        const section = document.createElement('section');
        section.className = 'doc-viewer-page';
        let attHtml = '';
        if (att && att.kind === 'pdf') {
            modal._docViewerUrls.push(att.url);
            attHtml = `<iframe class="doc-viewer-attach-frame" src="${att.url}" title="Attachment PDF"></iframe>`;
        } else if (att && att.kind === 'image') {
            attHtml = `<img class="doc-viewer-attach-img" src="${att.url}" alt="Attachment">`;
        } else if (att) {
            modal._docViewerUrls.push(att.url);
            attHtml = `<div class="doc-viewer-attach-fallback"><p>This attachment type cannot be previewed here.</p><a class="template-preview-btn template-preview-btn-primary" href="${att.url}" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i> Open Attachment</a></div>`;
        } else {
            attHtml = `<div class="doc-viewer-attach-fallback"><p>Attachment could not be loaded for preview.</p></div>`;
        }
        section.innerHTML = `<div class="doc-viewer-page-head"><i class="fas fa-paperclip"></i> Attachment</div>${attHtml}`;
        body.appendChild(section);
    }

    const pages = modal.querySelectorAll('.doc-viewer-page');
    const label = modal.querySelector('.doc-viewer-page-label');
    if (label) label.textContent = 'Page 1 of ' + pages.length;

    modal._onScroll = () => {
        let idx = 0;
        pages.forEach((sec, i) => {
            if (sec.getBoundingClientRect().top <= body.getBoundingClientRect().top + 80) idx = i;
        });
        modal._pageIndex = idx;
        if (label) label.textContent = 'Page ' + (idx + 1) + ' of ' + pages.length;
    };
    body.addEventListener('scroll', modal._onScroll, { passive: true });

    modal._onResize = () => fitDocViewerSheet();
    window.addEventListener('resize', modal._onResize);
    modal._onKey = (e) => { if (e.key === 'Escape') window.closeInvoiceViewer(); };
    document.addEventListener('keydown', modal._onKey);

    modal.addEventListener('click', (e) => { if (e.target === modal) window.closeInvoiceViewer(); });

    requestAnimationFrame(fitDocViewerSheet);
}


// Purchase Module Implementation
function getNextPurchaseNumber() {
    return peekNextDocumentNumber('purchase');
}

window.openNewPurchaseModal = () => {
    const supplierOptions = getSupplierSelectOptions();
    const shipToOptions = getCustomerShipToSelectOptions();
    const content = `
        <form id="new-purchase-form">
            <div class="form-row">
                <div class="form-group">
                    <label>Purchase Order #</label>
                    <input type="text" id="pur-order-no" placeholder="Auto-generated" value="${getNextPurchaseNumber()}">
                </div>
                <div class="form-group">
                    <label>Date</label>
                    <input type="date" id="pur-date" value="${new Date().toISOString().split('T')[0]}" required>
                </div>
                <div class="form-group">
                    <label>Due Date</label>
                    <input type="date" id="pur-due-date">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Supplier</label>
                    <select id="pur-supplier" onchange="handlePurchaseSupplierChange()" required>
                        <option value="">Select Supplier</option>
                        ${supplierOptions}
                    </select>
                    <div id="pur-sup-info" style="font-size: 0.8em; color: var(--text-light); margin-top: 4px;"></div>
                </div>
                <div class="form-group">
                    <label>Bill Type</label>
                    <select id="pur-bill-type" onchange="calculatePurchaseTotals()" required>
                        <option value="GST Bill">GST Bill</option>
                        <option value="Non-GST Bill">Non-GST Bill</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Ship To Customer <span class="label-optional">(Optional)</span></label>
                    <select id="pur-ship-to-select" onchange="handlePurchaseShipToSelectChange()">
                        <option value="">— Select to auto-fill —</option>
                        <option value="company_address">Our Company Address (Default)</option>
                        ${shipToOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label>Shipping Address <span class="label-optional">(displayed in invoice only when filled)</span></label>
                    <input type="text" id="pur-ship-to" placeholder="Name, address, city, state...">
                </div>
            </div>
            <div class="form-row form-row-3">
                <div class="form-group">
                    <label>GST Type</label>
                    <select id="pur-gst-type" onchange="calculatePurchaseTotals()" required>
                        <option value="Local">Local (CGST + SGST)</option>
                        <option value="Non-Local">Non-Local (IGST)</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Payment Mode</label>
                    <select id="pur-payment-mode">
                        <option value="">(None)</option>
                        <option value="Cash">Cash</option>
                        <option value="Cheque">Cheque</option>
                        <option value="Bank Transfer">Bank Transfer</option>
                        <option value="UPI">UPI</option>
                        <option value="Credit Card">Credit Card</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Status</label>
                    <select id="pur-status">
                        <option value="Paid">Paid</option>
                        <option value="Pending" selected>Pending</option>
                        <option value="Overdue">Overdue</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Paid Amount (₹)</label>
                    <input type="number" id="pur-paid-amount" step="0.01" value="0.00" oninput="calculatePurchaseTotals()">
                </div>
                <div class="form-group">
                    <label>Pending Amount (₹)</label>
                    <input type="text" id="pur-pending-display" value="0.00" readonly>
                </div>
            </div>
            <div class="modal-table-wrapper">
                <table class="sale-items-table pur-items-table">
                    <thead>
                        <tr>
                            <th width="300">Product</th>
                            <th width="120">HSN/SAC</th>
                            <th width="100">Qty</th>
                            <th width="130">Cost Price</th>
                            <th width="110">Tax %</th>
                            <th width="140">Total</th>
                            <th width="50"></th>
                        </tr>
                    </thead>
                    <tbody id="pur-items-list"></tbody>
                </table>
            </div>
            <div class="modal-items-footer">
                <button type="button" class="btn-primary" style="width: auto;" onclick="addPurchaseItemRow()">
                    <i class="fas fa-plus"></i> Add Item
                </button>
                <div class="totals-section">
                    <div><span>Sub Total:</span> <span id="pur-subtotal">₹ 0.00</span></div>
                    <div><span>Tax Total:</span> <span id="pur-tax-total">₹ 0.00</span></div>
                    <div class="grand-total"><span>Grand Total:</span> <span id="pur-grand-total">₹ 0.00</span></div>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Terms &amp; Conditions Template <span class="label-optional">(Select to auto-fill)</span></label>
                    <select id="pur-terms-template" onchange="handlePurchaseTermsTemplateChange()">
                        ${getTermsTemplateOptions('purchases')}
                    </select>
                </div>
                <div class="form-group">
                    <label>Terms and Conditions <span class="label-optional">(shown on invoice only when filled)</span></label>
                    <textarea id="pur-terms" class="terms-textarea" rows="3" placeholder="Enter terms &amp; conditions or pick a template above..."></textarea>
                </div>
            </div>
            ${getRenewalReminderFields()}
            <div class="form-group">
                <label>Purchase Bill/Receipt Attachment (Optional)</label>
                <div style="display: flex; gap: 0.5rem; align-items: center;">
                    <input type="file" id="pur-attachment" accept="application/pdf,image/jpeg,image/jpg,image/png" onchange="handleAttachmentFileSelect('pur')">
                    <button type="button" id="pur-clear-file-btn" class="action-btn delete-btn" onclick="clearNewAttachment('pur')" title="Remove selected file" style="display: none; padding: 0.55rem; color: #ef4444; border: 1px solid var(--border); border-radius: var(--radius-sm);"><i class="fas fa-trash-alt"></i></button>
                </div>
                <div id="pur-new-attachment-preview" style="display: none; margin-top: 6px;"></div>
            </div>
            <div class="modal-form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <div style="display: flex; gap: 0.5rem;">
                    <button type="submit" class="btn-primary" style="width: auto; background-color: var(--secondary-color);" onclick="this.form.dataset.action='save'">Save Only</button>
                    <button type="submit" class="btn-primary" style="width: auto;" onclick="this.form.dataset.action='generate'">Save & Print</button>
                </div>
            </div>
        </form>
    `;
    openModal('Create New Purchase', content);
    document.getElementById('new-purchase-form').addEventListener('submit', handlePurchaseSubmit);
    addPurchaseItemRow();
};

window.openEditPurchaseModal = (id) => {
    const pur = state.purchases.find(p => p.id === id);
    if (!pur) return;

    const supplierOptions = getSupplierSelectOptions(pur.supplierObj ? pur.supplierObj.id : pur.supplier);
    const shipToOptions = getCustomerShipToSelectOptions(pur.shipToCustomerId);

    const content = `
        <form id="edit-purchase-form" novalidate onsubmit="return false;">
            <input type="hidden" id="edit-purchase-id" value="${pur.id}">
            <div class="form-row">
                <div class="form-group">
                    <label>Purchase Order #</label>
                    <input type="text" id="pur-order-no" value="${pur.id}" readonly>
                </div>
                <div class="form-group">
                    <label>Date</label>
                    <input type="date" id="pur-date" value="${pur.date}" required>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Supplier</label>
                    <select id="pur-supplier" onchange="handlePurchaseSupplierChange()" required>
                        <option value="">Select Supplier</option>
                        ${supplierOptions}
                    </select>
                    <div id="pur-sup-info" style="font-size: 0.8em; color: var(--text-light); margin-top: 4px;"></div>
                </div>
                <div class="form-group">
                    <label>Bill Type</label>
                    <select id="pur-bill-type" onchange="calculatePurchaseTotals()">
                        <option value="GST Bill" ${pur.billType === 'GST Bill' || !pur.billType ? 'selected' : ''}>GST Bill</option>
                        <option value="Non-GST Bill" ${pur.billType === 'Non-GST Bill' ? 'selected' : ''}>Non-GST Bill</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Ship To Customer <span class="label-optional">(Optional)</span></label>
                    <select id="pur-ship-to-select" onchange="handlePurchaseShipToSelectChange()">
                        <option value="">— Select to auto-fill —</option>
                        <option value="company_address">Our Company Address (Default)</option>
                        ${shipToOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label>Shipping Address <span class="label-optional">(displayed in invoice only when filled)</span></label>
                    <input type="text" id="pur-ship-to" placeholder="Name, address, city, state..." value="${pur.shipTo ? pur.shipTo.replace(/"/g, '&quot;') : ''}">
                </div>
            </div>
            <div class="form-row form-row-3">
                <div class="form-group">
                    <label>GST Type</label>
                    <select id="pur-gst-type" onchange="calculatePurchaseTotals()">
                        <option value="Local" ${pur.gstType === 'Local' ? 'selected' : ''}>Local (CGST + SGST)</option>
                        <option value="Non-Local" ${pur.gstType === 'Non-Local' ? 'selected' : ''}>Non-Local (IGST)</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Payment Mode</label>
                    <select id="pur-payment-mode">
                        <option value="" ${!pur.paymentMode ? 'selected' : ''}>(None)</option>
                        <option value="Cash" ${pur.paymentMode === 'Cash' ? 'selected' : ''}>Cash</option>
                        <option value="Cheque" ${pur.paymentMode === 'Cheque' ? 'selected' : ''}>Cheque</option>
                        <option value="Bank Transfer" ${pur.paymentMode === 'Bank Transfer' ? 'selected' : ''}>Bank Transfer</option>
                        <option value="UPI" ${pur.paymentMode === 'UPI' ? 'selected' : ''}>UPI</option>
                        <option value="Credit Card" ${pur.paymentMode === 'Credit Card' ? 'selected' : ''}>Credit Card</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Status</label>
                    <select id="pur-status">
                        <option value="Paid" ${pur.status === 'Paid' ? 'selected' : ''}>Paid</option>
                        <option value="Pending" ${pur.status === 'Pending' ? 'selected' : ''}>Pending</option>
                        <option value="Overdue" ${pur.status === 'Overdue' ? 'selected' : ''}>Overdue</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Paid Amount (₹)</label>
                    <input type="number" id="pur-paid-amount" step="0.01" value="${pur.paidAmount || 0}" oninput="calculatePurchaseTotals()">
                </div>
                <div class="form-group">
                    <label>Pending Amount (₹)</label>
                    <input type="text" id="pur-pending-display" value="${pur.pendingAmount || 0}" readonly>
                </div>
            </div>
            <div class="modal-table-wrapper">
                <table class="sale-items-table pur-items-table">
                    <thead>
                        <tr>
                            <th width="300">Product</th>
                            <th width="120">HSN/SAC</th>
                            <th width="100">Qty</th>
                            <th width="130">Cost Price</th>
                            <th width="110">Tax %</th>
                            <th width="140">Total</th>
                            <th width="50"></th>
                        </tr>
                    </thead>
                    <tbody id="pur-items-list"></tbody>
                </table>
            </div>
            <div class="modal-items-footer">
                <button type="button" class="btn-primary" style="width: auto;" onclick="addPurchaseItemRow()">
                    <i class="fas fa-plus"></i> Add Item
                </button>
                <div class="totals-section">
                    <div><span>Sub Total:</span> <span id="pur-subtotal">₹ 0.00</span></div>
                    <div><span>Tax Total:</span> <span id="pur-tax-total">₹ 0.00</span></div>
                    <div class="grand-total"><span>Grand Total:</span> <span id="pur-grand-total">₹ 0.00</span></div>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Terms &amp; Conditions Template <span class="label-optional">(Select to auto-fill)</span></label>
                    <select id="pur-terms-template" onchange="handlePurchaseTermsTemplateChange()">
                        ${getTermsTemplateOptions('purchases')}
                    </select>
                </div>
                <div class="form-group">
                    <label>Terms and Conditions <span class="label-optional">(shown on invoice only when filled)</span></label>
                    <textarea id="pur-terms" class="terms-textarea" rows="3" placeholder="Enter terms &amp; conditions or pick a template above...">${escapeHtml(pur.terms || '')}</textarea>
                </div>
            </div>
            ${getRenewalReminderFields(pur.renewalReminder || {})}
            <div class="form-group">
                <label>Purchase Bill/Receipt Attachment (Optional)</label>
                <div id="pur-existing-attachment-container">
                    ${pur.attachment ? `
                    <div style="display: flex; align-items: center; justify-content: space-between; padding: 0.5rem 0.75rem; background: var(--surface-hover); border: 1px solid var(--border); border-radius: var(--radius-sm); margin-bottom: 8px;">
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <i class="fas fa-paperclip" style="color: var(--primary);"></i>
                            <span style="font-size: 0.88rem; font-weight: 500;">Attached Document</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 6px;">
                            <button type="button" class="action-btn" onclick="viewPurchaseAttachment('${pur.id}')" title="View Document" style="color: var(--primary);"><i class="fas fa-eye"></i></button>
                            <button type="button" class="action-btn delete-btn" onclick="deleteExistingPurchaseAttachment('${pur.id}')" title="Delete Attachment" style="color: #ef4444;"><i class="fas fa-trash-alt"></i></button>
                        </div>
                    </div>
                    ` : '<small style="color:var(--text-muted);display:block;margin-bottom:6px;">No attachment</small>'}
                </div>
                <div style="display: flex; gap: 0.5rem; align-items: center;">
                    <input type="file" id="pur-attachment" accept="application/pdf,image/jpeg,image/jpg,image/png" onchange="handleAttachmentFileSelect('pur')">
                    <button type="button" id="pur-clear-file-btn" class="action-btn delete-btn" onclick="clearNewAttachment('pur')" title="Remove selected file" style="display: none; padding: 0.55rem; color: #ef4444; border: 1px solid var(--border); border-radius: var(--radius-sm);"><i class="fas fa-trash-alt"></i></button>
                </div>
                <div id="pur-new-attachment-preview" style="display: none; margin-top: 6px;"></div>
            </div>
            <div class="modal-form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <div style="display: flex; gap: 0.5rem;">
                    <button type="button" class="btn-primary" style="width: auto; background-color: var(--secondary-color);" onclick="submitPurchaseUpdate('save')">Update Only</button>
                    <button type="button" class="btn-primary" style="width: auto;" onclick="submitPurchaseUpdate('generate')">Update & Print</button>
                </div>
            </div>
        </form>
    `;
    openModal(`Edit Purchase: ${pur.id}`, content);
    
    // Repopulate items safely
    const tbody = document.getElementById('pur-items-list');
    if (pur.items && Array.isArray(pur.items) && pur.items.length > 0) {
        pur.items.forEach(item => {
            const rowId = Date.now() + Math.random();
            const productOptions = getProductSelectOptions(item.code || item.name);
            const tr = document.createElement('tr');
            tr.id = `pur-row-${rowId}`;
            tr.innerHTML = `
                <td width="300" data-label="Product" class="item-product-cell"><select class="pur-item-product" onchange="updatePurchaseRowDetails('${rowId}')"><option value="">Select Product</option>${productOptions}</select><input type="text" class="pur-item-display-name" placeholder="Product name on bill" title="Product name shown on this purchase bill. Editable after selecting a product; saved only on this bill (master product is not changed)." value="${escapeHtml(item.name || '')}" ${item.name ? '' : 'disabled'}></td>
                <td width="120" data-label="HSN/SAC"><input type="text" class="pur-item-hsn" value="${item.hsn || ''}" placeholder="HSN/SAC"></td>
                <td width="100" data-label="Qty"><input type="number" class="pur-item-qty" value="${item.qty}" min="1" oninput="calculatePurchaseTotals()"></td>
                <td width="130" data-label="Cost Price"><input type="number" class="pur-item-cost" value="${item.price}" step="0.01" oninput="calculatePurchaseTotals()"></td>
                <td class="pur-item-tax-cell" width="110" data-label="Tax %"><input type="number" class="pur-item-tax" data-total-tax="${item.tax}" value="${item.tax}" readonly></td>
                <td width="140" data-label="Total"><input type="text" class="pur-item-total" readonly value="${item.total}"></td>
                <td width="50"><button type="button" class="action-btn" onclick="removePurchaseRow('${rowId}')"><i class="fas fa-times"></i></button></td>
            `;
            tbody.appendChild(tr);
            if (window.ModernDropdown && window.ModernDropdown.init) {
                window.ModernDropdown.init(tr);
            }
        });
    } else {
        addPurchaseItemRow();
    }

    calculatePurchaseTotals();
    const editPurForm = document.getElementById('edit-purchase-form');
    if (editPurForm) {
        editPurForm.onsubmit = (e) => {
            if (e && e.preventDefault) e.preventDefault();
            handlePurchaseUpdate(e);
            return false;
        };
    }
};

// Payment Modal Functions
// Payment dropdown toggle
window.togglePaymentDropdown = () => {
    const dropdown = document.getElementById('payment-dropdown');
    if (dropdown) {
        dropdown.classList.toggle('hidden');
    }
};

window.openNewCustomerReceiptModal = () => {
    const customerOptions = getCustomerSelectOptions();
    const content = `
        <form id="new-customer-receipt-form">
            <div class="form-row">
                <div class="form-group">
                    <label>Receipt Number</label>
                    <input type="text" id="pay-receipt-no" placeholder="Leave empty for auto-generation" value="${peekNextDocumentNumber('payment_receipt')}">
                </div>
                <div class="form-group">
                    <label>Date</label>
                    <input type="date" id="pay-receipt-date" value="${new Date().toISOString().split('T')[0]}" required>
                </div>
                <div class="form-group">
                    <label>Payment Method</label>
                    <select id="pay-receipt-method" required>
                        <option value="">Select Method</option>
                        <option value="Cash">Cash</option>
                        <option value="UPI">UPI</option>
                        <option value="Bank Transfer">Bank Transfer</option>
                        <option value="Cheque">Cheque</option>
                        <option value="Card">Card</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Customer</label>
                    <select id="pay-receipt-customer" onchange="loadCustomerInvoicesForPayment()" required>
                        <option value="">Select Customer</option>
                        ${customerOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label>Reference / Cheque No.</label>
                    <input type="text" id="pay-receipt-ref" placeholder="Cheque #, UPI Ref, Bank Ref...">
                </div>
                <div class="form-group">
                    <label>Notes</label>
                    <input type="text" id="pay-receipt-notes" placeholder="Optional notes">
                </div>
            </div>
            <div class="form-group">
                <label>Invoice Allocations</label>
                <div id="pay-receipt-allocations" style="max-height: 300px; overflow-y: auto;"></div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Total Receipt Amount</label>
                    <input type="number" id="pay-receipt-total" step="0.01" readonly value="0">
                </div>
                <div class="form-group">
                    <label>Unallocated Amount</label>
                    <input type="number" id="pay-receipt-unallocated" step="0.01" readonly value="0" style="background: var(--surface-hover);">
                </div>
            </div>
            <div class="modal-form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="button" class="btn-primary" onclick="saveCustomerReceipt()">Save Receipt</button>
            </div>
        </form>
    `;
    openModal('New Customer Receipt', content);
    loadCustomerInvoicesForPayment();
};

window.openNewSupplierPaymentModal = () => {
    const supplierOptions = getSupplierSelectOptions();
    const content = `
        <form id="new-supplier-payment-form">
            <div class="form-row">
                <div class="form-group">
                    <label>Payment Number</label>
                    <input type="text" id="pay-supplier-no" placeholder="Leave empty for auto-generation" value="${peekNextDocumentNumber('payment_voucher')}">
                </div>
                <div class="form-group">
                    <label>Date</label>
                    <input type="date" id="pay-supplier-date" value="${new Date().toISOString().split('T')[0]}" required>
                </div>
                <div class="form-group">
                    <label>Payment Method</label>
                    <select id="pay-supplier-method" required>
                        <option value="">Select Method</option>
                        <option value="Cash">Cash</option>
                        <option value="UPI">UPI</option>
                        <option value="Bank Transfer">Bank Transfer</option>
                        <option value="Cheque">Cheque</option>
                        <option value="Card">Card</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Supplier</label>
                    <select id="pay-supplier-name" onchange="loadSupplierBillsForPayment()" required>
                        <option value="">Select Supplier</option>
                        ${supplierOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label>Reference / Cheque No.</label>
                    <input type="text" id="pay-supplier-ref" placeholder="Cheque #, UPI Ref, Bank Ref...">
                </div>
                <div class="form-group">
                    <label>Notes</label>
                    <input type="text" id="pay-supplier-notes" placeholder="Optional notes">
                </div>
            </div>
            <div class="form-group">
                <label>Bill Allocations</label>
                <div id="pay-supplier-allocations" style="max-height: 300px; overflow-y: auto;"></div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Total Payment Amount</label>
                    <input type="number" id="pay-supplier-total" step="0.01" readonly value="0">
                </div>
                <div class="form-group">
                    <label>Unallocated Amount</label>
                    <input type="number" id="pay-supplier-unallocated" step="0.01" readonly value="0" style="background: var(--surface-hover);">
                </div>
            </div>
            <div class="modal-form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="button" class="btn-primary" onclick="saveSupplierPayment()">Save Payment</button>
            </div>
        </form>
    `;
    openModal('New Supplier Payment', content);
    loadSupplierBillsForPayment();
};

async function loadCustomerInvoicesForPayment() {
    const customerId = document.getElementById('pay-receipt-customer')?.value;
    const container = document.getElementById('pay-receipt-allocations');
    if (!container) return;
    
    if (!customerId) {
        container.innerHTML = '<p class="text-muted">Select a customer to see outstanding invoices.</p>';
        return;
    }
    
    try {
        const customer = state.customers.find(c => String(c.id) === String(customerId));
        const customerName = customer ? customer.name : customerId;
        const outstanding = await getPartyOutstanding(customerId, 'customer');
        const invoices = state.sales.filter(s => {
            const matchCustomer = s.customerObj?.id == customerId || s.customer == customerId || s.customer == customerName;
            const pending = Number(s.pendingAmount) || (Number(s.total) - Number(s.receivedAmount || 0));
            return matchCustomer && pending > 0;
        });
        
        if (invoices.length === 0) {
            container.innerHTML = '<p class="text-muted">No outstanding invoices for this customer.</p>';
            return;
        }
        
        container.innerHTML = invoices.map(inv => `
            <div class="payment-allocation-row" style="display: flex; gap: 0.5rem; padding: 0.5rem; border: 1px solid var(--border); border-radius: 4px; margin-bottom: 0.5rem; background: var(--surface);">
                <div style="flex: 1; min-width: 150px;">
                    <strong>${inv.id}</strong> - ${formatDate(inv.date)}
                </div>
                <div style="width: 120px;">
                    Outstanding: ₹ ${parseAmount(inv.pendingAmount || (inv.total - (inv.receivedAmount || 0))).toFixed(2)}
                </div>
                <div style="width: 120px;">
                    <input type="number" class="pay-alloc-amount" data-invoice-id="${inv.id}" data-max="${parseAmount(inv.pendingAmount || (inv.total - (inv.receivedAmount || 0)))}" 
                           step="0.01" placeholder="Amount" style="width: 100%;" oninput="updatePaymentAllocationTotals('receipt')">
                </div>
            </div>
        `).join('');
        
        updatePaymentAllocationTotals('receipt');
    } catch (e) {
        console.error('Failed to load customer invoices:', e);
        container.innerHTML = '<p class="text-danger">Failed to load invoices.</p>';
    }
}

async function loadSupplierBillsForPayment() {
    const supplierId = document.getElementById('pay-supplier-name')?.value;
    const container = document.getElementById('pay-supplier-allocations');
    if (!container) return;
    
    if (!supplierId) {
        container.innerHTML = '<p class="text-muted">Select a supplier to see outstanding bills.</p>';
        return;
    }
    
    try {
        const supplier = state.suppliers.find(s => String(s.id) === String(supplierId));
        const supplierName = supplier ? supplier.name : supplierId;
        const bills = state.purchases.filter(p => {
            const matchSupplier = p.supplierObj?.id == supplierId || p.supplier == supplierId || p.supplier == supplierName;
            const pending = Number(p.pendingAmount) || (Number(p.total) - Number(p.paidAmount || 0));
            return matchSupplier && pending > 0;
        });
        
        if (bills.length === 0) {
            container.innerHTML = '<p class="text-muted">No outstanding bills for this supplier.</p>';
            return;
        }
        
        container.innerHTML = bills.map(bill => `
            <div class="payment-allocation-row" style="display: flex; gap: 0.5rem; padding: 0.5rem; border: 1px solid var(--border); border-radius: 4px; margin-bottom: 0.5rem; background: var(--surface);">
                <div style="flex: 1; min-width: 150px;">
                    <strong>${bill.id}</strong> - ${formatDate(bill.date)}
                </div>
                <div style="width: 120px;">
                    Outstanding: ₹ ${parseAmount(bill.pendingAmount || (bill.total - (bill.paidAmount || 0))).toFixed(2)}
                </div>
                <div style="width: 120px;">
                    <input type="number" class="pay-alloc-amount" data-invoice-id="${bill.id}" data-max="${parseAmount(bill.pendingAmount || (bill.total - (bill.paidAmount || 0)))}" 
                           step="0.01" placeholder="Amount" style="width: 100%;" oninput="updatePaymentAllocationTotals('supplier')">
                </div>
            </div>
        `).join('');
        
        updatePaymentAllocationTotals('supplier');
    } catch (e) {
        console.error('Failed to load supplier bills:', e);
        container.innerHTML = '<p class="text-danger">Failed to load bills.</p>';
    }
}

window.updatePaymentAllocationTotals = (type) => {
    const prefix = type === 'receipt' ? 'pay-receipt' : 'pay-supplier';
    const inputs = document.querySelectorAll(`.pay-alloc-amount`);
    let totalAllocated = 0;
    inputs.forEach(input => {
        const val = parseFloat(input.value) || 0;
        const max = parseFloat(input.dataset.max) || 0;
        if (val > max) {
            input.value = max;
            totalAllocated += max;
        } else {
            totalAllocated += val;
        }
    });
    const totalInput = document.getElementById(`${prefix}-total`);
    const unallocatedInput = document.getElementById(`${prefix}-unallocated`);
    if (totalInput) totalInput.value = totalAllocated.toFixed(2);
    if (unallocatedInput) unallocatedInput.value = '0.00'; // Unallocated is calculated separately if needed
};

window.saveCustomerReceipt = async function() {
    const receiptNo = (document.getElementById('pay-receipt-no')?.value || '').trim();
    const date = document.getElementById('pay-receipt-date')?.value;
    const method = document.getElementById('pay-receipt-method')?.value;
    const customerId = document.getElementById('pay-receipt-customer')?.value;
    const ref = document.getElementById('pay-receipt-ref')?.value;
    const notes = document.getElementById('pay-receipt-notes')?.value;
    
    if (!date || !method || !customerId) {
        showToast('Please fill all required fields', 'error');
        return;
    }
    
    const allocations = [];
    document.querySelectorAll('#pay-receipt-allocations .pay-alloc-amount').forEach(input => {
        const amount = parseFloat(input.value) || 0;
        if (amount > 0) {
            allocations.push({ invoiceId: input.dataset.invoiceId, amount });
        }
    });
    
    const totalAmount = allocations.reduce((sum, a) => sum + a.amount, 0);
    if (totalAmount <= 0) {
        showToast('Please allocate at least one invoice', 'error');
        return;
    }
    
    try {
        const newPaymentNo = await createPayment({
            paymentNo: receiptNo,
            type: 'Customer Receipt',
            partyId: customerId,
            partyName: document.getElementById('pay-receipt-customer')?.options[document.getElementById('pay-receipt-customer').selectedIndex]?.text || customerId,
            partyType: 'customer',
            amount: totalAmount,
            method,
            date,
            reference: ref,
            notes,
            allocations,
            status: 'Posted'
        });
        
        closeModal();
        showToast(`Customer receipt ${newPaymentNo} created successfully!`);
        renderPayments();
    } catch (e) {
        console.error('Failed to save customer receipt:', e);
        showToast('Failed to save receipt: ' + e.message, 'error');
    }
}

window.saveSupplierPayment = async function() {
    const paymentNo = (document.getElementById('pay-supplier-no')?.value || '').trim();
    const date = document.getElementById('pay-supplier-date')?.value;
    const method = document.getElementById('pay-supplier-method')?.value;
    const supplierId = document.getElementById('pay-supplier-name')?.value;
    const ref = document.getElementById('pay-supplier-ref')?.value;
    const notes = document.getElementById('pay-supplier-notes')?.value;
    
    if (!date || !method || !supplierId) {
        showToast('Please fill all required fields', 'error');
        return;
    }
    
    const allocations = [];
    document.querySelectorAll('#pay-supplier-allocations .pay-alloc-amount').forEach(input => {
        const amount = parseFloat(input.value) || 0;
        if (amount > 0) {
            allocations.push({ invoiceId: input.dataset.invoiceId, amount });
        }
    });
    
    const totalAmount = allocations.reduce((sum, a) => sum + a.amount, 0);
    if (totalAmount <= 0) {
        showToast('Please allocate at least one bill', 'error');
        return;
    }
    
    try {
        const newPaymentNo = await createPayment({
            paymentNo,
            type: 'Supplier Payment',
            partyId: supplierId,
            partyName: document.getElementById('pay-supplier-name')?.options[document.getElementById('pay-supplier-name').selectedIndex]?.text || supplierId,
            partyType: 'supplier',
            amount: totalAmount,
            method,
            date,
            reference: ref,
            notes,
            allocations,
            status: 'Posted'
        });
        
        closeModal();
        showToast(`Supplier payment ${newPaymentNo} created successfully!`);
        renderPayments();
    } catch (e) {
        console.error('Failed to save supplier payment:', e);
        showToast('Failed to save payment: ' + e.message, 'error');
    }
}

// Alias the core reversePayment() before the UI wrapper below replaces the
// global binding of the same name (otherwise the wrapper would call itself).
const _coreReversePayment = reversePayment;

window.reversePayment = async (paymentId) => {
    const reason = prompt('Enter reversal reason:');
    if (!reason) return;
    
    try {
        await _coreReversePayment(paymentId, reason);
        showToast('Payment reversed successfully');
        renderPayments();
    } catch (e) {
        console.error('Failed to reverse payment:', e);
        showToast('Failed to reverse payment: ' + e.message, 'error');
    }
};

window.viewPayment = async (paymentId) => {
    try {
        const payment = await db.payments.get(paymentId);
        if (!payment) {
            showToast('Payment not found', 'error');
            return;
        }
        
        const allocationsHtml = payment.allocations.map(a => `
            <tr>
                <td>${a.invoiceId}</td>
                <td>₹ ${parseAmount(a.amount).toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
            </tr>
        `).join('');
        
        const content = `
            <div style="padding: 1rem;">
                <div class="form-row">
                    <div class="form-group"><label>Payment #</label><input type="text" value="${payment.paymentNo || payment.id}" readonly></div>
                    <div class="form-group"><label>Date</label><input type="text" value="${formatDate(payment.date)}" readonly></div>
                    <div class="form-group"><label>Type</label><input type="text" value="${payment.type}" readonly></div>
                </div>
                <div class="form-row">
                    <div class="form-group"><label>Party</label><input type="text" value="${payment.party || payment.partyId}" readonly></div>
                    <div class="form-group"><label>Method</label><input type="text" value="${payment.method}" readonly></div>
                    <div class="form-group"><label>Reference</label><input type="text" value="${payment.reference || '-'}" readonly></div>
                </div>
                <div class="form-group"><label>Amount</label><input type="text" value="₹ ${parseAmount(payment.amount).toLocaleString('en-IN', {minimumFractionDigits: 2})}" readonly></div>
                <div class="form-group"><label>Status</label><input type="text" value="${payment.status}" readonly></div>
                <div class="form-group"><label>Notes</label><textarea readonly>${payment.notes || ''}</textarea></div>
                <h4>Allocations</h4>
                <table class="responsive-table">
                    <thead><tr><th>Invoice/Bill</th><th>Amount</th></tr></thead>
                    <tbody>${allocationsHtml}</tbody>
                </table>
            </div>
        `;
        openModal(`View Payment: ${paymentId}`, content);
    } catch (e) {
        console.error('Failed to view payment:', e);
        showToast('Failed to load payment', 'error');
    }
};

// Edit Payment
window.editPayment = async (paymentId) => {
    try {
        const payment = await db.payments.get(paymentId);
        if (!payment) {
            showToast('Payment not found', 'error');
            return;
        }
        if (payment.status === 'Reversed') {
            showToast('Cannot edit a reversed payment', 'error');
            return;
        }

        const allocationInputs = payment.allocations.map(a => `
            <div class="form-group" style="display:flex;gap:0.5rem;align-items:center;margin-bottom:0.5rem;">
                <label style="min-width:140px;">${a.invoiceId}</label>
                <input type="number" class="edit-alloc-amount" data-invoiceid="${a.invoiceId}" value="${parseAmount(a.amount)}" step="0.01" min="0" style="width:140px;">
            </div>
        `).join('');

        const content = `
            <form id="edit-payment-form" novalidate onsubmit="return false;">
                <input type="hidden" id="edit-payment-id" value="${payment.id}">
                <div class="form-row">
                    <div class="form-group"><label>Date</label><input type="date" id="edit-payment-date" value="${payment.date || ''}" required></div>
                    <div class="form-group"><label>Method</label><select id="edit-payment-method" required>
                        <option value="Cash" ${payment.method === 'Cash' ? 'selected' : ''}>Cash</option>
                        <option value="UPI" ${payment.method === 'UPI' ? 'selected' : ''}>UPI</option>
                        <option value="Bank Transfer" ${payment.method === 'Bank Transfer' ? 'selected' : ''}>Bank Transfer</option>
                        <option value="Cheque" ${payment.method === 'Cheque' ? 'selected' : ''}>Cheque</option>
                        <option value="Card" ${payment.method === 'Card' ? 'selected' : ''}>Card</option>
                        <option value="Other" ${payment.method === 'Other' ? 'selected' : ''}>Other</option>
                    </select></div>
                </div>
                <div class="form-row">
                    <div class="form-group"><label>Reference / Transaction #</label><input type="text" id="edit-payment-ref" value="${escapeHtml(payment.reference || '')}"></div>
                    <div class="form-group"><label>Amount (₹)</label><input type="number" id="edit-payment-amount" value="${parseAmount(payment.amount)}" step="0.01" min="0" required></div>
                </div>
                <div class="form-group"><label>Notes</label><textarea id="edit-payment-notes" rows="2">${escapeHtml(payment.notes || '')}</textarea></div>
                <h4 style="margin-top:1rem;">Allocations</h4>
                <div id="edit-payment-allocations">${allocationInputs}</div>
                <div class="modal-form-actions">
                    <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                    <button type="button" class="btn-primary" onclick="saveEditedPayment('${paymentId}')">Save Changes</button>
                </div>
            </form>
        `;
        openModal(`Edit Payment: ${paymentId}`, content);
    } catch (e) {
        console.error('Failed to load payment for edit:', e);
        showToast('Failed to load payment', 'error');
    }
};

window.saveEditedPayment = async (paymentId) => {
    try {
        const payment = await db.payments.get(paymentId);
        if (!payment) {
            showToast('Payment not found', 'error');
            return;
        }

        const date = document.getElementById('edit-payment-date').value;
        const method = document.getElementById('edit-payment-method').value;
        const ref = document.getElementById('edit-payment-ref').value;
        const amount = parseFloat(document.getElementById('edit-payment-amount').value) || 0;
        const notes = document.getElementById('edit-payment-notes').value;

        if (!date || !method) {
            showToast('Date and method are required', 'error');
            return;
        }

        // Rebuild allocations from inputs
        const allocations = [];
        document.querySelectorAll('#edit-payment-allocations .edit-alloc-amount').forEach(input => {
            const invoiceId = input.dataset.invoiceid;
            const allocAmount = parseFloat(input.value) || 0;
            if (allocAmount > 0) allocations.push({ invoiceId, amount: allocAmount });
        });

        const totalAllocated = allocations.reduce((sum, a) => sum + a.amount, 0);
        if (totalAllocated > amount) {
            showToast('Total allocations cannot exceed payment amount', 'error');
            return;
        }

        // Update linked invoice balances: reverse old allocations, apply new ones
        const isCustomer = payment.type === 'Customer Receipt';
        const refDb = isCustomer ? db.sales : db.purchases;
        const paidField = isCustomer ? 'receivedAmount' : 'paidAmount';

        // Reverse old allocations
        for (const oldAlloc of payment.allocations) {
            try {
                const doc = await refDb.get(oldAlloc.invoiceId);
                doc[paidField] = Math.max(0, (Number(doc[paidField]) || 0) - Number(oldAlloc.amount));
                doc.pendingAmount = Math.max(0, (Number(doc.total) || 0) - doc[paidField]);
                if (doc.pendingAmount <= 0) doc.lifecycleStatus = 'Paid';
                else if (doc[paidField] > 0) doc.lifecycleStatus = 'Partially Paid';
                else doc.lifecycleStatus = 'Issued';
                doc.updatedAt = new Date().toISOString();
                await refDb.put(doc);
            } catch (e) {
                console.error(`Failed to reverse old allocation for ${oldAlloc.invoiceId}:`, e);
            }
        }

        // Apply new allocations
        for (const alloc of allocations) {
            try {
                const doc = await refDb.get(alloc.invoiceId);
                doc[paidField] = (Number(doc[paidField]) || 0) + Number(alloc.amount);
                doc.pendingAmount = Math.max(0, (Number(doc.total) || 0) - doc[paidField]);
                if (doc.pendingAmount <= 0) doc.lifecycleStatus = 'Paid';
                else if (doc[paidField] > 0) doc.lifecycleStatus = 'Partially Paid';
                else doc.lifecycleStatus = 'Issued';
                doc.updatedAt = new Date().toISOString();
                await refDb.put(doc);
            } catch (e) {
                console.error(`Failed to apply allocation for ${alloc.invoiceId}:`, e);
            }
        }

        // Update payment doc
        payment.date = date;
        payment.method = method;
        payment.reference = ref;
        payment.amount = amount;
        payment.notes = notes;
        payment.allocations = allocations;
        payment.unallocated = amount - totalAllocated;
        payment.updatedAt = new Date().toISOString();

        await db.payments.put(payment);

        // Sync state
        const idx = state.payments.findIndex(p => p.id === paymentId || p._id === paymentId);
        if (idx >= 0) state.payments[idx] = payment;

        // Recalculate invoice totals from all posted payments to avoid any discrepancy
        const allInvIds = [...new Set([
            ...(payment.allocations || []).map(a => a.invoiceId),
            ...(allocations || []).map(a => a.invoiceId)
        ])];
        for (const invId of allInvIds) {
            await recalcInvoiceFromPayments(invId, payment.type);
        }

        // Refresh sales/purchases tables and payments
        applyModuleFilters('sales');
        applyModuleFilters('pur');
        renderPayments();
        closeModal();
        showToast('Payment updated successfully');
    } catch (e) {
        console.error('Failed to save edited payment:', e);
        showToast('Failed to save payment: ' + e.message, 'error');
    }
};

window.printPaymentReceipt = (paymentId) => {
    const payment = state.payments.find(p => p.id === paymentId || p._id === paymentId);
    if (!payment) {
        showToast('Payment not found', 'error');
        return;
    }
    const allocationsHtml = payment.allocations.map(a => `
        <tr>
            <td style="border:1px solid #ccc;padding:4px;">${a.invoiceId}</td>
            <td style="border:1px solid #ccc;padding:4px;text-align:right;">₹ ${parseAmount(a.amount).toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
        </tr>
    `).join('');
    const totalAllocated = payment.allocations.reduce((sum, a) => sum + Number(a.amount), 0);
    const win = window.open('', '_blank');
    win.document.write(`
        <html><head><title>Payment Receipt ${payment.paymentNo || payment.id}</title>
        <style>body{font-family:Inter,sans-serif;padding:2rem;} .receipt{border:1px solid #ccc;padding:1.5rem;max-width:640px;} h2{margin-top:0;} table{width:100%;border-collapse:collapse;margin-top:1rem;} td{border:1px solid #ccc;padding:6px;} .right{text-align:right;} .total{font-weight:bold;margin-top:1rem;}</style>
        </head><body>
        <div class="receipt">
            <h2>Payment Receipt</h2>
            <p><strong>Receipt #:</strong> ${escapeHtml(payment.paymentNo || payment.id)}</p>
            <p><strong>Date:</strong> ${formatDate(payment.date)}</p>
            <p><strong>Type:</strong> ${escapeHtml(payment.type)}</p>
            <p><strong>Party:</strong> ${escapeHtml(payment.party || payment.partyId)}</p>
            <p><strong>Method:</strong> ${escapeHtml(payment.method)}</p>
            <p><strong>Reference:</strong> ${escapeHtml(payment.reference || '-')}</p>
            <p><strong>Amount:</strong> ₹ ${parseAmount(payment.amount).toLocaleString('en-IN', {minimumFractionDigits: 2})}</p>
            <table><thead><tr><td style="border:1px solid #ccc;padding:6px;"><strong>Invoice/Bill</strong></td><td style="border:1px solid #ccc;padding:6px;text-align:right;"><strong>Amount</strong></td></tr></thead><tbody>${allocationsHtml}</tbody></table>
            <div class="total">Total Allocated: ₹ ${parseAmount(totalAllocated).toLocaleString('en-IN', {minimumFractionDigits: 2})}</div>
            ${payment.notes ? `<p><strong>Notes:</strong> ${escapeHtml(payment.notes)}</p>` : ''}
        </div>
        <script>window.onload=()=>{window.print();window.onafterprint=()=>window.close();};</script>
        </body></html>
    `);
    win.document.close();
};

window.addPurchaseItemRow = () => {
    const tbody = document.getElementById('pur-items-list');
    const rowId = Date.now() + Math.random();
    const productOptions = getProductSelectOptions();
    const tr = document.createElement('tr');
    tr.id = `pur-row-${rowId}`;
    tr.innerHTML = `
        <td width="300" data-label="Product" class="item-product-cell"><select class="pur-item-product" onchange="updatePurchaseRowDetails('${rowId}')"><option value="">Select Product</option>${productOptions}</select><input type="text" class="pur-item-display-name" placeholder="Product name on bill" title="Product name shown on this purchase bill. Editable after selecting a product; saved only on this bill (master product is not changed)." disabled></td>
        <td width="120" data-label="HSN/SAC"><input type="text" class="pur-item-hsn" placeholder="HSN/SAC"></td>
        <td width="100" data-label="Qty"><input type="number" class="pur-item-qty" value="1" min="1" oninput="calculatePurchaseTotals()"></td>
        <td width="130" data-label="Cost Price"><input type="number" class="pur-item-cost" step="0.01" oninput="calculatePurchaseTotals()"></td>
        <td class="item-tax-cell" width="110" data-label="Tax %"><input type="number" class="pur-item-tax" data-total-tax="0" value="0" readonly></td>
        <td width="140" data-label="Total"><input type="text" class="pur-item-total" readonly value="0.00"></td>
        <td width="50"><button type="button" class="action-btn" onclick="removePurchaseRow('${rowId}')"><i class="fas fa-times"></i></button></td>
    `;
    tbody.appendChild(tr);
    if (window.ModernDropdown && window.ModernDropdown.init) {
        window.ModernDropdown.init(tr);
    }
    calculatePurchaseTotals();
};

window.removePurchaseRow = (id) => {
    const row = document.getElementById(`pur-row-${id}`);
    if (row) row.remove();
    calculatePurchaseTotals();
};

window.updatePurchaseRowDetails = (rowId) => {
    const row = document.getElementById(`pur-row-${rowId}`);
    const productId = row.querySelector('.pur-item-product').value;
    const product = state.inventory.find(p => p.id == productId);
    const displayNameInput = row.querySelector('.pur-item-display-name');
    if (product) {
        // For purchase, price is often different, but we pre-fill.
        // Usually, product.price is selling price. Maybe product needs costPrice too?
        // For now, let's just pre-fill with something reasonable or leave empty.
        row.querySelector('.pur-item-hsn').value = product.hsn || '';
        const taxInput = row.querySelector('.pur-item-tax');
        taxInput.dataset.totalTax = product.taxRate;
        if (displayNameInput) {
            displayNameInput.value = product.name || '';
            displayNameInput.disabled = false;
        }
        calculatePurchaseTotals();
    } else if (displayNameInput) {
        displayNameInput.value = '';
        displayNameInput.disabled = true;
    }
};

window.calculatePurchaseTotals = () => {
    const billType = document.getElementById('pur-bill-type')?.value || 'GST Bill';
    const gstTypeSelect = document.getElementById('pur-gst-type');
    const gstType = gstTypeSelect?.value || 'Local';
    
    if (gstTypeSelect) {
        gstTypeSelect.disabled = (billType === 'Non-GST Bill');
        if (window.ModernDropdown && window.ModernDropdown.sync) {
            window.ModernDropdown.sync(gstTypeSelect);
        }
    }
    
    const headerRow = document.querySelector('.pur-items-table thead tr');
    
    if (headerRow) {
        // Remove existing SGST header if present
        const existingSgstHeader = headerRow.querySelector('.pur-sgst-header');
        if (existingSgstHeader) existingSgstHeader.remove();

        if (billType === 'Non-GST Bill') {
            headerRow.innerHTML = `
                <th width="300">Product</th>
                <th width="120">HSN/SAC</th>
                <th width="100">Qty</th>
                <th width="130">Cost Price</th>
                <th width="140">Total</th>
                <th width="50"></th>
            `;
        } else if (gstType === 'Local') {
            headerRow.innerHTML = `
                <th width="300">Product</th>
                <th width="120">HSN/SAC</th>
                <th width="100">Qty</th>
                <th width="130">Cost Price</th>
                <th width="110">CGST %</th>
                <th width="110" class="pur-sgst-header">SGST %</th>
                <th width="140">Total</th>
                <th width="50"></th>
            `;
        } else {
            headerRow.innerHTML = `
                <th width="300">Product</th>
                <th width="120">HSN/SAC</th>
                <th width="100">Qty</th>
                <th width="130">Cost Price</th>
                <th width="110">IGST %</th>
                <th width="140">Total</th>
                <th width="50"></th>
            `;
        }
    }

    const rows = document.querySelectorAll('#pur-items-list tr');
    let subtotal = 0, taxTotal = 0;
    
    rows.forEach(row => {
        const qty = parseFloat(row.querySelector('.pur-item-qty').value) || 0;
        const price = parseFloat(row.querySelector('.pur-item-cost').value) || 0;
        let totalTaxRate = 0;
        
        if (billType === 'GST Bill') {
            totalTaxRate = parseFloat(row.querySelector('.pur-item-tax')?.dataset?.totalTax || 0);
        }
        
        const lineSubtotal = qty * price;
        const lineTax = billType === 'GST Bill' ? lineSubtotal * (totalTaxRate / 100) : 0;
        
        if (billType === 'Non-GST Bill') {
            const taxCell = row.querySelector('.pur-item-tax-cell');
            if (taxCell) taxCell.innerHTML = '';
            const sgstCell = row.querySelector('.pur-item-tax-sgst-cell');
            if (sgstCell) sgstCell.remove();
        } else if (gstType === 'Local') {
            const halfTax = (totalTaxRate / 2).toFixed(2);
            const taxCell = row.querySelector('.pur-item-tax-cell');
            if (taxCell) {
                taxCell.innerHTML = `
                    <input type="number" class="pur-item-tax" data-total-tax="${totalTaxRate}" value="${halfTax}" readonly>
                `;
            }
            if (!row.querySelector('.pur-item-tax-sgst-cell')) {
                const td = document.createElement('td');
                td.className = 'pur-item-tax-sgst-cell';
                td.setAttribute('data-label', 'SGST %');
                td.innerHTML = `<input type="number" class="pur-item-tax-sgst" value="${halfTax}" readonly>`;
                row.insertBefore(td, row.querySelector('.pur-item-total').parentElement);
            } else {
                row.querySelector('.pur-item-tax-sgst').value = halfTax;
            }
        } else {
            const taxCell = row.querySelector('.pur-item-tax-cell');
            if (taxCell) {
                taxCell.innerHTML = `
                    <input type="number" class="pur-item-tax" data-total-tax="${totalTaxRate}" value="${totalTaxRate}" readonly>
                `;
            }
            const sgstCell = row.querySelector('.pur-item-tax-sgst-cell');
            if (sgstCell) sgstCell.remove();
        }

        row.querySelector('.pur-item-total').value = (lineSubtotal + lineTax).toFixed(2);
        subtotal += lineSubtotal;
        taxTotal += lineTax;
    });

    document.getElementById('pur-subtotal').textContent = `₹ ${subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
    
    if (billType === 'Non-GST Bill') {
        document.getElementById('pur-tax-total').parentElement.style.display = 'none';
    } else {
        document.getElementById('pur-tax-total').parentElement.style.display = 'block';
        const taxLabel = gstType === 'Local' ? 'CGST + SGST' : 'IGST';
        document.getElementById('pur-tax-total').parentElement.firstChild.textContent = `${taxLabel} Total:`;
        document.getElementById('pur-tax-total').textContent = `₹ ${taxTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
    }

    const grandTotal = subtotal + taxTotal;
    document.getElementById('pur-grand-total').textContent = `₹ ${grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
    
    // Calculate Pending
    const paid = parseFloat(document.getElementById('pur-paid-amount')?.value) || 0;
    const pending = grandTotal - paid;
    const pendingDisp = document.getElementById('pur-pending-display');
    if (pendingDisp) pendingDisp.value = pending.toFixed(2);
};

async function handlePurchaseSubmit(e) {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    setBtnLoading(submitBtn, true, originalText);

    try {
        const supplierId = document.getElementById('pur-supplier').value;
        const supplier = state.suppliers.find(s => s.id == supplierId);
        const date = document.getElementById('pur-date').value;
        const billType = document.getElementById('pur-bill-type').value;
        const gstType = document.getElementById('pur-gst-type').value;
        const paymentMode = document.getElementById('pur-payment-mode').value;
        let purchaseId = document.getElementById('pur-order-no').value.trim();
        if (!purchaseId || purchaseId === peekNextDocumentNumber('purchase') || extractTrailingNumber(purchaseId) <= (parseInt(getDocNumberConfig('purchase').currentNumber) || 0)) {
            purchaseId = await allocateDocumentNumber('purchase');
        } else {
            await advanceCounterPastNumber('purchase', purchaseId);
        }
        
        const items = [];
        for (const row of document.querySelectorAll('#pur-items-list tr')) {
            const productId = row.querySelector('.pur-item-product').value;
            const product = state.inventory.find(p => p.id == productId);
            const qty = parseInt(row.querySelector('.pur-item-qty').value);
            const displayNameInput = row.querySelector('.pur-item-display-name');
            const displayName = displayNameInput ? displayNameInput.value.trim() : '';
            const purTaxInput = row.querySelector('.pur-item-tax');
            const totalTaxRate = purTaxInput ? parseFloat(purTaxInput.dataset.totalTax || 0) : 0;

            items.push({ 
                name: displayName || product.name, 
                code: product.sku,
                hsn: (row.querySelector('.pur-item-hsn') || row.querySelector('.item-hsn')).value || (product ? product.hsn : '') || '84716050',
                qty, 
                price: row.querySelector('.pur-item-cost').value, 
                tax: totalTaxRate, 
                total: row.querySelector('.pur-item-total').value 
            });
            
            product.stock += qty;
            const latestDoc = await db.inventory.get(product._id);
            await db.inventory.put({ ...latestDoc, stock: product.stock });
        }
        
        const grandTotalRaw = document.getElementById('pur-grand-total').textContent.replace('₹', '').replace(/,/g, '').trim();
        const subtotalRaw = document.getElementById('pur-subtotal').textContent.replace('₹', '').replace(/,/g, '').trim();
        const taxRaw = document.getElementById('pur-tax-total').textContent.replace('₹', '').replace(/,/g, '').trim();

        let attachmentBase64 = null;
        const fileInput = document.getElementById('pur-attachment');
        if (fileInput && fileInput.files.length > 0) {
            const file = fileInput.files[0];
            attachmentBase64 = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = reject;
                reader.readAsDataURL(file);
            });
        }

        const paidAmount = parseFloat(document.getElementById('pur-paid-amount').value) || 0;
        const status = document.getElementById('pur-status').value;
        const pendingAmount = parseFloat(grandTotalRaw) - paidAmount;
        const shipTo = document.getElementById('pur-ship-to') ? document.getElementById('pur-ship-to').value.trim() : '';
        const shipToCustomerId = document.getElementById('pur-ship-to-select') ? document.getElementById('pur-ship-to-select').value : '';
        const terms = document.getElementById('pur-terms') ? document.getElementById('pur-terms').value.trim() : '';
        const renewalReminder = getRenewalReminderData();
        const action = e.target.dataset.action || 'save';
        const isDraft = action === 'draft';
        const lifecycleStatus = isDraft ? 'Draft' : 'Issued';
        const dueDate = document.getElementById('pur-due-date')?.value || '';
        const now = new Date().toISOString();

        const newPurchase = { 
            _id: purchaseId,
            id: purchaseId, 
            docType: 'purchase_invoice',
            schemaVersion: 1,
            date, 
            dueDate,
            supplier: supplier.name, 
            supplierObj: supplier,
            shipTo,
            shipToCustomerId,
            billType,
            gstType,
            items, 
            subtotal: subtotalRaw,
            tax: taxRaw,
            total: parseFloat(grandTotalRaw),
            paidAmount,
            pendingAmount,
            paymentMode, 
            status: lifecycleStatus, // Draft, Issued, Partially Paid, Paid, Overdue, Void
            lifecycleStatus,
            attachment: attachmentBase64,
            terms,
            renewalReminder,
            createdAt: now,
            updatedAt: now,
            createdBy: state.currentUser?.id || 'unknown',
            issuedAt: isDraft ? null : now
        };
        
        await db.purchases.put(newPurchase);
        state.purchases.push(newPurchase);

        // Sync payment to payment module (no duplicates)
        if (newPurchase.paidAmount > 0) {
            await syncInvoicePayment(newPurchase, 'Supplier Payment');
        }

        // Save renewal reminder to separate database
        if (renewalReminder && renewalReminder.enabled) {
            await saveRenewalReminder(purchaseId, 'purchases', renewalReminder);
        }

        // Record Stock Movements for Purchase Receipts
        for (const item of items) {
            const product = state.inventory.find(p => p.sku === item.code);
            if (product) {
                await recordStockMovement({
                    productId: product._id,
                    productSku: product.sku,
                    productName: product.name,
                    movementType: STOCK_MOVEMENT_TYPES.PURCHASE_RECEIPT,
                    qtyChange: item.qty,
                    referenceModule: 'purchases',
                    referenceId: purchaseId,
                    unitCost: Number(item.price) || 0,
                    reason: `Purchase Invoice ${purchaseId}`
                });
            }
        }

        await saveAppState();
        if (e.target.dataset.action === 'generate') {
            await generateInvoicePDF(purchaseId, date, supplier, items, subtotalRaw, taxRaw, grandTotalRaw, gstType, billType, 'Purchases', paymentMode, shipTo, terms, '', false, 'purchase_invoice');
            showToast('Purchase added and bill printed successfully');
        } else {
            showToast('Purchase added successfully');
        }
        closeModal();
        applyModuleFilters('pur');
    } catch (err) {
        console.error('Error adding purchase:', err);
        showToast('Failed to add purchase', 'error');
    } finally {
        setBtnLoading(submitBtn, false, originalText);
    }
}

window.submitPurchaseUpdate = (action) => {
    const form = document.getElementById('edit-purchase-form');
    if (form) form.dataset.action = action;
    handlePurchaseUpdate({ preventDefault: () => {}, target: form });
};

async function handlePurchaseUpdate(e) {
    if (e && e.preventDefault) e.preventDefault();
    const purchaseId = document.getElementById('edit-purchase-id') ? document.getElementById('edit-purchase-id').value : '';
    const form = document.getElementById('edit-purchase-form');
    const submitBtn = form ? form.querySelector('button.btn-primary') : null;
    const originalText = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) setBtnLoading(submitBtn, true, originalText);

    try {
        const supplierSelect = document.getElementById('pur-supplier');
        const supplierId = supplierSelect ? supplierSelect.value : '';
        const supplier = state.suppliers.find(s => String(s.id) === String(supplierId) || s.name === supplierId);
        if (!supplier) { 
            showToast('Please select a valid supplier', 'error'); 
            if (submitBtn) setBtnLoading(submitBtn, false, originalText);
            return; 
        }
        const dateInput = document.getElementById('pur-date');
        const date = dateInput ? dateInput.value : '';
        if (!date) {
            showToast('Please enter a valid date', 'error');
            if (submitBtn) setBtnLoading(submitBtn, false, originalText);
            return;
        }
        const billType = document.getElementById('pur-bill-type') ? document.getElementById('pur-bill-type').value : 'GST Bill';
        const gstType = document.getElementById('pur-gst-type') ? document.getElementById('pur-gst-type').value : 'Local';
        const paymentMode = document.getElementById('pur-payment-mode') ? document.getElementById('pur-payment-mode').value : '';
        
        const items = [];
        for (const row of document.querySelectorAll('#pur-items-list tr')) {
            const productSelect = row.querySelector('.pur-item-product');
            if (!productSelect) continue;
            const productId = productSelect.value;
            const product = state.inventory.find(p => String(p.id) === String(productId) || p.name === productId || (p.sku && p.sku === productId));
            if (!product) continue; // skip rows with no valid product selected
            const qtyInput = row.querySelector('.pur-item-qty');
            const qty = parseInt(qtyInput ? qtyInput.value : 1) || 1;
            const purTaxInput2 = row.querySelector('.pur-item-tax');
            const totalTaxRate = purTaxInput2 ? parseFloat(purTaxInput2.dataset.totalTax || purTaxInput2.value || 0) : 0;
            const costInput = row.querySelector('.pur-item-cost');
            const price = costInput ? costInput.value : '0';
            const totalInput = row.querySelector('.pur-item-total');
            const total = totalInput ? totalInput.value : '0.00';
            const hsnInput = row.querySelector('.pur-item-hsn') || row.querySelector('.item-hsn');
            const hsn = (hsnInput ? hsnInput.value : '') || (product ? product.hsn : '') || '84716050';
            const displayNameInput = row.querySelector('.pur-item-display-name');
            const displayName = displayNameInput ? displayNameInput.value.trim() : '';

            items.push({ 
                name: displayName || product.name, 
                code: product.sku || product.id,
                hsn,
                qty, 
                price, 
                tax: totalTaxRate, 
                total 
            });
        }

        if (items.length === 0) {
            showToast('Please select at least one product in the items list', 'warning');
            if (submitBtn) setBtnLoading(submitBtn, false, originalText);
            return;
        }
        
        const grandTotalRaw = (document.getElementById('pur-grand-total')?.textContent || '0').replace('₹', '').replace(/,/g, '').trim();
        const subtotalRaw = (document.getElementById('pur-subtotal')?.textContent || '0').replace('₹', '').replace(/,/g, '').trim();
        const taxRaw = (document.getElementById('pur-tax-total')?.textContent || '0').replace('₹', '').replace(/,/g, '').trim();
        
        const purIndex = state.purchases.findIndex(p => p.id === purchaseId);
        if (purIndex !== -1) {
            const oldPur = state.purchases[purIndex];
            
            // Adjust stock safely
            if (oldPur && Array.isArray(oldPur.items)) {
                for (const oldItem of oldPur.items) {
                    const product = state.inventory.find(p => (p.sku && p.sku === oldItem.code) || String(p.id) === String(oldItem.code) || p.name === oldItem.name);
                    if (product) {
                        product.stock -= oldItem.qty;
                        const docId = product._id || product.id;
                        if (docId && db.inventory) {
                            try {
                                const latestDoc = await db.inventory.get(docId.toString());
                                await db.inventory.put({ ...latestDoc, stock: product.stock });
                            } catch (invErr) {
                                console.warn('Inventory stock update warn:', invErr);
                            }
                        }
                    }
                }
            }
            for (const newItem of items) {
                const product = state.inventory.find(p => (p.sku && p.sku === newItem.code) || String(p.id) === String(newItem.code) || p.name === newItem.name);
                if (product) {
                    product.stock += newItem.qty;
                    const docId = product._id || product.id;
                    if (docId && db.inventory) {
                        try {
                            const latestDoc = await db.inventory.get(docId.toString());
                            await db.inventory.put({ ...latestDoc, stock: product.stock });
                        } catch (invErr) {
                            console.warn('Inventory stock update warn:', invErr);
                        }
                    }
                }
            }

            const paidAmount = parseFloat(document.getElementById('pur-paid-amount')?.value || 0) || 0;
            const status = document.getElementById('pur-status')?.value || 'Pending';
            const pendingAmount = (parseFloat(grandTotalRaw) || 0) - paidAmount;
            const shipTo = document.getElementById('pur-ship-to') ? document.getElementById('pur-ship-to').value.trim() : '';
            const shipToCustomerId = document.getElementById('pur-ship-to-select') ? document.getElementById('pur-ship-to-select').value : '';
            const terms = document.getElementById('pur-terms') ? document.getElementById('pur-terms').value.trim() : '';
            const renewalReminder = getRenewalReminderData();

            let attachmentBase64 = oldPur ? oldPur.attachment : null;
            const fileInput = document.getElementById('pur-attachment');
            if (fileInput && fileInput.files && fileInput.files.length > 0) {
                const file = fileInput.files[0];
                attachmentBase64 = await new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(reader.result);
                    reader.onerror = reject;
                    reader.readAsDataURL(file);
                });
            }

            const updatedPur = { 
                ...state.purchases[purIndex],
                date, 
                supplier: supplier.name, 
                supplierObj: supplier,
                shipTo,
                shipToCustomerId,
                billType,
                gstType,
                items, 
                subtotal: subtotalRaw, 
                tax: taxRaw, 
                total: parseFloat(grandTotalRaw) || 0,
                paidAmount,
                pendingAmount,
                paymentMode,
                status,
                attachment: attachmentBase64,
                terms,
                renewalReminder
            };
            
            if (db.purchases) {
                try {
                    const latestDoc = await db.purchases.get(purchaseId);
                    await db.purchases.put({ ...latestDoc, ...updatedPur, _id: purchaseId });
                } catch (putErr) {
                    await db.purchases.put({ ...updatedPur, _id: purchaseId });
                }
            }
            state.purchases[purIndex] = updatedPur;

            // Sync payment to payment module (no duplicates)
            if (updatedPur.paidAmount > 0) {
                await syncInvoicePayment(updatedPur, 'Supplier Payment');
            }

            // Save renewal reminder to separate database
            if (renewalReminder && renewalReminder.enabled) {
                await saveRenewalReminder(purchaseId, 'purchases', renewalReminder);
            }

            await saveAppState();
            const action = (e && e.target && e.target.dataset && e.target.dataset.action) || (form && form.dataset.action) || 'save';
            if (action === 'generate') {
                await generateInvoicePDF(purchaseId, date, supplier, items, subtotalRaw, taxRaw, grandTotalRaw, gstType, billType, 'Purchases', paymentMode, shipTo, terms, '', false, 'purchase_invoice');
                showToast(`Purchase ${purchaseId} updated and bill printed.`);
            } else {
                showToast(`Purchase ${purchaseId} updated.`);
            }
            closeModal();
            applyModuleFilters('pur');
        } else {
            showToast('Purchase record not found', 'error');
        }
    } catch (err) {
        console.error('Error in handlePurchaseUpdate:', err);
        showToast(`Error updating purchase: ${err.message}`, 'error');
    } finally {
        if (submitBtn) setBtnLoading(submitBtn, false, originalText);
    }
}



window.viewPurchase = async (id) => {
    const pur = state.purchases.find(p => p.id === id);
    if (!pur) return;
    
    if (pur.supplierObj && pur.items) {
        await generateInvoicePDF(pur.id, pur.date, pur.supplierObj, pur.items, pur.subtotal, pur.tax, pur.total, pur.gstType || 'Local', pur.billType || 'GST Bill', 'Purchases', pur.paymentMode || '', pur.shipTo || '', pur.terms || '', '', false, 'purchase_invoice');
        showToast('Bill re-generated');
    } else {
        showToast('Bill detail not available.', 'warning');
    }
};

window.deletePurchase = async (id) => {
    if (confirm(`Are you sure you want to delete purchase ${id}? This will reverse stock movements.`)) {
        try {
            const pur = state.purchases.find(p => p.id === id);
            if (pur && pur.items) {
                for (const item of pur.items) {
                    const product = state.inventory.find(p => p.sku === item.code);
                    if (product) {
                        await recordStockMovement({
                            productId: product._id,
                            productSku: product.sku,
                            productName: product.name,
                            movementType: STOCK_MOVEMENT_TYPES.CORRECTION_REVERSAL,
                            qtyChange: -item.qty,
                            referenceModule: 'purchases',
                            referenceId: id,
                            unitCost: Number(item.price) || 0,
                            reason: `Reversal of deleted Purchase ${id}`
                        });
                    }
                }
            }

            const doc = await db.purchases.get(id);
            await db.purchases.remove(doc);

            // Remove associated renewal reminder
            await removeRenewalReminder(id, 'purchases');

            state.purchases = state.purchases.filter(p => p.id !== id);
            await saveAppState();
            applyModuleFilters('pur');
            updateDashboardStats();
            renderRenewalsDashboard();
            showToast('Purchase deleted');
        } catch (err) {
            console.error('Error deleting purchase:', err);
            showToast('Failed to delete purchase', 'error');
        }
    }
}

// Inventory CRUD
window.openAddItemModal = () => {
    const content = `
        <form id="item-form">
            <div class="form-group"><label>Item Name</label><input type="text" id="item-name" required></div>
            <div class="form-group"><label>SKU / Internal Code</label><input type="text" id="item-sku" required></div>
            <div class="form-row">
                <div class="form-group">
                    <label>Item Type</label>
                    <select id="item-type" onchange="toggleItemStockFields()">
                        <option value="Product">Product (Stock Tracked)</option>
                        <option value="Service">Service (No Stock)</option>
                    </select>
                </div>
                <div class="form-group"><label>Category</label><input type="text" id="item-category" required></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Tax Rate %</label><input type="number" id="item-tax" value="18" required></div>
                <div class="form-group"><label>Unit</label><input type="text" id="item-unit" value="PCS" required></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Selling Price</label><input type="number" id="item-price" step="0.01" required></div>
                <div class="form-group"><label>Purchase/Cost Price</label><input type="number" id="item-cost" step="0.01" placeholder="Optional"></div>
            </div>
            <div class="form-row" id="stock-fields">
                <div class="form-group"><label>Min Stock Level</label><input type="number" id="item-min" value="10" required></div>
                <div class="form-group"><label>Opening Stock</label><input type="number" id="item-stock" value="0" required></div>
            </div>
            <div class="form-group"><label>HSN/SAC Code</label><input type="text" id="item-hsn" placeholder="e.g. 84716050"></div>
            <div class="form-group"><label>Description</label><textarea id="item-desc" rows="2" placeholder="Item description..."></textarea></div>
            <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1rem;">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary" style="width: auto;">Save Item</button>
            </div>
        </form>
    `;
    openModal('Add New Item', content);
    document.getElementById('item-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = Date.now().toString();
        const isProduct = document.getElementById('item-type').value === 'Product';
        const newItem = {
            _id: id,
            id: id,
            name: document.getElementById('item-name').value,
            sku: document.getElementById('item-sku').value,
            itemType: document.getElementById('item-type').value,
            trackStock: isProduct,
            category: document.getElementById('item-category').value,
            taxRate: parseFloat(document.getElementById('item-tax').value),
            unit: document.getElementById('item-unit').value,
            price: parseFloat(document.getElementById('item-price').value),
            costPrice: parseFloat(document.getElementById('item-cost').value) || 0,
            minStock: isProduct ? parseInt(document.getElementById('item-min').value) : 0,
            hsn: document.getElementById('item-hsn').value,
            description: document.getElementById('item-desc').value,
            stock: isProduct ? parseFloat(document.getElementById('item-stock').value) || 0 : 0,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        try {
            await db.inventory.put(newItem);
            state.inventory.push(newItem);
            await saveAppState();
            closeModal();
            renderInventory();
            updateDashboardStats();
            showToast('Item added to inventory');
        } catch (err) {
            console.error('Error adding item:', err);
            showToast('Failed to add item', 'error');
        }
    });
    
    // Initialize stock fields visibility
    setTimeout(() => toggleItemStockFields(), 100);
};

window.openEditItemModal = (id) => {
    const item = state.inventory.find(p => p.id == id);
    if (!item) return;

    const isProduct = item.itemType === 'Product' || (item.trackStock === true && item.itemType !== 'Service');
    const content = `
        <form id="edit-item-form">
            <div class="form-group"><label>Item Name</label><input type="text" id="edit-item-name" value="${item.name}" required></div>
            <div class="form-group"><label>SKU / Internal Code</label><input type="text" id="edit-item-sku" value="${item.sku}" required></div>
            <div class="form-row">
                <div class="form-group">
                    <label>Item Type</label>
                    <select id="edit-item-type" onchange="toggleEditItemStockFields()">
                        <option value="Product" ${item.itemType === 'Product' || isProduct ? 'selected' : ''}>Product (Stock Tracked)</option>
                        <option value="Service" ${item.itemType === 'Service' || !isProduct ? 'selected' : ''}>Service (No Stock)</option>
                    </select>
                </div>
                <div class="form-group"><label>Category</label><input type="text" id="edit-item-category" value="${item.category}" required></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Tax Rate %</label><input type="number" id="edit-item-tax" value="${item.taxRate || 18}" required></div>
                <div class="form-group"><label>Unit</label><input type="text" id="edit-item-unit" value="${item.unit || 'PCS'}" required></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Selling Price</label><input type="number" id="edit-item-price" step="0.01" value="${item.price}" required></div>
                <div class="form-group"><label>Purchase/Cost Price</label><input type="number" id="edit-item-cost" step="0.01" value="${item.costPrice || 0}" placeholder="Optional"></div>
            </div>
            <div class="form-row" id="edit-stock-fields" style="${isProduct ? '' : 'display:none;'}">
                <div class="form-group"><label>Min Stock Level</label><input type="number" id="edit-item-min" value="${item.minStock || 10}" required></div>
                <div class="form-group"><label>Current Stock</label><input type="number" id="edit-item-stock" value="${item.stock || 0}" required></div>
            </div>
            <div class="form-group"><label>HSN/SAC Code</label><input type="text" id="edit-item-hsn" value="${item.hsn || ''}" placeholder="e.g. 84716050"></div>
            <div class="form-group"><label>Description</label><textarea id="edit-item-desc" rows="2">${item.description || ''}</textarea></div>
            <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1rem;">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary" style="width: auto;">Update Item</button>
            </div>
        </form>
    `;
    openModal('Edit Item', content);
    
    document.getElementById('edit-item-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const isProduct = document.getElementById('edit-item-type').value === 'Product';
        const updatedItem = {
            ...item,
            name: document.getElementById('edit-item-name').value,
            sku: document.getElementById('edit-item-sku').value,
            itemType: document.getElementById('edit-item-type').value,
            trackStock: isProduct,
            category: document.getElementById('edit-item-category').value,
            taxRate: parseFloat(document.getElementById('edit-item-tax').value),
            unit: document.getElementById('edit-item-unit').value,
            price: parseFloat(document.getElementById('edit-item-price').value),
            costPrice: parseFloat(document.getElementById('edit-item-cost').value) || 0,
            minStock: isProduct ? parseInt(document.getElementById('edit-item-min').value) : 0,
            hsn: document.getElementById('edit-item-hsn').value,
            description: document.getElementById('edit-item-desc').value,
            stock: isProduct ? parseFloat(document.getElementById('edit-item-stock').value) || 0 : 0,
            updatedAt: new Date().toISOString()
        };

        try {
            const doc = await db.inventory.get(item._id);
            await db.inventory.put({ ...doc, ...updatedItem });
            
            const index = state.inventory.findIndex(p => p.id == id);
            state.inventory[index] = updatedItem;
            
            await saveAppState();
            closeModal();
            renderInventory();
            updateDashboardStats();
            showToast('Item updated');
        } catch (err) {
            console.error('Error updating item:', err);
            showToast('Failed to update item', 'error');
        }
    });
    
    // Initialize stock fields visibility
    setTimeout(() => toggleEditItemStockFields(), 100);
};

// Toggle stock fields for add item modal
window.toggleItemStockFields = () => {
    const typeSelect = document.getElementById('item-type');
    const stockFields = document.getElementById('stock-fields');
    if (typeSelect && stockFields) {
        stockFields.style.display = typeSelect.value === 'Product' ? 'flex' : 'none';
    }
};

// Toggle stock fields for edit item modal
window.toggleEditItemStockFields = () => {
    const typeSelect = document.getElementById('edit-item-type');
    const stockFields = document.getElementById('edit-stock-fields');
    if (typeSelect && stockFields) {
        stockFields.style.display = typeSelect.value === 'Product' ? 'flex' : 'none';
    }
};

window.deleteItem = async (id) => {
    if (confirm('Are you sure you want to delete this product?')) {
        try {
            const doc = await db.inventory.get(id.toString());
            await db.inventory.remove(doc);

            state.inventory = state.inventory.filter(p => p.id != id);
            await saveAppState();
            renderInventory();
            updateDashboardStats();
            showToast('Product deleted');
        } catch (err) {
            console.error('Error deleting item:', err);
            showToast('Failed to delete product', 'error');
        }
    }
};

// Customer CRUD
window.openAddCustomerModal = () => {
    const content = `
        <form id="customer-form">
            <div class="form-group"><label>Full Name</label><input type="text" id="cust-name" required></div>
            <div class="form-row">
                <div class="form-group"><label>GSTIN (Optional)</label><input type="text" id="cust-gstin" placeholder="e.g. 27AABC...01M"></div>
                <div class="form-group"><label>State (Optional)</label><input type="text" id="cust-state" placeholder="e.g. Maharashtra"></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Email (Optional)</label><input type="email" id="cust-email"></div>
                <div class="form-group"><label>Phone (Optional)</label><input type="text" id="cust-phone"></div>
            </div>
            <div class="form-group"><label>Address</label><textarea id="cust-address" required></textarea></div>
            <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1rem;">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary" style="width: auto;">Save Customer</button>
            </div>
        </form>
    `;
    openModal('Add New Customer', content);
    document.getElementById('customer-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = Date.now().toString();
        const newCustomer = {
            _id: id,
            id: id,
            name: document.getElementById('cust-name').value,
            gstin: document.getElementById('cust-gstin').value,
            state: document.getElementById('cust-state').value,
            email: document.getElementById('cust-email').value,
            phone: document.getElementById('cust-phone').value,
            address: document.getElementById('cust-address').value
        };

        try {
            await db.customers.put(newCustomer);
            state.customers.push(newCustomer);
            await saveAppState();
            closeModal();
            renderCustomers();
            showToast('Customer added');
        } catch (err) {
            console.error('Error adding customer:', err);
            showToast('Failed to add customer', 'error');
        }
    });
};

window.openEditCustomerModal = (id) => {
    const customer = state.customers.find(c => c.id == id);
    if (!customer) return;

    const content = `
        <form id="edit-customer-form">
            <div class="form-group"><label>Full Name</label><input type="text" id="edit-cust-name" value="${customer.name}" required></div>
            <div class="form-row">
                <div class="form-group"><label>GSTIN (Optional)</label><input type="text" id="edit-cust-gstin" value="${customer.gstin || ''}"></div>
                <div class="form-group"><label>State (Optional)</label><input type="text" id="edit-cust-state" value="${customer.state || ''}"></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Email (Optional)</label><input type="email" id="edit-cust-email" value="${customer.email || ''}"></div>
                <div class="form-group"><label>Phone (Optional)</label><input type="text" id="edit-cust-phone" value="${customer.phone || ''}"></div>
            </div>
            <div class="form-group"><label>Address</label><textarea id="edit-cust-address" required>${customer.address}</textarea></div>
            <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1rem;">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary" style="width: auto;">Update Customer</button>
            </div>
        </form>
    `;
    openModal('Edit Customer', content);
    
    document.getElementById('edit-customer-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const updatedCustomer = {
            ...customer,
            name: document.getElementById('edit-cust-name').value,
            gstin: document.getElementById('edit-cust-gstin').value,
            state: document.getElementById('edit-cust-state').value,
            email: document.getElementById('edit-cust-email').value,
            phone: document.getElementById('edit-cust-phone').value,
            address: document.getElementById('edit-cust-address').value
        };

        try {
            const doc = await db.customers.get(customer._id);
            await db.customers.put({ ...doc, ...updatedCustomer });
            
            const index = state.customers.findIndex(c => c.id == id);
            state.customers[index] = updatedCustomer;
            
            await saveAppState();
            closeModal();
            renderCustomers();
            showToast('Customer updated');
        } catch (err) {
            console.error('Error updating customer:', err);
            showToast('Failed to update customer', 'error');
        }
    });
};

window.deleteCustomer = async (id) => {
    if (confirm('Delete this customer?')) {
        try {
            const doc = await db.customers.get(id.toString());
            await db.customers.remove(doc);

            state.customers = state.customers.filter(c => c.id != id);
            await saveAppState();
            renderCustomers();
            showToast('Customer removed');
        } catch (err) {
            console.error('Error deleting customer:', err);
            showToast('Failed to remove customer', 'error');
        }
    }
};

// Supplier CRUD
window.openAddSupplierModal = () => {
    const content = `
        <form id="supplier-form">
            <div class="form-group"><label>Supplier Name</label><input type="text" id="sup-name" required></div>
            <div class="form-row">
                <div class="form-group"><label>GSTIN (Optional)</label><input type="text" id="sup-gstin" placeholder="e.g. 27AABC...01M"></div>
                <div class="form-group"><label>State (Optional)</label><input type="text" id="sup-state" placeholder="e.g. Maharashtra"></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Email (Optional)</label><input type="email" id="sup-email"></div>
                <div class="form-group"><label>Phone (Optional)</label><input type="text" id="sup-phone"></div>
            </div>
            <div class="form-group"><label>Address</label><textarea id="sup-address" required></textarea></div>
            <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1rem;">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary" style="width: auto;">Save Supplier</button>
            </div>
        </form>
    `;
    openModal('Add New Supplier', content);
    document.getElementById('supplier-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = Date.now().toString();
        const newSupplier = {
            _id: id,
            id: id,
            name: document.getElementById('sup-name').value,
            gstin: document.getElementById('sup-gstin').value,
            state: document.getElementById('sup-state').value,
            email: document.getElementById('sup-email').value,
            phone: document.getElementById('sup-phone').value,
            address: document.getElementById('sup-address').value
        };

        try {
            await db.suppliers.put(newSupplier);
            state.suppliers.push(newSupplier);
            await saveAppState();
            closeModal();
            renderSuppliers();
            showToast('Supplier added');
        } catch (err) {
            console.error('Error adding supplier:', err);
            showToast('Failed to add supplier', 'error');
        }
    });
};

window.openEditSupplierModal = (id) => {
    const supplier = state.suppliers.find(s => s.id == id);
    if (!supplier) return;

    const content = `
        <form id="edit-supplier-form">
            <div class="form-group"><label>Supplier Name</label><input type="text" id="edit-sup-name" value="${supplier.name}" required></div>
            <div class="form-row">
                <div class="form-group"><label>GSTIN (Optional)</label><input type="text" id="edit-sup-gstin" value="${supplier.gstin || ''}"></div>
                <div class="form-group"><label>State (Optional)</label><input type="text" id="edit-sup-state" value="${supplier.state || ''}"></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Email (Optional)</label><input type="email" id="edit-sup-email" value="${supplier.email || ''}"></div>
                <div class="form-group"><label>Phone (Optional)</label><input type="text" id="edit-sup-phone" value="${supplier.phone || ''}"></div>
            </div>
            <div class="form-group"><label>Address</label><textarea id="edit-sup-address" required>${supplier.address}</textarea></div>
            <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1rem;">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary" style="width: auto;">Update Supplier</button>
            </div>
        </form>
    `;
    openModal('Edit Supplier', content);
    
    document.getElementById('edit-supplier-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const updatedSupplier = {
            ...supplier,
            name: document.getElementById('edit-sup-name').value,
            gstin: document.getElementById('edit-sup-gstin').value,
            state: document.getElementById('edit-sup-state').value,
            email: document.getElementById('edit-sup-email').value,
            phone: document.getElementById('edit-sup-phone').value,
            address: document.getElementById('edit-sup-address').value
        };

        try {
            const doc = await db.suppliers.get(supplier._id);
            await db.suppliers.put({ ...doc, ...updatedSupplier });
            
            const index = state.suppliers.findIndex(s => s.id == id);
            state.suppliers[index] = updatedSupplier;
            
            await saveAppState();
            closeModal();
            renderSuppliers();
            showToast('Supplier updated');
        } catch (err) {
            console.error('Error updating supplier:', err);
            showToast('Failed to update supplier', 'error');
        }
    });
};

window.deleteSupplier = async (id) => {
    if (confirm('Delete this supplier?')) {
        try {
            const doc = await db.suppliers.get(id.toString());
            await db.suppliers.remove(doc);

            state.suppliers = state.suppliers.filter(s => s.id != id);
            await saveAppState();
            renderSuppliers();
            showToast('Supplier removed');
        } catch (err) {
            console.error('Error deleting supplier:', err);
            showToast('Failed to remove supplier', 'error');
        }
    }
};



// Expense CRUD
// ─── Expense Lines (multiple expenses in one voucher) ───
const EXP_LINE_PAYMENTS = ['', 'Cash', 'UPI', 'Bank Transfer', 'Cheque', 'Credit Card', 'Debit Card', 'Petty Cash', 'Advance'];

function expenseLinesSectionHtml(prefix) {
    return `
            <div class="form-group">
                <label>Expense Lines <span class="label-optional">(Add expenses here — the voucher lists each line)</span></label>
                <div style="overflow-x: auto;">
                    <table class="exp-lines-table">
                        <thead><tr><th>Date</th><th>Category</th><th>Description</th><th>Vendor / Payee</th><th>Ref #</th><th>Employee</th><th>Payment By</th><th>Amount (₹)</th><th></th></tr></thead>
                        <tbody id="${prefix}-lines-body"></tbody>
                    </table>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.5rem;">
                    <button type="button" class="btn-secondary" onclick="addExpenseLineRow('${prefix}-lines-body')"><i class="fas fa-plus"></i> Add Expense Line</button>
                    <span style="font-size: 0.85rem; font-weight: 600;">Lines Total: ₹ <span id="${prefix}-lines-total">0.00</span></span>
                </div>
            </div>`;
}

function addExpenseLineRow(tbodyId, line) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;
    line = line || {};
    const catOpts = `<option value="">- Select -</option>` + state.expenseCategories.map(c => `<option value="${escapeHtml(c)}" ${c === line.category ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('');
    const payOpts = EXP_LINE_PAYMENTS.map(o => `<option value="${o}" ${o === (line.paymentBy || '') ? 'selected' : ''}>${o || '- Select -'}</option>`).join('');
    const tr = document.createElement('tr');
    tr.className = 'exp-line-row';
    tr.innerHTML = `
        <td><input type="date" class="exp-line-date" value="${escapeHtml(line.date || new Date().toISOString().split('T')[0])}"></td>
        <td><select class="exp-line-cat">${catOpts}</select></td>
        <td><input type="text" class="exp-line-desc" placeholder="Description" value="${escapeHtml(line.description || '')}"></td>
        <td><input type="text" class="exp-line-vendor" placeholder="Vendor / Payee" value="${escapeHtml(line.vendor || '')}"></td>
        <td><input type="text" class="exp-line-ref" placeholder="Ref #" value="${escapeHtml(line.reference || '')}"></td>
        <td><input type="text" class="exp-line-employee" placeholder="Employee" value="${escapeHtml(line.employeeName || '')}"></td>
        <td><select class="exp-line-pay">${payOpts}</select></td>
        <td><input type="number" class="exp-line-amount" step="0.01" min="0" placeholder="0.00" value="${line.amount != null ? line.amount : ''}" oninput="updateExpenseLinesTotal('${tbodyId}')"></td>
        <td><button type="button" class="action-btn delete-btn" onclick="removeExpenseLineRow(this,'${tbodyId}')"><i class="fas fa-times"></i></button></td>`;
    tbody.appendChild(tr);
    updateExpenseLinesTotal(tbodyId);
}

function removeExpenseLineRow(btn, tbodyId) {
    const tr = btn.closest('tr');
    if (tr) tr.remove();
    updateExpenseLinesTotal(tbodyId);
}

function collectExpenseLines(tbodyId) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return [];
    const lines = [];
    tbody.querySelectorAll('tr.exp-line-row').forEach(tr => {
        const g = sel => { const el = tr.querySelector(sel); return el ? el.value.trim() : ''; };
        const amtEl = tr.querySelector('.exp-line-amount');
        const amount = amtEl ? (parseFloat(amtEl.value) || 0) : 0;
        const line = {
            date: g('.exp-line-date'),
            category: g('.exp-line-cat'),
            description: g('.exp-line-desc'),
            vendor: g('.exp-line-vendor'),
            reference: g('.exp-line-ref'),
            employeeName: g('.exp-line-employee'),
            paymentBy: g('.exp-line-pay'),
            amount
        };
        if (amount > 0 || line.description || line.category || line.vendor) lines.push(line);
    });
    return lines;
}

function updateExpenseLinesTotal(tbodyId) {
    const lines = collectExpenseLines(tbodyId);
    const total = lines.reduce((s, l) => s + l.amount, 0);
    const span = document.getElementById(tbodyId.replace(/body$/, 'total'));
    if (span) span.textContent = total.toLocaleString('en-IN', { minimumFractionDigits: 2 });
    return total;
}

// Derive the expense record's headline fields from its lines; amount = lines total
function applyExpenseLinesToRecord(record, lines) {
    const total = lines.reduce((s, l) => s + l.amount, 0);
    record.lines = lines;
    record.amount = total;
    record.description = lines.length === 1
        ? (lines[0].description || lines[0].category || record.category || '')
        : (lines.map(l => l.description || l.category).filter(Boolean).join(' | ') || record.category || '');
    record.vendor = (lines.find(l => l.vendor) || {}).vendor || '';
    record.reference = (lines.find(l => l.reference) || {}).reference || '';
    record.paymentBy = (lines.find(l => l.paymentBy) || {}).paymentBy || '';
    return total;
}

window.openAddExpenseModal = () => {
    const categoryOptions = state.expenseCategories.map(cat => `<option value="${cat}">${cat}</option>`).join('');
    const content = `
        <form id="expense-form">
            <div class="form-row">
                <div class="form-group"><label>Expense No</label><input type="text" id="exp-no-preview" value="${peekNextDocumentNumber('expenses')}" readonly></div>
                <div class="form-group">
                    <label>Category</label>
                    <div style="display: flex; gap: 0.5rem;">
                        <select id="exp-cat" style="flex: 1;">
                            ${categoryOptions}
                        </select>
                        <button type="button" class="btn-secondary" style="width: 40px;" onclick="openAddCategoryModal()" title="Add Category"><i class="fas fa-plus"></i></button>
                    </div>
                </div>
                <div class="form-group"><label>Date</label><input type="date" id="exp-date" value="${new Date().toISOString().split('T')[0]}" required></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Employee Name</label><input type="text" id="exp-employee" placeholder="Employee who made expense"></div>
                <div class="form-group"><label>Advance Given (₹) <span class="label-optional">(Optional)</span></label><input type="number" id="exp-advance" step="0.01" min="0" placeholder="0.00"></div>
            </div>
            ${expenseLinesSectionHtml('exp')}
            <div class="form-group">
                <label>Receipt Attachment <span class="label-optional">(Optional)</span></label>
                <div style="display: flex; gap: 0.5rem; align-items: center;">
                    <input type="file" id="exp-attachment" accept="application/pdf,image/jpeg,image/jpg,image/png" onchange="handleAttachmentFileSelect('exp')">
                    <button type="button" id="exp-clear-file-btn" class="action-btn delete-btn" onclick="clearNewAttachment('exp')" title="Remove selected file" style="display: none; padding: 0.55rem; color: #ef4444; border: 1px solid var(--border); border-radius: var(--radius-sm);"><i class="fas fa-trash-alt"></i></button>
                </div>
                <div id="exp-new-attachment-preview" style="display: none; margin-top: 6px;"></div>
            </div>
            <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1rem;">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary" style="width: auto;" onclick="this.form.dataset.action='save'">Save Expense</button>
                <button type="submit" class="btn-success" style="width: auto;" onclick="this.form.dataset.action='generate'">Save & Generate Receipt</button>
            </div>
        </form>
    `;
    openModal('Add New Expense', content);
    addExpenseLineRow('exp-lines-body');
    document.getElementById('expense-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const action = e.target.dataset.action || 'save';
        const id = Date.now().toString();
        const newExpense = {
            _id: id,
            id: id,
            category: document.getElementById('exp-cat').value,
            employeeName: document.getElementById('exp-employee').value.trim(),
            date: document.getElementById('exp-date').value,
            advance: Math.max(parseFloat(document.getElementById('exp-advance')?.value) || 0, 0),
            attachment: null
        };

        // Expenses are entered through the lines table; amount = lines total
        const expLines = collectExpenseLines('exp-lines-body');
        if (!expLines.length || expLines.reduce((s, l) => s + l.amount, 0) <= 0) {
            showToast('Please add at least one expense line with an amount', 'error');
            return;
        }
        applyExpenseLinesToRecord(newExpense, expLines);

        // Handle attachment
        const fileInput = document.getElementById('exp-attachment');
        if (fileInput.files[0]) {
            newExpense.attachment = await fileToBase64(fileInput.files[0]);
        }

        newExpense.expenseNo = await allocateDocumentNumber('expenses');

        try {
            await db.expenses.put(newExpense);
            state.expenses.unshift(newExpense);
            await saveAppState();
            closeModal();
            applyModuleFilters('exp');
            updateDashboardStats();
            if (action === 'generate') {
                await generateExpenseReceipt(newExpense);
            } else {
                showToast('Expense recorded');
            }
        } catch (err) {
            console.error('Error adding expense:', err);
            showToast('Failed to record expense', 'error');
        }
    });
};

window.openEditExpenseModal = (id) => {
    const expense = state.expenses.find(e => e.id == id);
    if (!expense) return;

    const categoryOptions = state.expenseCategories.map(cat => `<option value="${cat}" ${cat === expense.category ? 'selected' : ''}>${cat}</option>`).join('');
    const paymentOptions = ['', 'Cash', 'UPI', 'Bank Transfer', 'Cheque', 'Credit Card', 'Debit Card', 'Petty Cash', 'Advance'].map(opt =>
        `<option value="${opt}" ${opt === (expense.paymentBy || '') ? 'selected' : ''}>${opt || '- Select -'}</option>`
    ).join('');
    
    const content = `
        <form id="edit-expense-form">
            <input type="hidden" id="edit-exp-id" value="${expense.id}">
            <div class="form-row">
                <div class="form-group">
                    <label>Category</label>
                    <div style="display: flex; gap: 0.5rem;">
                        <select id="edit-exp-cat" style="flex: 1;">
                            ${categoryOptions}
                        </select>
                        <button type="button" class="btn-secondary" style="width: 40px;" onclick="openAddCategoryModal()" title="Add Category"><i class="fas fa-plus"></i></button>
                    </div>
                </div>
                <div class="form-group"><label>Date</label><input type="date" id="edit-exp-date" value="${expense.date}" required></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Employee Name</label><input type="text" id="edit-exp-employee" value="${expense.employeeName || ''}" placeholder="Employee who made expense"></div>
                <div class="form-group"><label>Advance Given (₹) <span class="label-optional">(Optional)</span></label><input type="number" id="edit-exp-advance" step="0.01" min="0" placeholder="0.00" value="${Number(expense.advance) > 0 ? expense.advance : ''}"></div>
            </div>
            ${expenseLinesSectionHtml('edit-exp')}
            <input type="hidden" id="edit-exp-remove-attachment" value="false">
            <div class="form-group" id="edit-exp-attachment-block">
                <label>Receipt Attachment <span class="label-optional">(Optional)</span></label>
                <div style="display: flex; gap: 0.5rem; align-items: center;">
                    <input type="file" id="edit-exp-attachment" accept="application/pdf,image/jpeg,image/jpg,image/png" onchange="handleAttachmentFileSelect('exp')">
                    <button type="button" id="edit-exp-clear-file-btn" class="action-btn delete-btn" onclick="clearNewAttachment('exp')" title="Remove selected file" style="display: none; padding: 0.55rem; color: #ef4444; border: 1px solid var(--border); border-radius: var(--radius-sm);"><i class="fas fa-trash-alt"></i></button>
                </div>
                <div id="edit-exp-new-attachment-preview" style="display: none; margin-top: 6px;"></div>
                ${expense.attachment ? `
                    <div style="margin-top: 8px; padding: 8px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); display: flex; align-items: center; gap: 0.75rem; justify-content: space-between;">
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <i class="fas fa-paperclip" style="color: var(--primary);"></i>
                            <span style="font-size: 0.85rem; color: var(--text-secondary);">Current receipt attached</span>
                        </div>
                        <div style="display: flex; gap: 0.5rem;">
                            <button type="button" class="action-btn delete-btn" onclick="removeExpenseAttachment('${expense.id}')" title="Remove attachment" style="color: #ef4444;"><i class="fas fa-trash-alt"></i></button>
                            <button type="button" class="action-btn" onclick="viewExpenseAttachment('${expense.id}')" title="View receipt" style="color: var(--primary);"><i class="fas fa-eye"></i></button>
                        </div>
                    </div>
                ` : ''}
            </div>
            <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1rem;">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary" style="width: auto;" onclick="this.form.dataset.action='save'">Update Expense</button>
                <button type="submit" class="btn-success" style="width: auto;" onclick="this.form.dataset.action='generate'">Update & Generate Receipt</button>
            </div>
        </form>
    `;
    openModal('Edit Expense', content);
    if (Array.isArray(expense.lines) && expense.lines.length) {
        expense.lines.forEach(l => addExpenseLineRow('edit-exp-lines-body', l));
    } else {
        addExpenseLineRow('edit-exp-lines-body', {
            date: expense.date || '', category: expense.category || '', description: expense.description || '',
            vendor: expense.vendor || '', reference: expense.reference || '', employeeName: expense.employeeName || '',
            paymentBy: expense.paymentBy || '', amount: expense.amount
        });
    }
    updateExpenseLinesTotal('edit-exp-lines-body');
    document.getElementById('edit-expense-form').addEventListener('submit', handleExpenseUpdate);
};

async function handleExpenseUpdate(e) {
    e.preventDefault();
    const action = e.target.dataset.action || 'save';
    const id = document.getElementById('edit-exp-id').value;
    const updatedExpense = {
        category: document.getElementById('edit-exp-cat').value,
        employeeName: document.getElementById('edit-exp-employee').value.trim(),
        date: document.getElementById('edit-exp-date').value,
        advance: Math.max(parseFloat(document.getElementById('edit-exp-advance')?.value) || 0, 0)
    };

    // Expenses are entered through the lines table; amount = lines total
    const editLines = collectExpenseLines('edit-exp-lines-body');
    if (!editLines.length || editLines.reduce((s, l) => s + l.amount, 0) <= 0) {
        showToast('Please add at least one expense line with an amount', 'error');
        return;
    }
    applyExpenseLinesToRecord(updatedExpense, editLines);

    // Handle attachment
    const fileInput = document.getElementById('edit-exp-attachment');
    if (fileInput.files[0]) {
        updatedExpense.attachment = await fileToBase64(fileInput.files[0]);
    }

    // Handle explicit remove attachment
    const removeFlag = document.getElementById('edit-exp-remove-attachment');
    if (removeFlag && removeFlag.value === 'true') {
        updatedExpense.attachment = null;
    }

    try {
        const doc = await db.expenses.get(id);
        const finalExpense = { ...doc, ...updatedExpense };
        await db.expenses.put(finalExpense);
        
        const index = state.expenses.findIndex(exp => exp.id == id);
        state.expenses[index] = { ...state.expenses[index], ...updatedExpense };
        
        await saveAppState();
        closeModal();
        applyModuleFilters('exp');
        updateDashboardStats();
        if (action === 'generate') {
            await generateExpenseReceipt(state.expenses[index]);
        } else {
            showToast('Expense updated');
        }
    } catch (err) {
        console.error('Error updating expense:', err);
        showToast('Failed to update expense', 'error');
    }
}

// Generate and download an expense receipt/voucher PDF using the template selected in Template Management
async function generateExpenseReceipt(expense, returnBlob = false) {
    // Resolve expense by id if a string id was passed (e.g. from table actions)
    if (typeof expense === 'string') {
        expense = state.expenses.find(e => e.id === expense || e._id === expense);
        if (!expense) {
            showToast('Expense not found', 'error');
            return returnBlob ? null : undefined;
        }
    }
    try { await loadTemplateSettings(); } catch (_) {}
    const built = buildExpenseVoucherSheet(expense);
    return renderSheetToPDF(built.sheet, built.design, {
        filename: built.kind === 'voucher' ? `Expense-Debit-Voucher-${built.no}.pdf` : `Expense_Receipt_${built.no}.pdf`,
        orientation: docOrientation(built.design),
        returnBlob: !!returnBlob
    });
}



// Generate Expense Debit Voucher preview — same shared builder as the PDF
let currentVoucherSheet = null;
let currentVoucherDesign = null;
let currentVoucherKind = null;
let currentVoucherNo = '';

function buildExpenseVoucherSheet(expense) {
    const comp = state.company || {};
    const resolved = resolveDocTemplate('expense_voucher');
    const kind = docKindFor('expense_voucher', resolved.basePresetId);

    const rawLines = Array.isArray(expense.lines) ? expense.lines.filter(l => l && Number(l.amount) > 0) : [];
    const voucherLines = rawLines.map(l => {
        const a = Number(l.amount) || 0;
        const rs = Math.floor(a);
        const ps = Math.round((a - rs) * 100);
        const particulars = [
            l.date || '',
            l.category || '',
            l.description || '',
            l.vendor ? `Vendor: ${l.vendor}` : '',
            l.reference ? `Ref: ${l.reference}` : '',
            l.employeeName ? `Employee: ${l.employeeName}` : '',
            l.paymentBy ? `Payment: ${l.paymentBy}` : ''
        ].filter(Boolean).join(' — ');
        return { particulars: particulars || '-', amountRs: rs.toLocaleString('en-IN'), amountPs: String(ps).padStart(2, '0'), amount: a, vendor: l.vendor || '' };
    });
    const paidTo = expense.vendor || expense.employeeName || ([...new Set(voucherLines.map(l => l.vendor).filter(Boolean))].join(', ') || (voucherLines.length ? 'Multiple payees' : '-'));
    const amount = voucherLines.length ? voucherLines.reduce((s, l) => s + l.amount, 0) : Number(expense.amount || 0);
    const advanceAmount = Number(expense.advance || 0);
    const netAmount = Math.max(amount - advanceAmount, 0);
    const amtRupees = Math.floor(amount);
    const amtPaise = Math.round((amount - amtRupees) * 100);
    const particulars = [
        expense.category || '',
        expense.description || '',
        expense.reference ? `Ref: ${expense.reference}` : ''
    ].filter(Boolean).join('; ');

    let sheet;
    if (kind === 'voucher') {
        sheet = buildVoucherSheet({
            company: comp,
            title: 'Debit Voucher',
            voucherNo: expense.expenseNo || `EXP-${expense.id}`,
            date: expense.date || new Date().toISOString().split('T')[0],
            account: expense.category || (voucherLines.length ? 'Multiple Expenses' : '-'),
            advance: advanceAmount,
            paidTo,
            particulars: particulars || '-',
            lines: voucherLines,
            amountRs: amtRupees.toLocaleString('en-IN'),
            amountPs: String(amtPaise).padStart(2, '0'),
            totalText: `₹ ${netAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`,
            words: amountToWords(netAmount),
            cashier: '', approved: '', receiver: ''
        }, resolved.design);
    } else {
        sheet = buildReceiptSheet({
            company: comp,
            title: 'Expense Receipt',
            no: expense.expenseNo || `EXP-${expense.id}`,
            date: expense.date || new Date().toISOString().split('T')[0],
            vendor: paidTo,
            category: expense.category || '-',
            reference: expense.reference || '-',
            employee: expense.employeeName || '-',
            payment: expense.paymentMode || expense.paymentBy || '-',
            advanceText: Number(expense.advance || 0) > 0 ? `₹ ${Number(expense.advance).toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '₹ 0.00',
            description: voucherLines.length ? voucherLines.map(l => `${l.particulars} — ₹ ${l.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`).join('\n') : expense.description || '-',
            amountText: `₹ ${amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`,
            attachment: expense.attachment || '',
            terms: expense.terms || ''
        }, resolved.design);
    }

    const cleanNo = (expense.expenseNo || `EXP-${expense.id}`).replace(/[\\/:*?"<>|]/g, '-');
    return { sheet, design: resolved.design, kind, no: cleanNo, expenseNo: expense.expenseNo || `EXP-${expense.id}` };
}

window.generateExpenseDebitVoucher = async (expenseId) => {
    const expense = state.expenses.find(e => e.id === expenseId || e._id === expenseId);
    if (!expense) {
        showToast('Expense not found', 'error');
        return;
    }
    const { sheet, design, kind, no } = buildExpenseVoucherSheet(expense);

    const preview = document.getElementById('expense-debit-voucher-preview');
    const content = document.getElementById('dv-preview-content');
    if (!preview || !content) {
        showToast('Voucher preview not available', 'error');
        return;
    }
    content.innerHTML = '';
    content.appendChild(sheet);
    currentVoucherSheet = sheet;
    currentVoucherDesign = design;
    currentVoucherKind = kind;
    currentVoucherNo = no;
    preview.classList.remove('hidden');
};

window.closeDebitVoucherPreview = () => {
    const preview = document.getElementById('expense-debit-voucher-preview');
    if (preview) preview.classList.add('hidden');
    const content = document.getElementById('dv-preview-content');
    if (content) content.innerHTML = '';
    currentVoucherSheet = null;
    currentVoucherDesign = null;
    currentVoucherKind = null;
};

window.downloadDebitVoucherPDF = async () => {
    if (!currentVoucherSheet) {
        showToast('No voucher preview to download', 'error');
        return;
    }
    try {
        const sheet = currentVoucherSheet.cloneNode(true);
        await renderSheetToPDF(sheet, currentVoucherDesign, {
            filename: `Expense-Debit-Voucher-${currentVoucherNo}.pdf`,
            orientation: docOrientation(currentVoucherDesign)
        });
    } catch (e) {
        console.error('Failed to download debit voucher PDF:', e);
        showToast('Failed to generate PDF', 'error');
    }
};

window.printDebitVoucher = () => {
    if (!currentVoucherSheet) {
        showToast('No voucher preview to print', 'error');
        return;
    }
    printDocumentSheet(currentVoucherSheet, currentVoucherDesign, 'Expense Debit Voucher', docOrientation(currentVoucherDesign));
};

// Expense voucher viewer — voucher/receipt page first, attachment as the next page (same pattern as Sale/Purchase viewer)
window.downloadViewerExpenseVoucher = async () => {
    const modal = document.getElementById('invoice-viewer-modal');
    if (!modal || !modal._sheet) return;
    try {
        const sheet = modal._sheet.cloneNode(true);
        await renderSheetToPDF(sheet, modal._design, {
            filename: modal._voucherKind === 'voucher' ? `Expense-Debit-Voucher-${modal._voucherNo}.pdf` : `Expense_Receipt_${modal._voucherNo}.pdf`,
            orientation: docOrientation(modal._design)
        });
        showToast('PDF downloaded');
    } catch (e) {
        console.error('Failed to download expense voucher PDF:', e);
        showToast('Failed to generate PDF', 'error');
    }
};

async function openExpenseVoucherViewer(expenseId) {
    try { await loadTemplateSettings(); } catch (_) {}
    const expense = state.expenses.find(e => e.id === expenseId || e._id === expenseId);
    if (!expense) {
        showToast('Expense not found', 'error');
        return;
    }
    let built;
    try {
        built = buildExpenseVoucherSheet(expense);
    } catch (e) {
        console.error('Expense voucher viewer failed', e);
        showToast('Failed to open voucher viewer', 'error');
        return;
    }
    const { sheet, design, kind, no } = built;
    const isVoucher = kind === 'voucher';
    const docLabel = isVoucher ? 'Debit Voucher' : 'Expense Receipt';
    const titleText = `Expense ${docLabel} ${built.expenseNo}`;

    const existing = document.getElementById('invoice-viewer-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'invoice-viewer-modal';
    modal.className = 'template-preview-modal doc-viewer-modal';
    modal.innerHTML = `
        <div class="template-preview-box doc-viewer-box">
            <div class="template-preview-header doc-viewer-head">
                <h3><i class="fas fa-eye"></i> ${escapeHtml(titleText)}</h3>
                <div class="template-preview-actions doc-viewer-actions">
                    <button type="button" class="template-preview-btn template-preview-btn-secondary" onclick="docViewerGoToPage(-1)"><i class="fas fa-chevron-left"></i> Prev</button>
                    <span class="doc-viewer-page-label">Page 1 of 1</span>
                    <button type="button" class="template-preview-btn template-preview-btn-secondary" onclick="docViewerGoToPage(1)">Next <i class="fas fa-chevron-right"></i></button>
                    <button type="button" class="template-preview-btn template-preview-btn-primary" onclick="downloadViewerExpenseVoucher()"><i class="fas fa-file-pdf"></i> Download PDF</button>
                    <button type="button" class="template-preview-btn template-preview-btn-primary" onclick="printViewerInvoice()"><i class="fas fa-print"></i> Print</button>
                    <button type="button" class="template-preview-btn template-preview-btn-secondary" onclick="closeInvoiceViewer()"><i class="fas fa-times"></i> Close</button>
                </div>
            </div>
            <div class="template-preview-body doc-viewer-body">
                <section class="doc-viewer-page">
                    <div class="doc-viewer-page-head"><i class="fas fa-file-invoice-dollar"></i> Page 1 — ${docLabel} ${escapeHtml(built.expenseNo)}</div>
                    <div class="doc-viewer-sheet-host" style="padding:${design.layout.pageMarginMm}mm;"></div>
                </section>
            </div>
        </div>`;
    document.body.appendChild(modal);

    modal._sheet = sheet;
    modal._design = design;
    modal._title = titleText;
    modal._voucherKind = kind;
    modal._voucherNo = no;
    modal._pageIndex = 0;
    modal._docViewerUrls = [];

    const host = modal.querySelector('.doc-viewer-sheet-host');
    // Keep the expense receipt/voucher sheet inside the preview page: cap its
    // width at the host width (voucher sheets are fixed A4 width and would
    // otherwise overflow narrower preview pages) and centre it.
    sheet.style.maxWidth = '100%';
    sheet.style.marginLeft = 'auto';
    sheet.style.marginRight = 'auto';
    host.appendChild(sheet);

    const body = modal.querySelector('.doc-viewer-body');
    if (expense.attachment) {
        const att = docViewerAttachmentUrl(expense.attachment);
        const section = document.createElement('section');
        section.className = 'doc-viewer-page';
        let attHtml = '';
        if (att && att.kind === 'pdf') {
            modal._docViewerUrls.push(att.url);
            attHtml = `<iframe class="doc-viewer-attach-frame" src="${att.url}" title="Attachment PDF"></iframe>`;
        } else if (att && att.kind === 'image') {
            attHtml = `<img class="doc-viewer-attach-img" src="${att.url}" alt="Attachment">`;
        } else if (att) {
            modal._docViewerUrls.push(att.url);
            attHtml = `<div class="doc-viewer-attach-fallback"><p>This attachment type cannot be previewed here.</p><a class="template-preview-btn template-preview-btn-primary" href="${att.url}" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i> Open Attachment</a></div>`;
        } else {
            attHtml = `<div class="doc-viewer-attach-fallback"><p>Attachment could not be loaded for preview.</p></div>`;
        }
        section.innerHTML = `<div class="doc-viewer-page-head"><i class="fas fa-paperclip"></i> Attachment</div>${attHtml}`;
        body.appendChild(section);
    }

    const pages = modal.querySelectorAll('.doc-viewer-page');
    const label = modal.querySelector('.doc-viewer-page-label');
    if (label) label.textContent = 'Page 1 of ' + pages.length;

    modal._onScroll = () => {
        let idx = 0;
        pages.forEach((sec, i) => {
            if (sec.getBoundingClientRect().top <= body.getBoundingClientRect().top + 80) idx = i;
        });
        modal._pageIndex = idx;
        if (label) label.textContent = 'Page ' + (idx + 1) + ' of ' + pages.length;
    };
    body.addEventListener('scroll', modal._onScroll, { passive: true });

    modal._onResize = () => fitDocViewerSheet();
    window.addEventListener('resize', modal._onResize);
    modal._onKey = (e) => { if (e.key === 'Escape') window.closeInvoiceViewer(); };
    document.addEventListener('keydown', modal._onKey);

    modal.addEventListener('click', (e) => { if (e.target === modal) window.closeInvoiceViewer(); });

    requestAnimationFrame(fitDocViewerSheet);
}


window.removeExpenseAttachment = (id) => {
    if (!confirm('Remove the attached receipt?')) return;
    const flag = document.getElementById('edit-exp-remove-attachment');
    if (flag) flag.value = 'true';
    const block = document.getElementById('edit-exp-attachment-block');
    if (block) block.style.display = 'none';
    showToast('Attachment will be removed on save');
};

window.deleteExpense = async (id) => {
    if (confirm('Delete this expense?')) {
        try {
            const doc = await db.expenses.get(id.toString());
            await db.expenses.remove(doc);

            state.expenses = state.expenses.filter(e => e.id != id);
            await saveAppState();
            applyModuleFilters('exp');
            updateDashboardStats();
            showToast('Expense deleted');
        } catch (err) {
            console.error('Error deleting expense:', err);
            showToast('Failed to delete expense', 'error');
        }
    }
};

// ─── Expenses Excel Export ────────────────────────────────────────
window.exportExpensesExcel = () => {
    try {
        if (!window.XLSX) { showToast('Excel library not loaded', 'error'); return; }
        
        const data = state.expenses;
        if (data.length === 0) { showToast('No expenses to export', 'warning'); return; }

        const rows = data.map(e => ({
            'Date': e.date || '',
            'Category': e.category || '',
            'Description': e.description || '',
            'Employee Name': e.employeeName || '',
            'Payment Done By': e.paymentBy || '',
            'Advance Given (₹)': parseFloat(e.advance) || 0,
            'Amount (₹)': parseFloat(e.amount) || 0
        }));

        const ws = XLSX.utils.json_to_sheet(rows);
        // Set column widths
        ws['!cols'] = [
            { wch: 14 }, { wch: 18 }, { wch: 30 }, { wch: 22 }, { wch: 18 }, { wch: 18 }, { wch: 14 }
        ];
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Expenses');
        XLSX.writeFile(wb, `Expenses_${new Date().toISOString().split('T')[0]}.xlsx`);
        showToast('Expenses exported to Excel successfully');
    } catch (err) {
        console.error('Export error:', err);
        showToast('Failed to export expenses', 'error');
    }
};

// Triggers the hidden file input
window.importExpensesExcel = () => {
    const input = document.getElementById('expense-excel-import');
    if (input) { input.value = ''; input.click(); }
};

// Handles the file once selected
window.handleExpenseExcelImport = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    if (!window.XLSX) { showToast('Excel library not loaded', 'error'); return; }

    try {
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                const wb = XLSX.read(data, { type: 'array' });
                const ws = wb.Sheets[wb.SheetNames[0]];
                const rows = XLSX.utils.sheet_to_json(ws, { defval: '' });

                if (rows.length === 0) { showToast('No data found in file', 'warning'); return; }

                let imported = 0;
                let skipped = 0;
                for (const row of rows) {
                    // Support flexible column name casing
                    const amount = parseFloat(row['Amount (₹)'] || row['Amount'] || row['amount'] || 0);
                    if (!amount) { skipped++; continue; }

                    const id = Date.now().toString() + Math.random().toString(36).slice(2);
                    const newExpense = {
                        _id: id,
                        id,
                        date: row['Date'] || row['date'] || new Date().toISOString().split('T')[0],
                        category: row['Category'] || row['category'] || 'Others',
                        description: row['Description'] || row['description'] || '',
                        employeeName: row['Employee Name'] || row['employeeName'] || '',
                        paymentBy: row['Payment Done By'] || row['paymentBy'] || '',
                        advance: parseFloat(row['Advance Given (₹)'] || row['Advance'] || row['advance'] || 0),
                        amount
                    };

                    let expenseNo = String(row['Expense No'] || row['expenseNo'] || '').trim();
                    if (!expenseNo || extractTrailingNumber(expenseNo) <= (parseInt(getDocNumberConfig('expenses').currentNumber) || 0)) {
                        expenseNo = await allocateDocumentNumber('expenses');
                    } else {
                        await advanceCounterPastNumber('expenses', expenseNo);
                    }
                    newExpense.expenseNo = expenseNo;

                    try {
                        await db.expenses.put(newExpense);
                        state.expenses.unshift(newExpense);
                        imported++;
                    } catch (putErr) {
                        if (putErr.status !== 409) console.error('Import row error:', putErr);
                        skipped++;
                    }
                }

                await saveAppState();
                applyModuleFilters('exp');
                updateDashboardStats();
                showToast(`Import complete: ${imported} records added${skipped > 0 ? `, ${skipped} skipped` : ''}`);
            } catch (parseErr) {
                console.error('Excel parse error:', parseErr);
                showToast('Failed to parse Excel file', 'error');
            }
        };
        reader.readAsArrayBuffer(file);
    } catch (err) {
        console.error('Import error:', err);
        showToast('Failed to import file', 'error');
    }
};

// ─── Inventory Excel Export ──────────────────────────────────────
window.exportInventoryToExcel = () => {
    try {
        if (!window.XLSX) { showToast('Excel library not loaded', 'error'); return; }
        const data = state.inventory;
        if (data.length === 0) { showToast('No products to export', 'warning'); return; }

        const rows = data.map(p => ({
            'Product Name': p.name || '',
            'SKU': p.sku || '',
            'Category': p.category || '',
            'Price (₹)': parseFloat(p.price) || 0,
            'Stock': parseFloat(p.stock) || 0,
            'Min Stock': parseFloat(p.minStock) || 0,
            'Tax Rate %': parseFloat(p.taxRate) || 0,
            'HSN/SAC Code': p.hsn || ''
        }));

        const ws = XLSX.utils.json_to_sheet(rows);
        ws['!cols'] = [{ wch: 22 }, { wch: 14 }, { wch: 18 }, { wch: 12 }, { wch: 10 }, { wch: 12 }, { wch: 12 }, { wch: 16 }];
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Inventory');
        XLSX.writeFile(wb, `Inventory_${new Date().toISOString().split('T')[0]}.xlsx`);
        showToast('Inventory exported to Excel successfully');
    } catch (err) {
        console.error('Export error:', err);
        showToast('Failed to export inventory', 'error');
    }
};

// Triggers the hidden file input
window.importInventoryExcel = () => {
    const input = document.getElementById('inventory-excel-import');
    if (input) { input.value = ''; input.click(); }
};

// Handles the file once selected
window.handleInventoryExcelImport = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    if (!window.XLSX) { showToast('Excel library not loaded', 'error'); return; }

    try {
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                const wb = XLSX.read(data, { type: 'array' });
                const ws = wb.Sheets[wb.SheetNames[0]];
                const rows = XLSX.utils.sheet_to_json(ws, { defval: '' });

                if (rows.length === 0) { showToast('No data found in file', 'warning'); return; }

                let imported = 0;
                let skipped = 0;
                for (const row of rows) {
                    const name = row['Product Name'] || row['name'] || row['Product'];
                    const sku = row['SKU'] || row['sku'] || row['Sku'];
                    if (!name || !sku) { skipped++; continue; }

                    const id = Date.now().toString() + Math.random().toString(36).slice(2);
                    const newItem = {
                        _id: id,
                        id,
                        name,
                        sku,
                        category: row['Category'] || row['category'] || 'General',
                        price: parseFloat(row['Price (₹)'] || row['Price'] || row['price'] || 0),
                        stock: parseFloat(row['Stock'] || row['stock'] || 0),
                        minStock: parseFloat(row['Min Stock'] || row['minStock'] || row['Minimum Stock'] || 0),
                        taxRate: parseFloat(row['Tax Rate %'] || row['taxRate'] || row['Tax'] || 0),
                        hsn: row['HSN/SAC Code'] || row['hsn'] || ''
                    };

                    try {
                        await db.inventory.put(newItem);
                        state.inventory.unshift(newItem);
                        imported++;
                    } catch (putErr) {
                        if (putErr.status !== 409) console.error('Import row error:', putErr);
                        skipped++;
                    }
                }

                await saveAppState();
                renderInventory();
                updateDashboardStats();
                showToast(`Import complete: ${imported} products added${skipped > 0 ? `, ${skipped} skipped` : ''}`);
            } catch (parseErr) {
                console.error('Excel parse error:', parseErr);
                showToast('Failed to parse Excel file', 'error');
            }
        };
        reader.readAsArrayBuffer(file);
    } catch (err) {
        console.error('Import error:', err);
        showToast('Failed to import file', 'error');
    }
};

// ─── Customers Excel Export ────────────────────────────────────────
window.exportCustomersToExcel = () => {
    try {
        if (!window.XLSX) { showToast('Excel library not loaded', 'error'); return; }
        const data = state.customers;
        if (data.length === 0) { showToast('No customers to export', 'warning'); return; }

        const rows = data.map(c => ({
            'Name': c.name || '',
            'GSTIN': c.gstin || '',
            'State': c.state || '',
            'Phone': c.phone || '',
            'Email': c.email || '',
            'Address': c.address || ''
        }));

        const ws = XLSX.utils.json_to_sheet(rows);
        ws['!cols'] = [{ wch: 22 }, { wch: 18 }, { wch: 16 }, { wch: 16 }, { wch: 26 }, { wch: 30 }];
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Customers');
        XLSX.writeFile(wb, `Customers_${new Date().toISOString().split('T')[0]}.xlsx`);
        showToast('Customers exported to Excel successfully');
    } catch (err) {
        console.error('Export error:', err);
        showToast('Failed to export customers', 'error');
    }
};

// Triggers the hidden file input
window.importCustomersExcel = () => {
    const input = document.getElementById('customers-excel-import');
    if (input) { input.value = ''; input.click(); }
};

// Handles the file once selected
window.handleCustomersExcelImport = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    if (!window.XLSX) { showToast('Excel library not loaded', 'error'); return; }

    try {
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                const wb = XLSX.read(data, { type: 'array' });
                const ws = wb.Sheets[wb.SheetNames[0]];
                const rows = XLSX.utils.sheet_to_json(ws, { defval: '' });

                if (rows.length === 0) { showToast('No data found in file', 'warning'); return; }

                let imported = 0;
                let skipped = 0;
                for (const row of rows) {
                    const name = row['Name'] || row['name'] || row['Full Name'] || row['Customer'];
                    if (!name) { skipped++; continue; }

                    const id = Date.now().toString() + Math.random().toString(36).slice(2);
                    const newCustomer = {
                        _id: id,
                        id,
                        name,
                        gstin: row['GSTIN'] || row['gstin'] || '',
                        state: row['State'] || row['state'] || '',
                        email: row['Email'] || row['email'] || '',
                        phone: row['Phone'] || row['phone'] || '',
                        address: row['Address'] || row['address'] || ''
                    };

                    try {
                        await db.customers.put(newCustomer);
                        state.customers.unshift(newCustomer);
                        imported++;
                    } catch (putErr) {
                        if (putErr.status !== 409) console.error('Import row error:', putErr);
                        skipped++;
                    }
                }

                await saveAppState();
                renderCustomers();
                showToast(`Import complete: ${imported} customers added${skipped > 0 ? `, ${skipped} skipped` : ''}`);
            } catch (parseErr) {
                console.error('Excel parse error:', parseErr);
                showToast('Failed to parse Excel file', 'error');
            }
        };
        reader.readAsArrayBuffer(file);
    } catch (err) {
        console.error('Import error:', err);
        showToast('Failed to import file', 'error');
    }
};

// ─── Suppliers Excel Export ────────────────────────────────────────
window.exportSuppliersToExcel = () => {
    try {
        if (!window.XLSX) { showToast('Excel library not loaded', 'error'); return; }
        const data = state.suppliers;
        if (data.length === 0) { showToast('No suppliers to export', 'warning'); return; }

        const rows = data.map(s => ({
            'Name': s.name || '',
            'GSTIN': s.gstin || '',
            'State': s.state || '',
            'Phone': s.phone || '',
            'Email': s.email || '',
            'Address': s.address || ''
        }));

        const ws = XLSX.utils.json_to_sheet(rows);
        ws['!cols'] = [{ wch: 22 }, { wch: 18 }, { wch: 16 }, { wch: 16 }, { wch: 26 }, { wch: 30 }];
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Suppliers');
        XLSX.writeFile(wb, `Suppliers_${new Date().toISOString().split('T')[0]}.xlsx`);
        showToast('Suppliers exported to Excel successfully');
    } catch (err) {
        console.error('Export error:', err);
        showToast('Failed to export suppliers', 'error');
    }
};

// Triggers the hidden file input
window.importSuppliersExcel = () => {
    const input = document.getElementById('suppliers-excel-import');
    if (input) { input.value = ''; input.click(); }
};

// Handles the file once selected
window.handleSuppliersExcelImport = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    if (!window.XLSX) { showToast('Excel library not loaded', 'error'); return; }

    try {
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                const wb = XLSX.read(data, { type: 'array' });
                const ws = wb.Sheets[wb.SheetNames[0]];
                const rows = XLSX.utils.sheet_to_json(ws, { defval: '' });

                if (rows.length === 0) { showToast('No data found in file', 'warning'); return; }

                let imported = 0;
                let skipped = 0;
                for (const row of rows) {
                    const name = row['Name'] || row['name'] || row['Supplier Name'] || row['Supplier'];
                    if (!name) { skipped++; continue; }

                    const id = Date.now().toString() + Math.random().toString(36).slice(2);
                    const newSupplier = {
                        _id: id,
                        id,
                        name,
                        gstin: row['GSTIN'] || row['gstin'] || '',
                        state: row['State'] || row['state'] || '',
                        email: row['Email'] || row['email'] || '',
                        phone: row['Phone'] || row['phone'] || '',
                        address: row['Address'] || row['address'] || ''
                    };

                    try {
                        await db.suppliers.put(newSupplier);
                        state.suppliers.unshift(newSupplier);
                        imported++;
                    } catch (putErr) {
                        if (putErr.status !== 409) console.error('Import row error:', putErr);
                        skipped++;
                    }
                }

                await saveAppState();
                renderSuppliers();
                showToast(`Import complete: ${imported} suppliers added${skipped > 0 ? `, ${skipped} skipped` : ''}`);
            } catch (parseErr) {
                console.error('Excel parse error:', parseErr);
                showToast('Failed to parse Excel file', 'error');
            }
        };
        reader.readAsArrayBuffer(file);
    } catch (err) {
        console.error('Import error:', err);
        showToast('Failed to import file', 'error');
    }
};

// ─── Users Tab Switching ────────────────────────────────────────
window.switchUsersTab = (tabId, btn) => {
    // Hide all panels
    document.querySelectorAll('.users-tab-panel').forEach(p => p.classList.add('hidden'));
    document.querySelectorAll('.users-tab-btn').forEach(b => b.classList.remove('active'));
    // Show selected
    document.getElementById(tabId).classList.remove('hidden');
    btn.classList.add('active');
    // Render content of the activated tab
    if (tabId === 'users-tab-roles') renderRoleSettings();
};

// Human-friendly module labels
const MODULE_LABELS = {
    dashboard:           { icon: 'fas fa-chart-line',         label: 'Dashboard' },
    'sales': { icon: 'fas fa-shopping-cart', label: 'Sales' },
    'purchases': { icon: 'fas fa-truck', label: 'Purchases' },
    'inventory': { icon: 'fas fa-boxes', label: 'Inventory' },
    customers:           { icon: 'fas fa-users',              label: 'Customers' },
    suppliers:           { icon: 'fas fa-truck-field',        label: 'Suppliers' },
    expenses:            { icon: 'fas fa-receipt',            label: 'Expenses' },
    reports:             { icon: 'fas fa-chart-bar',          label: 'Reports' },
    profile:             { icon: 'fas fa-building',           label: 'Company Profile' },
    users:               { icon: 'fas fa-user-shield',        label: 'User Management' },
};

function renderRoleSettings() {
    const container = document.getElementById('role-settings-container');
    if (!container) return;

    const roles = ['Manager', 'Staff']; // Admin is always full-access — not configurable
    const modules = Object.keys(state.rolePermissions);

    container.innerHTML = `
        <!-- Admin Role Card -->
        <div class="role-card admin-role-card" style="margin-bottom:1.5rem;">
            <div class="role-card-header">
                <div class="role-card-icon" style="background: linear-gradient(135deg, #f59e0b, #d97706);">
                    <i class="fas fa-crown"></i>
                </div>
                <div>
                    <h3 class="role-card-title">Admin</h3>
                    <p class="role-card-subtitle">Super user with full access to all modules and features. Cannot be restricted.</p>
                </div>
                <span class="status-badge status-paid" style="margin-left:auto;">Full Access</span>
            </div>
        </div>

        <!-- Permission Matrix -->
        <div class="role-matrix-wrapper">
            <div class="role-matrix-card">
                <div class="role-matrix-header">
                    <h3><i class="fas fa-th"></i> Module Access Matrix</h3>
                    <p>Toggle which modules each role can see and navigate to.</p>
                </div>
                <div class="role-matrix-table-wrap">
                    <table class="role-matrix-table">
                        <thead>
                            <tr>
                                <th class="module-col">Module</th>
                                <th class="role-col admin-col"><i class="fas fa-crown"></i> Admin</th>
                                ${roles.map(r => `<th class="role-col"><i class="fas fa-user"></i> ${r}</th>`).join('')}
                            </tr>
                        </thead>
                        <tbody>
                            ${modules.map(mod => {
                                const info = MODULE_LABELS[mod] || { icon: 'fas fa-circle', label: mod };
                                return `<tr>
                                    <td class="module-col">
                                        <div class="module-name-cell">
                                            <i class="${info.icon}" style="color:var(--primary);width:18px;"></i>
                                            <span>${info.label}</span>
                                        </div>
                                    </td>
                                    <td class="role-col admin-col">
                                        <div class="toggle-switch active-toggle" title="Admin always has full access">
                                            <div class="toggle-knob"></div>
                                        </div>
                                    </td>
                                    ${roles.map(role => {
                                        const isEnabled = state.rolePermissions[mod]?.[role] ?? false;
                                        const isLocked = mod === 'users'; // Users module always locked to Admin
                                        return `<td class="role-col">
                                            <label class="toggle-switch ${isEnabled ? 'active-toggle' : ''} ${isLocked ? 'locked-toggle' : ''}" 
                                                   title="${isLocked ? 'Only Admins can access User Management' : ''}">
                                                <input type="checkbox" 
                                                    class="rbac-toggle" 
                                                    data-module="${mod}" 
                                                    data-role="${role}" 
                                                    ${isEnabled ? 'checked' : ''} 
                                                    ${isLocked ? 'disabled' : ''}
                                                    onchange="this.closest('.toggle-switch').classList.toggle('active-toggle', this.checked)">
                                                <div class="toggle-knob"></div>
                                            </label>
                                        </td>`;
                                    }).join('')}
                                </tr>`;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- Role Summary Cards -->
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1rem;margin-top:1.5rem;">
            ${roles.map(role => {
                const accessible = modules.filter(m => state.rolePermissions[m]?.[role]).map(m => MODULE_LABELS[m]?.label || m);
                const denied = modules.filter(m => !state.rolePermissions[m]?.[role]).map(m => MODULE_LABELS[m]?.label || m);
                return `<div class="role-summary-card">
                    <div class="role-card-header" style="margin-bottom:0.75rem;">
                        <div class="role-card-icon" style="background:linear-gradient(135deg,var(--primary),var(--secondary));">
                            <i class="fas fa-user-tag"></i>
                        </div>
                        <div>
                            <h4 class="role-card-title">${role}</h4>
                            <p class="role-card-subtitle">${accessible.length} of ${modules.length} modules accessible</p>
                        </div>
                    </div>
                    <div style="font-size:0.78rem;color:var(--text-secondary);">
                        <div style="margin-bottom:0.4rem;"><span style="color:var(--success);font-weight:700;">✓ Can Access:</span> ${accessible.join(', ') || 'None'}</div>
                        <div><span style="color:var(--danger);font-weight:700;">✗ Restricted:</span> ${denied.join(', ') || 'None'}</div>
                    </div>
                </div>`;
            }).join('')}
        </div>
    `;
}

window.saveRoleSettingsUI = async () => {
    // Read all toggle checkboxes from the matrix
    const toggles = document.querySelectorAll('.rbac-toggle');
    toggles.forEach(toggle => {
        const mod = toggle.dataset.module;
        const role = toggle.dataset.role;
        if (state.rolePermissions[mod]) {
            state.rolePermissions[mod][role] = toggle.checked;
        }
    });

    // Persist to PouchDB
    await saveRolePermissions();

    // Re-apply sidebar permissions immediately
    applyRolePermissionsToUI();

    // Re-render to update summary cards
    renderRoleSettings();

    showToast('Role permissions saved and applied!', 'success');
};

// User Management Implementation
function renderUsers() {
    const list = document.getElementById('users-list');
    if (!list) {
        console.error('Users list container not found');
        return;
    }
    
    if (!state.users || state.users.length === 0) {
        list.innerHTML = '<tr><td colspan="4" style="text-align: center; padding: 2rem;">No users found.</td></tr>';
        return;
    }

    list.innerHTML = state.users.map(u => `
        <tr>
            <td>${u.email}</td>
            <td><span class="status-pill ${u.role === 'Admin' ? 'status-paid' : 'status-pending'}">${u.role}</span></td>
            <td>${u.lastLogin || 'Never'}</td>
            <td>
                <button class="action-btn" onclick="openResetUserPasswordModal('${u.id}')" title="Set / Reset Password"><i class="fas fa-key"></i></button>
                <button class="action-btn" onclick="openEditUserModal('${u.id}')"><i class="fas fa-edit"></i></button>
                <button class="action-btn" onclick="deleteUser('${u.id}')" ${u.role === 'Admin' ? 'disabled' : ''}><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

window.openAddUserModal = () => {
    const content = `
        <form id="user-add-form">
            <div class="form-group">
                <label>Email Address</label>
                <input type="email" id="new-user-email" required>
            </div>
            <div class="form-group">
                <label>Password</label>
                <input type="password" id="new-user-password" required>
            </div>
            <div class="form-group">
                <label>Role</label>
                <select id="new-user-role" required>
                    <option value="Staff">Staff</option>
                    <option value="Manager">Manager</option>
                    <option value="Admin">Admin</option>
                </select>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Employee ID</label>
                    <input type="text" id="new-user-employee-id" placeholder="e.g. EMP-001">
                </div>
                <div class="form-group">
                    <label>Employee Name</label>
                    <input type="text" id="new-user-employee-name" placeholder="Full name">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Phone No</label>
                    <input type="tel" id="new-user-phone" placeholder="Phone number">
                </div>
                <div class="form-group">
                    <label>Designation</label>
                    <input type="text" id="new-user-designation" placeholder="e.g. Sales Executive">
                </div>
            </div>
            <div class="form-group">
                <label>Department</label>
                <input type="text" id="new-user-department" placeholder="e.g. Sales, Finance">
            </div>
            <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1rem;">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary" style="width: auto;">Create User</button>
            </div>
        </form>
    `;
    openModal('Add New User', content);
    
    document.getElementById('user-add-form').onsubmit = async (e) => {
        e.preventDefault();
        const email = document.getElementById('new-user-email').value;
        const password = document.getElementById('new-user-password').value;
        const role = document.getElementById('new-user-role').value;
        const employeeId = document.getElementById('new-user-employee-id').value;
        const employeeName = document.getElementById('new-user-employee-name').value;
        const phone = document.getElementById('new-user-phone').value;
        const designation = document.getElementById('new-user-designation').value;
        const department = document.getElementById('new-user-department').value;
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        setBtnLoading(submitBtn, true, originalText);
        
        try {
            const id = Date.now().toString();
            const newUser = {
                _id: id,
                id: id,
                email,
                role,
                password,
                employeeId,
                employeeName,
                phone,
                designation,
                department,
                lastLogin: 'Never'
            };
            try {
                await db.users.put(newUser);
                state.users.push(newUser);
                await saveAppState();
                showToast(`User ${email} created successfully!`);
            } catch (err) {
                console.error('Error creating user:', err);
                showToast('Failed to create user', 'error');
            }
            
            await fetchUsers();
            closeModal();
        } catch (err) {
            console.error('User creation error:', err);
            showToast(`Error: ${err.message}`, 'error');
        } finally {
            setBtnLoading(submitBtn, false, originalText);
        }
    };
};

window.deleteUser = async (id) => {
    if (!id) {
        showToast('Invalid user selection', 'error');
        return;
    }

    if (state.currentUser && state.currentUser.id == id) {
        showToast('Action Denied: You cannot delete your own account.', 'error');
        return;
    }

    if (confirm('Are you sure you want to delete this user?')) {
        try {
            try {
                const doc = await db.users.get(id.toString());
                await db.users.remove(doc);
            } catch (pouchErr) {
                if (pouchErr.status !== 404) throw pouchErr;
            }

            // Update UI State
            state.users = state.users.filter(u => u.id != id);
            await saveAppState();
            renderUsers();
            showToast('User deleted successfully');
        } catch (err) {
            console.error('Delete user error:', err);
            showToast(`Error: ${err.message || 'Operation failed'}`, 'error');
        }
    }
};

window.openForgotPasswordModal = () => {
    const content = `
        <form id="forgot-password-form">
            <div class="form-group">
                <label>Enter your registered email</label>
                <input type="email" id="forgot-email" required placeholder="e.g. admin@manager.io">
            </div>
            <div class="form-group">
                <label>New Password</label>
                <input type="password" id="forgot-new-password" required minlength="4" placeholder="Enter new password">
            </div>
            <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1rem;">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary" style="width: auto;">Reset Password</button>
            </div>
        </form>
    `;
    openModal('Reset Password', content);

    document.getElementById('forgot-password-form').onsubmit = async (e) => {
        e.preventDefault();
        const email = document.getElementById('forgot-email').value.trim();
        const newPassword = document.getElementById('forgot-new-password').value;
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        setBtnLoading(submitBtn, true, originalText);
        const user = state.users.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (user) {
            user.password = newPassword;
            try {
                const doc = await db.users.get(user._id || user.id.toString());
                await db.users.put({ ...doc, password: newPassword });
            } catch (pErr) {
                if (pErr.status === 404) {
                    await db.users.put({ _id: user.id.toString(), id: user.id, email: user.email, role: user.role, password: newPassword });
                }
            }
            await saveAppState();
            closeModal();
            showToast('Password reset successfully! You can now log in.');
        } else {
            showToast('No user found with that email address.', 'error');
        }
        setBtnLoading(submitBtn, false, originalText);
    };
};

window.openEditUserModal = (id) => {
    const user = state.users.find(u => u.id == id);
    if (!user) {
        showToast('User not found', 'error');
        return;
    }
    const content = `
        <form id="user-edit-form">
            <div class="form-group">
                <label>Email (Read-only)</label>
                <input type="email" value="${user.email}" readonly>
            </div>
            <div class="form-group">
                <label>Role</label>
                <select id="edit-user-role" required>
                    <option value="Staff" ${user.role === 'Staff' ? 'selected' : ''}>Staff</option>
                    <option value="Manager" ${user.role === 'Manager' ? 'selected' : ''}>Manager</option>
                    <option value="Admin" ${user.role === 'Admin' ? 'selected' : ''}>Admin</option>
                </select>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Employee ID</label>
                    <input type="text" id="edit-user-employee-id" value="${escapeHtml(user.employeeId || '')}">
                </div>
                <div class="form-group">
                    <label>Employee Name</label>
                    <input type="text" id="edit-user-employee-name" value="${escapeHtml(user.employeeName || '')}">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Phone No</label>
                    <input type="tel" id="edit-user-phone" value="${escapeHtml(user.phone || '')}">
                </div>
                <div class="form-group">
                    <label>Designation</label>
                    <input type="text" id="edit-user-designation" value="${escapeHtml(user.designation || '')}">
                </div>
            </div>
            <div class="form-group">
                <label>Department</label>
                <input type="text" id="edit-user-department" value="${escapeHtml(user.department || '')}">
            </div>
            <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1rem;">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary" style="width: auto;">Update User</button>
            </div>
        </form>
    `;
    openModal('Edit User Role', content);
    
    document.getElementById('user-edit-form').onsubmit = async (e) => {
        e.preventDefault();
        const role = document.getElementById('edit-user-role').value;
        const employeeId = document.getElementById('edit-user-employee-id').value;
        const employeeName = document.getElementById('edit-user-employee-name').value;
        const phone = document.getElementById('edit-user-phone').value;
        const designation = document.getElementById('edit-user-designation').value;
        const department = document.getElementById('edit-user-department').value;
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        setBtnLoading(submitBtn, true, originalText);
        
        try {
            try {
                const doc = await db.users.get(id.toString());
                await db.users.put({ ...doc, role, employeeId, employeeName, phone, designation, department });
            } catch (pErr) {
                if (pErr.status === 404) {
                    await db.users.put({ _id: id.toString(), id, email: user.email, role, employeeId, employeeName, phone, designation, department });
                } else throw pErr;
            }
            user.role = role;
            user.employeeId = employeeId;
            user.employeeName = employeeName;
            user.phone = phone;
            user.designation = designation;
            user.department = department;
            const idx = state.users.findIndex(u => u.id == id);
            if (idx !== -1) {
                state.users[idx] = { ...state.users[idx], role, employeeId, employeeName, phone, designation, department };
            }
            
            showToast('User role updated successfully');
            renderUsers();
            closeModal();
        } catch (err) {
            console.error('Update role error:', err);
            showToast(`Error: ${err.message}`, 'error');
        } finally {
            setBtnLoading(submitBtn, false, originalText);
        }
    };
};

window.openResetUserPasswordModal = (id) => {
    const user = state.users.find(u => u.id == id);
    if (!user) {
        showToast('User not found', 'error');
        return;
    }
    const content = `
        <form id="reset-password-form">
            <div class="form-group">
                <label>User</label>
                <input type="text" value="${user.email}" readonly>
            </div>
            <div class="form-group">
                <label>New Password</label>
                <input type="password" id="reset-user-password" required minlength="4" placeholder="Minimum 4 characters">
            </div>
            <div class="form-group">
                <label>Confirm New Password</label>
                <input type="password" id="reset-user-password-confirm" required minlength="4" placeholder="Re-enter new password">
            </div>
            <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1rem;">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary" style="width: auto;">Update Password</button>
            </div>
        </form>
    `;
    openModal('Set / Reset Password', content);

    document.getElementById('reset-password-form').onsubmit = async (e) => {
        e.preventDefault();
        const password = document.getElementById('reset-user-password').value;
        const confirmPassword = document.getElementById('reset-user-password-confirm').value;
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        if (password !== confirmPassword) {
            showToast('Passwords do not match', 'error');
            return;
        }
        if (password.length < 4) {
            showToast('Password must be at least 4 characters', 'error');
            return;
        }

        setBtnLoading(submitBtn, true, originalText);
        try {
            try {
                let doc = await db.users.get(id.toString());
                await db.users.put({ ...doc, password });
            } catch (pouchErr) {
                if (pouchErr.status === 404) {
                    await db.users.put({ _id: id.toString(), id, email: user.email, role: user.role, password });
                } else {
                    throw pouchErr;
                }
            }
            user.password = password;
            await saveAppState();
            showToast(`Password updated for ${user.email}`);
            closeModal();
        } catch (err) {
            console.error('Password update error:', err);
            showToast(`Error: ${err.message || 'Operation failed'}`, 'error');
        } finally {
            setBtnLoading(submitBtn, false, originalText);
        }
    };
};

// Profile Module Implementation
let profileStaging = {
    logoUrl: null,
    qrUrl: null,
    sigUrl: null,
    pendingFiles: {}
};

function renderProfileForm() {
    const comp = state.company;
    document.getElementById('prof-name').value = comp.name || '';
    document.getElementById('prof-legal-name').value = comp.legalName || '';
    document.getElementById('prof-gstin').value = comp.gstin || '';
    document.getElementById('prof-address').value = comp.address || '';
    document.getElementById('prof-phone').value = comp.phone || '';
    document.getElementById('prof-email').value = comp.email || '';
    document.getElementById('prof-website').value = comp.website || '';
    document.getElementById('prof-state').value = comp.state || '';
    document.getElementById('prof-bank-name').value = comp.bankName || '';
    document.getElementById('prof-branch-address').value = comp.branchAddress || '';
    document.getElementById('prof-account-no').value = comp.accountNo || '';
    document.getElementById('prof-ifsc').value = comp.ifscCode || '';
    document.getElementById('prof-holder').value = comp.accountHolder || '';
    document.getElementById('prof-terms').value = comp.terms || '';

    // Initialize staging with current saved company images
    profileStaging = {
        logoUrl: comp.logoUrl || null,
        qrUrl: comp.qrUrl || null,
        sigUrl: comp.sigUrl || null,
        pendingFiles: {}
    };

    // Reset file input values
    const logoFileInput = document.getElementById('prof-logo-file');
    const qrFileInput = document.getElementById('prof-qr-file');
    const sigFileInput = document.getElementById('prof-sig-file');
    if (logoFileInput) logoFileInput.value = '';
    if (qrFileInput) qrFileInput.value = '';
    if (sigFileInput) sigFileInput.value = '';

    updateImagePreviews();

    if (logoFileInput) logoFileInput.onchange = (e) => handleFileChange(e, 'logoUrl', 'prof-logo-preview', 'prof-logo-delete-btn');
    if (qrFileInput) qrFileInput.onchange = (e) => handleFileChange(e, 'qrUrl', 'prof-qr-preview', 'prof-qr-delete-btn');
    if (sigFileInput) sigFileInput.onchange = (e) => handleFileChange(e, 'sigUrl', 'prof-sig-preview', 'prof-sig-delete-btn');

    document.getElementById('profile-form').onsubmit = handleProfileSubmit;
}

function updateImagePreviews() {
    const logoPreview = document.getElementById('prof-logo-preview');
    const qrPreview = document.getElementById('prof-qr-preview');
    const sigPreview = document.getElementById('prof-sig-preview');

    const logoDeleteBtn = document.getElementById('prof-logo-delete-btn');
    const qrDeleteBtn = document.getElementById('prof-qr-delete-btn');
    const sigDeleteBtn = document.getElementById('prof-sig-delete-btn');

    if (logoPreview) {
        logoPreview.src = profileStaging.logoUrl || '';
        logoPreview.style.display = profileStaging.logoUrl ? 'block' : 'none';
    }
    if (logoDeleteBtn) {
        logoDeleteBtn.style.display = profileStaging.logoUrl ? 'inline-flex' : 'none';
    }

    if (qrPreview) {
        qrPreview.src = profileStaging.qrUrl || '';
        qrPreview.style.display = profileStaging.qrUrl ? 'block' : 'none';
    }
    if (qrDeleteBtn) {
        qrDeleteBtn.style.display = profileStaging.qrUrl ? 'inline-flex' : 'none';
    }

    if (sigPreview) {
        sigPreview.src = profileStaging.sigUrl || '';
        sigPreview.style.display = profileStaging.sigUrl ? 'block' : 'none';
    }
    if (sigDeleteBtn) {
        sigDeleteBtn.style.display = profileStaging.sigUrl ? 'inline-flex' : 'none';
    }
}

window.deleteCompanyImage = (stateKey, displayName) => {
    // Only update staging in memory — DO NOT persist to database until "Save Profile Details" is clicked!
    profileStaging[stateKey] = null;
    delete profileStaging.pendingFiles[stateKey];

    const fileInputMap = {
        logoUrl: 'prof-logo-file',
        qrUrl: 'prof-qr-file',
        sigUrl: 'prof-sig-file'
    };
    const inputId = fileInputMap[stateKey];
    if (inputId) {
        const inputEl = document.getElementById(inputId);
        if (inputEl) inputEl.value = '';
    }

    updateImagePreviews();
    showToast(`${displayName} marked for removal. Click 'Save Profile Details' to apply changes.`);
};

async function handleFileChange(event, stateKey, previewId, deleteBtnId) {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type (PNG/JPG only)
    const validTypes = ['image/png', 'image/jpeg', 'image/jpg'];
    if (!validTypes.includes(file.type)) {
        showToast('Invalid file format. Please upload PNG or JPG only.', 'error');
        event.target.value = '';
        return;
    }

    // Read and stage local preview — DO NOT save to database yet!
    const reader = new FileReader();
    reader.onload = (e) => {
        const dataUrl = e.target.result;
        profileStaging[stateKey] = dataUrl;
        profileStaging.pendingFiles[stateKey] = file;
        updateImagePreviews();
        showToast('Image selected. Click \'Save Profile Details\' to apply changes.');
    };
    reader.readAsDataURL(file);
}

async function handleProfileSubmit(e) {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) setBtnLoading(submitBtn, true, 'Saving...');

    try {
        state.company.name = document.getElementById('prof-name').value.trim();
        state.company.legalName = document.getElementById('prof-legal-name').value.trim();
        state.company.gstin = document.getElementById('prof-gstin').value.trim();
        state.company.address = document.getElementById('prof-address').value.trim();
        state.company.phone = document.getElementById('prof-phone').value.trim();
        state.company.email = document.getElementById('prof-email').value.trim();
        state.company.website = document.getElementById('prof-website').value.trim();
        state.company.state = document.getElementById('prof-state').value.trim();
        state.company.bankName = document.getElementById('prof-bank-name').value.trim();
        state.company.branchAddress = document.getElementById('prof-branch-address').value.trim();
        state.company.accountNo = document.getElementById('prof-account-no').value.trim();
        state.company.ifscCode = document.getElementById('prof-ifsc').value.trim();
        state.company.accountHolder = document.getElementById('prof-holder').value.trim();
        state.company.terms = document.getElementById('prof-terms').value.trim();

        // Apply staged images to state.company now
        state.company.logoUrl = profileStaging.logoUrl;
        state.company.qrUrl = profileStaging.qrUrl;
        state.company.sigUrl = profileStaging.sigUrl;

        // Save to PouchDB
        let doc;
        try {
            doc = await db.company.get('config');
            await db.company.put({ ...doc, ...state.company });
        } catch (pouchErr) {
            if (pouchErr.status === 404) {
                await db.company.put({ ...state.company, _id: 'config' });
            } else {
                throw pouchErr;
            }
        }

        await saveAppState(); // Updates UI
        updateBrandingDisplay();

        showToast('Company profile updated and saved successfully!');
    } catch (err) {
        console.error('Error saving profile:', err);
        showToast('Failed to save profile: ' + (err.message || 'Unknown error'), 'error');
    } finally {
        if (submitBtn) setBtnLoading(submitBtn, false, originalText);
    }
}

window.openResetPasswordModal = () => {
    const content = `
        <form id="reset-password-form">
            <div class="form-group">
                <label>New Password</label>
                <input type="password" id="reset-password" required minlength="4" placeholder="Min 4 characters">
            </div>
            <div class="form-group">
                <label>Confirm Password</label>
                <input type="password" id="reset-password-confirm" required minlength="4" placeholder="Confirm your new password">
            </div>
            <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1rem;">
                <button type="submit" class="btn-primary" style="width: auto;">Update Password</button>
            </div>
        </form>
    `;
    openModal('Set New Password', content);

    document.getElementById('reset-password-form').onsubmit = async (e) => {
        e.preventDefault();
        const password = document.getElementById('reset-password').value;
        const confirm = document.getElementById('reset-password-confirm').value;

        if (password !== confirm) {
            showToast('Passwords do not match', 'error');
            return;
        }

        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        setBtnLoading(submitBtn, true, originalText);

        if (state.currentUser) {
            try {
                const doc = await db.users.get(state.currentUser._id || state.currentUser.id.toString());
                await db.users.put({ ...doc, password });
            } catch (pErr) {
                if (pErr.status === 404) {
                    await db.users.put({ _id: state.currentUser.id.toString(), id: state.currentUser.id, email: state.currentUser.email, role: state.currentUser.role, password });
                }
            }
            state.currentUser.password = password;
            closeModal();
            showToast('Password updated successfully!');
        } else {
            showToast('No active user logged in', 'error');
        }
        setBtnLoading(submitBtn, false, originalText);
    };
};

// Reports Implementation
function showReport(title, thead, tbody, summary) {
    document.getElementById('report-results').classList.remove('hidden');
    document.getElementById('report-title-text').textContent = title;
    document.getElementById('report-date-text').textContent = `Generated on: ${new Date().toLocaleDateString()}`;
    document.getElementById('report-thead').innerHTML = thead;
    document.getElementById('report-tbody').innerHTML = tbody;
    document.getElementById('report-summary').innerHTML = summary;
    
    // Show/hide Excel export button for Sales and Purchase reports
    const excelBtn = document.getElementById('report-excel-btn');
    if (title.includes('Sales') || title.includes('Purchase')) {
        excelBtn.style.display = 'flex';
    } else {
        excelBtn.style.display = 'none';
    }
}

window.generateSalesReport = () => {
    const title = "Sales Report";
    const filteredData = getFilteredReportData('sales');
    const thead = `<tr><th>Date</th><th>Invoice #</th><th>Customer</th><th>Amount</th><th>Status</th></tr>`;
    const tbody = filteredData.map(s => `<tr><td>${s.date}</td><td>${s.id}</td><td>${s.customer}</td><td>₹ ${s.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td><td>${s.status}</td></tr>`).join('');
    const total = filteredData.reduce((sum, s) => sum + s.total, 0);
    const summary = `<div class="grand-total"><span>Total Sales:</span> <span>₹ ${total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span></div>`;
    showReport(title, thead, tbody, summary);
};

window.generatePurchaseReport = () => {
    const title = "Purchase Report";
    const filteredData = getFilteredReportData('pur');
    const thead = `<tr><th>Date</th><th>Order #</th><th>Supplier</th><th>Amount</th><th>Status</th></tr>`;
    const tbody = filteredData.map(p => `<tr><td>${p.date}</td><td>${p.id}</td><td>${p.supplier}</td><td>₹ ${p.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td><td>${p.status}</td></tr>`).join('');
    const total = filteredData.reduce((sum, p) => sum + p.total, 0);
    const summary = `<div class="grand-total"><span>Total Purchases:</span> <span>₹ ${total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span></div>`;
    showReport(title, thead, tbody, summary);
};

window.generateInventoryReport = () => {
    const title = "Inventory Status Report";
    const thead = `<tr><th>Product</th><th>SKU</th><th>Category</th><th>Stock</th><th>Min Stock</th><th>Status</th><th>Valuation</th></tr>`;
    const tbody = state.inventory.map(p => {
        const isLow = p.stock < p.minStock;
        const status = isLow ? `<span style="color: var(--danger-color); font-weight: bold;">LOW STOCK</span>` : `<span style="color: var(--success-color)">In Stock</span>`;
        return `
            <tr>
                <td>${p.name}</td>
                <td>${p.sku}</td>
                <td>${p.category}</td>
                <td style="font-weight: bold; color: ${isLow ? 'var(--danger-color)' : 'inherit'}">${p.stock}</td>
                <td>${p.minStock}</td>
                <td>${status}</td>
                <td>₹ ${(p.stock * p.price).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            </tr>
        `;
    }).join('');
    const totalVal = state.inventory.reduce((sum, p) => sum + (p.stock * p.price), 0);
    const summary = `<div class="grand-total"><span>Total Valuation:</span> <span>₹ ${totalVal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span></div>`;
    showReport(title, thead, tbody, summary);
};

window.generateProfitLossReport = () => {
    const title = "Profit & Loss Statement";
    const revenue = state.sales.reduce((sum, s) => sum + s.total, 0);
    const totalExpenses = state.expenses.reduce((sum, e) => sum + e.amount, 0);
    const netProfit = revenue - totalExpenses;
    
    const thead = `<tr><th>Type</th><th>Total Amount</th></tr>`;
    const tbody = `
        <tr><td>Total Revenue (Sales)</td><td style="color: var(--success-color)">₹ ${revenue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td></tr>
        <tr><td>Total Expenses</td><td style="color: var(--danger-color)">-₹ ${totalExpenses.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td></tr>
    `;
    const summary = `<div class="grand-total"><span>Net Profit:</span> <span style="color: ${netProfit >= 0 ? 'var(--success-color)' : 'var(--danger-color)'}">₹ ${netProfit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span></div>`;
    showReport(title, thead, tbody, summary);
};

window.generateExpenseReport = () => {
    const title = "Expense Breakdown Report";
    const thead = `<tr><th>Date</th><th>Category</th><th>Description</th><th>Amount</th></tr>`;
    const tbody = state.expenses.map(e => `<tr><td>${e.date}</td><td>${e.category}</td><td>${e.description}</td><td>₹ ${e.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td></tr>`).join('');
    const total = state.expenses.reduce((sum, e) => sum + e.amount, 0);
    const summary = `<div class="grand-total"><span>Total Expenses:</span> <span>₹ ${total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span></div>`;
    showReport(title, thead, tbody, summary);
};

window.printReport = () => {
    window.print();
};

// --- Advanced Dashboard Implementation ---

window.handleDashboardFilterChange = () => {
    const periodSelect = document.getElementById('dash-period');
    if (!periodSelect) return;
    const period = periodSelect.value;
    if (!state.dashFilters) state.dashFilters = { period: 'All', startDate: '', endDate: '' };
    state.dashFilters.period = period;

    const customDates = document.getElementById('dash-custom-dates');
    if (customDates) {
        if (period === 'Custom') customDates.classList.remove('hidden');
        else customDates.classList.add('hidden');
    }

    // Custom range needs two valid dates before the stats can be recalculated
    if (period === 'Custom') {
        const startVal = document.getElementById('dash-start-date')?.value || '';
        const endVal = document.getElementById('dash-end-date')?.value || '';
        if (!startVal || !endVal) return;
    }
    applyDashboardFilters();
};

// Formats a Date object as a local YYYY-MM-DD string.
// (toISOString() is UTC based and can shift the date by one day for IST users.)
function toLocalISODate(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

// Resolves a dashboard period into an inclusive { start, end } ISO date range.
function getDashboardDateRange(period, customStart = '', customEnd = '') {
    const today = new Date();
    const todayStr = toLocalISODate(today);
    let start = '';
    let end = todayStr;

    switch (period) {
        case 'Today':
            start = todayStr;
            break;
        case 'Last7Days': {
            const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6);
            start = toLocalISODate(d);
            break;
        }
        case 'ThisMonth':
            start = todayStr.slice(0, 7) + '-01';
            break;
        case 'LastMonth': {
            const firstDay = new Date(today.getFullYear(), today.getMonth() - 1, 1);
            const lastDay = new Date(today.getFullYear(), today.getMonth(), 0);
            start = toLocalISODate(firstDay);
            end = toLocalISODate(lastDay);
            break;
        }
        case 'ThisYear':
            start = todayStr.slice(0, 4) + '-01-01';
            break;
        case 'Custom':
            start = customStart || '';
            end = customEnd || '';
            break;
        default: // 'All' → no date restriction at all
            start = '';
            end = '';
    }

    return { start, end };
}

// Alias for payments module
function getDateRangeForPeriod(period, customStart = '', customEnd = '') {
    return getDashboardDateRange(period, customStart, customEnd);
}

// Universal Amount Parser & Date Normalizer
function parseAmount(val) {
    if (val === undefined || val === null || val === '') return 0;
    if (typeof val === 'number') return isNaN(val) ? 0 : val;
    const clean = String(val).replace(/[^0-9.-]+/g, '');
    const num = parseFloat(clean);
    return isNaN(num) ? 0 : num;
}

// Normalizes almost any stored date value into an ISO YYYY-MM-DD string.
// Handles ISO timestamps, YYYY/MM/DD, DD/MM/YYYY, DD-MM-YYYY and Date objects
// so records imported from Excel still match the dashboard date filters.
function normalizeDate(dStr) {
    if (!dStr) return '';
    if (dStr instanceof Date) return isNaN(dStr.getTime()) ? '' : toLocalISODate(dStr);

    const value = String(dStr).trim();
    if (!value) return '';

    // ISO timestamp → take the date part: "2026-11-06T10:20:30.000Z"
    if (value.includes('T')) {
        const isoPart = value.split('T')[0];
        if (/^\d{4}-\d{2}-\d{2}$/.test(isoPart)) return isoPart;
    }

    // Already ISO: "2026-11-06"
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;

    // Year first with slashes/dots: "2026/11/06" or "2026.11.06"
    const ymd = value.match(/^(\d{4})[/.](\d{1,2})[/.](\d{1,2})/);
    if (ymd) {
        return `${ymd[1]}-${ymd[2].padStart(2, '0')}-${ymd[3].padStart(2, '0')}`;
    }

    // Day first: "06/11/2026", "6-11-2026" or "06.11.2026"
    const dmy = value.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
    if (dmy) {
        return `${dmy[3]}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}`;
    }

    // Fallback: let the browser parse it ("06 Nov 2026", "Nov 6, 2026", ...)
    const parsed = new Date(value);
    if (!isNaN(parsed.getTime())) return toLocalISODate(parsed);

    return value;
}

// Currency formatter used by the dashboard KPI cards and top lists.
function formatCurrency(amount) {
    const value = parseAmount(amount);
    return `₹ ${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// Writes text into an element if it exists on the current page.
function setTextById(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
    return !!el;
}

// Human readable label for the currently selected dashboard period.
function getDashboardPeriodLabel() {
    const period = (state.dashFilters && state.dashFilters.period) || 'All';
    const labels = {
        All: 'all time',
        Today: 'today',
        Last7Days: 'the last 7 days',
        ThisMonth: 'this month',
        LastMonth: 'last month',
        ThisYear: 'this year',
        Custom: 'the selected date range'
    };
    return labels[period] || 'the selected period';
}

window.applyDashboardFilters = () => {
    if (!state.dashFilters) state.dashFilters = { period: 'All', startDate: '', endDate: '' };
    const period = state.dashFilters.period || 'All';

    const startInput = document.getElementById('dash-start-date');
    const endInput = document.getElementById('dash-end-date');
    const range = getDashboardDateRange(
        period,
        startInput ? startInput.value : '',
        endInput ? endInput.value : ''
    );

    state.dashFilters.startDate = range.start;
    state.dashFilters.endDate = range.end;

    // Keep the filter bar in sync with the active period
    const periodSelect = document.getElementById('dash-period');
    if (periodSelect && periodSelect.value !== period) periodSelect.value = period;
    const customDates = document.getElementById('dash-custom-dates');
    if (customDates) {
        if (period === 'Custom') customDates.classList.remove('hidden');
        else customDates.classList.add('hidden');
    }

    updateDashboardStats();
    renderDashboardCharts();
    renderRenewalsDashboard();
    checkRenewalNotifications();
};

function getFilteredDataForDashboard(dataArray, dateKey = 'date') {
    if (!Array.isArray(dataArray)) return [];
    const filters = state.dashFilters || {};
    const startDate = filters.startDate || '';
    const endDate = filters.endDate || '';

    // 'All Time' (or an incomplete custom range) → use every record
    if (filters.period === 'All' || (!startDate && !endDate)) return dataArray.slice();

    return dataArray.filter(item => {
        if (!item) return false;
        const rawDate = item[dateKey] || item.createdAt || item.created_at || item.updatedAt || '';
        const d = normalizeDate(rawDate);
        if (!d) return true; // records without a date always count
        if (startDate && d < startDate) return false;
        if (endDate && d > endDate) return false;
        return true;
    });
}

function updateDashboardStats() {
    // Defensive: the dashboard must never blow up because a collection is missing
    const sales = Array.isArray(state.sales) ? state.sales : [];
    const purchases = Array.isArray(state.purchases) ? state.purchases : [];
    const expenses = Array.isArray(state.expenses) ? state.expenses : [];
    const inventory = Array.isArray(state.inventory) ? state.inventory : [];
    const customers = Array.isArray(state.customers) ? state.customers : [];
    const suppliers = Array.isArray(state.suppliers) ? state.suppliers : [];

    const filteredSales = getFilteredDataForDashboard(sales);
    const filteredPurchases = getFilteredDataForDashboard(purchases);
    const filteredExpenses = getFilteredDataForDashboard(expenses);

    try {
        // 1. Financial KPIs (Real-Time from Sales, Purchases, and Expenses)
        const totalRevenue = filteredSales.reduce((sum, s) => sum + parseAmount(s.total), 0);
        const purchaseExpenses = filteredPurchases.reduce((sum, p) => sum + parseAmount(p.total), 0);
        const generalExpenses = filteredExpenses.reduce((sum, e) => sum + parseAmount(e.amount), 0);
        const totalExpenses = purchaseExpenses + generalExpenses;
        const netProfit = totalRevenue - totalExpenses;
        const margin = totalRevenue > 0 ? ((netProfit / totalRevenue) * 100).toFixed(1) : '0.0';

        setTextById('dash-revenue', formatCurrency(totalRevenue));
        setTextById('dash-expenses', formatCurrency(totalExpenses));
        setTextById('dash-profit', formatCurrency(netProfit));
        setTextById('dash-margin', `${margin}%`);

        // Visual coloring for Profit/Loss
        const profEl = document.getElementById('dash-profit');
        const profitCard = document.querySelector('.kpi-card.profit');
        if (profitCard && profEl) {
            if (netProfit < 0) {
                profitCard.style.borderTopColor = 'var(--danger)';
                profEl.classList.add('text-danger');
            } else {
                profitCard.style.borderTopColor = 'var(--success)';
                profEl.classList.remove('text-danger');
            }
        }
    } catch (err) {
        console.error('Error calculating dashboard financial KPIs:', err);
    }

    try {
        // 2. Operational Stats
        const totalProducts = inventory.length;
        const totalCustomers = customers.length;
        const totalSuppliers = suppliers.length;
        const lowStockCount = inventory.filter(p => {
            if (!p) return false;
            const stock = parseAmount(p.stock);
            const hasMin = p.minStock !== undefined && p.minStock !== null && p.minStock !== '';
            const minStock = hasMin ? parseAmount(p.minStock) : 0;
            return minStock > 0 && stock < minStock;
        }).length;

        const pendingRev = filteredSales.reduce((sum, s) => {
            if (s.pendingAmount !== undefined && s.pendingAmount !== null && s.pendingAmount !== '') {
                return sum + parseAmount(s.pendingAmount);
            }
            return sum + (s.status !== 'Paid' ? parseAmount(s.total) : 0);
        }, 0);
        const pendingPay = filteredPurchases.reduce((sum, p) => {
            if (p.pendingAmount !== undefined && p.pendingAmount !== null && p.pendingAmount !== '') {
                return sum + parseAmount(p.pendingAmount);
            }
            return sum + (p.status !== 'Paid' ? parseAmount(p.total) : 0);
        }, 0);
        const invValue = inventory.reduce((sum, p) => sum + (parseAmount(p.stock) * parseAmount(p.price)), 0);

        setTextById('dash-total-products', totalProducts);
        setTextById('dash-total-customers', totalCustomers);
        setTextById('dash-total-suppliers', totalSuppliers);
        setTextById('dash-low-stock', lowStockCount);
        setTextById('dash-pending-rev', formatCurrency(pendingRev));
        setTextById('dash-pending-pay', formatCurrency(pendingPay));
        setTextById('dash-inv-value', formatCurrency(invValue));
    } catch (err) {
        console.error('Error calculating dashboard operational stats:', err);
    }

    try {
        // 3. Top Lists (products + customers)
        renderTopLists(filteredSales);
    } catch (err) {
        console.error('Error rendering dashboard top lists:', err);
    }
}

// Renders an explanatory empty state for a dashboard list card.
function renderDashboardListEmpty(containerId, fallbackText, totalRecords) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const periodLabel = getDashboardPeriodLabel();
    let message = fallbackText.replace('{period}', periodLabel);
    if (totalRecords > 0 && periodLabel !== 'all time') {
        message += ` ${totalRecords} record${totalRecords === 1 ? '' : 's'} exist outside this period — choose "All Time".`;
    }
    container.innerHTML = `<p class="text-muted">${message}</p>`;
}

function renderDashboardList(containerId, rows) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = rows.map(([name, value]) => `
        <div class="dash-list-item">
            <span class="item-name">${name}</span>
            <span class="item-value">${formatCurrency(value)}</span>
        </div>
    `).join('');
}

function renderTopLists(filteredSales) {
    const sales = Array.isArray(filteredSales) ? filteredSales : [];
    const totalSalesRecords = Array.isArray(state.sales) ? state.sales.length : 0;

    // ── Top Products (by revenue) ──────────────────────────────────────────
    const productMap = {};
    sales.forEach(sale => {
        if (!sale || !Array.isArray(sale.items)) return;
        sale.items.forEach(item => {
            if (!item) return;
            const name = item.name || item.product || item.code || 'Unknown Product';
            // Some records only store qty/price — fall back to qty × price
            const revenue = parseAmount(item.total) || (parseAmount(item.qty) * parseAmount(item.price));
            productMap[name] = (productMap[name] || 0) + revenue;
        });
    });

    const topProducts = Object.entries(productMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    if (topProducts.length === 0) {
        renderDashboardListEmpty('dash-top-products', 'No sales data for {period}.', totalSalesRecords);
    } else {
        renderDashboardList('dash-top-products', topProducts);
    }

    // ── Top Customers ──────────────────────────────────────────────────────
    const customerMap = {};
    sales.forEach(sale => {
        if (!sale) return;
        const name = sale.customer || (sale.customerObj && sale.customerObj.name) || 'Guest';
        customerMap[name] = (customerMap[name] || 0) + parseAmount(sale.total);
    });

    const topCustomers = Object.entries(customerMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    if (topCustomers.length === 0) {
        renderDashboardListEmpty('dash-top-customers', 'No customer data for {period}.', totalSalesRecords);
    } else {
        renderDashboardList('dash-top-customers', topCustomers);
    }
}

function renderDashboardCharts() {
    try {
        const salesCanvas = document.getElementById('salesChart');
        const expenseCanvas = document.getElementById('expenseChart');
        if (!salesCanvas || !expenseCanvas) return;
        if (typeof Chart === 'undefined') {
            console.warn('Chart.js is not loaded — dashboard charts skipped.');
            return;
        }

        const salesRecords = Array.isArray(state.sales) ? state.sales : [];
        const expenseRecords = Array.isArray(state.expenses) ? state.expenses : [];
        const purchaseRecords = Array.isArray(state.purchases) ? state.purchases : [];

        // 1. Sales Trend Data
        const { startDate, endDate, period } = state.dashFilters || {};
        let labels = [];
        let dataset = [];

        if (period === 'Today') {
            labels = ['Today'];
            const todayTotal = salesRecords
                .filter(s => normalizeDate(s.date) === startDate)
                .reduce((sum, s) => sum + parseAmount(s.total), 0);
            dataset = [todayTotal];
        } else if (period === 'Last7Days' || (period === 'Custom' && startDate && endDate && (new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24) <= 14)) {
            const dStart = new Date(startDate + 'T00:00:00');
            const dEnd = new Date(endDate + 'T00:00:00');
            if (!isNaN(dStart.getTime()) && !isNaN(dEnd.getTime()) && dStart <= dEnd) {
                for (let d = new Date(dStart); d <= dEnd; d.setDate(d.getDate() + 1)) {
                    const dateStr = toLocalISODate(d);
                    labels.push(d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }));
                    const dailyTotal = salesRecords
                        .filter(s => normalizeDate(s.date) === dateStr)
                        .reduce((sum, s) => sum + parseAmount(s.total), 0);
                    dataset.push(dailyTotal);
                }
            }
            if (labels.length === 0) {
                labels = ['No Data'];
                dataset = [0];
            }
        } else {
            const monthMap = {};
            const salesInScope = getFilteredDataForDashboard(salesRecords);
            salesInScope.forEach(s => {
                const normD = normalizeDate(s && s.date);
                const m = normD ? normD.slice(0, 7) : 'Recent';
                monthMap[m] = (monthMap[m] || 0) + parseAmount(s.total);
            });
            const sortedKeys = Object.keys(monthMap).sort();
            labels = sortedKeys.map(m => {
                if (m.includes('-')) {
                    const [y, mm] = m.split('-');
                    return new Date(parseInt(y), parseInt(mm) - 1).toLocaleString('default', { month: 'short' });
                }
                return m;
            });
            dataset = sortedKeys.map(m => monthMap[m]);
            if (labels.length === 0) {
                labels = ['No Data'];
                dataset = [0];
            }
        }

        if (window.Chart && !window.Chart.defaults._appDarkTheme) {
            window.Chart.defaults.font.family = "'Inter', system-ui, sans-serif";
            window.Chart.defaults.color = '#A1ACBA';
            window.Chart.defaults._appDarkTheme = true;
        }

        const isLightTheme = document.documentElement.getAttribute('data-theme') === 'light';
        const chartAccent = isLightTheme ? '#526FE5' : '#647FEA';
        const chartGrid = isLightTheme ? '#E2E8F0' : '#263241';
        const chartTick = isLightTheme ? '#8491A3' : '#748195';
        const chartFill = isLightTheme ? 'rgba(82, 111, 229, 0.12)' : 'rgba(100, 127, 234, 0.14)';
        const chartPointBorder = isLightTheme ? '#FFFFFF' : '#0B0F14';
        const chartLegend = isLightTheme ? '#526174' : '#A1ACBA';
        const chartSliceBorder = isLightTheme ? '#FFFFFF' : '#151D27';
        const chartPalette = isLightTheme
            ? ['#526FE5', '#16A34A', '#D97706', '#DC2626', '#0284C7', '#8491A3', '#526174', '#647FEA']
            : ['#647FEA', '#22C55E', '#F59E0B', '#EF4444', '#38BDF8', '#748195', '#A1ACBA', '#5468D8'];

        const salesCtx = salesCanvas.getContext('2d');
        if (window.mySalesChart) window.mySalesChart.destroy();
        window.mySalesChart = new Chart(salesCtx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{ 
                    label: 'Sales Revenue (₹)', 
                    data: dataset, 
                    borderColor: chartAccent, 
                    tension: 0.3, 
                    fill: true, 
                    backgroundColor: chartFill,
                    pointBackgroundColor: chartAccent,
                    pointBorderColor: chartPointBorder,
                    pointHoverRadius: 6
                }]
            },
            options: { 
                responsive: true, 
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: true, grid: { color: chartGrid }, ticks: { color: chartTick } },
                    x: { grid: { display: false }, ticks: { color: chartTick } }
                }
            }
        });

        // 2. Expense Breakdown (Purchases + General Expenses)
        const filteredExpenses = getFilteredDataForDashboard(expenseRecords);
        const filteredPurchases = getFilteredDataForDashboard(purchaseRecords);
        const expenseMap = {};
        
        const purchaseTotal = filteredPurchases.reduce((sum, p) => sum + parseAmount(p.total), 0);
        if (purchaseTotal > 0) {
            expenseMap['Purchases / Stock'] = purchaseTotal;
        }

        filteredExpenses.forEach(e => {
            const cat = e.category || 'General Expense';
            expenseMap[cat] = (expenseMap[cat] || 0) + parseAmount(e.amount);
        });

        if (Object.keys(expenseMap).length === 0) {
            expenseMap['No Expenses'] = 0;
        }

        const expenseCtx = expenseCanvas.getContext('2d');
        if (window.myExpenseChart) window.myExpenseChart.destroy();
        window.myExpenseChart = new Chart(expenseCtx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(expenseMap),
                datasets: [{ 
                    data: Object.values(expenseMap), 
                    backgroundColor: chartPalette,
                    borderColor: chartSliceBorder,
                    borderWidth: 2
                }]
            },
            options: { 
                responsive: true, 
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { boxWidth: 12, padding: 15, font: { size: 11 }, color: chartLegend } }
                },
                cutout: '70%'
            }
        });
    } catch (err) {
        console.error('Error rendering dashboard charts:', err);
    }
}

// ─── Single Invoice Word (.docx) & Excel (.xlsx) Export ────────────────────────
function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function getInvoiceExportData(id, type = 'Sales') {
    const isPurchase = type === 'Purchases';
    const record = isPurchase ? state.purchases.find(p => p.id === id) : state.sales.find(s => s.id === id);
    if (!record) return null;

    let party = isPurchase ? record.supplierObj : record.customerObj;
    if (isPurchase) {
        const fresh = state.suppliers.find(s => s.name === record.supplier || (party && s.id == party.id));
        if (fresh) party = fresh;
        if (!party) party = { name: record.supplier || 'N/A', address: 'N/A', gstin: 'N/A', state: 'N/A' };
    } else {
        const fresh = state.customers.find(c => c.name === record.customer || (party && c.id == party.id));
        if (fresh) party = fresh;
        if (!party) party = { name: record.customer || 'N/A', address: 'N/A', gstin: 'N/A', state: 'N/A' };
    }

    const comp = state.company || {};
    const items = record.items || [];
    const subtotal = parseAmount(record.subtotal);
    const tax = parseAmount(record.tax);
    const total = parseAmount(record.total);
    const billType = record.billType || 'GST Bill';
    const gstType = record.gstType || 'Local';
    const no = record.id;
    const date = record.date;
    const paymentMode = record.paymentMode || '';
    const shipTo = record.shipTo || '';
    const terms = (record.terms !== undefined && record.terms !== null) ? String(record.terms).trim() : '';
    const supplyState = party.state || (isPurchase ? comp.state : (party.address && party.address.split(',').pop().trim()) || comp.state || 'N/A');

    return {
        id,
        no,
        date,
        type,
        isPurchase,
        party,
        comp,
        items,
        subtotal,
        tax,
        total,
        billType,
        gstType,
        paymentMode,
        shipTo,
        terms,
        supplyState,
        amountWords: typeof amountToWords === 'function' ? amountToWords(total) : `₹ ${total.toFixed(2)}`
    };
}

window.exportInvoiceToWord = async (id, type = 'Sales') => {
    try {
        const inv = getInvoiceExportData(id, type);
        if (!inv) {
            showToast('Invoice record not found', 'error');
            return;
        }

        const isPurchase = inv.isPurchase;
        const comp = inv.comp;
        const party = inv.party;
        const items = inv.items;
        try { await loadTemplateSettings(); } catch (_) {}
        const _resolved = resolveDocTemplate(isPurchase ? 'purchase_invoice' : 'sales_invoice');
        const _design = _resolved.design;
        const _c = _design.colors, _f = _design.fonts, _b = _design.borders, _hd = (_design.table && _design.table.headings) || {};
        const _font = DOC_FONT_STACKS[_f.family] || DOC_FONT_STACKS.Inter;
        const _borderCol = _c.border;
        const title = isPurchase ? 'PURCHASE BILL' : (inv.billType === 'Non-GST Bill' ? 'INVOICE' : 'TAX INVOICE');
        const partyGstin = String(party.gstin || party.gstNumber || '').trim();
        const showPartyGstin = inv.billType !== 'Non-GST Bill' && !!partyGstin && partyGstin.toUpperCase() !== 'N/A';

        const htmlDoc = `<!DOCTYPE html>
<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head>
<meta charset='utf-8'>
<title>${title} - ${inv.no}</title>
<!--[if gte mso 9]>
<xml>
<w:WordDocument>
<w:View>Print</w:View>
<w:Zoom>100</w:Zoom>
<w:DoNotOptimizeForBrowser/>
</w:WordDocument>
</xml>
<![endif]-->
<style>
@page { size: 210mm 297mm; margin: 15mm; }
body { font-family: ${_font}; color: ${_c.text}; font-size: ${_f.bodySize}pt; line-height: 1.4; margin: 0; padding: 0; }
.title { text-align: center; font-size: ${_f.titleSize}pt; font-weight: ${_f.titleWeight}; margin-bottom: 12px; text-transform: uppercase; color: ${_c.title}; border-bottom: 2px solid ${_c.accent}; padding-bottom: 4px; }
table { width: 100%; border-collapse: collapse; border: 1px solid ${_borderCol}; margin-bottom: 0px; }
th, td { border: 1px solid ${_borderCol}; padding: 6px 8px; font-size: ${_f.tableSize}pt; }
th { background-color: ${_c.tableHeaderBg}; font-weight: ${_f.headerWeight}; text-align: center; color: ${_c.tableHeaderText}; }
.header-box { background-color: ${_c.headerBg}; }
.bold { font-weight: bold; }
.right { text-align: right; }
.center { text-align: center; }
.section-head { background-color: ${_c.sectionBg}; font-weight: bold; padding: 4px 8px; text-transform: uppercase; font-size: 8.5pt; color: ${_c.text}; margin-bottom: 4px; }
.total-row { background-color: ${_c.totalBg}; color: ${_c.totalText}; }
</style>
</head>
<body>
<div class="title">${title}</div>

<table>
  <tr class="header-box">
    <td style="width: 50%; vertical-align: top; border-bottom: none;">
      <div style="font-size: ${_f.companySize}pt; font-weight: ${_f.companyWeight}; color: ${_c.title};">${comp.name || 'Company Name'}</div>
    </td>
    <td style="width: 50%; vertical-align: top; text-align: right; border-bottom: none;">
      <div style="font-weight: bold; font-size: 11pt; color: #1e293b;">${comp.legalName || comp.name || ''}</div>
      <div>${comp.address || ''}</div>
      <div>Phone: ${comp.phone || ''} | Email: ${comp.email || ''}</div>
      ${comp.website ? `<div>Website: ${comp.website}</div>` : ''}
      <div>GSTIN: ${comp.gstin || 'N/A'}, State: ${comp.state || 'N/A'}</div>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td style="width: ${inv.shipTo ? '35%' : '50%'}; vertical-align: top;">
      <div class="section-head">Bill To</div>
      <div class="bold" style="font-size: 10.5pt; margin: 3px 0;">${party.name || 'N/A'}</div>
      <div>${(party.address || 'N/A').replace(/\r?\n/g, '<br>')}</div>
      ${showPartyGstin ? `<div>GSTIN: ${partyGstin}</div>` : ''}
      <div>State: ${party.state || 'N/A'}</div>
    </td>
    ${inv.shipTo ? `
    <td style="width: 35%; vertical-align: top;">
      <div class="section-head">Ship To</div>
      <div style="margin: 3px 0;">${inv.shipTo.replace(/\r?\n/g, '<br>')}</div>
    </td>` : ''}
    <td style="width: ${inv.shipTo ? '30%' : '50%'}; vertical-align: top;">
      <div class="section-head">Invoice Details</div>
      <div style="margin-top: 3px;"><strong>Invoice No:</strong> ${inv.no}</div>
      <div><strong>Date:</strong> ${inv.date}</div>
      <div><strong>Place of Supply:</strong> ${inv.supplyState}</div>
      ${inv.paymentMode ? `<div><strong>Payment Mode:</strong> ${inv.paymentMode}</div>` : ''}
    </td>
  </tr>
</table>

<table>
  <thead>
    <tr>
      <th style="width: 5%;">${_hd.serial || '#'}</th>
      <th style="width: 38%; text-align: left;">${_hd.description || 'Description of Goods'}</th>
      <th style="width: 12%;">${_hd.hsn || 'HSN/SAC'}</th>
      <th style="width: 8%;">${_hd.qty || 'Qty'}</th>
      <th style="width: 12%;">${_hd.rate || 'Rate'} (₹)</th>
      ${inv.billType === 'Non-GST Bill' ? '' : (inv.gstType === 'Local' ? `<th style="width: 8%;">${_hd.cgst || 'CGST'} %</th><th style="width: 8%;">${_hd.sgst || 'SGST'} %</th>` : `<th style="width: 10%;">${_hd.igst || 'IGST'} %</th>`)}
      <th style="width: 15%;">${_hd.amount || 'Amount'} (₹)</th>
    </tr>
  </thead>
  <tbody>
    ${items.map((it, idx) => `
      <tr>
        <td class="center">${idx + 1}</td>
        <td>${it.name || ''}</td>
        <td class="center">${it.hsn || ''}</td>
        <td class="center">${it.qty || 1}</td>
        <td class="right">₹ ${parseFloat(it.price || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
        ${inv.billType === 'Non-GST Bill' ? '' : (inv.gstType === 'Local' ? `<td class="center">${(parseFloat(it.tax || 0)/2).toFixed(1)}%</td><td class="center">${(parseFloat(it.tax || 0)/2).toFixed(1)}%</td>` : `<td class="center">${parseFloat(it.tax || 0).toFixed(1)}%</td>`)}
        <td class="right">₹ ${parseFloat(it.total || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
      </tr>
    `).join('')}
  </tbody>
</table>

<table>
  <tr>
    <td style="width: 60%; vertical-align: top;">
      <div class="section-head">Invoice Amount in Words</div>
      <div class="bold" style="padding: 4px 0;">${inv.amountWords || ''}</div>
      ${inv.terms ? `<div class="section-head" style="margin-top: 8px;">Terms and Conditions</div><div style="white-space: pre-wrap;">${inv.terms}</div>` : ''}
    </td>
    <td style="width: 40%; vertical-align: top;">
      <div class="section-head">Amounts</div>
      <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
        <span>Sub Total:</span> <strong>₹ ${inv.subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong>
      </div>
      ${inv.billType !== 'Non-GST Bill' ? (inv.gstType === 'Local' ? `
        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
          <span>CGST:</span> <strong>₹ ${(inv.tax/2).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
          <span>SGST:</span> <strong>₹ ${(inv.tax/2).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong>
        </div>
      ` : `
        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
          <span>IGST:</span> <strong>₹ ${inv.tax.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong>
        </div>
      `) : ''}
      <div style="display: flex; justify-content: space-between; font-size: 11pt; border-top: 2px solid ${_borderCol}; padding-top: 4px; margin-top: 4px; background-color: ${_c.totalBg}; color: ${_c.totalText};">
        <span><strong>Total:</strong></span> <strong>₹ ${inv.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong>
      </div>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td style="width: 60%; vertical-align: top;">
      <div class="section-head">Bank Details</div>
      <div><strong>Bank Name:</strong> ${comp.bankName || 'N/A'}</div>
      ${comp.branchAddress ? `<div><strong>Branch:</strong> ${comp.branchAddress}</div>` : ''}
      <div><strong>Account No:</strong> ${comp.accountNo || 'N/A'}</div>
      <div><strong>IFSC Code:</strong> ${comp.ifscCode || 'N/A'}</div>
      <div><strong>Account Holder:</strong> ${comp.accountHolder || comp.legalName || 'N/A'}</div>
    </td>
    <td style="width: 40%; vertical-align: bottom; text-align: center;">
      <div class="bold">For : ${comp.legalName || comp.name || ''}</div>
      <div style="height: 45px;"></div>
      <div style="border-top: 1px solid #94a3b8; padding-top: 4px; font-size: 8.5pt; font-weight: bold;">Authorized Signatory</div>
    </td>
  </tr>
</table>

</body>
</html>`;

        const filename = `${isPurchase ? 'Purchase_Bill' : 'Invoice'}_${inv.no}.docx`;

        if (window.JSZip) {
            const zip = new window.JSZip();
            zip.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="html" ContentType="text/html"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`);

            zip.file('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`);

            zip.file('word/_rels/document.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="htmlChunk" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/aFChunk" Target="htmlDoc.html"/>
</Relationships>`);

            zip.file('word/document.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
            xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <w:body>
    <w:altChunk r:id="htmlChunk"/>
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720"/>
    </w:sectPr>
  </w:body>
</w:document>`);

            zip.file('word/htmlDoc.html', htmlDoc);

            const content = await zip.generateAsync({
                type: 'blob',
                mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
            });
            downloadBlob(content, filename);
        } else {
            const blob = new Blob(['\ufeff', htmlDoc], { type: 'application/msword;charset=utf-8' });
            downloadBlob(blob, filename);
        }

        showToast(`Invoice ${inv.no} exported to Word (.docx)`);
    } catch (err) {
        console.error('Error exporting invoice to Word:', err);
        showToast('Failed to export invoice to Word', 'error');
    }
};

window.exportInvoiceToExcel = (id, type = 'Sales') => {
    try {
        if (!window.XLSX) {
            showToast('Excel export library not available', 'error');
            return;
        }

        const inv = getInvoiceExportData(id, type);
        if (!inv) {
            showToast('Invoice record not found', 'error');
            return;
        }

        const isPurchase = inv.isPurchase;
        const comp = inv.comp;
        const party = inv.party;
        const items = inv.items;
        const isLocal = inv.gstType === 'Local';
        const isGST = inv.billType !== 'Non-GST Bill';
        const title = isPurchase ? 'PURCHASE BILL' : (isGST ? 'TAX INVOICE' : 'INVOICE');
        const partyGstin = String(party.gstin || party.gstNumber || '').trim();
        const showPartyGstin = !!partyGstin && partyGstin.toUpperCase() !== 'N/A';
        const _xhd = (resolveDocTemplate(isPurchase ? 'purchase_invoice' : 'sales_invoice').design.table || {}).headings || {};

        const aoa = [];
        aoa.push([title]);
        aoa.push([comp.legalName || comp.name || 'Company Name']);
        aoa.push([comp.address || '']);
        aoa.push([`Phone: ${comp.phone || ''} | Email: ${comp.email || ''}${comp.website ? ' | Website: ' + comp.website : ''}`]);
        aoa.push([`GSTIN: ${comp.gstin || 'N/A'} | State: ${comp.state || 'N/A'}`]);
        aoa.push([]);

        // Billing & Invoice Details
        aoa.push(['BILL TO:', '', '', '', 'INVOICE DETAILS:']);
        aoa.push(['Name:', party.name || 'N/A', '', '', 'Invoice No:', inv.no]);
        aoa.push(['Address:', (party.address || 'N/A').replace(/\r?\n/g, ', '), '', '', 'Date:', inv.date]);
        if (showPartyGstin) {
            aoa.push(['GSTIN:', partyGstin, '', '', 'Place of Supply:', inv.supplyState]);
        } else {
            aoa.push(['', '', '', '', 'Place of Supply:', inv.supplyState]);
        }
        aoa.push(['State:', party.state || 'N/A', '', '', 'Payment Mode:', inv.paymentMode || 'N/A']);
        if (inv.shipTo) {
            aoa.push(['SHIP TO:', inv.shipTo.replace(/\r?\n/g, ', ')]);
        }
        aoa.push([]);

        // Items Table Header
        if (!isGST) {
            aoa.push([_xhd.serial || '#', _xhd.description || 'Description of Goods', _xhd.hsn || 'HSN/SAC', _xhd.qty || 'Qty', (_xhd.rate || 'Rate') + ' (₹)', (_xhd.amount || 'Amount') + ' (₹)']);
            items.forEach((it, idx) => {
                aoa.push([
                    idx + 1,
                    it.name || '',
                    it.hsn || '',
                    parseFloat(it.qty) || 1,
                    parseFloat(it.price) || 0,
                    parseFloat(it.total) || 0
                ]);
            });
        } else if (isLocal) {
            aoa.push([_xhd.serial || '#', _xhd.description || 'Description of Goods', _xhd.hsn || 'HSN/SAC', _xhd.qty || 'Qty', (_xhd.rate || 'Rate') + ' (₹)', (_xhd.cgst || 'CGST') + ' %', (_xhd.sgst || 'SGST') + ' %', (_xhd.amount || 'Amount') + ' (₹)']);
            items.forEach((it, idx) => {
                const halfRate = (parseFloat(it.tax || 0) / 2);
                aoa.push([
                    idx + 1,
                    it.name || '',
                    it.hsn || '',
                    parseFloat(it.qty) || 1,
                    parseFloat(it.price) || 0,
                    `${halfRate.toFixed(1)}%`,
                    `${halfRate.toFixed(1)}%`,
                    parseFloat(it.total) || 0
                ]);
            });
        } else {
            aoa.push([_xhd.serial || '#', _xhd.description || 'Description of Goods', _xhd.hsn || 'HSN/SAC', _xhd.qty || 'Qty', (_xhd.rate || 'Rate') + ' (₹)', (_xhd.igst || 'IGST') + ' %', (_xhd.amount || 'Amount') + ' (₹)']);
            items.forEach((it, idx) => {
                aoa.push([
                    idx + 1,
                    it.name || '',
                    it.hsn || '',
                    parseFloat(it.qty) || 1,
                    parseFloat(it.price) || 0,
                    `${parseFloat(it.tax || 0).toFixed(1)}%`,
                    parseFloat(it.total) || 0
                ]);
            });
        }

        aoa.push([]);
        // Totals
        const totalColIdx = (!isGST ? 4 : (isLocal ? 6 : 5));
        const emptyLead = Array(totalColIdx).fill('');
        
        aoa.push([...emptyLead, 'Sub Total (₹):', inv.subtotal]);
        if (isGST) {
            if (isLocal) {
                aoa.push([...emptyLead, 'CGST (₹):', inv.tax / 2]);
                aoa.push([...emptyLead, 'SGST (₹):', inv.tax / 2]);
            } else {
                aoa.push([...emptyLead, 'IGST (₹):', inv.tax]);
            }
        }
        aoa.push([...emptyLead, 'GRAND TOTAL (₹):', inv.total]);
        aoa.push(['Amount in Words:', inv.amountWords || '']);
        aoa.push([]);

        // Bank Details & Signatory
        aoa.push(['BANK DETAILS:', '', '', '', `FOR ${comp.legalName || comp.name || ''}:`]);
        aoa.push(['Bank Name:', comp.bankName || 'N/A']);
        if (comp.branchAddress) {
            aoa.push(['Branch Address:', comp.branchAddress]);
        }
        aoa.push(['Account No:', comp.accountNo || 'N/A']);
        aoa.push(['IFSC Code:', comp.ifscCode || 'N/A']);
        aoa.push(['A/C Holder:', comp.accountHolder || comp.legalName || 'N/A', '', '', 'Authorized Signatory']);
        if (inv.terms) {
            aoa.push([]);
            aoa.push(['Terms and Conditions:', inv.terms]);
        }

        const ws = XLSX.utils.aoa_to_sheet(aoa);
        ws['!cols'] = [
            { wch: 6 },
            { wch: 38 },
            { wch: 14 },
            { wch: 10 },
            { wch: 16 },
            { wch: 12 },
            { wch: 12 },
            { wch: 18 }
        ];

        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Invoice");
        const filename = `${isPurchase ? 'Purchase_Bill' : 'Invoice'}_${inv.no}.xlsx`;
        XLSX.writeFile(wb, filename);
        showToast(`Invoice ${inv.no} exported to Excel (.xlsx)`);
    } catch (err) {
        console.error('Error exporting invoice to Excel:', err);
        showToast('Failed to export invoice to Excel', 'error');
    }
};

window.exportSaleToWord = (id) => window.exportInvoiceToWord(id, 'Sales');
window.exportSaleToExcelInvoice = (id) => window.exportInvoiceToExcel(id, 'Sales');
window.exportPurchaseToWord = (id) => window.exportInvoiceToWord(id, 'Purchases');
window.exportPurchaseToExcelInvoice = (id) => window.exportInvoiceToExcel(id, 'Purchases');

// Excel Export Functions
window.exportSalesToExcel = () => {
    // Apply current module filters to the export data
    const period = state.filters.salesPeriod;
    const startDate = document.getElementById('sales-start-date')?.value;
    const endDate = document.getElementById('sales-end-date')?.value;
    const today = new Date().toISOString().split('T')[0];
    const searchVal = state.filters.sales.toLowerCase();
    
    let filteredSales = state.sales;

    // 1. Date Filtering
    if (period === 'Today') {
        filteredSales = filteredSales.filter(item => item.date === today);
    } else if (period === 'ThisMonth') {
        const month = today.slice(0, 7);
        filteredSales = filteredSales.filter(item => item.date.startsWith(month));
    } else if (period === 'LastMonth') {
        const d = new Date();
        d.setMonth(d.getMonth() - 1);
        const lastMonth = d.toISOString().slice(0, 7);
        filteredSales = filteredSales.filter(item => item.date.startsWith(lastMonth));
    } else if (period === 'Custom' && startDate && endDate) {
        filteredSales = filteredSales.filter(item => item.date >= startDate && item.date <= endDate);
    }

    // 2. Search Text Filtering
    if (searchVal) {
        filteredSales = filteredSales.filter(sale => 
            sale.id.toLowerCase().includes(searchVal) || 
            sale.customer.toLowerCase().includes(searchVal) ||
            sale.status.toLowerCase().includes(searchVal)
        );
    }

    if (filteredSales.length === 0) {
        showToast('No sales data matching filters to export', 'warning');
        return;
    }

    const exportData = filteredSales.map(sale => {
        const taxableValue = parseFloat(sale.subtotal) || 0;
        const totalTax = parseFloat(sale.tax) || 0;
        const isLocal = sale.gstType === 'Local';
        
        return {
            'Date': sale.date,
            'Invoice No': sale.id,
            'Customer': sale.customer,
            'GST No': getCustomerGST(sale.customer),
            'Taxable Value': taxableValue.toFixed(2),
            'CGST': isLocal ? (totalTax / 2).toFixed(2) : '0.00',
            'SGST': isLocal ? (totalTax / 2).toFixed(2) : '0.00',
            'IGST': !isLocal ? totalTax.toFixed(2) : '0.00',
            'Total Amount': (sale.total || 0).toFixed(2),
            'Received Amount': (sale.receivedAmount || 0).toFixed(2),
            'Pending Amount': (sale.pendingAmount || 0).toFixed(2),
            'Status': sale.status,
            'Payment Mode': sale.paymentMode || 'None'
        };
    });

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sales");
    XLSX.writeFile(wb, `Sales_Report_${new Date().toISOString().split('T')[0]}.xlsx`);
    showToast('Sales report exported to Excel');
};

window.exportPurchasesToExcel = () => {
    // Apply current module filters to the export data
    const period = state.filters.purPeriod;
    const startDate = document.getElementById('pur-start-date')?.value;
    const endDate = document.getElementById('pur-end-date')?.value;
    const today = new Date().toISOString().split('T')[0];
    const searchVal = state.filters.purchases.toLowerCase();
    
    let filteredPurchases = state.purchases;

    // 1. Date Filtering
    if (period === 'Today') {
        filteredPurchases = filteredPurchases.filter(item => item.date === today);
    } else if (period === 'ThisMonth') {
        const month = today.slice(0, 7);
        filteredPurchases = filteredPurchases.filter(item => item.date.startsWith(month));
    } else if (period === 'LastMonth') {
        const d = new Date();
        d.setMonth(d.getMonth() - 1);
        const lastMonth = d.toISOString().slice(0, 7);
        filteredPurchases = filteredPurchases.filter(item => item.date.startsWith(lastMonth));
    } else if (period === 'Custom' && startDate && endDate) {
        filteredPurchases = filteredPurchases.filter(item => item.date >= startDate && item.date <= endDate);
    }

    // 2. Search Text Filtering
    if (searchVal) {
        filteredPurchases = filteredPurchases.filter(pur => 
            pur.id.toLowerCase().includes(searchVal) || 
            pur.supplier.toLowerCase().includes(searchVal) ||
            pur.status.toLowerCase().includes(searchVal)
        );
    }

    if (filteredPurchases.length === 0) {
        showToast('No purchase data matching filters to export', 'warning');
        return;
    }

    const exportData = filteredPurchases.map(pur => {
        const taxableValue = parseFloat(pur.subtotal) || 0;
        const totalTax = parseFloat(pur.tax) || 0;
        const isLocal = pur.gstType === 'Local';
        
        return {
            'Date': pur.date,
            'Order No': pur.id,
            'Supplier': pur.supplier,
            'GST No': getSupplierGST(pur.supplier),
            'Taxable Value': taxableValue.toFixed(2),
            'CGST': isLocal ? (totalTax / 2).toFixed(2) : '0.00',
            'SGST': isLocal ? (totalTax / 2).toFixed(2) : '0.00',
            'IGST': !isLocal ? totalTax.toFixed(2) : '0.00',
            'Total Amount': (pur.total || 0).toFixed(2),
            'Paid Amount': (pur.paidAmount || 0).toFixed(2),
            'Pending Amount': (pur.pendingAmount || 0).toFixed(2),
            'Status': pur.status,
            'Payment Mode': pur.paymentMode || 'None'
        };
    });

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Purchases");
    XLSX.writeFile(wb, `Purchases_Report_${new Date().toISOString().split('T')[0]}.xlsx`);
    showToast('Purchase report exported to Excel');
};

// ─── Download All Invoices Feature (ZIP with PDFs & Attachments) ───────────

function getExtensionFromMime(mime) {
    if (!mime) return 'bin';
    const m = String(mime).toLowerCase();
    if (m.includes('pdf')) return 'pdf';
    if (m.includes('jpeg') || m.includes('jpg')) return 'jpg';
    if (m.includes('png')) return 'png';
    if (m.includes('webp')) return 'webp';
    if (m.includes('gif')) return 'gif';
    if (m.includes('sheet') || m.includes('excel') || m.includes('xlsx')) return 'xlsx';
    if (m.includes('ms-excel') || m.includes('xls')) return 'xls';
    if (m.includes('wordprocessingml') || m.includes('docx')) return 'docx';
    if (m.includes('msword') || m.includes('doc')) return 'doc';
    if (m.includes('csv')) return 'csv';
    if (m.includes('text') || m.includes('plain')) return 'txt';
    return 'bin';
}

function addInvoiceAttachmentsToFolder(folder, record, recordId) {
    if (!folder || !record) return;

    const attachmentsList = [];
    if (Array.isArray(record.attachments)) {
        attachmentsList.push(...record.attachments);
    }
    if (record.attachment) {
        if (!attachmentsList.includes(record.attachment)) {
            attachmentsList.push(record.attachment);
        }
    }

    const usedNames = new Set();
    usedNames.add(`${recordId}.pdf`.toLowerCase());

    attachmentsList.forEach((att, idx) => {
        try {
            if (!att) return;
            const indexNum = idx + 1;
            let targetFilename = '';
            let base64Data = '';

            if (typeof att === 'string') {
                if (att.startsWith('data:')) {
                    const mime = att.substring(5, att.indexOf(';'));
                    const ext = getExtensionFromMime(mime);
                    targetFilename = `attachment${indexNum}.${ext}`;
                    base64Data = att.split(',')[1] || '';
                } else {
                    targetFilename = `attachment${indexNum}.bin`;
                    base64Data = att;
                }
            } else if (typeof att === 'object') {
                const rawData = att.data || att.base64 || att.url || '';
                const origName = att.name || att.filename;
                if (origName) {
                    targetFilename = origName;
                }
                if (typeof rawData === 'string' && rawData.startsWith('data:')) {
                    const mime = rawData.substring(5, rawData.indexOf(';'));
                    const ext = getExtensionFromMime(mime);
                    if (!targetFilename) targetFilename = `attachment${indexNum}.${ext}`;
                    base64Data = rawData.split(',')[1] || '';
                } else if (typeof rawData === 'string') {
                    if (!targetFilename) targetFilename = `attachment${indexNum}.bin`;
                    base64Data = rawData;
                }
            }

            if (!targetFilename || !base64Data) return;

            // Deduplicate filename inside the invoice folder
            let finalName = targetFilename;
            let counter = 1;
            while (usedNames.has(finalName.toLowerCase())) {
                const dotIndex = targetFilename.lastIndexOf('.');
                if (dotIndex > 0) {
                    const namePart = targetFilename.substring(0, dotIndex);
                    const extPart = targetFilename.substring(dotIndex);
                    finalName = `${namePart}_${counter}${extPart}`;
                } else {
                    finalName = `${targetFilename}_${counter}`;
                }
                counter++;
            }
            usedNames.add(finalName.toLowerCase());

            folder.file(finalName, base64Data, { base64: true });
        } catch (attErr) {
            console.warn(`Could not add attachment ${idx} for ${recordId}:`, attErr);
        }
    });
}

window.downloadAllInvoices = async function(moduleType = 'sales') {
    const isPur = moduleType === 'purchases' || moduleType === 'pur';
    const moduleName = isPur ? 'Purchase' : 'Sales';
    const btnId = isPur ? 'pur-download-all-btn' : 'sales-download-all-btn';
    const btn = document.getElementById(btnId);
    const originalHtml = btn ? btn.innerHTML : '';

    if (typeof JSZip === 'undefined') {
        showToast('ZIP library is not loaded. Please check internet connection or refresh page.', 'error');
        return;
    }

    if (typeof html2pdf === 'undefined') {
        showToast('PDF generator library is not loaded. Please refresh the page.', 'error');
        return;
    }

    // Determine date filter
    const periodSelect = document.getElementById(isPur ? 'pur-period' : 'sales-period');
    const period = state.filters[isPur ? 'purPeriod' : 'salesPeriod'] || (periodSelect ? periodSelect.value : 'All');
    const startDate = document.getElementById(isPur ? 'pur-start-date' : 'sales-start-date')?.value;
    const endDate = document.getElementById(isPur ? 'pur-end-date' : 'sales-end-date')?.value;
    const today = typeof toLocalISODate === 'function' ? toLocalISODate(new Date()) : new Date().toISOString().split('T')[0];

    if (period === 'Custom' && (!startDate || !endDate)) {
        showToast('Please select both From Date and To Date for Custom Range.', 'warning');
        return;
    }

    const records = isPur ? (state.purchases || []) : (state.sales || []);
    let filteredInvoices = [...records];

    const norm = (d) => typeof normalizeDate === 'function' ? normalizeDate(d) : String(d || '').split('T')[0];

    // Filter by date range according to selected period
    if (period === 'Today') {
        filteredInvoices = filteredInvoices.filter(item => norm(item.date) === today);
    } else if (period === 'ThisMonth') {
        const month = today.slice(0, 7);
        filteredInvoices = filteredInvoices.filter(item => norm(item.date).startsWith(month));
    } else if (period === 'LastMonth') {
        const d = new Date();
        d.setDate(1);
        d.setMonth(d.getMonth() - 1);
        const lastMonth = (typeof toLocalISODate === 'function' ? toLocalISODate(d) : d.toISOString().split('T')[0]).slice(0, 7);
        filteredInvoices = filteredInvoices.filter(item => norm(item.date).startsWith(lastMonth));
    } else if (period === 'Custom' && startDate && endDate) {
        filteredInvoices = filteredInvoices.filter(item => {
            const d = norm(item.date);
            return d && d >= startDate && d <= endDate;
        });
    }

    if (!filteredInvoices || filteredInvoices.length === 0) {
        showToast('No invoices found for the selected date range.', 'warning');
        return;
    }

    // Determine ZIP filename based on date range
    let dateRangeStr = today;
    if (period === 'Custom' && startDate && endDate) {
        dateRangeStr = `${startDate}_to_${endDate}`;
    } else if (period === 'ThisMonth') {
        dateRangeStr = today.slice(0, 7);
    } else if (period === 'LastMonth') {
        const d = new Date();
        d.setDate(1);
        d.setMonth(d.getMonth() - 1);
        dateRangeStr = (typeof toLocalISODate === 'function' ? toLocalISODate(d) : d.toISOString().split('T')[0]).slice(0, 7);
    } else if (period === 'Today') {
        dateRangeStr = today;
    } else if (period === 'All') {
        dateRangeStr = `All_${today}`;
    }

    const zipFilename = `${moduleName}_Invoices_${dateRangeStr}.zip`;

    // Start UI loading state
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Preparing...`;
    }
    showToast(`Preparing ${filteredInvoices.length} ${moduleName.toLowerCase()} invoice(s)...`, 'info');

    const zip = new JSZip();
    const totalCount = filteredInvoices.length;
    let processedCount = 0;

    try {
        for (let i = 0; i < totalCount; i++) {
            const inv = filteredInvoices[i];
            const invId = inv.id || `${isPur ? 'PUR' : 'INV'}-${(i + 1).toString().padStart(3, '0')}`;

            if (btn) {
                btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Processing ${i + 1}/${totalCount}...`;
            }

            const invFolder = zip.folder(invId);

            // 1. Generate Invoice PDF Blob
            try {
                const partyObj = isPur
                    ? (inv.supplierObj || state.suppliers.find(s => s.name === inv.supplier || (inv.supplierId && s.id == inv.supplierId)) || { name: inv.supplier || 'Supplier', address: 'N/A', state: state.company?.state || 'N/A' })
                    : (inv.customerObj || state.customers.find(c => c.name === inv.customer || (inv.customerId && c.id == inv.customerId)) || { name: inv.customer || 'Customer', address: 'N/A', state: state.company?.state || 'N/A' });

                const items = (inv.items && Array.isArray(inv.items) && inv.items.length > 0)
                    ? inv.items
                    : [{
                        name: isPur ? 'Purchase Item' : 'Sales Item',
                        code: invId,
                        hsn: '84716050',
                        qty: 1,
                        price: (parseFloat(inv.subtotal) || parseFloat(inv.total) || 0).toFixed(2),
                        tax: parseFloat(inv.tax) || 0,
                        total: (parseFloat(inv.total) || 0).toFixed(2)
                    }];

                const subtotal = inv.subtotal !== undefined ? inv.subtotal : (parseFloat(inv.total) || 0);
                const tax = inv.tax !== undefined ? inv.tax : 0;
                const grandTotal = inv.total !== undefined ? inv.total : 0;
                const gstType = inv.gstType || 'Local';
                const billType = inv.billType || 'GST Bill';
                const paymentMode = inv.paymentMode || '';
                const shipTo = inv.shipTo || '';
                const terms = inv.terms || '';

                const pdfBlob = await generateInvoicePDF(
                    invId,
                    inv.date || today,
                    partyObj,
                    items,
                    subtotal,
                    tax,
                    grandTotal,
                    gstType,
                    billType,
                    isPur ? 'Purchases' : 'Sales',
                    paymentMode,
                    shipTo,
                    terms,
                    inv.invoiceHeading || (isPur ? 'Purchase Bill' : 'TAX INVOICE'),
                    true,
                    isPur ? 'purchase_invoice' : 'sales_invoice'
                );

                if (pdfBlob) {
                    invFolder.file(`${invId}.pdf`, pdfBlob);
                }
            } catch (pdfErr) {
                console.error(`Failed to generate PDF for ${invId}:`, pdfErr);
            }

            // 2. Add Invoice Attachments
            try {
                addInvoiceAttachmentsToFolder(invFolder, inv, invId);
            } catch (attErr) {
                console.warn(`Failed to process attachments for ${invId}:`, attErr);
            }

            processedCount++;

            // Yield briefly to UI thread so browser remains interactive
            if (totalCount > 1) {
                await new Promise(resolve => setTimeout(resolve, 30));
            }
        }

        if (btn) {
            btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Zipping...`;
        }

        const zipBlob = await zip.generateAsync({
            type: 'blob',
            compression: 'DEFLATE',
            compressionOptions: { level: 6 }
        });

        // Trigger file download
        const downloadUrl = URL.createObjectURL(zipBlob);
        const a = document.createElement('a');
        a.href = downloadUrl;
        a.download = zipFilename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(downloadUrl), 15000);

        showToast(`Successfully downloaded ${processedCount} ${moduleName.toLowerCase()} invoice(s) as ZIP`, 'success');
    } catch (err) {
        console.error('Error generating invoices ZIP:', err);
        showToast(`Failed to generate invoices ZIP: ${err.message}`, 'error');
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = originalHtml;
        }
    }
};

window.downloadAllSalesInvoices = () => window.downloadAllInvoices('sales');
window.downloadAllPurchaseInvoices = () => window.downloadAllInvoices('purchases');

window.exportPurchaseInvoicesToExcel = () => {
    const period = state.filters.pinvPeriod;
    const startDate = document.getElementById('pinv-start-date')?.value;
    const endDate = document.getElementById('pinv-end-date')?.value;
    const today = new Date().toISOString().split('T')[0];
    const searchVal = state.filters.pinv.toLowerCase();
    
    let filteredInvoices = state.purchaseInvoices;

    // 1. Date Filtering
    if (period === 'Today') {
        filteredInvoices = filteredInvoices.filter(item => item.date === today);
    } else if (period === 'ThisMonth') {
        const month = today.slice(0, 7);
        filteredInvoices = filteredInvoices.filter(item => item.date.startsWith(month));
    } else if (period === 'LastMonth') {
        const d = new Date();
        d.setMonth(d.getMonth() - 1);
        const lastMonth = d.toISOString().slice(0, 7);
        filteredInvoices = filteredInvoices.filter(item => item.date.startsWith(lastMonth));
    } else if (period === 'Custom' && startDate && endDate) {
        filteredInvoices = filteredInvoices.filter(item => item.date >= startDate && item.date <= endDate);
    }

    // 2. Search Text Filtering
    if (searchVal) {
        filteredInvoices = filteredInvoices.filter(inv => 
            inv.invoiceNo.toLowerCase().includes(searchVal) || 
            inv.supplier.toLowerCase().includes(searchVal) ||
            inv.status.toLowerCase().includes(searchVal)
        );
    }

    if (filteredInvoices.length === 0) {
        showToast('No purchase invoices matching filters to export', 'warning');
        return;
    }

    const exportData = filteredInvoices.map(inv => {
        return {
            'Invoice No': inv.invoiceNo,
            'Date': inv.date,
            'Supplier': inv.supplier,
            'GST No': getSupplierGST(inv.supplier),
            'Total Amount': parseFloat(inv.total) || 0,
            'Paid Amount': parseFloat(inv.paidAmount) || 0,
            'Pending Amount': parseFloat(inv.pendingAmount) || 0,
            'Status': inv.status,
            'Has Attachment': inv.attachment ? 'Yes' : 'No'
        };
    });

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Purchase_Invoices");
    XLSX.writeFile(wb, `Purchase_Invoices_${new Date().toISOString().split('T')[0]}.xlsx`);
    showToast('Purchase Invoices exported to Excel');
};

window.exportSaleInvoicesToExcel = () => {
    const period = state.filters.sinvPeriod;
    const startDate = document.getElementById('sinv-start-date')?.value;
    const endDate = document.getElementById('sinv-end-date')?.value;
    const today = new Date().toISOString().split('T')[0];
    const searchVal = state.filters.sinv.toLowerCase();
    
    let filteredInvoices = state.saleInvoices;

    // 1. Date Filtering
    if (period === 'Today') {
        filteredInvoices = filteredInvoices.filter(item => item.date === today);
    } else if (period === 'ThisMonth') {
        const month = today.slice(0, 7);
        filteredInvoices = filteredInvoices.filter(item => item.date.startsWith(month));
    } else if (period === 'LastMonth') {
        const d = new Date();
        d.setMonth(d.getMonth() - 1);
        const lastMonth = d.toISOString().slice(0, 7);
        filteredInvoices = filteredInvoices.filter(item => item.date.startsWith(lastMonth));
    } else if (period === 'Custom' && startDate && endDate) {
        filteredInvoices = filteredInvoices.filter(item => item.date >= startDate && item.date <= endDate);
    }

    // 2. Search Text Filtering
    if (searchVal) {
        filteredInvoices = filteredInvoices.filter(inv => 
            inv.invoiceNo.toLowerCase().includes(searchVal) || 
            inv.customer.toLowerCase().includes(searchVal) ||
            inv.status.toLowerCase().includes(searchVal)
        );
    }

    if (filteredInvoices.length === 0) {
        showToast('No sale invoices matching filters to export', 'warning');
        return;
    }

    const exportData = filteredInvoices.map(inv => {
        return {
            'Invoice No': inv.invoiceNo,
            'Date': inv.date,
            'Customer': inv.customer,
            'GST No': getCustomerGST(inv.customer),
            'Total Amount': parseFloat(inv.total) || 0,
            'Received Amount': parseFloat(inv.receivedAmount) || 0,
            'Pending Amount': parseFloat(inv.pendingAmount) || 0,
            'Status': inv.status,
            'Has Attachment': inv.attachment ? 'Yes' : 'No'
        };
    });

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sale_Invoices");
    XLSX.writeFile(wb, `Sale_Invoices_${new Date().toISOString().split('T')[0]}.xlsx`);
    showToast('Sale Invoices exported to Excel');
};

window.exportReportToExcel = () => {
    const title = document.getElementById('report-title-text').textContent;
    let exportData = [];
    let fileName = "";
    let data;

    if (title.includes('Sales')) {
        data = getFilteredReportData('sales');
        fileName = `Sales_Report_${new Date().toISOString().split('T')[0]}.xlsx`;
        exportData = data.map(sale => {
            const taxableValue = parseFloat(sale.subtotal) || 0;
            const totalTax = parseFloat(sale.tax) || 0;
            const isLocal = sale.gstType === 'Local';
            return {
                'Date': sale.date,
                'Invoice No': sale.id,
                'Customer': sale.customer,
                'GST No': getCustomerGST(sale.customer),
                'Taxable Value': taxableValue,
                'CGST': isLocal ? (totalTax / 2) : 0,
                'SGST': isLocal ? (totalTax / 2) : 0,
                'IGST': !isLocal ? totalTax : 0,
                'Total Amount': parseFloat(sale.total) || 0,
                'Status': sale.status
            };
        });
    } else if (title.includes('Purchase')) {
        data = getFilteredReportData('pur');
        fileName = `Purchases_Report_${new Date().toISOString().split('T')[0]}.xlsx`;
        exportData = data.map(pur => {
            const taxableValue = parseFloat(pur.subtotal) || 0;
            const totalTax = parseFloat(pur.tax) || 0;
            const isLocal = pur.gstType === 'Local';
            return {
                'Date': pur.date,
                'Order No': pur.id,
                'Supplier': pur.supplier,
                'GST No': getSupplierGST(pur.supplier),
                'Taxable Value': taxableValue,
                'CGST': isLocal ? (totalTax / 2) : 0,
                'SGST': isLocal ? (totalTax / 2) : 0,
                'IGST': !isLocal ? totalTax : 0,
                'Total Amount': parseFloat(pur.total) || 0,
                'Status': pur.status
            };
        });
    }

    if (exportData.length > 0) {
        // Calculate Totals
        const totals = {
            'Date': 'TOTAL',
            'Invoice No': '',
            'Customer': '',
            'GST No': '',
            'Taxable Value': exportData.reduce((sum, item) => sum + item['Taxable Value'], 0),
            'CGST': exportData.reduce((sum, item) => sum + item['CGST'], 0),
            'SGST': exportData.reduce((sum, item) => sum + item['SGST'], 0),
            'IGST': exportData.reduce((sum, item) => sum + item['IGST'], 0),
            'Total Amount': exportData.reduce((sum, item) => sum + item['Total Amount'], 0),
            'Status': ''
        };
        
        // Format numbers for export (strings with 2 decimals)
        const finalData = exportData.map(item => ({
            ...item,
            'Taxable Value': item['Taxable Value'].toFixed(2),
            'CGST': item['CGST'].toFixed(2),
            'SGST': item['SGST'].toFixed(2),
            'IGST': item['IGST'].toFixed(2),
            'Total Amount': item['Total Amount'].toFixed(2)
        }));
        
        finalData.push({
            'Date': 'TOTAL',
            'Invoice No': '',
            'Customer': '',
            'GST No': '',
            'Taxable Value': totals['Taxable Value'].toFixed(2),
            'CGST': totals['CGST'].toFixed(2),
            'SGST': totals['SGST'].toFixed(2),
            'IGST': totals['IGST'].toFixed(2),
            'Total Amount': totals['Total Amount'].toFixed(2),
            'Status': ''
        });

        const ws = XLSX.utils.json_to_sheet(finalData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Report");
        XLSX.writeFile(wb, fileName);
        showToast('Report exported to Excel');
    } else {
        showToast('No relevant data to export', 'warning');
    }
};

// ─── Bulk Import Dropdown ─────────────────────────────────────
window.toggleBulkImportDropdown = (module) => {
    const menu = document.getElementById(`${module}-bulk-import-menu`);
    if (!menu) return;
    
    // Close other dropdowns
    document.querySelectorAll('.bulk-import-menu').forEach(m => {
        if (m !== menu) m.classList.add('hidden');
    });
    
    menu.classList.toggle('hidden');
};

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.bulk-import-dropdown')) {
        document.querySelectorAll('.bulk-import-menu').forEach(m => m.classList.add('hidden'));
    }
});

// ─── Export Import File (Template Generation) ─────────────────
window.exportSalesImportTemplate = () => {
    if (!window.XLSX) { showToast('Excel library not loaded', 'error'); return; }
    
    try {
        const wb = XLSX.utils.book_new();
        
        // Prepare master data arrays
        const customers = state.customers.map(c => ({
            name: c.name || '',
            id: c.id || '',
            gstin: c.gstin || '',
            state: c.state || '',
            phone: c.phone || '',
            email: c.email || '',
            address: c.address || ''
        }));
        
        const products = state.inventory.map(p => ({
            name: p.name || '',
            id: p.id || '',
            sku: p.sku || '',
            description: p.description || p.name || '',
            hsn: p.hsn || '84716050',
            unit: p.unit || 'PCS',
            price: p.price || 0,
            taxRate: p.taxRate || 18,
            category: p.category || ''
        }));
        
        // Unique tax rates from products
        const taxRates = [...new Set(products.map(p => p.taxRate).filter(t => t > 0))].sort((a,b) => a-b);
        if (taxRates.length === 0) taxRates.push(5, 12, 18, 28);
        
        // Unique units from products
        const units = [...new Set(products.map(p => p.unit).filter(u => u))].sort();
        if (units.length === 0) units.push('PCS', 'BOX', 'KG', 'MTR', 'SET');
        
        // Payment terms
        const paymentTerms = ['Net 7', 'Net 15', 'Net 30', 'Net 45', 'Net 60', 'Immediate', 'COD'];
        
        const numDataRows = 50; // More rows for user
        const lastRow = numDataRows + 1;
        
        // ==========================================
        // SHEET 1: Sales Import Template (Main visible sheet)
        // ==========================================
        const templateHeaders = [
            'Invoice Date*',
            'Customer Name*',
            'Customer ID',
            'Customer GSTIN',
            'Customer State',
            'Invoice Number',
            'Bill Type*',
            'GST Type',
            'Payment Mode',
            'Status*',
            'Received Amount',
            'Shipping Address',
            'Payment Terms',
            'Terms & Conditions',
            'Product Name*',
            'Product ID / SKU',
            'Description',
            'HSN/SAC',
            'Unit',
            'Quantity*',
            'Rate*',
            'Discount %',
            'GST / Tax %*',
            'Tax Amount',
            'Total Amount',
            'Notes'
        ];
        
        const today = new Date().toISOString().split('T')[0];
        const sampleCustomer = customers[0] || { name: 'Sample Customer', id: 'CUST001', gstin: '27AABC1234A1Z5', state: 'Maharashtra', address: 'Sample Address, City, State' };
        const sampleProduct = products[0] || { name: 'Sample Product', sku: 'SAM001', description: 'Sample Description', hsn: '84716050', unit: 'PCS', price: 1000, taxRate: 18 };
        
        const dataRows = [];
        for (let r = 0; r < numDataRows; r++) {
            const rowNum = r + 2;
            const row = [];
            
            // Invoice Date
            row.push(r === 0 ? today : '');
            
            // Customer Name - dropdown via named range
            row.push(r === 0 ? sampleCustomer.name : '');
            
            // Customer ID - VLOOKUP from Customers sheet
            row.push({ f: `IF(B${rowNum}="","",VLOOKUP(B${rowNum},Customers!A:B,2,FALSE))`, v: r === 0 ? sampleCustomer.id : '' });
            
            // Customer GSTIN - VLOOKUP
            row.push({ f: `IF(B${rowNum}="","",VLOOKUP(B${rowNum},Customers!A:C,3,FALSE))`, v: r === 0 ? sampleCustomer.gstin : '' });
            
            // Customer State - VLOOKUP
            row.push({ f: `IF(B${rowNum}="","",VLOOKUP(B${rowNum},Customers!A:D,4,FALSE))`, v: r === 0 ? sampleCustomer.state : '' });
            
            // Invoice Number - auto-generate
            row.push({ f: `IF(F${rowNum}="","AUTO-"&ROW(),F${rowNum})`, v: '' });
            
            // Bill Type
            row.push(r === 0 ? 'GST Bill' : '');
            
            // GST Type
            row.push(r === 0 ? 'Local' : '');
            
            // Payment Mode
            row.push(r === 0 ? 'Bank Transfer' : '');
            
            // Status
            row.push(r === 0 ? 'Pending' : '');
            
            // Received Amount
            row.push(r === 0 ? 0 : '');
            
            // Shipping Address - VLOOKUP
            row.push({ f: `IF(B${rowNum}="","",VLOOKUP(B${rowNum},Customers!A:G,7,FALSE))`, v: r === 0 ? sampleCustomer.address : '' });
            
            // Payment Terms
            row.push(r === 0 ? 'Net 30' : '');
            
            // Terms & Conditions
            row.push(r === 0 ? 'Payment terms: Net 30 days' : '');
            
            // Product Name - dropdown via named range
            row.push(r === 0 ? sampleProduct.name : '');
            
            // Product ID / SKU - VLOOKUP
            row.push({ f: `IF(O${rowNum}="","",VLOOKUP(O${rowNum},Products!A:B,2,FALSE))`, v: r === 0 ? sampleProduct.sku : '' });
            
            // Description - VLOOKUP
            row.push({ f: `IF(O${rowNum}="","",VLOOKUP(O${rowNum},Products!A:C,3,FALSE))`, v: r === 0 ? sampleProduct.description : '' });
            
            // HSN/SAC - VLOOKUP
            row.push({ f: `IF(O${rowNum}="","",VLOOKUP(O${rowNum},Products!A:D,4,FALSE))`, v: r === 0 ? sampleProduct.hsn : '' });
            
            // Unit - VLOOKUP
            row.push({ f: `IF(O${rowNum}="","",VLOOKUP(O${rowNum},Products!A:E,5,FALSE))`, v: r === 0 ? sampleProduct.unit : '' });
            
            // Quantity
            row.push(r === 0 ? 2 : '');
            
            // Rate - VLOOKUP
            row.push({ f: `IF(O${rowNum}="","",VLOOKUP(O${rowNum},Products!A:F,6,FALSE))`, v: r === 0 ? sampleProduct.price : '' });
            
            // Discount %
            row.push(r === 0 ? 0 : '');
            
            // GST / Tax % - VLOOKUP
            row.push({ f: `IF(O${rowNum}="","",VLOOKUP(O${rowNum},Products!A:G,7,FALSE))`, v: r === 0 ? sampleProduct.taxRate : '' });
            
            // Tax Amount - formula
            row.push({ f: `IF(OR(T${rowNum}="",U${rowNum}="",W${rowNum}=""),"",T${rowNum}*U${rowNum}*(1-V${rowNum}/100)*W${rowNum}/100)`, v: r === 0 ? (2 * 1000 * (1-0/100) * 18/100).toFixed(2) : '' });
            
            // Total Amount - formula
            row.push({ f: `IF(OR(T${rowNum}="",U${rowNum}=""),"",T${rowNum}*U${rowNum}*(1-V${rowNum}/100)+X${rowNum})`, v: r === 0 ? (2 * 1000 * (1-0/100) * (1+18/100)).toFixed(2) : '' });
            
            // Notes
            row.push('');
            
            dataRows.push(row);
        }
        
        const allRows = [templateHeaders, ...dataRows];
        const ws1 = XLSX.utils.aoa_to_sheet(allRows);
        
        // Set column widths
        ws1['!cols'] = [
            { wch: 14 },  // Invoice Date
            { wch: 30 },  // Customer Name
            { wch: 14 },  // Customer ID
            { wch: 20 },  // Customer GSTIN
            { wch: 16 },  // Customer State
            { wch: 18 },  // Invoice Number
            { wch: 14 },  // Bill Type
            { wch: 12 },  // GST Type
            { wch: 16 },  // Payment Mode
            { wch: 10 },  // Status
            { wch: 16 },  // Received Amount
            { wch: 30 },  // Shipping Address
            { wch: 16 },  // Payment Terms
            { wch: 30 },  // Terms & Conditions
            { wch: 30 },  // Product Name
            { wch: 18 },  // Product ID / SKU
            { wch: 35 },  // Description
            { wch: 14 },  // HSN/SAC
            { wch: 10 },  // Unit
            { wch: 10 },  // Quantity
            { wch: 12 },  // Rate
            { wch: 12 },  // Discount %
            { wch: 14 },  // GST / Tax %
            { wch: 14 },  // Tax Amount
            { wch: 14 },  // Total Amount
            { wch: 25 }   // Notes
        ];
        
        // Add data validation using NAMED RANGES (bypasses 255-char limit)
        // Named ranges will be defined in the workbook pointing to hidden sheets
        ws1['!data_validation'] = [
            // Customer Name (column B) -> named range "CustomerNames"
            { sqref: `B2:B${lastRow}`, type: 'list', formula1: 'CustomerNames', allowBlank: true, showErrorMessage: true, errorTitle: 'Invalid Customer', error: 'Select from dropdown or type new name' },
            // Bill Type (column G)
            { sqref: `G2:G${lastRow}`, type: 'list', formula1: '"GST Bill,Non-GST Bill"', allowBlank: false, showErrorMessage: true, errorTitle: 'Invalid Bill Type', error: 'Must be "GST Bill" or "Non-GST Bill"' },
            // GST Type (column H)
            { sqref: `H2:H${lastRow}`, type: 'list', formula1: '"Local,Non-Local"', allowBlank: true, showErrorMessage: true, errorTitle: 'Invalid GST Type', error: 'Must be "Local" or "Non-Local"' },
            // Payment Mode (column I)
            { sqref: `I2:I${lastRow}`, type: 'list', formula1: '"Cash,Cheque,Bank Transfer,UPI,Credit Card"', allowBlank: true },
            // Status (column J)
            { sqref: `J2:J${lastRow}`, type: 'list', formula1: '"Paid,Pending,Overdue"', allowBlank: false, showErrorMessage: true, errorTitle: 'Invalid Status', error: 'Must be "Paid", "Pending", or "Overdue"' },
            // Payment Terms (column L)
            { sqref: `L2:L${lastRow}`, type: 'list', formula1: 'PaymentTermsList', allowBlank: true },
            // Product Name (column O) -> named range "ProductNames"
            { sqref: `O2:O${lastRow}`, type: 'list', formula1: 'ProductNames', allowBlank: true, showErrorMessage: true, errorTitle: 'Invalid Product', error: 'Select from dropdown or type new name' },
            // Unit (column R) -> named range "UnitList"
            { sqref: `R2:R${lastRow}`, type: 'list', formula1: 'UnitList', allowBlank: true },
            // GST / Tax % (column W) -> named range "TaxRateList"
            { sqref: `W2:W${lastRow}`, type: 'list', formula1: 'TaxRateList', allowBlank: true, showErrorMessage: true, errorTitle: 'Invalid Tax Rate', error: 'Select valid tax rate' },
            // Quantity (column T) - positive integer
            { sqref: `T2:T${lastRow}`, type: 'whole', operator: 'greaterThan', formula1: '0', allowBlank: false, showErrorMessage: true, errorTitle: 'Invalid Quantity', error: 'Quantity must be a positive integer' },
            // Rate (column U) - positive number
            { sqref: `U2:U${lastRow}`, type: 'decimal', operator: 'greaterThanOrEqual', formula1: '0', allowBlank: false, showErrorMessage: true, errorTitle: 'Invalid Rate', error: 'Rate must be a positive number' },
            // Discount % (column V) - 0 to 100
            { sqref: `V2:V${lastRow}`, type: 'decimal', operator: 'between', formula1: '0', formula2: '100', allowBlank: true }
        ];
        
        // Freeze panes (header row)
        ws1['!freeze'] = { x: 0, y: 1 };
        
        // Add auto-filter for table-like behavior
        ws1['!autofilter'] = { ref: `A1:Z${lastRow}` };
        
        XLSX.utils.book_append_sheet(wb, ws1, 'Sales Import Template');
        
        // ==========================================
        // SHEET 2: Customers Master Data (Hidden) - for VLOOKUP & named range
        // ==========================================
        const customerHeaders = ['Customer Name', 'Customer ID', 'GSTIN', 'State', 'Phone', 'Email', 'Address'];
        const customerRows = customers.map(c => [c.name, c.id, c.gstin, c.state, c.phone, c.email, c.address]);
        const ws2 = XLSX.utils.aoa_to_sheet([customerHeaders, ...customerRows]);
        ws2['!cols'] = [{ wch: 30 }, { wch: 14 }, { wch: 20 }, { wch: 16 }, { wch: 16 }, { wch: 25 }, { wch: 40 }];
        ws2['!hidden'] = true;
        XLSX.utils.book_append_sheet(wb, ws2, 'Customers');
        
        // Define named range "CustomerNames" -> Customers!A2:A{lastCustomerRow}
        const lastCustomerRow = customers.length + 1;
        if (!wb.Workbook) wb.Workbook = {};
        if (!wb.Workbook.Names) wb.Workbook.Names = [];
        wb.Workbook.Names.push({
            Name: 'CustomerNames',
            Ref: `Customers!$A$2:$A$${lastCustomerRow}`,
            Hidden: true
        });
        
        // ==========================================
        // SHEET 3: Products Master Data (Hidden) - for VLOOKUP & named ranges
        // ==========================================
        const productHeaders = ['Product Name', 'Product ID / SKU', 'Description', 'HSN/SAC', 'Unit', 'Selling Price', 'Tax Rate %', 'Category'];
        const productRows = products.map(p => [p.name, p.sku, p.description, p.hsn, p.unit, p.price, p.taxRate, p.category]);
        const ws3 = XLSX.utils.aoa_to_sheet([productHeaders, ...productRows]);
        ws3['!cols'] = [{ wch: 30 }, { wch: 18 }, { wch: 35 }, { wch: 14 }, { wch: 10 }, { wch: 14 }, { wch: 12 }, { wch: 20 }];
        ws3['!hidden'] = true;
        XLSX.utils.book_append_sheet(wb, ws3, 'Products');
        
        const lastProductRow = products.length + 1;
        // Named range "ProductNames" -> Products!A2:A{lastProductRow}
        wb.Workbook.Names.push({
            Name: 'ProductNames',
            Ref: `Products!$A$2:$A$${lastProductRow}`,
            Hidden: true
        });
        
        // ==========================================
        // SHEET 4: Tax Rates Reference (Hidden) - named range
        // ==========================================
        const taxHeaders = ['Tax Name', 'Tax Rate %'];
        const taxRows = taxRates.map(t => [`GST ${t}%`, t]);
        const ws4 = XLSX.utils.aoa_to_sheet([taxHeaders, ...taxRows]);
        ws4['!cols'] = [{ wch: 16 }, { wch: 14 }];
        ws4['!hidden'] = true;
        XLSX.utils.book_append_sheet(wb, ws4, 'TaxRates');
        
        const lastTaxRow = taxRates.length + 1;
        wb.Workbook.Names.push({
            Name: 'TaxRateList',
            Ref: `TaxRates!$B$2:$B$${lastTaxRow}`,
            Hidden: true
        });
        
        // ==========================================
        // SHEET 5: Units Reference (Hidden) - named range
        // ==========================================
        const unitHeaders = ['Unit Name'];
        const unitRows = units.map(u => [u]);
        const ws5 = XLSX.utils.aoa_to_sheet([unitHeaders, ...unitRows]);
        ws5['!cols'] = [{ wch: 16 }];
        ws5['!hidden'] = true;
        XLSX.utils.book_append_sheet(wb, ws5, 'Units');
        
        const lastUnitRow = units.length + 1;
        wb.Workbook.Names.push({
            Name: 'UnitList',
            Ref: `Units!$A$2:$A$${lastUnitRow}`,
            Hidden: true
        });
        
        // ==========================================
        // SHEET 6: Payment Terms Reference (Hidden) - named range
        // ==========================================
        const ptHeaders = ['Payment Term'];
        const ptRows = paymentTerms.map(p => [p]);
        const ws6 = XLSX.utils.aoa_to_sheet([ptHeaders, ...ptRows]);
        ws6['!cols'] = [{ wch: 20 }];
        ws6['!hidden'] = true;
        XLSX.utils.book_append_sheet(wb, ws6, 'PaymentTerms');
        
        const lastPtRow = paymentTerms.length + 1;
        wb.Workbook.Names.push({
            Name: 'PaymentTermsList',
            Ref: `PaymentTerms!$A$2:$A$${lastPtRow}`,
            Hidden: true
        });
        
        // ==========================================
        // SHEET 7: Instructions
        // ==========================================
        const instructions = [
            ['Sales Bulk Import - Dynamic Template with Dropdowns & Auto-Fill'],
            [''],
            ['INSTRUCTIONS:'],
            ['1. This template uses Excel Data Validation (dropdowns) and VLOOKUP formulas for auto-fill.'],
            ['2. Fill in the "Sales Import Template" sheet - each row = one invoice line item.'],
            ['3. Rows with the same "Invoice Number" will be grouped into one invoice.'],
            ['4. Leave "Invoice Number" blank to auto-generate unique numbers on import.'],
            ['5. Required fields are marked with *'],
            [''],
            ['HOW TO USE DROPDOWNS & AUTO-FILL:'],
            ['• Customer Name (Col B): Select from dropdown → Customer ID, GSTIN, State, Address auto-fill via VLOOKUP'],
            ['• Product Name (Col O): Select from dropdown → SKU, Description, HSN, Unit, Rate, Tax% auto-fill via VLOOKUP'],
            ['• All dropdown fields are editable - you can type new values if needed'],
            ['• Override any auto-filled value by typing directly in the cell'],
            ['• Tax Amount (Col X) and Total Amount (Col Y) calculate automatically via formulas'],
            [''],
            ['DROPDOWN LISTS (powered by hidden reference sheets with named ranges):'],
            ['• Customers sheet: All your existing customers (named range: CustomerNames)'],
            ['• Products sheet: All your inventory products with prices & tax rates (named range: ProductNames)'],
            ['• TaxRates sheet: Available GST rates (named range: TaxRateList)'],
            ['• Units sheet: Measurement units (named range: UnitList)'],
            ['• PaymentTerms sheet: Standard payment terms (named range: PaymentTermsList)'],
            [''],
            ['BILL TYPE & GST TYPE:'],
            ['• GST Bill + Local = CGST + SGST'],
            ['• GST Bill + Non-Local = IGST'],
            ['• Non-GST Bill = No tax (leave GST Type blank)'],
            [''],
            ['MULTIPLE INVOICES IN ONE FILE:'],
            ['• Enter multiple rows with same Invoice Number → One invoice with multiple items'],
            ['• Different Invoice Numbers → Separate invoices'],
            ['• Blank Invoice Numbers → Auto-generated unique numbers on import'],
            [''],
            ['IMPORT PROCESS:'],
            ['1. Complete the template with your data'],
            ['2. Save the Excel file (.xlsx)'],
            ['3. In Domange: Sales → Bulk Import → Import File'],
            ['4. Upload the file → Validate → Review preview → Confirm Import'],
            [''],
            ['VALIDATION RULES:'],
            ['• Customer Name should match master data (or will be flagged for review)'],
            ['• Product Name should match master data (or will be flagged for review)'],
            ['• Quantity > 0, Rate >= 0, Discount 0-100%, Tax Rate from list'],
            ['• Invoice Date in YYYY-MM-DD format'],
            ['• At least one line item per invoice'],
            [''],
            ['NOTE: Hidden reference sheets (Customers, Products, TaxRates, Units, PaymentTerms)'],
            ['are included for VLOOKUP formulas and named ranges. Do not delete or rename them.']
        ];
        const ws7 = XLSX.utils.aoa_to_sheet(instructions);
        ws7['!cols'] = [{ wch: 80 }, { wch: 80 }];
        XLSX.utils.book_append_sheet(wb, ws7, 'Instructions');
        
        XLSX.writeFile(wb, `Sales_Import_Template_${new Date().toISOString().split('T')[0]}.xlsx`);
        showToast('Sales import template with dropdowns & auto-fill downloaded successfully');
    } catch (err) {
        console.error('Error generating sales import template:', err);
        showToast('Failed to generate template', 'error');
    }
};

window.exportPurchasesImportTemplate = () => {
    if (!window.XLSX) { showToast('Excel library not loaded', 'error'); return; }
    
    try {
        const wb = XLSX.utils.book_new();
        
        // Prepare master data arrays
        const suppliers = state.suppliers.map(s => ({
            name: s.name || '',
            id: s.id || '',
            gstin: s.gstin || '',
            state: s.state || '',
            phone: s.phone || '',
            email: s.email || '',
            address: s.address || ''
        }));
        
        const products = state.inventory.map(p => ({
            name: p.name || '',
            id: p.id || '',
            sku: p.sku || '',
            description: p.description || p.name || '',
            hsn: p.hsn || '84716050',
            unit: p.unit || 'PCS',
            price: p.price || 0,
            taxRate: p.taxRate || 18,
            category: p.category || ''
        }));
        
        // Unique tax rates from products
        const taxRates = [...new Set(products.map(p => p.taxRate).filter(t => t > 0))].sort((a,b) => a-b);
        if (taxRates.length === 0) taxRates.push(5, 12, 18, 28);
        
        // Unique units from products
        const units = [...new Set(products.map(p => p.unit).filter(u => u))].sort();
        if (units.length === 0) units.push('PCS', 'BOX', 'KG', 'MTR', 'SET');
        
        // Payment terms
        const paymentTerms = ['Net 7', 'Net 15', 'Net 30', 'Net 45', 'Net 60', 'Immediate', 'COD'];
        
        const numDataRows = 50; // More rows for user
        const lastRow = numDataRows + 1;
        
        // ==========================================
        // SHEET 1: Purchase Import Template (Main visible sheet)
        // ==========================================
        const templateHeaders = [
            'Order Date*',
            'Supplier Name*',
            'Supplier ID',
            'Supplier GSTIN',
            'Supplier State',
            'Purchase Invoice Number',
            'Bill Type*',
            'GST Type',
            'Payment Mode',
            'Status*',
            'Paid Amount',
            'Shipping Address',
            'Payment Terms',
            'Terms & Conditions',
            'Product Name*',
            'Product ID / SKU',
            'Description',
            'HSN/SAC',
            'Unit',
            'Quantity*',
            'Purchase Rate*',
            'Discount %',
            'GST / Tax %*',
            'Tax Amount',
            'Total Amount',
            'Notes'
        ];
        
        const today = new Date().toISOString().split('T')[0];
        const sampleSupplier = suppliers[0] || { name: 'Sample Supplier', id: 'SUPP001', gstin: '27AABC1234A1Z5', state: 'Maharashtra', address: 'Sample Address, City, State' };
        const sampleProduct = products[0] || { name: 'Sample Product', sku: 'SAM001', description: 'Sample Description', hsn: '84716050', unit: 'PCS', price: 800, taxRate: 18 };
        
        const dataRows = [];
        for (let r = 0; r < numDataRows; r++) {
            const rowNum = r + 2;
            const row = [];
            
            // Order Date
            row.push(r === 0 ? today : '');
            
            // Supplier Name - dropdown via named range
            row.push(r === 0 ? sampleSupplier.name : '');
            
            // Supplier ID - VLOOKUP from Suppliers sheet
            row.push({ f: `IF(B${rowNum}="","",VLOOKUP(B${rowNum},Suppliers!A:B,2,FALSE))`, v: r === 0 ? sampleSupplier.id : '' });
            
            // Supplier GSTIN - VLOOKUP
            row.push({ f: `IF(B${rowNum}="","",VLOOKUP(B${rowNum},Suppliers!A:C,3,FALSE))`, v: r === 0 ? sampleSupplier.gstin : '' });
            
            // Supplier State - VLOOKUP
            row.push({ f: `IF(B${rowNum}="","",VLOOKUP(B${rowNum},Suppliers!A:D,4,FALSE))`, v: r === 0 ? sampleSupplier.state : '' });
            
            // Purchase Invoice Number - auto-generate
            row.push({ f: `IF(F${rowNum}="","AUTO-"&ROW(),F${rowNum})`, v: '' });
            
            // Bill Type
            row.push(r === 0 ? 'GST Bill' : '');
            
            // GST Type
            row.push(r === 0 ? 'Local' : '');
            
            // Payment Mode
            row.push(r === 0 ? 'Bank Transfer' : '');
            
            // Status
            row.push(r === 0 ? 'Pending' : '');
            
            // Paid Amount
            row.push(r === 0 ? 0 : '');
            
            // Shipping Address - VLOOKUP
            row.push({ f: `IF(B${rowNum}="","",VLOOKUP(B${rowNum},Suppliers!A:G,7,FALSE))`, v: r === 0 ? sampleSupplier.address : '' });
            
            // Payment Terms
            row.push(r === 0 ? 'Net 30' : '');
            
            // Terms & Conditions
            row.push(r === 0 ? 'Payment terms: Net 30 days' : '');
            
            // Product Name - dropdown via named range
            row.push(r === 0 ? sampleProduct.name : '');
            
            // Product ID / SKU - VLOOKUP
            row.push({ f: `IF(O${rowNum}="","",VLOOKUP(O${rowNum},Products!A:B,2,FALSE))`, v: r === 0 ? sampleProduct.sku : '' });
            
            // Description - VLOOKUP
            row.push({ f: `IF(O${rowNum}="","",VLOOKUP(O${rowNum},Products!A:C,3,FALSE))`, v: r === 0 ? sampleProduct.description : '' });
            
            // HSN/SAC - VLOOKUP
            row.push({ f: `IF(O${rowNum}="","",VLOOKUP(O${rowNum},Products!A:D,4,FALSE))`, v: r === 0 ? sampleProduct.hsn : '' });
            
            // Unit - VLOOKUP
            row.push({ f: `IF(O${rowNum}="","",VLOOKUP(O${rowNum},Products!A:E,5,FALSE))`, v: r === 0 ? sampleProduct.unit : '' });
            
            // Quantity
            row.push(r === 0 ? 2 : '');
            
            // Purchase Rate - VLOOKUP
            row.push({ f: `IF(O${rowNum}="","",VLOOKUP(O${rowNum},Products!A:F,6,FALSE))`, v: r === 0 ? sampleProduct.price : '' });
            
            // Discount %
            row.push(r === 0 ? 0 : '');
            
            // GST / Tax % - VLOOKUP
            row.push({ f: `IF(O${rowNum}="","",VLOOKUP(O${rowNum},Products!A:G,7,FALSE))`, v: r === 0 ? sampleProduct.taxRate : '' });
            
            // Tax Amount - formula
            row.push({ f: `IF(OR(T${rowNum}="",U${rowNum}="",W${rowNum}=""),"",T${rowNum}*U${rowNum}*(1-V${rowNum}/100)*W${rowNum}/100)`, v: r === 0 ? (2 * 800 * (1-0/100) * 18/100).toFixed(2) : '' });
            
            // Total Amount - formula
            row.push({ f: `IF(OR(T${rowNum}="",U${rowNum}=""),"",T${rowNum}*U${rowNum}*(1-V${rowNum}/100)+X${rowNum})`, v: r === 0 ? (2 * 800 * (1-0/100) * (1+18/100)).toFixed(2) : '' });
            
            // Notes
            row.push('');
            
            dataRows.push(row);
        }
        
        const allRows = [templateHeaders, ...dataRows];
        const ws1 = XLSX.utils.aoa_to_sheet(allRows);
        
        // Set column widths
        ws1['!cols'] = [
            { wch: 14 },  // Order Date
            { wch: 30 },  // Supplier Name
            { wch: 14 },  // Supplier ID
            { wch: 20 },  // Supplier GSTIN
            { wch: 16 },  // Supplier State
            { wch: 22 },  // Purchase Invoice Number
            { wch: 14 },  // Bill Type
            { wch: 12 },  // GST Type
            { wch: 16 },  // Payment Mode
            { wch: 10 },  // Status
            { wch: 14 },  // Paid Amount
            { wch: 30 },  // Shipping Address
            { wch: 16 },  // Payment Terms
            { wch: 30 },  // Terms & Conditions
            { wch: 30 },  // Product Name
            { wch: 18 },  // Product ID / SKU
            { wch: 35 },  // Description
            { wch: 14 },  // HSN/SAC
            { wch: 10 },  // Unit
            { wch: 10 },  // Quantity
            { wch: 14 },  // Purchase Rate
            { wch: 12 },  // Discount %
            { wch: 14 },  // GST / Tax %
            { wch: 14 },  // Tax Amount
            { wch: 14 },  // Total Amount
            { wch: 25 }   // Notes
        ];
        
        // Add data validation using NAMED RANGES (bypasses 255-char limit)
        ws1['!data_validation'] = [
            // Supplier Name (column B) -> named range "SupplierNames"
            { sqref: `B2:B${lastRow}`, type: 'list', formula1: 'SupplierNames', allowBlank: true, showErrorMessage: true, errorTitle: 'Invalid Supplier', error: 'Select from dropdown or type new name' },
            // Bill Type (column G)
            { sqref: `G2:G${lastRow}`, type: 'list', formula1: '"GST Bill,Non-GST Bill"', allowBlank: false, showErrorMessage: true, errorTitle: 'Invalid Bill Type', error: 'Must be "GST Bill" or "Non-GST Bill"' },
            // GST Type (column H)
            { sqref: `H2:H${lastRow}`, type: 'list', formula1: '"Local,Non-Local"', allowBlank: true, showErrorMessage: true, errorTitle: 'Invalid GST Type', error: 'Must be "Local" or "Non-Local"' },
            // Payment Mode (column I)
            { sqref: `I2:I${lastRow}`, type: 'list', formula1: '"Cash,Cheque,Bank Transfer,UPI,Credit Card"', allowBlank: true },
            // Status (column J)
            { sqref: `J2:J${lastRow}`, type: 'list', formula1: '"Paid,Pending,Overdue"', allowBlank: false, showErrorMessage: true, errorTitle: 'Invalid Status', error: 'Must be "Paid", "Pending", or "Overdue"' },
            // Payment Terms (column L)
            { sqref: `L2:L${lastRow}`, type: 'list', formula1: 'PaymentTermsList', allowBlank: true },
            // Product Name (column O) -> named range "ProductNames"
            { sqref: `O2:O${lastRow}`, type: 'list', formula1: 'ProductNames', allowBlank: true, showErrorMessage: true, errorTitle: 'Invalid Product', error: 'Select from dropdown or type new name' },
            // Unit (column R) -> named range "UnitList"
            { sqref: `R2:R${lastRow}`, type: 'list', formula1: 'UnitList', allowBlank: true },
            // GST / Tax % (column W) -> named range "TaxRateList"
            { sqref: `W2:W${lastRow}`, type: 'list', formula1: 'TaxRateList', allowBlank: true, showErrorMessage: true, errorTitle: 'Invalid Tax Rate', error: 'Select valid tax rate' },
            // Quantity (column T) - positive integer
            { sqref: `T2:T${lastRow}`, type: 'whole', operator: 'greaterThan', formula1: '0', allowBlank: false, showErrorMessage: true, errorTitle: 'Invalid Quantity', error: 'Quantity must be a positive integer' },
            // Purchase Rate (column U) - positive number
            { sqref: `U2:U${lastRow}`, type: 'decimal', operator: 'greaterThanOrEqual', formula1: '0', allowBlank: false, showErrorMessage: true, errorTitle: 'Invalid Rate', error: 'Rate must be a positive number' },
            // Discount % (column V) - 0 to 100
            { sqref: `V2:V${lastRow}`, type: 'decimal', operator: 'between', formula1: '0', formula2: '100', allowBlank: true }
        ];
        
        // Freeze panes (header row)
        ws1['!freeze'] = { x: 0, y: 1 };
        
        // Add auto-filter for table-like behavior
        ws1['!autofilter'] = { ref: `A1:Z${lastRow}` };
        
        XLSX.utils.book_append_sheet(wb, ws1, 'Purchase Import Template');
        
        // ==========================================
        // SHEET 2: Suppliers Master Data (Hidden) - for VLOOKUP & named range
        // ==========================================
        const supplierHeaders = ['Supplier Name', 'Supplier ID', 'GSTIN', 'State', 'Phone', 'Email', 'Address'];
        const supplierRows = suppliers.map(s => [s.name, s.id, s.gstin, s.state, s.phone, s.email, s.address]);
        const ws2 = XLSX.utils.aoa_to_sheet([supplierHeaders, ...supplierRows]);
        ws2['!cols'] = [{ wch: 30 }, { wch: 14 }, { wch: 20 }, { wch: 16 }, { wch: 16 }, { wch: 25 }, { wch: 40 }];
        ws2['!hidden'] = true;
        XLSX.utils.book_append_sheet(wb, ws2, 'Suppliers');
        
        // Define named range "SupplierNames" -> Suppliers!A2:A{lastSupplierRow}
        const lastSupplierRow = suppliers.length + 1;
        if (!wb.Workbook) wb.Workbook = {};
        if (!wb.Workbook.Names) wb.Workbook.Names = [];
        wb.Workbook.Names.push({
            Name: 'SupplierNames',
            Ref: `Suppliers!$A$2:$A$${lastSupplierRow}`,
            Hidden: true
        });
        
        // ==========================================
        // SHEET 3: Products Master Data (Hidden) - for VLOOKUP & named ranges
        // ==========================================
        const productHeaders = ['Product Name', 'Product ID / SKU', 'Description', 'HSN/SAC', 'Unit', 'Purchase Price', 'Tax Rate %', 'Category'];
        const productRows = products.map(p => [p.name, p.sku, p.description, p.hsn, p.unit, p.price, p.taxRate, p.category]);
        const ws3 = XLSX.utils.aoa_to_sheet([productHeaders, ...productRows]);
        ws3['!cols'] = [{ wch: 30 }, { wch: 18 }, { wch: 35 }, { wch: 14 }, { wch: 10 }, { wch: 14 }, { wch: 12 }, { wch: 20 }];
        ws3['!hidden'] = true;
        XLSX.utils.book_append_sheet(wb, ws3, 'Products');
        
        const lastProductRow = products.length + 1;
        // Named range "ProductNames" -> Products!A2:A{lastProductRow}
        wb.Workbook.Names.push({
            Name: 'ProductNames',
            Ref: `Products!$A$2:$A$${lastProductRow}`,
            Hidden: true
        });
        
        // ==========================================
        // SHEET 4: Tax Rates Reference (Hidden) - named range
        // ==========================================
        const taxHeaders = ['Tax Name', 'Tax Rate %'];
        const taxRows = taxRates.map(t => [`GST ${t}%`, t]);
        const ws4 = XLSX.utils.aoa_to_sheet([taxHeaders, ...taxRows]);
        ws4['!cols'] = [{ wch: 16 }, { wch: 14 }];
        ws4['!hidden'] = true;
        XLSX.utils.book_append_sheet(wb, ws4, 'TaxRates');
        
        const lastTaxRow = taxRates.length + 1;
        wb.Workbook.Names.push({
            Name: 'TaxRateList',
            Ref: `TaxRates!$B$2:$B$${lastTaxRow}`,
            Hidden: true
        });
        
        // ==========================================
        // SHEET 5: Units Reference (Hidden) - named range
        // ==========================================
        const unitHeaders = ['Unit Name'];
        const unitRows = units.map(u => [u]);
        const ws5 = XLSX.utils.aoa_to_sheet([unitHeaders, ...unitRows]);
        ws5['!cols'] = [{ wch: 16 }];
        ws5['!hidden'] = true;
        XLSX.utils.book_append_sheet(wb, ws5, 'Units');
        
        const lastUnitRow = units.length + 1;
        wb.Workbook.Names.push({
            Name: 'UnitList',
            Ref: `Units!$A$2:$A$${lastUnitRow}`,
            Hidden: true
        });
        
        // ==========================================
        // SHEET 6: Payment Terms Reference (Hidden) - named range
        // ==========================================
        const ptHeaders = ['Payment Term'];
        const ptRows = paymentTerms.map(p => [p]);
        const ws6 = XLSX.utils.aoa_to_sheet([ptHeaders, ...ptRows]);
        ws6['!cols'] = [{ wch: 20 }];
        ws6['!hidden'] = true;
        XLSX.utils.book_append_sheet(wb, ws6, 'PaymentTerms');
        
        const lastPtRow = paymentTerms.length + 1;
        wb.Workbook.Names.push({
            Name: 'PaymentTermsList',
            Ref: `PaymentTerms!$A$2:$A$${lastPtRow}`,
            Hidden: true
        });
        
        // ==========================================
        // SHEET 7: Instructions
        // ==========================================
        const instructions = [
            ['Purchase Bulk Import - Dynamic Template with Dropdowns & Auto-Fill'],
            [''],
            ['INSTRUCTIONS:'],
            ['1. This template uses Excel Data Validation (dropdowns) and VLOOKUP formulas for auto-fill.'],
            ['2. Fill in the "Purchase Import Template" sheet - each row = one purchase order line item.'],
            ['3. Rows with the same "Purchase Invoice Number" will be grouped into one purchase order.'],
            ['4. Leave "Purchase Invoice Number" blank to auto-generate unique numbers on import.'],
            ['5. Required fields are marked with *'],
            [''],
            ['HOW TO USE DROPDOWNS & AUTO-FILL:'],
            ['• Supplier Name (Col B): Select from dropdown → Supplier ID, GSTIN, State, Address auto-fill via VLOOKUP'],
            ['• Product Name (Col O): Select from dropdown → SKU, Description, HSN, Unit, Rate, Tax% auto-fill via VLOOKUP'],
            ['• All dropdown fields are editable - you can type new values if needed'],
            ['• Override any auto-filled value by typing directly in the cell'],
            ['• Tax Amount (Col X) and Total Amount (Col Y) calculate automatically via formulas'],
            [''],
            ['DROPDOWN LISTS (powered by hidden reference sheets with named ranges):'],
            ['• Suppliers sheet: All your existing suppliers (named range: SupplierNames)'],
            ['• Products sheet: All your inventory products with prices & tax rates (named range: ProductNames)'],
            ['• TaxRates sheet: Available GST rates (named range: TaxRateList)'],
            ['• Units sheet: Measurement units (named range: UnitList)'],
            ['• PaymentTerms sheet: Standard payment terms (named range: PaymentTermsList)'],
            [''],
            ['BILL TYPE & GST TYPE:'],
            ['• GST Bill + Local = CGST + SGST'],
            ['• GST Bill + Non-Local = IGST'],
            ['• Non-GST Bill = No tax (leave GST Type blank)'],
            [''],
            ['MULTIPLE PURCHASE ORDERS IN ONE FILE:'],
            ['• Enter multiple rows with same Purchase Invoice Number → One PO with multiple items'],
            ['• Different Purchase Invoice Numbers → Separate purchase orders'],
            ['• Blank Purchase Invoice Numbers → Auto-generated unique numbers on import'],
            [''],
            ['IMPORT PROCESS:'],
            ['1. Complete the template with your data'],
            ['2. Save the Excel file (.xlsx)'],
            ['3. In Domange: Purchases → Bulk Import → Import File'],
            ['4. Upload the file → Validate → Review preview → Confirm Import'],
            [''],
            ['VALIDATION RULES:'],
            ['• Supplier Name should match master data (or will be flagged for review)'],
            ['• Product Name should match master data (or will be flagged for review)'],
            ['• Quantity > 0, Rate >= 0, Discount 0-100%, Tax Rate from list'],
            ['• Order Date in YYYY-MM-DD format'],
            ['• At least one line item per purchase order'],
            [''],
            ['NOTE: Hidden reference sheets (Suppliers, Products, TaxRates, Units, PaymentTerms)'],
            ['are included for VLOOKUP formulas and named ranges. Do not delete or rename them.']
        ];
        const ws7 = XLSX.utils.aoa_to_sheet(instructions);
        ws7['!cols'] = [{ wch: 80 }, { wch: 80 }];
        XLSX.utils.book_append_sheet(wb, ws7, 'Instructions');
        
        XLSX.writeFile(wb, `Purchase_Import_Template_${new Date().toISOString().split('T')[0]}.xlsx`);
        showToast('Purchase import template with dropdowns & auto-fill downloaded successfully');
    } catch (err) {
        console.error('Error generating purchase import template:', err);
        showToast('Failed to generate template', 'error');
    }
};

// ─── Bulk Import Modal ────────────────────────────────────────
window.openBulkImportModal = (module) => {
    const moduleLabel = module === 'sales' ? 'Sales' : 'Purchase';
    const content = `
        <form id="bulk-import-form" data-module="${module}">
            <div class="form-group">
                <label>Module</label>
                <input type="text" value="${moduleLabel} Invoices" readonly style="background: var(--surface-2); color: var(--text-secondary);">
            </div>
            <div class="form-group">
                <label>Upload Excel File</label>
                <input type="file" id="bulk-import-file" accept=".xlsx,.xls" required>
                <div class="field-helper-info">Select the completed import template file (.xlsx or .xls)</div>
            </div>
            <div class="bulk-import-progress hidden" id="bulk-import-progress">
                <div class="progress-bar"><div class="progress-fill" id="bulk-import-progress-fill"></div></div>
                <div class="progress-text">
                    <span id="bulk-import-progress-text">Ready to import...</span>
                    <span id="bulk-import-progress-percent">0%</span>
                </div>
            </div>
            <div class="bulk-import-results hidden" id="bulk-import-results">
                <h4 style="margin-bottom: 0.75rem; display: flex; align-items: center; gap: 0.5rem;"><i class="fas fa-chart-bar"></i> Import Results</h4>
                <div class="result-row"><span class="result-label">Total Records:</span><span class="result-value" id="result-total">0</span></div>
                <div class="result-row"><span class="result-label">Successfully Created:</span><span class="result-value success" id="result-success">0</span></div>
                <div class="result-row"><span class="result-label">Failed:</span><span class="result-value error" id="result-failed">0</span></div>
                <div class="result-row"><span class="result-label">Duplicates:</span><span class="result-value warning" id="result-duplicates">0</span></div>
            </div>
            <div class="bulk-import-error-report hidden" id="bulk-import-error-report">
                <h4 style="margin-bottom: 0.75rem; display: flex; align-items: center; gap: 0.5rem;"><i class="fas fa-exclamation-triangle"></i> Error Details</h4>
                <table class="renewals-table">
                    <thead>
                        <tr><th>Row</th><th>Field</th><th>Value</th><th>Error</th></tr>
                    </thead>
                    <tbody id="bulk-import-errors"></tbody>
                </table>
                <div style="text-align: right; margin-top: 0.75rem;">
                    <button type="button" class="btn-secondary" onclick="downloadErrorReport()" style="width: auto;"><i class="fas fa-file-excel"></i> Download Error Report</button>
                </div>
            </div>
            <div class="modal-form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="button" class="btn-primary" id="bulk-import-validate-btn" onclick="validateBulkImportFile()" style="width: auto;"><i class="fas fa-check-circle"></i> Validate File</button>
                <button type="button" class="btn-success hidden" id="bulk-import-confirm-btn" onclick="confirmBulkImport()" style="width: auto;"><i class="fas fa-save"></i> Confirm Import</button>
            </div>
        </form>
    `;
    openModal(`Bulk Import - ${moduleLabel} Invoices`, content);
    
    // Store module in state for later use
    state.bulkImportModule = module;
    state.bulkImportData = null;
    state.bulkImportErrors = [];
    state.bulkImportValidated = false;
};

// ─── Bulk Import Validation ───────────────────────────────────
window.validateBulkImportFile = async () => {
    const fileInput = document.getElementById('bulk-import-file');
    const module = state.bulkImportModule;
    
    if (!fileInput.files.length) {
        showToast('Please select a file first', 'warning');
        return;
    }
    
    const file = fileInput.files[0];
    if (!window.XLSX) { showToast('Excel library not loaded', 'error'); return; }
    
    const progressDiv = document.getElementById('bulk-import-progress');
    const progressFill = document.getElementById('bulk-import-progress-fill');
    const progressText = document.getElementById('bulk-import-progress-text');
    const progressPercent = document.getElementById('bulk-import-progress-percent');
    const validateBtn = document.getElementById('bulk-import-validate-btn');
    const confirmBtn = document.getElementById('bulk-import-confirm-btn');
    const resultsDiv = document.getElementById('bulk-import-results');
    const errorReportDiv = document.getElementById('bulk-import-error-report');
    
    progressDiv.classList.remove('hidden');
    resultsDiv.classList.add('hidden');
    errorReportDiv.classList.add('hidden');
    validateBtn.disabled = true;
    confirmBtn.classList.add('hidden');
    
    try {
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                const wb = XLSX.read(data, { type: 'array' });
                const ws = wb.Sheets[wb.SheetNames[0]];
                const rows = XLSX.utils.sheet_to_json(ws, { defval: '', header: 1 });
                
                if (rows.length < 2) {
                    showToast('File must have at least a header row and one data row', 'warning');
                    resetProgress();
                    return;
                }
                
                const headers = rows[0];
                const dataRows = rows.slice(1);
                
                progressText.textContent = `Processing ${dataRows.length} rows...`;
                progressFill.style.width = '20%';
                progressPercent.textContent = '20%';
                
                // Helper to get value by header name
                const getVal = (row, header) => {
                    const idx = headers.indexOf(header);
                    return idx >= 0 ? (row[idx] || '').toString().trim() : '';
                };
                
                // Determine column indices for new format
                const isSales = module === 'sales';
                const invoiceNumHeader = isSales ? 'Invoice Number' : 'Purchase Invoice Number';
                const partyNameHeader = isSales ? 'Customer Name*' : 'Supplier Name*';
                const dateHeader = isSales ? 'Invoice Date*' : 'Order Date*';
                const billTypeHeader = 'Bill Type*';
                const gstTypeHeader = 'GST Type';
                const paymentModeHeader = 'Payment Mode';
                const statusHeader = 'Status*';
                const receivedPaidHeader = isSales ? 'Received Amount' : 'Paid Amount';
                const shipToHeader = 'Shipping Address';
                const paymentTermsHeader = 'Payment Terms';
                const termsHeader = 'Terms & Conditions';
                const productNameHeader = 'Product Name*';
                const productIdHeader = 'Product ID / SKU';
                const descriptionHeader = 'Description';
                const hsnHeader = 'HSN/SAC';
                const unitHeader = 'Unit';
                const qtyHeader = 'Quantity*';
                const rateHeader = isSales ? 'Rate*' : 'Purchase Rate*';
                const discountHeader = 'Discount %';
                const taxHeader = 'GST / Tax %*';
                const taxAmountHeader = 'Tax Amount';
                const totalAmountHeader = 'Total Amount';
                const notesHeader = 'Notes';
                
                // Group rows by invoice number
                const invoiceGroups = new Map();
                const rowsWithoutInvoiceNum = [];
                
                for (let i = 0; i < dataRows.length; i++) {
                    const row = dataRows[i];
                    const rowNum = i + 2;
                    const invoiceNum = getVal(row, invoiceNumHeader) || `ROW_${rowNum}`;
                    
                    if (!getVal(row, invoiceNumHeader)) {
                        rowsWithoutInvoiceNum.push({ rowNum, row, invoiceNum });
                    }
                    
                    if (!invoiceGroups.has(invoiceNum)) {
                        invoiceGroups.set(invoiceNum, []);
                    }
                    invoiceGroups.get(invoiceNum).push({ rowNum, row });
                }
                
                // Validate each invoice group
                const errors = [];
                const validInvoiceGroups = [];
                
                let processedCount = 0;
                const totalGroups = invoiceGroups.size + (rowsWithoutInvoiceNum.length > 0 ? 1 : 0);
                
                for (const [invoiceNum, groupRows] of invoiceGroups) {
                    const groupErrors = validateInvoiceGroup(groupRows, headers, module, getVal, isSales);
                    if (groupErrors.length > 0) {
                        errors.push(...groupErrors);
                    } else {
                        validInvoiceGroups.push({ invoiceNum, rows: groupRows });
                    }
                    
                    processedCount++;
                    const progress = 20 + Math.round((processedCount / totalGroups) * 60);
                    progressFill.style.width = `${progress}%`;
                    progressPercent.textContent = `${progress}%`;
                    
                    if (processedCount % 5 === 0) await new Promise(r => setTimeout(r, 10));
                }
                
                // Handle rows without invoice numbers (each becomes its own invoice)
                if (rowsWithoutInvoiceNum.length > 0) {
                    for (const { rowNum, row, invoiceNum } of rowsWithoutInvoiceNum) {
                        const groupErrors = validateInvoiceGroup([{ rowNum, row }], headers, module, getVal, isSales);
                        if (groupErrors.length > 0) {
                            errors.push(...groupErrors);
                        } else {
                            validInvoiceGroups.push({ invoiceNum, rows: [{ rowNum, row }] });
                        }
                    }
                }
                
                state.bulkImportData = { headers, validInvoiceGroups, module };
                state.bulkImportErrors = errors;
                state.bulkImportValidated = true;
                
                progressFill.style.width = '100%';
                progressPercent.textContent = '100%';
                progressText.textContent = `Validation complete: ${validInvoiceGroups.length} valid invoices, ${errors.length} errors`;
                
                // Show results
                document.getElementById('result-total').textContent = dataRows.length;
                document.getElementById('result-success').textContent = validInvoiceGroups.length;
                document.getElementById('result-failed').textContent = errors.length > 0 ? 'Has errors' : 0;
                document.getElementById('result-duplicates').textContent = 0;
                
                resultsDiv.classList.remove('hidden');
                
                if (errors.length > 0) {
                    errorReportDiv.classList.remove('hidden');
                    const errorTbody = document.getElementById('bulk-import-errors');
                    errorTbody.innerHTML = errors.slice(0, 100).map(err => `
                        <tr>
                            <td>${err.row}</td>
                            <td>${err.field}</td>
                            <td>${err.value}</td>
                            <td style="color: var(--danger);">${err.message}</td>
                        </tr>
                    `).join('');
                    if (errors.length > 100) {
                        errorTbody.innerHTML += `<tr><td colspan="4" style="text-align:center; color: var(--text-muted);">... and ${errors.length - 100} more errors</td></tr>`;
                    }
                }
                
                if (validInvoiceGroups.length > 0) {
                    confirmBtn.classList.remove('hidden');
                    validateBtn.textContent = 'Re-validate';
                }
                
                validateBtn.disabled = false;
                showToast(`Validation complete: ${validInvoiceGroups.length} valid invoices, ${errors.length} errors`);
                
            } catch (parseErr) {
                console.error('Excel parse error:', parseErr);
                showToast('Failed to parse Excel file', 'error');
                resetProgress();
            }
        };
        reader.readAsArrayBuffer(file);
    } catch (err) {
        console.error('Validation error:', err);
        showToast('Validation failed', 'error');
        resetProgress();
    }
    
    function resetProgress() {
        progressDiv.classList.add('hidden');
        progressFill.style.width = '0%';
        progressPercent.textContent = '0%';
        validateBtn.disabled = false;
    }
};

// Validate a group of rows belonging to the same invoice
function validateInvoiceGroup(groupRows, headers, module, getVal, isSales) {
    const errors = [];
    
    if (groupRows.length === 0) return errors;
    
    // Use first row for invoice-level validation
    const firstRow = groupRows[0].row;
    const firstRowNum = groupRows[0].rowNum;
    
    // Required invoice-level fields
    const dateVal = getVal(firstRow, isSales ? 'Invoice Date*' : 'Order Date*');
    const partyNameVal = getVal(firstRow, isSales ? 'Customer Name*' : 'Supplier Name*');
    const billTypeVal = getVal(firstRow, 'Bill Type*');
    const statusVal = getVal(firstRow, 'Status*');
    
    if (!dateVal) {
        errors.push({ row: firstRowNum, field: isSales ? 'Invoice Date*' : 'Order Date*', value: '', message: 'Date is required' });
    } else if (!/^\d{4}-\d{2}-\d{2}$/.test(dateVal)) {
        errors.push({ row: firstRowNum, field: isSales ? 'Invoice Date*' : 'Order Date*', value: dateVal, message: 'Invalid date format (use YYYY-MM-DD)' });
    }
    
    if (!partyNameVal) {
        errors.push({ row: firstRowNum, field: isSales ? 'Customer Name*' : 'Supplier Name*', value: '', message: `${isSales ? 'Customer' : 'Supplier'} Name is required` });
    } else {
        // Check if party exists in master data
        const party = isSales 
            ? state.customers.find(c => c.name === partyNameVal)
            : state.suppliers.find(s => s.name === partyNameVal);
        if (!party) {
            errors.push({ row: firstRowNum, field: isSales ? 'Customer Name*' : 'Supplier Name*', value: partyNameVal, message: `${isSales ? 'Customer' : 'Supplier'} not found in master data (will need confirmation during import)` });
        }
    }
    
    if (!billTypeVal) {
        errors.push({ row: firstRowNum, field: 'Bill Type*', value: '', message: 'Bill Type is required' });
    } else if (!['GST Bill', 'Non-GST Bill'].includes(billTypeVal)) {
        errors.push({ row: firstRowNum, field: 'Bill Type*', value: billTypeVal, message: 'Must be "GST Bill" or "Non-GST Bill"' });
    }
    
    if (!statusVal) {
        errors.push({ row: firstRowNum, field: 'Status*', value: '', message: 'Status is required' });
    } else if (!['Paid', 'Pending', 'Overdue'].includes(statusVal)) {
        errors.push({ row: firstRowNum, field: 'Status*', value: statusVal, message: 'Must be "Paid", "Pending", or "Overdue"' });
    }
    
    // Validate GST Type for GST Bills
    if (billTypeVal === 'GST Bill') {
        const gstType = getVal(firstRow, 'GST Type');
        if (!gstType) {
            errors.push({ row: firstRowNum, field: 'GST Type', value: '', message: 'GST Type is required for GST Bills' });
        } else if (!['Local', 'Non-Local'].includes(gstType)) {
            errors.push({ row: firstRowNum, field: 'GST Type', value: gstType, message: 'Must be "Local" or "Non-Local"' });
        }
    }
    
    // Validate payment mode
    const paymentMode = getVal(firstRow, 'Payment Mode');
    if (paymentMode && !['Cash', 'Cheque', 'Bank Transfer', 'UPI', 'Credit Card', ''].includes(paymentMode)) {
        errors.push({ row: firstRowNum, field: 'Payment Mode', value: paymentMode, message: 'Invalid payment mode' });
    }
    
    // Validate consistency across all rows in the group
    for (let i = 1; i < groupRows.length; i++) {
        const row = groupRows[i].row;
        const rowNum = groupRows[i].rowNum;
        
        // Check customer/supplier consistency
        const partyName = getVal(row, isSales ? 'Customer Name*' : 'Supplier Name*');
        if (partyName !== partyNameVal) {
            errors.push({ row: rowNum, field: isSales ? 'Customer Name*' : 'Supplier Name*', value: partyName, message: `Must match first row's ${isSales ? 'customer' : 'supplier'} (${partyNameVal})` });
        }
        
        // Check bill type consistency
        const bt = getVal(row, 'Bill Type*');
        if (bt !== billTypeVal) {
            errors.push({ row: rowNum, field: 'Bill Type*', value: bt, message: `Must match first row's bill type (${billTypeVal})` });
        }
        
        // Check GST type consistency
        const gt = getVal(row, 'GST Type');
        const firstGt = getVal(firstRow, 'GST Type');
        if (gt !== firstGt) {
            errors.push({ row: rowNum, field: 'GST Type', value: gt, message: `Must match first row's GST type (${firstGt})` });
        }
    }
    
    // Validate each line item (row)
    let hasValidItems = false;
    for (const { row, rowNum } of groupRows) {
        const itemErrors = validateLineItem(row, headers, module, getVal, isSales, rowNum);
        if (itemErrors.length === 0) {
            hasValidItems = true;
        }
        errors.push(...itemErrors);
    }
    
    if (!hasValidItems) {
        errors.push({ row: firstRowNum, field: 'Items', value: '', message: 'At least one valid line item is required' });
    }
    
    return errors;
}

// Validate a single line item (row)
function validateLineItem(row, headers, module, getVal, isSales, rowNum) {
    const errors = [];
    
    const productName = getVal(row, 'Product Name*');
    const productId = getVal(row, 'Product ID / SKU');
    const qty = getVal(row, 'Quantity*');
    const rate = getVal(row, isSales ? 'Rate*' : 'Purchase Rate*');
    const discount = getVal(row, 'Discount %');
    const tax = getVal(row, 'GST / Tax %*');
    const hsn = getVal(row, 'HSN/SAC');
    const unit = getVal(row, 'Unit');
    
    // At least product name or product ID is required
    if (!productName && !productId) {
        errors.push({ row: rowNum, field: 'Product Name* / Product ID / SKU', value: '', message: 'Product Name or Product ID is required' });
    }
    
    // Validate product exists if name provided
    if (productName) {
        const product = state.inventory.find(p => p.name === productName);
        if (!product) {
            errors.push({ row: rowNum, field: 'Product Name*', value: productName, message: 'Product not found in master data (will need confirmation during import)' });
        }
    }
    
    // Validate product exists if ID provided
    if (productId) {
        const product = state.inventory.find(p => p.sku === productId || p.id === productId);
        if (!product) {
            errors.push({ row: rowNum, field: 'Product ID / SKU', value: productId, message: 'Product not found in master data' });
        }
    }
    
    if (!qty) {
        errors.push({ row: rowNum, field: 'Quantity*', value: '', message: 'Quantity is required' });
    } else if (isNaN(parseInt(qty)) || parseInt(qty) <= 0) {
        errors.push({ row: rowNum, field: 'Quantity*', value: qty, message: 'Quantity must be a positive integer' });
    }
    
    if (!rate) {
        errors.push({ row: rowNum, field: isSales ? 'Rate*' : 'Purchase Rate*', value: '', message: 'Rate is required' });
    } else if (isNaN(parseFloat(rate)) || parseFloat(rate) < 0) {
        errors.push({ row: rowNum, field: isSales ? 'Rate*' : 'Purchase Rate*', value: rate, message: 'Rate must be a valid positive number' });
    }
    
    if (discount && (isNaN(parseFloat(discount)) || parseFloat(discount) < 0 || parseFloat(discount) > 100)) {
        errors.push({ row: rowNum, field: 'Discount %', value: discount, message: 'Discount must be between 0 and 100' });
    }
    
    if (!tax) {
        errors.push({ row: rowNum, field: 'GST / Tax %*', value: '', message: 'Tax % is required' });
    } else if (isNaN(parseFloat(tax)) || parseFloat(tax) < 0) {
        errors.push({ row: rowNum, field: 'GST / Tax %*', value: tax, message: 'Tax must be a valid positive number' });
    }
    
    // Validate HSN if provided
    if (hsn && !/^\d{4,8}$/.test(hsn)) {
        errors.push({ row: rowNum, field: 'HSN/SAC', value: hsn, message: 'HSN/SAC should be 4-8 digits' });
    }
    
    return errors;
}

// ─── Confirm Bulk Import ──────────────────────────────────────
window.confirmBulkImport = async () => {
    if (!state.bulkImportValidated || !state.bulkImportData) {
        showToast('Please validate the file first', 'warning');
        return;
    }
    
    const { headers, validInvoiceGroups, module } = state.bulkImportData;
    const isSales = module === 'sales';
    
    const confirmBtn = document.getElementById('bulk-import-confirm-btn');
    const progressDiv = document.getElementById('bulk-import-progress');
    const progressFill = document.getElementById('bulk-import-progress-fill');
    const progressText = document.getElementById('bulk-import-progress-text');
    const progressPercent = document.getElementById('bulk-import-progress-percent');
    const resultsDiv = document.getElementById('bulk-import-results');
    
    confirmBtn.disabled = true;
    confirmBtn.innerHTML = '<span class="loader"></span> Importing...';
    progressDiv.classList.remove('hidden');
    
    let successCount = 0;
    let failedCount = 0;
    let duplicateCount = 0;
    const importErrors = [];
    
    for (let i = 0; i < validInvoiceGroups.length; i++) {
        const { invoiceNum, rows } = validInvoiceGroups[i];
        
        progressText.textContent = `Importing invoice ${i + 1} of ${validInvoiceGroups.length}...`;
        progressFill.style.width = `${Math.round((i / validInvoiceGroups.length) * 100)}%`;
        progressPercent.textContent = `${Math.round((i / validInvoiceGroups.length) * 100)}%`;
        
        try {
            // Create invoice from grouped rows
            const result = await createInvoiceFromGroup(rows, headers, module);
            if (result.success) {
                successCount++;
            } else if (result.duplicate) {
                duplicateCount++;
                importErrors.push({ row: rows[0].rowNum, field: 'Invoice', value: result.invoiceNo, message: 'Duplicate invoice number' });
            } else {
                failedCount++;
                importErrors.push({ row: rows[0].rowNum, field: 'Invoice', value: '', message: result.error });
            }
        } catch (err) {
            failedCount++;
            importErrors.push({ row: rows[0].rowNum, field: 'Invoice', value: '', message: err.message });
        }
        
        // Yield to UI
        if (i % 5 === 0) await new Promise(r => setTimeout(r, 10));
    }
    
    progressFill.style.width = '100%';
    progressPercent.textContent = '100%';
    progressText.textContent = 'Import complete!';
    
    // Update results
    document.getElementById('result-success').textContent = successCount;
    document.getElementById('result-failed').textContent = failedCount;
    document.getElementById('result-duplicates').textContent = duplicateCount;
    
    // Show error report if any
    if (importErrors.length > 0) {
        const errorReportDiv = document.getElementById('bulk-import-error-report');
        errorReportDiv.classList.remove('hidden');
        const errorTbody = document.getElementById('bulk-import-errors');
        errorTbody.innerHTML = importErrors.slice(0, 100).map(err => `
            <tr>
                <td>${err.row}</td>
                <td>${err.field}</td>
                <td>${err.value}</td>
                <td style="color: var(--danger);">${err.message}</td>
            </tr>
        `).join('');
    }
    
    confirmBtn.classList.add('hidden');
    showToast(`Import complete: ${successCount} created, ${failedCount} failed, ${duplicateCount} duplicates`);
    
    // Refresh module data
    await loadAppState();
    applyModuleFilters(module);
    updateDashboardStats();
};

async function createInvoiceFromGroup(groupRows, headers, module) {
    const isSales = module === 'sales';
    const getVal = (row, header) => {
        const idx = headers.indexOf(header);
        return idx >= 0 ? (row[idx] || '').toString().trim() : '';
    };
    
    // Use first row for invoice-level data
    const firstRow = groupRows[0].row;
    
    const date = getVal(firstRow, isSales ? 'Invoice Date*' : 'Order Date*');
    const partyName = getVal(firstRow, isSales ? 'Customer Name*' : 'Supplier Name*');
    const billType = getVal(firstRow, 'Bill Type*');
    const gstType = getVal(firstRow, 'GST Type') || 'Local';
    const paymentMode = getVal(firstRow, 'Payment Mode');
    const status = getVal(firstRow, 'Status*');
    const receivedPaidAmount = parseFloat(getVal(firstRow, isSales ? 'Received Amount' : 'Paid Amount')) || 0;
    const shipTo = getVal(firstRow, 'Shipping Address');
    const paymentTerms = getVal(firstRow, 'Payment Terms');
    const terms = getVal(firstRow, 'Terms & Conditions');
    
    // Find party by name
    const party = isSales 
        ? state.customers.find(c => c.name === partyName)
        : state.suppliers.find(s => s.name === partyName);
    if (!party) return { success: false, error: `${isSales ? 'Customer' : 'Supplier'} not found: ${partyName}` };
    
    // Collect items from all rows in the group
    const items = [];
    for (const { row } of groupRows) {
        const productName = getVal(row, 'Product Name*');
        const productId = getVal(row, 'Product ID / SKU');
        const qty = parseInt(getVal(row, 'Quantity*')) || 0;
        const rate = parseFloat(getVal(row, isSales ? 'Rate*' : 'Purchase Rate*')) || 0;
        const discount = parseFloat(getVal(row, 'Discount %')) || 0;
        const tax = parseFloat(getVal(row, 'GST / Tax %*')) || 0;
        const hsn = getVal(row, 'HSN/SAC');
        const unit = getVal(row, 'Unit');
        const description = getVal(row, 'Description');
        
        if (!productName && !productId) continue;
        if (qty <= 0 || rate <= 0) continue;
        
        // Find product by name first, then by ID/SKU
        let product = null;
        if (productName) {
            product = state.inventory.find(p => p.name === productName);
        }
        if (!product && productId) {
            product = state.inventory.find(p => p.sku === productId || p.id === productId);
        }
        if (!product) continue;
        
        const lineSubtotal = qty * rate * (1 - discount / 100);
        const lineTax = (billType === 'GST Bill') ? lineSubtotal * (tax / 100) : 0;
        const lineTotal = lineSubtotal + lineTax;
        
        items.push({
            name: product.name,
            code: product.sku,
            hsn: hsn || product.hsn || '84716050',
            qty,
            price: rate.toString(),
            tax,
            discount,
            total: lineTotal.toFixed(2),
            unit: unit || product.unit || 'PCS',
            description: description || product.description || product.name
        });
    }
    
    if (items.length === 0) return { success: false, error: 'No valid items' };
    
    // Calculate totals
    const subtotal = items.reduce((sum, item) => sum + item.qty * parseFloat(item.price) * (1 - (item.discount || 0) / 100), 0);
    const taxTotal = items.reduce((sum, item) => sum + (billType === 'GST Bill' ? item.qty * parseFloat(item.price) * (1 - (item.discount || 0) / 100) * (item.tax / 100) : 0), 0);
    const grandTotal = subtotal + taxTotal;
    const pendingAmount = grandTotal - receivedPaidAmount;
    
    // Generate invoice number
    const prefix = isSales ? 'INV' : 'PUR';
    const existing = isSales ? state.sales : state.purchases;
    const nums = existing.map(s => {
        const match = s.id.match(/\d+/);
        return match ? parseInt(match[0]) : 0;
    });
    const nextNum = (Math.max(...nums, 0) + 1).toString().padStart(3, '0');
    const invoiceNo = `${prefix}-${nextNum}`;
    
    // Check duplicate
    if (existing.some(s => s.id === invoiceNo)) {
        return { success: false, duplicate: true, invoiceNo };
    }
    
    // Create invoice object
    const invoice = {
        _id: invoiceNo,
        id: invoiceNo,
        date,
        [isSales ? 'customer' : 'supplier']: party.name,
        [isSales ? 'customerObj' : 'supplierObj']: party,
        shipTo,
        billType,
        gstType,
        items,
        subtotal: subtotal.toFixed(2),
        tax: taxTotal.toFixed(2),
        total: grandTotal,
        [isSales ? 'receivedAmount' : 'paidAmount']: receivedPaidAmount,
        pendingAmount,
        paymentMode,
        status,
        terms,
        paymentTerms
    };
    
    // Save to database
    const dbKey = isSales ? 'sales' : 'purchases';
    await db[dbKey].put(invoice);
    
    // Update inventory stock
    for (const item of items) {
        const product = state.inventory.find(p => p.sku === item.code);
        if (product) {
            if (isSales) {
                product.stock -= item.qty;
            } else {
                product.stock += item.qty;
            }
            const latestDoc = await db.inventory.get(product._id);
            await db.inventory.put({ ...latestDoc, stock: product.stock });
        }
    }
    
    // Update state
    if (isSales) {
        state.sales.unshift(invoice);
    } else {
        state.purchases.unshift(invoice);
    }
    
    return { success: true, invoiceNo };
}

// ─── Download Error Report ────────────────────────────────────
window.downloadErrorReport = () => {
    if (!window.XLSX) { showToast('Excel library not loaded', 'error'); return; }
    
    const errors = state.bulkImportErrors || [];
    if (errors.length === 0) {
        showToast('No errors to download', 'info');
        return;
    }
    
    const ws = XLSX.utils.json_to_sheet(errors.map(e => ({
        Row: e.row,
        Field: e.field,
        Value: e.value,
        Error: e.message
    })));
    ws['!cols'] = [{ wch: 8 }, { wch: 30 }, { wch: 30 }, { wch: 60 }];
    
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Import Errors');
    XLSX.writeFile(wb, `Import_Errors_${new Date().toISOString().split('T')[0]}.xlsx`);
    showToast('Error report downloaded');
};

// ─── Renewal Reminder Functions ───────────────────────────────
// Add renewal reminder fields to sale/purchase modals
function getRenewalReminderFields(existingReminder = {}) {
    const enabled = existingReminder.enabled ? 'Yes' : 'No';
    const reminderType = existingReminder.reminderType || 'Monthly';
    const renewalDate = existingReminder.renewalDate || '';
    const reminderBefore = existingReminder.reminderBefore || '7';
    const reminderNotes = existingReminder.reminderNotes || '';
    
    return `
        <div class="renewal-reminder-section">
            <h4><i class="fas fa-bell"></i> Renewal Reminder</h4>
            <div class="renewal-fields-grid">
                <div class="form-group">
                    <label>Enable Renewal Reminder</label>
                    <select id="renewal-enabled" onchange="toggleRenewalFields()">
                        <option value="No" ${enabled === 'No' ? 'selected' : ''}>No</option>
                        <option value="Yes" ${enabled === 'Yes' ? 'selected' : ''}>Yes</option>
                    </select>
                </div>
                <div class="form-group" id="renewal-type-group" style="${enabled === 'Yes' ? '' : 'display:none;'}">
                    <label>Reminder Type</label>
                    <div class="renewal-type-options">
                        <label class="renewal-type-option"><input type="radio" name="renewal-type" value="Monthly" ${reminderType === 'Monthly' ? 'checked' : ''} onchange="document.getElementById('renewal-type').value='Monthly'"> Monthly</label>
                        <label class="renewal-type-option"><input type="radio" name="renewal-type" value="Yearly" ${reminderType === 'Yearly' ? 'checked' : ''} onchange="document.getElementById('renewal-type').value='Yearly'"> Yearly</label>
                        <label class="renewal-type-option"><input type="radio" name="renewal-type" value="Custom" ${reminderType === 'Custom' ? 'checked' : ''} onchange="document.getElementById('renewal-type').value='Custom'"> Custom</label>
                        <input type="hidden" id="renewal-type" value="${reminderType}">
                    </div>
                </div>
                <div class="form-group" id="renewal-date-group" style="${enabled === 'Yes' ? '' : 'display:none;'}">
                    <label>Renewal Date</label>
                    <input type="date" id="renewal-date" value="${renewalDate}">
                </div>
                <div class="form-group" id="renewal-before-group" style="${enabled === 'Yes' ? '' : 'display:none;'}">
                    <label>Remind Before (Days)</label>
                    <select id="renewal-reminder-before" onchange="toggleRenewalCustomDays()">
                        <option value="7" ${reminderBefore === '7' ? 'selected' : ''}>7 Days</option>
                        <option value="15" ${reminderBefore === '15' ? 'selected' : ''}>15 Days</option>
                        <option value="30" ${reminderBefore === '30' ? 'selected' : ''}>30 Days</option>
                        <option value="custom" ${!['7','15','30'].includes(reminderBefore) ? 'selected' : ''}>Custom</option>
                    </select>
                    <input type="number" id="renewal-custom-days" placeholder="Custom days" style="display: ${reminderBefore === 'custom' ? 'block' : 'none'}; margin-top: 0.5rem; width: 100%;" value="${['7','15','30'].includes(reminderBefore) ? '' : reminderBefore}">
                </div>
                <div class="form-group" id="renewal-notes-group" style="${enabled === 'Yes' ? '' : 'display:none;'}">
                    <label>Reminder Notes</label>
                    <textarea id="renewal-notes" rows="2" placeholder="Optional notes for this renewal...">${reminderNotes}</textarea>
                </div>
            </div>
        </div>
    `;
}

window.toggleRenewalFields = () => {
    const enabled = document.getElementById('renewal-enabled')?.value;
    const show = enabled === 'Yes';
    ['renewal-type-group', 'renewal-date-group', 'renewal-before-group', 'renewal-notes-group'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = show ? '' : 'none';
    });
};

window.toggleRenewalCustomDays = () => {
    const select = document.getElementById('renewal-reminder-before');
    const customInput = document.getElementById('renewal-custom-days');
    if (select && customInput) {
        customInput.style.display = select.value === 'custom' ? 'block' : 'none';
    }
};

window.getRenewalReminderData = () => {
    const enabled = document.getElementById('renewal-enabled')?.value === 'Yes';
    if (!enabled) return { enabled: false };
    
    const reminderType = document.getElementById('renewal-type')?.value || 'Monthly';
    const renewalDate = document.getElementById('renewal-date')?.value || '';
    let reminderBefore = document.getElementById('renewal-reminder-before')?.value || '7';
    if (reminderBefore === 'custom') {
        reminderBefore = document.getElementById('renewal-custom-days')?.value || '7';
    }
    const reminderNotes = document.getElementById('renewal-notes')?.value || '';
    
    return {
        enabled: true,
        reminderType,
        renewalDate,
        reminderBefore: parseInt(reminderBefore),
        reminderNotes
    };
};

// Save renewal reminder to database
async function saveRenewalReminder(invoiceId, module, reminderData) {
    if (!reminderData.enabled) {
        // Remove existing reminder if disabled
        await removeRenewalReminder(invoiceId, module);
        return;
    }
    
    const dbKey = module === 'sales' ? 'saleRenewals' : 'purchaseRenewals';
    if (!db[dbKey]) {
        db[dbKey] = new PouchDB(`manager_${dbKey}`);
    }
    
    const reminder = {
        _id: `${module}_${invoiceId}`,
        invoiceId,
        module,
        ...reminderData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        nextReminderDate: calculateNextReminderDate(reminderData)
    };
    
    try {
        const existing = await db[dbKey].get(reminder._id);
        await db[dbKey].put({ ...existing, ...reminder });
    } catch (e) {
        if (e.status === 404) {
            await db[dbKey].put(reminder);
        } else {
            throw e;
        }
    }
    
    // Update state
    if (!state.renewalReminders) state.renewalReminders = [];
    const idx = state.renewalReminders.findIndex(r => r.invoiceId === invoiceId && r.module === module);
    if (idx >= 0) {
        state.renewalReminders[idx] = reminder;
    } else {
        state.renewalReminders.push(reminder);
    }
}

async function removeRenewalReminder(invoiceId, module) {
    const dbKey = module === 'sales' ? 'saleRenewals' : 'purchaseRenewals';
    if (!db[dbKey]) return;
    
    try {
        const doc = await db[dbKey].get(`${module}_${invoiceId}`);
        await db[dbKey].remove(doc);
    } catch (e) {
        if (e.status !== 404) throw e;
    }
    
    if (state.renewalReminders) {
        state.renewalReminders = state.renewalReminders.filter(r => r.invoiceId !== invoiceId || r.module !== module);
    }
}

function calculateNextReminderDate(reminderData) {
    const renewalDate = new Date(reminderData.renewalDate);
    const reminderBefore = reminderData.reminderBefore || 7;
    let nextDate = new Date(renewalDate);
    nextDate.setDate(nextDate.getDate() - reminderBefore);
    
    // If the reminder date has passed, calculate next occurrence
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (nextDate < today) {
        switch (reminderData.reminderType) {
            case 'Monthly':
                while (nextDate < today) {
                    nextDate.setMonth(nextDate.getMonth() + 1);
                }
                break;
            case 'Yearly':
                while (nextDate < today) {
                    nextDate.setFullYear(nextDate.getFullYear() + 1);
                }
                break;
            case 'Custom':
                // For custom, we'd need a custom interval - default to monthly
                while (nextDate < today) {
                    nextDate.setMonth(nextDate.getMonth() + 1);
                }
                break;
        }
    }
    
    return nextDate.toISOString().split('T')[0];
}

// Load renewal reminders from database
async function loadRenewalReminders() {
    if (!state.renewalReminders) state.renewalReminders = [];
    
    // Use existing database instances from initRenewalRemindersDB
    const saleRenewalsDb = db.saleRenewals || new PouchDB('manager_saleRenewals');
    const purchaseRenewalsDb = db.purchaseRenewals || new PouchDB('manager_purchaseRenewals');
    
    try {
        const saleResult = await saleRenewalsDb.allDocs({ include_docs: true });
        const purchaseResult = await purchaseRenewalsDb.allDocs({ include_docs: true });
        
        state.renewalReminders = [
            ...saleResult.rows.map(r => r.doc),
            ...purchaseResult.rows.map(r => r.doc)
        ];
    } catch (e) {
        console.error('Error loading renewal reminders:', e);
    }
}

// Render renewals on dashboard
window.renderRenewalsDashboard = () => {
    if (!state.renewalReminders) return;
    
    const tbody = document.getElementById('renewals-list');
    const emptyDiv = document.getElementById('renewals-empty');
    if (!tbody) return;
    
    const filter = state.renewalFilter || 'all';
    const searchTerm = (state.renewalSearch || '').toLowerCase();
    const startDate = state.renewalStartDate || '';
    const endDate = state.renewalEndDate || '';
    
    const today = new Date().toISOString().split('T')[0];
    
    let renewals = state.renewalReminders.filter(r => {
        if (!r.enabled) return false;
        
        // Filter by type
        if (filter === 'sales' && r.module !== 'sales') return false;
        if (filter === 'purchases' && r.module !== 'purchases') return false;
        
        // Filter by status
        const nextReminder = r.nextReminderDate;
        const renewalDate = r.renewalDate;
        let status = 'upcoming';
        
        if (nextReminder === today) status = 'due-today';
        else if (nextReminder < today) status = 'overdue';
        
        if (filter === 'upcoming' && status !== 'upcoming') return false;
        if (filter === 'due-today' && status !== 'due-today') return false;
        if (filter === 'overdue' && status !== 'overdue') return false;
        
        // Search filter
        if (searchTerm) {
            const invoice = r.module === 'sales' ? state.sales.find(s => s.id === r.invoiceId) : state.purchases.find(p => p.id === r.invoiceId);
            const partyName = invoice ? (r.module === 'sales' ? invoice.customer : invoice.supplier) : '';
            const searchable = `${r.invoiceId} ${partyName}`.toLowerCase();
            if (!searchable.includes(searchTerm)) return false;
        }
        
        // Date range filter
        if (startDate && renewalDate < startDate) return false;
        if (endDate && renewalDate > endDate) return false;
        
        return true;
    });
    
    if (renewals.length === 0) {
        tbody.innerHTML = '';
        if (emptyDiv) emptyDiv.classList.remove('hidden');
        return;
    }
    
    if (emptyDiv) emptyDiv.classList.add('hidden');
    
    // Sort by next reminder date
    renewals.sort((a, b) => (a.nextReminderDate || '').localeCompare(b.nextReminderDate || ''));
    
    tbody.innerHTML = renewals.map(r => {
        const invoice = r.module === 'sales' ? state.sales.find(s => s.id === r.invoiceId) : state.purchases.find(p => p.id === r.invoiceId);
        const partyName = invoice ? (r.module === 'sales' ? invoice.customer : invoice.supplier) : 'Unknown';
        const invoiceType = r.module === 'sales' ? 'Sales' : 'Purchase';
        const typeClass = r.module === 'sales' ? 'text-primary' : 'text-warning';
        
        const nextReminder = r.nextReminderDate;
        let status = 'upcoming';
        let statusClass = 'renewal-status-upcoming';
        
        if (nextReminder === today) {
            status = 'due-today';
            statusClass = 'renewal-status-due-today';
        } else if (nextReminder < today) {
            status = 'overdue';
            statusClass = 'renewal-status-overdue';
        }
        
        const statusLabels = {
            'upcoming': 'Upcoming',
            'due-today': 'Due Today',
            'overdue': 'Overdue'
        };
        
        return `
            <tr>
                <td data-label="Invoice #"><strong>${r.invoiceId}</strong></td>
                <td data-label="Type"><span class="${typeClass}">${invoiceType}</span></td>
                <td data-label="Customer / Supplier">${partyName}</td>
                <td data-label="Renewal Date">${r.renewalDate}</td>
                <td data-label="Reminder Type">${r.reminderType}</td>
                <td data-label="Reminder Status"><span class="renewal-status-badge ${statusClass}">${statusLabels[status]}</span></td>
                <td data-label="Actions" class="row-actions">
                    <button class="renewal-action-btn" onclick="viewRenewalInvoice('${r.invoiceId}', '${r.module}')" title="View Invoice"><i class="fas fa-eye"></i></button>
                    <button class="renewal-action-btn" onclick="editRenewalReminder('${r.invoiceId}', '${r.module}')" title="Edit Reminder"><i class="fas fa-edit"></i></button>
                    <button class="renewal-action-btn ${status === 'overdue' || status === 'due-today' ? 'completed' : ''}" onclick="markRenewalCompleted('${r.invoiceId}', '${r.module}')" title="${status === 'overdue' || status === 'due-today' ? 'Mark as Renewed' : 'Mark Completed'}"><i class="fas fa-check"></i></button>
                </td>
            </tr>
        `;
    }).join('');
};

window.filterRenewals = (filter) => {
    state.renewalFilter = filter;
    document.querySelectorAll('.renewals-filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === filter);
    });
    renderRenewalsDashboard();
};

window.filterRenewalsSearch = (value) => {
    state.renewalSearch = value;
    renderRenewalsDashboard();
};

window.applyRenewalFilters = () => {
    state.renewalStartDate = document.getElementById('renewals-start-date')?.value || '';
    state.renewalEndDate = document.getElementById('renewals-end-date')?.value || '';
    renderRenewalsDashboard();
};

window.viewRenewalInvoice = (invoiceId, module) => {
    if (module === 'sales') {
        viewSale(invoiceId);
    } else {
        viewPurchase(invoiceId);
    }
};

window.editRenewalReminder = async (invoiceId, module) => {
    const reminder = state.renewalReminders?.find(r => r.invoiceId === invoiceId && r.module === module);
    if (!reminder) {
        showToast('Renewal reminder not found', 'error');
        return;
    }
    
    const invoice = module === 'sales' ? state.sales.find(s => s.id === invoiceId) : state.purchases.find(p => p.id === invoiceId);
    const partyName = invoice ? (module === 'sales' ? invoice.customer : invoice.supplier) : 'Unknown';
    
    const content = `
        <form id="edit-renewal-form" data-invoice-id="${invoiceId}" data-module="${module}">
            <div class="form-group">
                <label>Invoice</label>
                <input type="text" value="${invoiceId} (${partyName})" readonly style="background: var(--surface-2);">
            </div>
            ${getRenewalReminderFields(reminder)}
            <div class="modal-form-actions">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="button" class="btn-primary" onclick="saveRenewalReminderEdit('${invoiceId}', '${module}')" style="width: auto;"><i class="fas fa-save"></i> Save Changes</button>
            </div>
        </form>
    `;
    openModal('Edit Renewal Reminder', content);
    
    // Initialize toggle
    setTimeout(() => toggleRenewalFields(), 100);
};

window.saveRenewalReminderEdit = async (invoiceId, module) => {
    const reminderData = getRenewalReminderData();
    try {
        await saveRenewalReminder(invoiceId, module, reminderData);
        showToast('Renewal reminder updated');
        closeModal();
        renderRenewalsDashboard();
    } catch (err) {
        console.error('Error saving renewal reminder:', err);
        showToast('Failed to save renewal reminder', 'error');
    }
};

window.markRenewalCompleted = async (invoiceId, module) => {
    const reminder = state.renewalReminders?.find(r => r.invoiceId === invoiceId && r.module === module);
    if (!reminder) return;
    
    // Calculate next renewal date based on type
    const renewalDate = new Date(reminder.renewalDate);
    let nextRenewalDate = new Date(renewalDate);
    
    switch (reminder.reminderType) {
        case 'Monthly':
            nextRenewalDate.setMonth(nextRenewalDate.getMonth() + 1);
            break;
        case 'Yearly':
            nextRenewalDate.setFullYear(nextRenewalDate.getFullYear() + 1);
            break;
        case 'Custom':
            // Default to monthly for custom
            nextRenewalDate.setMonth(nextRenewalDate.getMonth() + 1);
            break;
    }
    
    // Update reminder with new dates
    const updatedReminder = {
        ...reminder,
        renewalDate: nextRenewalDate.toISOString().split('T')[0],
        nextReminderDate: calculateNextReminderDate({
            ...reminder,
            renewalDate: nextRenewalDate.toISOString().split('T')[0]
        }),
        updatedAt: new Date().toISOString()
    };
    
    try {
        const dbKey = module === 'sales' ? 'saleRenewals' : 'purchaseRenewals';
        if (!db[dbKey]) {
            db[dbKey] = new PouchDB(`manager_${dbKey}`);
        }
        
        const existing = await db[dbKey].get(updatedReminder._id);
        await db[dbKey].put({ ...existing, ...updatedReminder });
        
        // Update state
        const idx = state.renewalReminders.findIndex(r => r.invoiceId === invoiceId && r.module === module);
        if (idx >= 0) {
            state.renewalReminders[idx] = updatedReminder;
        }
        
        showToast('Renewal marked as completed. Next reminder scheduled.');
        renderRenewalsDashboard();
    } catch (err) {
        console.error('Error marking renewal completed:', err);
        showToast('Failed to update renewal', 'error');
    }
};

// Check and show renewal notifications
async function checkRenewalNotifications() {
    if (!state.renewalReminders || !state.currentUser) return;
    
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    
    const dueSoon = state.renewalReminders.filter(r => {
        if (!r.enabled) return false;
        return r.nextReminderDate === today || r.nextReminderDate === tomorrowStr;
    });
    
    const overdue = state.renewalReminders.filter(r => {
        if (!r.enabled) return false;
        return r.nextReminderDate < today;
    });
    
    if (dueSoon.length > 0) {
        dueSoon.forEach(r => {
            const invoice = r.module === 'sales' ? state.sales.find(s => s.id === r.invoiceId) : state.purchases.find(p => p.id === r.invoiceId);
            const partyName = invoice ? (r.module === 'sales' ? invoice.customer : invoice.supplier) : 'Unknown';
            const typeLabel = r.module === 'sales' ? 'Sales Invoice' : 'Purchase Order';
            const isToday = r.nextReminderDate === today;
            showToast(`${isToday ? '⏰ Due Today' : '🔔 Upcoming'}: ${typeLabel} ${r.invoiceId} for ${partyName} - Renewal on ${r.renewalDate}`, isToday ? 'warning' : 'info');
        });
    }
    
    if (overdue.length > 0) {
        showToast(`⚠️ ${overdue.length} renewal(s) overdue! Check the Upcoming Renewals section on the dashboard.`, 'warning');
    }
}

// Initialize renewal reminders database
async function initRenewalRemindersDB() {
    db.saleRenewals = new PouchDB('manager_saleRenewals');
    db.purchaseRenewals = new PouchDB('manager_purchaseRenewals');
    
    // Set up live listeners
    [db.saleRenewals, db.purchaseRenewals].forEach(database => {
        database.changes({ since: 'now', live: true, include_docs: true })
            .on('change', async () => {
                await loadRenewalReminders();
                if (state.currentView === 'dashboard') {
                    renderRenewalsDashboard();
                }
            });
    });
    
    await loadRenewalReminders();
}

// ============================================================
// Notification Center UI Functions
// ============================================================

window.toggleNotificationCenter = async () => {
    const center = document.getElementById('notification-center');
    if (!center) return;
    
    if (center.classList.contains('hidden')) {
        await loadNotificationCenter();
        center.classList.remove('hidden');
    } else {
        center.classList.add('hidden');
    }
};

window.loadNotificationCenter = async () => {
    const list = document.getElementById('notification-list');
    if (!list) return;
    
    try {
        const notifications = await getNotifications({ limit: 50, dismissed: false });
        
        if (notifications.length === 0) {
            list.innerHTML = `
                <div class="notification-empty" style="padding: 2rem; text-align: center; color: var(--text-muted);">
                    <i class="fas fa-bell-slash fa-2x" style="margin-bottom: 1rem; display: block;"></i>
                    No notifications
                </div>
            `;
            updateNotificationBadge(0);
            return;
        }
        
        const unreadCount = notifications.filter(n => !n.read).length;
        updateNotificationBadge(unreadCount);
        
        list.innerHTML = notifications.map(n => `
            <div class="notification-item ${n.read ? '' : 'unread'}" style="padding: 1rem; border-bottom: 1px solid var(--border); display: flex; gap: 0.75rem; ${!n.read ? 'background: var(--primary-light);' : ''}" onclick="handleNotificationClick('${n._id}')">
                <div class="notification-icon" style="width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; background: ${getNotificationColor(n.type)}; color: white;">
                    <i class="${getNotificationIcon(n.type)}"></i>
                </div>
                <div class="notification-content" style="flex: 1; min-width: 0;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.25rem;">
                        <strong style="font-size: 0.9rem;">${escapeHtml(n.title)}</strong>
                        <span style="font-size: 0.7rem; color: var(--text-muted); white-space: nowrap;">${formatRelativeTime(n.createdAt)}</span>
                    </div>
                    <p style="font-size: 0.85rem; color: var(--text-light); margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${escapeHtml(n.message)}</p>
                    ${n.actionLabel ? `<span style="font-size: 0.75rem; color: var(--primary); margin-top: 0.25rem; display: inline-block;">${n.actionLabel}</span>` : ''}
                </div>
                ${!n.read ? `<button class="notification-read-btn" onclick="event.stopPropagation(); markNotificationRead('${n._id}').then(() => loadNotificationCenter())" title="Mark as read" style="background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 0.25rem;"><i class="fas fa-check"></i></button>` : ''}
            </div>
        `).join('');
    } catch (e) {
        console.error('Failed to load notification center:', e);
        list.innerHTML = '<div class="notification-empty" style="padding: 2rem; text-align: center; color: var(--danger);">Failed to load notifications</div>';
    }
};

function getNotificationColor(type) {
    const colors = {
        'Task Due Soon': '#f59e0b',
        'Task Due Today': '#ef4444',
        'Task Overdue': '#ef4444',
        'Sales Invoice Due': '#f59e0b',
        'Sales Invoice Overdue': '#ef4444',
        'Purchase Bill Due': '#f59e0b',
        'Purchase Bill Overdue': '#ef4444',
        'Renewal Reminder': '#8b5cf6',
        'Quotation Expiring': '#06b6d4',
        'Payment Received': '#10b981',
        'Low Stock Alert': '#f59e0b',
        'Import Completed': '#10b981',
        'Import Failed': '#ef4444',
        'Backup Completed': '#10b981',
        'Backup Failed': '#ef4444',
        'Security Event': '#ef4444'
    };
    return colors[type] || '#6b7280';
}

function getNotificationIcon(type) {
    const icons = {
        'Task Due Soon': 'fas fa-clock',
        'Task Due Today': 'fas fa-exclamation-circle',
        'Task Overdue': 'fas fa-exclamation-triangle',
        'Sales Invoice Due': 'fas fa-file-invoice-dollar',
        'Sales Invoice Overdue': 'fas fa-file-invoice-dollar',
        'Purchase Bill Due': 'fas fa-file-invoice',
        'Purchase Bill Overdue': 'fas fa-file-invoice',
        'Renewal Reminder': 'fas fa-bell',
        'Quotation Expiring': 'fas fa-file-alt',
        'Payment Received': 'fas fa-money-bill-wave',
        'Low Stock Alert': 'fas fa-boxes',
        'Import Completed': 'fas fa-file-import',
        'Import Failed': 'fas fa-file-import',
        'Backup Completed': 'fas fa-database',
        'Backup Failed': 'fas fa-database',
        'Security Event': 'fas fa-shield-alt'
    };
    return icons[type] || 'fas fa-bell';
}

function formatRelativeTime(isoString) {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
}

window.updateNotificationBadge = (count) => {
    const badge = document.getElementById('notification-badge');
    if (badge) {
        if (count > 0) {
            badge.textContent = count > 99 ? '99+' : count;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    }
};

window.handleNotificationClick = async (notificationId) => {
    try {
        const doc = await db.notifications.get(notificationId);
        if (!doc.read) {
            await markNotificationRead(notificationId);
            await loadNotificationCenter();
        }
        
        if (doc.actionRoute) {
            switchView(doc.actionRoute);
        }
        
        // Close notification center
        const center = document.getElementById('notification-center');
        if (center) center.classList.add('hidden');
    } catch (e) {
        console.error('Notification click error:', e);
    }
};

window.markAllNotificationsRead = async () => {
    const count = await markAllNotificationsRead();
    await loadNotificationCenter();
    showToast(`${count} notifications marked as read`);
};

window.clearAllNotifications = async () => {
    if (!confirm('Dismiss all notifications? This cannot be undone.')) return;
    
    try {
        const currentUserId = state.currentUser?.id || 'all';
        const result = await db.notifications.allDocs({ include_docs: true });
        const notifications = result.rows
            .map(r => r.doc)
            .filter(n => n.targetUserId === 'all' || n.targetUserId === currentUserId)
            .filter(n => !n.dismissed);
        
        for (const n of notifications) {
            n.dismissed = true;
            n.updatedAt = new Date().toISOString();
            await db.notifications.put(n);
        }
        
        await loadNotificationCenter();
        showToast(`${notifications.length} notifications dismissed`);
    } catch (e) {
        console.error('Failed to clear notifications:', e);
        showToast('Failed to clear notifications', 'error');
    }
};

window.openNotificationsView = () => {
    // Close dropdown and navigate to a full notifications view if needed
    const center = document.getElementById('notification-center');
    if (center) center.classList.add('hidden');
    // For now, just show a toast - could implement a full view later
    showToast('Full notifications view - to be implemented');
};

// Close notification center when clicking outside
document.addEventListener('click', (e) => {
    const center = document.getElementById('notification-center');
    const bell = document.querySelector('.notification-bell');
    if (center && !center.classList.contains('hidden') && !center.contains(e.target) && (!bell || !bell.contains(e.target))) {
        center.classList.add('hidden');
    }
});

// ============================================================
// GLOBAL SEARCH
// ============================================================

let globalSearchDebounce = null;
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('global-search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            clearTimeout(globalSearchDebounce);
            globalSearchDebounce = setTimeout(() => performGlobalSearch(e.target.value), 200);
        });
        searchInput.addEventListener('focus', (e) => {
            if (e.target.value.trim()) performGlobalSearch(e.target.value);
        });
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeGlobalSearch();
        });
    }
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.global-search-container')) closeGlobalSearch();
    });
});

window.performGlobalSearch = async (query) => {
    const resultsContainer = document.getElementById('global-search-results');
    if (!resultsContainer) return;
    
    const q = query.trim().toLowerCase();
    if (!q) {
        closeGlobalSearch();
        return;
    }
    
    try {
        const results = await searchAllModules(q);
        renderGlobalSearchResults(results, q);
        resultsContainer.classList.remove('hidden');
    } catch (e) {
        console.error('Global search error:', e);
        resultsContainer.innerHTML = '<div style="padding:1rem;color:var(--danger);">Search error</div>';
        resultsContainer.classList.remove('hidden');
    }
};

async function searchAllModules(query) {
    const results = {
        customers: [],
        suppliers: [],
        leads: [],
        products: [],
        sales: [],
        purchases: [],
        quotations: [],
        payments: [],
        tasks: [],
        expenses: []
    };
    
    const has = (v) => String(v || '').toLowerCase().includes(query);
    
    // Customers
    if (state.customers) {
        results.customers = state.customers.filter(c => 
            has(c.name) || has(c.phone) || has(c.email) || has(c.gstin) || has(c.id)
        ).slice(0, 5);
    }
    
    // Suppliers
    if (state.suppliers) {
        results.suppliers = state.suppliers.filter(s => 
            has(s.name) || has(s.phone) || has(s.email) || has(s.gstin) || has(s.id)
        ).slice(0, 5);
    }
    
    // Leads
    if (state.leads) {
        results.leads = state.leads.filter(l => 
            has(l.name) || has(l.company) || has(l.phone) || has(l.email) || has(l.id)
        ).slice(0, 5);
    }
    
    // Products
    if (state.inventory) {
        results.products = state.inventory.filter(p => 
            has(p.name) || has(p.sku) || has(p.category) || has(p.id)
        ).slice(0, 5);
    }
    
    // Sales
    if (state.sales) {
        results.sales = state.sales.filter(s => 
            has(s.id) || has(s.customer) || has(s.invoiceNo)
        ).slice(0, 5);
    }
    
    // Purchases
    if (state.purchases) {
        results.purchases = state.purchases.filter(p => 
            has(p.id) || has(p.supplier) || has(p.orderNo)
        ).slice(0, 5);
    }
    
    // Quotations
    if (state.quotations) {
        results.quotations = state.quotations.filter(q => 
            has(q.id) || has(q.quotationNo) || has(q.customer)
        ).slice(0, 5);
    }
    
    // Payments
    if (state.payments) {
        results.payments = state.payments.filter(p => 
            has(p.id) || has(p.paymentNo) || has(p.party)
        ).slice(0, 5);
    }
    
    // Tasks
    if (state.tasks) {
        results.tasks = state.tasks.filter(t => 
            has(t.title) || has(t.id) || has(t.description)
        ).slice(0, 5);
    }
    
    // Expenses
    if (state.expenses) {
        results.expenses = state.expenses.filter(e => 
            has(e.id) || has(e.category) || has(e.description) || has(e.employeeName)
        ).slice(0, 5);
    }
    
    return results;
}

function renderGlobalSearchResults(results, query) {
    const container = document.getElementById('global-search-results');
    if (!container) return;
    
    const categories = [
        { key: 'customers', label: 'Customers', icon: 'fas fa-users', view: 'customers', fields: ['name', 'phone', 'email'] },
        { key: 'suppliers', label: 'Suppliers', icon: 'fas fa-truck-field', view: 'suppliers', fields: ['name', 'phone', 'email'] },
        { key: 'leads', label: 'Leads', icon: 'fas fa-funnel-dollar', view: 'leads', fields: ['name', 'company', 'stage'] },
        { key: 'products', label: 'Products', icon: 'fas fa-boxes', view: 'inventory', fields: ['name', 'sku', 'category'] },
        { key: 'sales', label: 'Sales Invoices', icon: 'fas fa-shopping-cart', view: 'sales', fields: ['id', 'customer', 'total'] },
        { key: 'purchases', label: 'Purchases', icon: 'fas fa-truck', view: 'purchases', fields: ['id', 'supplier', 'total'] },
        { key: 'quotations', label: 'Quotations', icon: 'fas fa-file-alt', view: 'quotations', fields: ['quotationNo', 'customer', 'grandTotal'] },
        { key: 'payments', label: 'Payments', icon: 'fas fa-money-check-alt', view: 'payments', fields: ['paymentNo', 'party', 'amount'] },
        { key: 'tasks', label: 'Tasks', icon: 'fas fa-tasks', view: 'tasks', fields: ['title', 'dueDate', 'status'] },
        { key: 'expenses', label: 'Expenses', icon: 'fas fa-receipt', view: 'expenses', fields: ['id', 'category', 'amount'] }
    ];
    
    let html = '';
    let totalResults = 0;
    
    categories.forEach(cat => {
        const items = results[cat.key] || [];
        if (items.length === 0) return;
        totalResults += items.length;
        
        html += `<div class="search-category" style="border-bottom:1px solid var(--border);">`;
        html += `<div style="padding:0.5rem 1rem;font-weight:600;font-size:0.8rem;color:var(--text-muted);display:flex;align-items:center;gap:0.5rem;"><i class="${cat.icon}"></i>${cat.label} (${items.length})</div>`;
        
        items.forEach(item => {
            const details = cat.fields.map(f => item[f]).filter(Boolean).join(' • ');
            html += `<div class="search-result-item" style="padding:0.75rem 1rem;cursor:pointer;display:flex;align-items:center;gap:1rem;transition:background 0.15s;" onmouseover="this.style.background='var(--surface-hover)'" onmouseout="this.style.background=''" onclick="openGlobalSearchResult('${cat.view}', '${item.id || item._id}')">`;
            html += `<i class="${cat.icon}" style="color:var(--primary);"></i>`;
            html += `<div style="flex:1;min-width:0;"><div style="font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(item.name || item.title || item.id || item.quotationNo || item.paymentNo || item.customer || item.supplier || item.party || 'Unknown')}</div>`;
            if (details) html += `<div style="font-size:0.75rem;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(details)}</div>`;
            html += `</div></div>`;
        });
        html += `</div>`;
    });
    
    if (totalResults === 0) {
        html = `<div style="padding:2rem;text-align:center;color:var(--text-muted);"><i class="fas fa-search fa-2x" style="margin-bottom:1rem;display:block;"></i>No results for "${escapeHtml(query)}"</div>`;
    }
    
    container.innerHTML = html;
}

window.openGlobalSearchResult = (view, id) => {
    closeGlobalSearch();
    switchView(view);
    // Could navigate to specific record - for now just switch view
    setTimeout(() => {
        if (view === 'customers' || view === 'suppliers' || view === 'leads' || view === 'tasks' || view === 'quotations') {
            // Could open detail view
        }
    }, 100);
};

window.closeGlobalSearch = () => {
    const container = document.getElementById('global-search-results');
    const input = document.getElementById('global-search-input');
    if (container) container.classList.add('hidden');
    if (input) input.blur();
};

// Keyboard shortcut Ctrl+K for global search
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const input = document.getElementById('global-search-input');
        if (input) { input.focus(); input.select(); }
    }
});

// ============================================================
// SETTINGS CENTER
// ============================================================

async function loadSettingsData() {
    try {
        const settings = await db.settings.get('app_settings') || {};
        applySettingsToUI(settings);
        
        // Load schema version
        const meta = await db.settings.get('schema_version') || { version: 1 };
        setTextById('current-schema-version', meta.version);
        setTextById('schema-version', meta.version);
        
        // Load business profile
        const company = state.company || {};
        setValueById('set-company-name', company.name);
        setValueById('set-gstin', company.gstin);
        setValueById('set-state', company.state);
        setValueById('set-pan', company.pan);
        setValueById('set-phone', company.phone);
        setValueById('set-email', company.email);
        setValueById('set-website', company.website);
        setValueById('set-address', company.address);
        setValueById('set-currency', company.currency || 'INR');
        if (company.logoUrl) {
            document.getElementById('set-logo-preview').src = company.logoUrl;
            document.getElementById('set-logo-preview').style.display = 'block';
        }
        
        // Load invoice settings
        setValueById('set-sales-prefix', company.salesPrefix || 'INV-');
        setValueById('set-purchase-prefix', company.purchasePrefix || 'PUR-');
        setValueById('set-sales-next', company.nextSalesNumber || 1);
        setValueById('set-purchase-next', company.nextPurchaseNumber || 1);
        setValueById('set-due-days', company.defaultDueDays || 30);
        setValueById('set-payment-terms', company.defaultPaymentTerms || 'Net 30');
        setValueById('set-bill-type', company.defaultBillType || 'GST Bill');
        setValueById('set-gst-type', company.defaultGstType || 'Local');
        setValueById('set-default-terms', company.defaultTerms || '');
        setValueById('set-amount-words', company.amountInWords || 'enabled');
        
        // Load inventory settings
        setValueById('set-default-unit', company.defaultUnit || 'PCS');
        setValueById('set-low-stock-alert', company.lowStockAlert || 'enabled');
        setValueById('set-track-stock', company.trackStockByDefault ? 'true' : 'false');
        setValueById('set-neg-stock', company.allowNegativeStock ? 'true' : 'false');
        setValueById('set-default-tax', company.defaultTaxRate || 18);
        
        // Load appearance settings
        const appearance = settings.appearance || {};
        setValueById('set-theme', appearance.theme || 'light');
        setValueById('set-density', appearance.density || 'comfortable');
        setValueById('set-primary-color', appearance.primaryColor || '#647FEA');
        setValueById('set-secondary-color', appearance.secondaryColor || '#06b6d4');
        setValueById('set-accent-color', appearance.accentColor || '#10b981');
        setValueById('set-font-family', appearance.fontFamily || 'Inter, system-ui');
        setValueById('set-font-size', appearance.fontSize || '14px');
        setValueById('set-sidebar-mode', appearance.sidebarMode || 'expanded');
        setValueById('set-row-density', appearance.rowDensity || 'normal');
        applyTheme(appearance);
        
        // Load regional settings
        const regional = settings.regional || {};
        setValueById('set-country', regional.country || 'IN');
        setValueById('set-timezone', regional.timezone || 'Asia/Kolkata');
        setValueById('set-date-format', regional.dateFormat || 'DD/MM/YYYY');
        setValueById('set-time-format', regional.timeFormat || '24h');
        setValueById('set-week-start', regional.weekStart || '1');
        setValueById('set-number-format', regional.numberFormat || 'en-IN');
        
        // Load notification settings
        const notif = settings.notifications || {};
        setCheckedById('set-notify-tasks', notif.tasks !== false);
        setCheckedById('set-notify-invoices', notif.invoices !== false);
        setCheckedById('set-notify-purchases', notif.purchases !== false);
        setCheckedById('set-notify-renewals', notif.renewals !== false);
        setCheckedById('set-notify-quotations', notif.quotations !== false);
        setCheckedById('set-notify-payments', notif.payments !== false);
        setCheckedById('set-notify-stock', notif.stock !== false);
        setCheckedById('set-notify-imports', notif.imports !== false);
        setCheckedById('set-notify-backup', notif.backup !== false);
        setValueById('set-notif-retention', notif.retentionDays || 90);
        
    } catch (e) {
        console.error('Failed to load settings:', e);
    }
}

function applySettingsToUI(settings) {
    if (settings.appearance) applyTheme(settings.appearance);
}

function syncThemeAccentVars(preferredColor) {
    const root = document.documentElement;
    const light = root.getAttribute('data-theme') === 'light';
    const current = (preferredColor || root.style.getPropertyValue('--primary') || '').trim().toLowerCase();
    const isDefault = !current || ['#647fea', '#4f46e5', '#526fe5'].includes(current);
    if (!isDefault) return;
    const accent = light ? '#526FE5' : '#647FEA';
    root.style.setProperty('--primary', accent);
    root.style.setProperty('--primary-hover', light ? '#4260D6' : '#7B93F2');
    root.style.setProperty('--accent', accent);
    root.style.setProperty('--border-focus', accent);
    root.style.setProperty('--primary-glow', light ? 'rgba(82, 111, 229, 0.25)' : 'rgba(100, 127, 234, 0.35)');
    root.style.setProperty('--primary-light', light ? '#E5EDFF' : 'rgba(100, 127, 234, 0.16)');
    root.style.setProperty('--secondary', light ? '#0284C7' : '#38BDF8');
}

function setAppTheme(theme, options = {}) {
    const root = document.documentElement;
    const next = theme === 'light' ? 'light' : 'dark';
    const changed = root.getAttribute('data-theme') !== next;
    root.setAttribute('data-theme', next);
    document.body.classList.toggle('dark-theme', next !== 'light');
    syncThemeAccentVars();
    if (options.persist !== false) {
        try { localStorage.setItem('manager_theme', next); } catch (_) {}
    }
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) {
        const label = next === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
        btn.setAttribute('aria-label', label);
        btn.title = label;
        btn.setAttribute('aria-pressed', next === 'light' ? 'true' : 'false');
        const icon = btn.querySelector('i');
        if (icon) icon.className = next === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
    if (window.Chart && window.Chart.defaults) {
        window.Chart.defaults.color = next === 'light' ? '#8491A3' : '#A1ACBA';
    }
    if (changed && options.animate !== false) {
        document.body.classList.add('theme-transition');
        setTimeout(() => document.body.classList.remove('theme-transition'), 450);
    }
    if (changed && typeof state !== 'undefined' && state.currentView === 'dashboard' && typeof renderDashboardCharts === 'function') {
        try { renderDashboardCharts(); } catch (_) {}
    }
}

function applyTheme(appearance) {
    const root = document.documentElement;
    if (appearance.primaryColor) root.style.setProperty('--primary', appearance.primaryColor);
    if (appearance.secondaryColor) root.style.setProperty('--secondary', appearance.secondaryColor);
    if (appearance.accentColor) root.style.setProperty('--accent', appearance.accentColor);
    if (appearance.primaryColor || appearance.secondaryColor || appearance.accentColor) syncThemeAccentVars(appearance.primaryColor);
    if (appearance.fontFamily) root.style.setProperty('--font-family', appearance.fontFamily);
    if (appearance.fontSize) root.style.setProperty('--font-size-base', appearance.fontSize);
    document.body.classList.toggle('dark-theme', document.documentElement.getAttribute('data-theme') !== 'light');
    if (appearance.density === 'compact') document.body.classList.add('compact-density');
    else document.body.classList.remove('compact-density');
    if (appearance.sidebarMode === 'compact') document.body.classList.add('sidebar-compact');
    else document.body.classList.remove('sidebar-compact');
    if (appearance.rowDensity === 'compact') document.body.classList.add('row-compact');
    else document.body.classList.remove('row-compact');
}

window.saveBusinessProfile = async () => {
    const company = {
        ...state.company,
        name: document.getElementById('set-company-name').value,
        gstin: document.getElementById('set-gstin').value,
        state: document.getElementById('set-state').value,
        pan: document.getElementById('set-pan').value,
        phone: document.getElementById('set-phone').value,
        email: document.getElementById('set-email').value,
        website: document.getElementById('set-website').value,
        address: document.getElementById('set-address').value,
        currency: document.getElementById('set-currency').value
    };
    try {
        await db.company.put(company);
        state.company = company;
        updateBrandingDisplay();
        showToast('Business profile saved');
    } catch (e) {
        showToast('Failed to save profile', 'error');
    }
};

window.handleLogoUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        document.getElementById('set-logo-preview').src = e.target.result;
        document.getElementById('set-logo-preview').style.display = 'block';
        // Store in company
        if (state.company) {
            state.company.logoUrl = e.target.result;
        }
    };
    reader.readAsDataURL(file);
};

window.removeLogo = () => {
    document.getElementById('set-logo-preview').style.display = 'none';
    document.getElementById('set-logo-preview').src = '';
    if (state.company) {
        state.company.logoUrl = '';
    }
    showToast('Logo removed');
};

window.saveInvoiceSettings = async () => {
    const settings = {
        ...state.company,
        salesPrefix: document.getElementById('set-sales-prefix').value,
        purchasePrefix: document.getElementById('set-purchase-prefix').value,
        nextSalesNumber: parseInt(document.getElementById('set-sales-next').value) || 1,
        nextPurchaseNumber: parseInt(document.getElementById('set-purchase-next').value) || 1,
        defaultDueDays: parseInt(document.getElementById('set-due-days').value) || 30,
        defaultPaymentTerms: document.getElementById('set-payment-terms').value,
        defaultBillType: document.getElementById('set-bill-type').value,
        defaultGstType: document.getElementById('set-gst-type').value,
        defaultTerms: document.getElementById('set-default-terms').value,
        amountInWords: document.getElementById('set-amount-words').value
    };
    try {
        await db.company.put(settings);
        state.company = settings;
        showToast('Invoice settings saved');
    } catch (e) {
        showToast('Failed to save settings', 'error');
    }
};

window.saveInventorySettings = async () => {
    const settings = {
        ...state.company,
        defaultUnit: document.getElementById('set-default-unit').value,
        lowStockAlert: document.getElementById('set-low-stock-alert').value,
        trackStockByDefault: document.getElementById('set-track-stock').value === 'true',
        allowNegativeStock: document.getElementById('set-neg-stock').value === 'true',
        defaultTaxRate: parseFloat(document.getElementById('set-default-tax').value) || 18
    };
    try {
        await db.company.put(settings);
        state.company = settings;
        showToast('Inventory settings saved');
    } catch (e) {
        showToast('Failed to save settings', 'error');
    }
};

window.saveAppearanceSettings = async () => {
    const appearance = {
        theme: document.getElementById('set-theme').value,
        density: document.getElementById('set-density').value,
        primaryColor: document.getElementById('set-primary-color').value,
        secondaryColor: document.getElementById('set-secondary-color').value,
        accentColor: document.getElementById('set-accent-color').value,
        fontFamily: document.getElementById('set-font-family').value,
        fontSize: document.getElementById('set-font-size').value,
        sidebarMode: document.getElementById('set-sidebar-mode').value,
        rowDensity: document.getElementById('set-row-density').value
    };
    try {
        const settings = await db.settings.get('app_settings') || {};
        settings.appearance = appearance;
        await db.settings.put({ _id: 'app_settings', ...settings });
        applyTheme(appearance);
        showToast('Appearance settings saved');
    } catch (e) {
        showToast('Failed to save settings', 'error');
    }
};

window.previewTheme = () => {
    const appearance = {
        theme: document.getElementById('set-theme').value,
        density: document.getElementById('set-density').value,
        primaryColor: document.getElementById('set-primary-color').value,
        secondaryColor: document.getElementById('set-secondary-color').value,
        accentColor: document.getElementById('set-accent-color').value,
        fontFamily: document.getElementById('set-font-family').value,
        fontSize: document.getElementById('set-font-size').value,
        sidebarMode: document.getElementById('set-sidebar-mode').value,
        rowDensity: document.getElementById('set-row-density').value
    };
    applyTheme(appearance);
    showToast('Preview applied - click Save to keep');
};

window.resetAppearanceDefaults = () => {
    const defaults = {
        theme: 'light',
        density: 'comfortable',
        primaryColor: '#647FEA',
        secondaryColor: '#06b6d4',
        accentColor: '#10b981',
        fontFamily: 'Inter, system-ui',
        fontSize: '14px',
        sidebarMode: 'expanded',
        rowDensity: 'normal'
    };
    Object.entries(defaults).forEach(([key, val]) => {
        const el = document.getElementById(`set-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`);
        if (el) el.value = val;
    });
    applyTheme(defaults);
    showToast('Defaults restored - click Save to keep');
};

window.saveRegionalSettings = async () => {
    const regional = {
        country: document.getElementById('set-country').value,
        timezone: document.getElementById('set-timezone').value,
        dateFormat: document.getElementById('set-date-format').value,
        timeFormat: document.getElementById('set-time-format').value,
        weekStart: document.getElementById('set-week-start').value,
        numberFormat: document.getElementById('set-number-format').value
    };
    try {
        const settings = await db.settings.get('app_settings') || {};
        settings.regional = regional;
        await db.settings.put({ _id: 'app_settings', ...settings });
        showToast('Regional settings saved');
    } catch (e) {
        showToast('Failed to save settings', 'error');
    }
};

window.saveNotificationSettings = async () => {
    const notif = {
        tasks: document.getElementById('set-notify-tasks').checked,
        invoices: document.getElementById('set-notify-invoices').checked,
        purchases: document.getElementById('set-notify-purchases').checked,
        renewals: document.getElementById('set-notify-renewals').checked,
        quotations: document.getElementById('set-notify-quotations').checked,
        payments: document.getElementById('set-notify-payments').checked,
        stock: document.getElementById('set-notify-stock').checked,
        imports: document.getElementById('set-notify-imports').checked,
        backup: document.getElementById('set-notify-backup').checked,
        retentionDays: parseInt(document.getElementById('set-notif-retention').value) || 90
    };
    try {
        const settings = await db.settings.get('app_settings') || {};
        settings.notifications = notif;
        await db.settings.put({ _id: 'app_settings', ...settings });
        showToast('Notification settings saved');
    } catch (e) {
        showToast('Failed to save settings', 'error');
    }
};

// ============================================================
// REPORTS CENTER
// ============================================================

window.loadReportConfig = () => {
    const type = document.getElementById('report-type').value;
    const perSheetGroup = document.getElementById('report-vouchers-per-sheet-group');
    if (perSheetGroup) perSheetGroup.classList.toggle('hidden', type !== 'expense-debit-vouchers');
    const customerSelect = document.getElementById('report-customer');
    const supplierSelect = document.getElementById('report-supplier');
    const productSelect = document.getElementById('report-product');
    
    if (customerSelect) {
        customerSelect.innerHTML = '<option value="All">All Customers</option>' + 
            (state.customers || []).map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    }
    if (supplierSelect) {
        supplierSelect.innerHTML = '<option value="All">All Suppliers</option>' + 
            (state.suppliers || []).map(s => `<option value="${s.id}">${s.name}</option>`).join('');
    }
    if (productSelect) {
        productSelect.innerHTML = '<option value="All">All Products</option>' + 
            (state.inventory || []).map(p => `<option value="${p.id}">${p.name} (${p.sku})</option>`).join('');
    }
    
    if (type) generateReport();
};

window.generateReport = async () => {
    const type = document.getElementById('report-type').value;
    if (!type) {
        document.getElementById('report-results').classList.add('hidden');
        return;
    }
    
    const period = document.getElementById('report-period').value;
    const startDate = document.getElementById('report-start-date').value;
    const endDate = document.getElementById('report-end-date').value;
    const customerId = document.getElementById('report-customer')?.value || 'All';
    const supplierId = document.getElementById('report-supplier')?.value || 'All';
    const productId = document.getElementById('report-product')?.value || 'All';
    const perSheet = parseInt(document.getElementById('report-vouchers-per-sheet')?.value || '2', 10) || 2;
    
    const { start, end } = getDateRangeForPeriod(period, startDate, endDate);
    
    try {
        let data = null;
        let title = '';
        let summary = '';
        
        switch (type) {
            case 'sales-register':
                data = await generateSalesRegister(start, end, customerId);
                title = 'Sales Invoice Register';
                break;
            case 'purchase-register':
                data = await generatePurchaseRegister(start, end, supplierId);
                title = 'Purchase Invoice Register';
                break;
            case 'customer-receivables':
                data = await generateCustomerReceivables(customerId);
                title = 'Customer Receivables';
                break;
            case 'receivables-ageing':
                data = await generateReceivablesAgeing(customerId);
                title = 'Receivables Ageing';
                break;
            case 'supplier-payables':
                data = await generateSupplierPayables(supplierId);
                title = 'Supplier Payables';
                break;
            case 'payables-ageing':
                data = await generatePayablesAgeing(supplierId);
                title = 'Payables Ageing';
                break;
            case 'customer-receipts':
                data = await generateCustomerReceipts(start, end, customerId);
                title = 'Customer Receipt Register';
                break;
            case 'supplier-payments':
                data = await generateSupplierPayments(start, end, supplierId);
                title = 'Supplier Payment Register';
                break;
            case 'expense-register':
                data = await generateExpenseRegister(start, end);
                title = 'Expense Register';
                break;
            case 'expense-summary':
                data = await generateExpenseSummary(start, end);
                title = 'Expense Summary by Category';
                break;
            case 'expense-debit-vouchers':
                data = await generateExpenseDebitVouchersReport(start, end, perSheet);
                title = 'Expense Debit Vouchers';
                break;
            case 'customer-statement':
                data = await generateCustomerStatement(customerId, start, end);
                title = 'Customer Statement';
                break;
            case 'supplier-statement':
                data = await generateSupplierStatement(supplierId, start, end);
                title = 'Supplier Statement';
                break;
            case 'product-sales':
                data = await generateProductSales(start, end, productId);
                title = 'Product/Service Sales';
                break;
            case 'stock-on-hand':
                data = await generateStockOnHand(productId);
                title = 'Stock on Hand';
                break;
            case 'stock-movements-ledger':
                data = await generateStockMovementsLedger(start, end, productId);
                title = 'Stock Movement Ledger';
                break;
            case 'low-stock':
                data = await generateLowStockReport();
                title = 'Low Stock Report';
                break;
            case 'lead-pipeline':
                data = await generateLeadPipeline();
                title = 'Lead Pipeline';
                break;
            case 'lead-conversion':
                data = await generateLeadConversion();
                title = 'Lead Conversion';
                break;
            case 'task-status':
                data = await generateTaskStatusReport();
                title = 'Task Status & Overdue';
                break;
            case 'quotation-register':
                data = await generateQuotationRegister(start, end);
                title = 'Quotation Register & Conversion';
                break;
            case 'renewal-register':
                data = await generateRenewalRegister(start, end);
                title = 'Renewal Reminder Register';
                break;
            case 'user-activity':
                data = await generateUserActivityReport(start, end);
                title = 'User Activity Report';
                break;
        }
        
        if (data) {
            renderReport(title, data, { period, start, end, customerId, supplierId, productId, perSheet });
        }
    } catch (e) {
        console.error('Report generation error:', e);
        showToast('Failed to generate report: ' + e.message, 'error');
    }
};

function renderReport(title, data, filters) {
    const container = document.getElementById('report-results');
    container.classList.remove('hidden');
    document.getElementById('report-title-text').textContent = title;
    document.getElementById('report-date-text').textContent = `Generated on: ${new Date().toLocaleDateString()}`;
    
    let filterSummary = `Period: ${filters.period || 'All Time'}`;
    if (filters.start) filterSummary += ` (${filters.start} to ${filters.end})`;
    if (filters.customerId && filters.customerId !== 'All') {
        const c = state.customers?.find(x => x.id === filters.customerId);
        filterSummary += ` | Customer: ${c?.name || filters.customerId}`;
    }
    if (filters.supplierId && filters.supplierId !== 'All') {
        const s = state.suppliers?.find(x => x.id === filters.supplierId);
        filterSummary += ` | Supplier: ${s?.name || filters.supplierId}`;
    }
    if (filters.productId && filters.productId !== 'All') {
        const p = state.inventory?.find(x => x.id === filters.productId);
        filterSummary += ` | Product: ${p?.name || filters.productId}`;
    }
    if (data.isVouchers) filterSummary += ` | Vouchers per Sheet: ${data.perSheet || 2}`;
    document.getElementById('report-filters-summary').textContent = filterSummary;
    
    const tableWrap = document.getElementById('report-table-wrap');
    const vouchersContainer = document.getElementById('report-vouchers-container');
    const downloadBtn = document.getElementById('report-download-vouchers-btn');
    if (data.isVouchers) {
        if (tableWrap) tableWrap.classList.add('hidden');
        if (downloadBtn) downloadBtn.classList.toggle('hidden', !data.vouchers || !data.vouchers.length);
        if (vouchersContainer) {
            vouchersContainer.classList.remove('hidden');
            if (!data.vouchers || !data.vouchers.length) {
                vouchersContainer.innerHTML = '<div class="report-vouchers-empty">No expense debit vouchers found for the selected period.</div>';
            } else {
                const cols = reportVoucherCols(data.perSheet, data.orientation);
                vouchersContainer.innerHTML = '<div class="report-vouchers-grid" style="grid-template-columns:repeat(' + cols + ',1fr);">' +
                    data.vouchers.map(v => '<div class="report-voucher-cell"><div class="report-voucher-sheetwrap">' + v.html + '</div></div>').join('') +
                    '</div>';
                requestAnimationFrame(() => fitReportVoucherCells(vouchersContainer));
            }
        }
    } else {
        if (tableWrap) tableWrap.classList.remove('hidden');
        if (vouchersContainer) { vouchersContainer.classList.add('hidden'); vouchersContainer.innerHTML = ''; }
        if (downloadBtn) downloadBtn.classList.add('hidden');
        if (data.html) {
            document.getElementById('report-thead').innerHTML = data.html.thead || '';
            document.getElementById('report-tbody').innerHTML = data.html.tbody || '';
        } else if (data.rows) {
            document.getElementById('report-thead').innerHTML = '<tr>' + data.headers.map(h => `<th>${h}</th>`).join('') + '</tr>';
            document.getElementById('report-tbody').innerHTML = data.rows.map(r => '<tr>' + r.map(c => `<td>${c}</td>`).join('') + '</tr>').join('');
        }
    }
    document.getElementById('report-summary').innerHTML = data.summary || '';
    
    // Store report data for export
    window.lastReportData = data;
    window.lastReportTitle = title;
}

window.exportReportToExcel = () => {
    if (!window.lastReportData || !window.XLSX) {
        showToast('Excel library not loaded or no report data', 'error');
        return;
    }
    try {
        const data = window.lastReportData;
        if (data.isVouchers) {
            showToast('Expense Debit Vouchers report is available as PDF — use Download PDF', 'warning');
            return;
        }
        let rows = [];
        if (data.rows) {
            rows = [data.headers, ...data.rows];
        } else if (data.html) {
            // Parse HTML table
            const parser = new DOMParser();
            const doc = parser.parseFromString('<table>' + data.html.thead + data.html.tbody + '</table>', 'text/html');
            const table = doc.querySelector('table');
            rows = Array.from(table.rows).map(row => Array.from(row.cells).map(c => c.textContent));
        }
        const ws = XLSX.utils.aoa_to_sheet(rows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Report');
        XLSX.writeFile(wb, `${window.lastReportTitle.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.xlsx`);
        showToast('Report exported to Excel');
    } catch (e) {
        console.error('Export error:', e);
        showToast('Failed to export report', 'error');
    }
};

window.printReport = () => {
    const container = document.getElementById('report-results');
    if (!container || container.classList.contains('hidden')) {
        showToast('No report to print', 'warning');
        return;
    }
    if (window.lastReportData && window.lastReportData.isVouchers) {
        printReportVouchers(window.lastReportData);
        return;
    }
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html><head><title>${window.lastReportTitle}</title>
        <style>
            body{font-family:sans-serif;padding:20px;}
            table{border-collapse:collapse;width:100%;}
            th,td{border:1px solid #ddd;padding:8px;text-align:left;}
            th{background:#f5f5f5;}
            .report-header{margin-bottom:20px;}
        </style></head>
        <body>
            <div class="report-header"><h2>${window.lastReportTitle}</h2><p>Generated: ${new Date().toLocaleString()}</p></div>
            ${container.querySelector('table')?.outerHTML || ''}
            <div style="margin-top:20px;">${document.getElementById('report-summary')?.innerHTML || ''}</div>
        </body></html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => printWindow.print(), 500);
};

// ─── Expense Debit Vouchers Report ───
function reportVoucherCols(perSheet, orientation) {
    const n = parseInt(perSheet, 10) || 2;
    if (n <= 1) return 1;
    if (n === 2) return 2;
    if (n === 4) return 2;
    return orientation === 'landscape' ? 3 : 2; // 6 per sheet
}

function fitReportVoucherCells(scopeEl) {
    const scope = scopeEl || document;
    scope.querySelectorAll('.report-voucher-sheetwrap, .rv-cell').forEach(wrap => {
        const sheet = wrap.firstElementChild;
        if (!sheet) return;
        sheet.style.zoom = '';
        const availW = wrap.clientWidth;
        const availH = wrap.clientHeight;
        const rect = sheet.getBoundingClientRect();
        const natW = sheet.offsetWidth || rect.width;
        const natH = sheet.offsetHeight || rect.height;
        let scale = 1;
        if (availW > 0 && natW > availW) scale = Math.min(scale, availW / natW);
        if (availH > 0 && natH > availH) scale = Math.min(scale, availH / natH);
        if (scale < 1) sheet.style.zoom = Math.max(scale, 0.05);
    });
}

function buildVouchersPrintPages(data) {
    // Print / PDF layout: vouchers stacked vertically (one below another,
    // never side by side), maximum 3 per page. The 4th voucher starts a new
    // page. Each voucher is scaled into an equal slot covering the page, so
    // the whole sheet stays visible with no data loss.
    const requested = parseInt(data.perSheet, 10) || 2;
    const perPage = Math.min(Math.max(requested, 1), 3);
    const contentHmm = data.orientation === 'landscape' ? 189 : 276; // A4 minus 10mm top/bottom margins (1mm safety for rounding)
    const gapMm = 4;
    const pages = [];
    for (let i = 0; i < data.vouchers.length; i += perPage) {
        const chunk = data.vouchers.slice(i, i + perPage);
        const isLast = i + perPage >= data.vouchers.length;
        const slotH = (contentHmm - gapMm * (chunk.length - 1)) / chunk.length;
        pages.push('<div class="rv-page" style="display:block;' + (isLast ? '' : 'page-break-after:always;') + '">' +
            chunk.map((v, idx) =>
                '<div class="rv-cell" style="height:' + slotH + 'mm;overflow:hidden;display:flex;justify-content:center;align-items:flex-start;' +
                (idx < chunk.length - 1 ? 'margin-bottom:' + gapMm + 'mm;' : '') + '">' + v.html + '</div>'
            ).join('') + '</div>');
    }
    return pages.join('');
}

function printReportVouchers(data) {
    const win = window.open('', '_blank');
    if (!win) { showToast('Please allow pop-ups to print', 'error'); return; }
    win.document.write(
        '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Expense Debit Vouchers</title>' +
        '<style>@page{size:A4 ' + (data.orientation || 'portrait') + ';margin:10mm;}html,body{margin:0;padding:0;background:#fff;font-family:sans-serif;}.rv-cell{overflow:hidden;break-inside:avoid;}</style>' +
        '</head><body>' + buildVouchersPrintPages(data) + '</body></html>'
    );
    win.document.close();
    win.focus();
    let printed = false;
    const fitAndPrint = () => {
        if (printed) return; printed = true;
        try { fitReportVoucherCells(win.document.body); } catch (e) {}
        setTimeout(() => { try { win.print(); } catch (e) {} }, 300);
    };
    win.addEventListener('load', fitAndPrint);
    setTimeout(fitAndPrint, 1500);
}

window.downloadReportVouchersPDF = async () => {
    const data = window.lastReportData;
    if (!data || !data.isVouchers || !data.vouchers || !data.vouchers.length) {
        showToast('No vouchers to download', 'warning');
        return;
    }
    const stage = ensurePdfStage();
    stage.innerHTML = '';
    const wrap = document.createElement('div');
    const pageWmm = data.orientation === 'landscape' ? 277 : 190;
    wrap.style.cssText = 'width:' + pageWmm + 'mm;margin:0 auto;';
    wrap.innerHTML = buildVouchersPrintPages(data);
    stage.appendChild(wrap);
    fitReportVoucherCells(wrap);
    const opt = {
        margin: [10, 10, 10, 10],
        filename: 'Expense_Debit_Vouchers_' + (data.rangeLabel || 'All_Dates') + '.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false, scrollY: 0 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: data.orientation || 'portrait' },
        pagebreak: { mode: ['css', 'legacy'] }
    };
    try {
        await html2pdf().set(opt).from(wrap).save();
        showToast('Expense Debit Vouchers PDF downloaded');
    } catch (e) {
        console.error('Failed to generate vouchers PDF:', e);
        showToast('Failed to generate PDF', 'error');
    } finally {
        stage.innerHTML = '';
    }
};

async function generateExpenseDebitVouchersReport(start, end, perSheet) {
    try { await loadTemplateSettings(); } catch (_) {}
    const inRange = (state.expenses || []).filter(e => {
        if (!e) return false;
        const d = normalizeDate(e.date);
        if (start && d < start) return false;
        if (end && d > end) return false;
        return true;
    });
    inRange.sort((a, b) => {
        const da = normalizeDate(a.date), db = normalizeDate(b.date);
        if (da !== db) return da < db ? -1 : 1;
        return String(a.expenseNo || a.id).localeCompare(String(b.expenseNo || b.id));
    });
    const vouchers = [];
    let design = null;
    let gross = 0, advances = 0;
    inRange.forEach(e => {
        try {
            const built = buildExpenseVoucherSheet(e);
            vouchers.push({ no: built.no, html: built.sheet.outerHTML });
            if (!design) design = built.design;
            const amt = (Array.isArray(e.lines) && e.lines.length)
                ? e.lines.reduce((s, l) => s + (Number(l.amount) || 0), 0)
                : (Number(e.amount) || 0);
            gross += amt;
            advances += Number(e.advance || 0);
        } catch (err) {
            console.error('Failed to build voucher for report:', err);
        }
    });
    if (!design) design = resolveDocTemplate('expense_voucher').design;
    const summary = '<div class="summary-row">Vouchers: <strong>' + vouchers.length + '</strong></div>' +
        '<div class="summary-row">Total Amount: <strong>' + formatCurrency(gross) + '</strong></div>' +
        '<div class="summary-row">Total Advance: <strong>' + formatCurrency(advances) + '</strong></div>' +
        '<div class="summary-row">Net Payable: <strong>' + formatCurrency(gross - advances) + '</strong></div>';
    const rangeLabel = (start && end) ? (start + '_to_' + end) : 'All_Dates';
    return { isVouchers: true, vouchers, perSheet: perSheet || 2, orientation: docOrientation(design), design, summary, rangeLabel };
}

// Report Generator Functions
async function generateSalesRegister(start, end, customerId) {
    const sales = (state.sales || []).filter(s => {
        if (!s) return false;
        const d = normalizeDate(s.date);
        if (start && d < start) return false;
        if (end && d > end) return false;
        if (customerId !== 'All' && s.customerId !== customerId && s.customerObj?.id !== customerId) return false;
        return true;
    });
    const headers = ['Invoice #', 'Date', 'Customer', 'Type', 'Subtotal', 'Tax', 'Total', 'Received', 'Pending', 'Status'];
    const rows = sales.map(s => [
        s.id, formatDate(s.date), s.customer, s.billType || 'GST Bill',
        formatCurrency(s.subtotal), formatCurrency(s.tax), formatCurrency(s.total),
        formatCurrency(s.receivedAmount || 0), formatCurrency(s.pendingAmount || (s.total - (s.receivedAmount || 0))),
        s.status || 'Pending'
    ]);
    const totalInvoiced = sales.reduce((sum, s) => sum + parseAmount(s.total), 0);
    const totalReceived = sales.reduce((sum, s) => sum + parseAmount(s.receivedAmount || 0), 0);
    const totalPending = sales.reduce((sum, s) => sum + parseAmount(s.pendingAmount || (s.total - (s.receivedAmount || 0))), 0);
    const summary = `<div class="summary-row">Total Invoiced: <strong>${formatCurrency(totalInvoiced)}</strong></div>
        <div class="summary-row">Total Received: <strong>${formatCurrency(totalReceived)}</strong></div>
        <div class="summary-row">Total Pending: <strong>${formatCurrency(totalPending)}</strong></div>
        <div class="summary-row">Invoices: <strong>${sales.length}</strong></div>`;
    return { headers, rows, summary };
}

async function generatePurchaseRegister(start, end, supplierId) {
    const purchases = (state.purchases || []).filter(p => {
        if (!p) return false;
        const d = normalizeDate(p.date);
        if (start && d < start) return false;
        if (end && d > end) return false;
        if (supplierId !== 'All' && p.supplierId !== supplierId && p.supplierObj?.id !== supplierId) return false;
        return true;
    });
    const headers = ['Order #', 'Date', 'Supplier', 'Type', 'Subtotal', 'Tax', 'Total', 'Paid', 'Pending', 'Status'];
    const rows = purchases.map(p => [
        p.id, formatDate(p.date), p.supplier, p.billType || 'GST Bill',
        formatCurrency(p.subtotal), formatCurrency(p.tax), formatCurrency(p.total),
        formatCurrency(p.paidAmount || 0), formatCurrency(p.pendingAmount || (p.total - (p.paidAmount || 0))),
        p.status || 'Pending'
    ]);
    const totalBilled = purchases.reduce((sum, p) => sum + parseAmount(p.total), 0);
    const totalPaid = purchases.reduce((sum, p) => sum + parseAmount(p.paidAmount || 0), 0);
    const totalPending = purchases.reduce((sum, p) => sum + parseAmount(p.pendingAmount || (p.total - (p.paidAmount || 0))), 0);
    const summary = `<div class="summary-row">Total Billed: <strong>${formatCurrency(totalBilled)}</strong></div>
        <div class="summary-row">Total Paid: <strong>${formatCurrency(totalPaid)}</strong></div>
        <div class="summary-row">Total Pending: <strong>${formatCurrency(totalPending)}</strong></div>
        <div class="summary-row">Orders: <strong>${purchases.length}</strong></div>`;
    return { headers, rows, summary };
}

async function generateCustomerReceivables(customerId) {
    const customers = customerId !== 'All' 
        ? (state.customers || []).filter(c => c.id === customerId)
        : (state.customers || []);
    
    const headers = ['Customer', 'Total Invoiced', 'Total Received', 'Outstanding', 'Overdue', 'Invoice Count'];
    const rows = [];
    let grandInvoiced = 0, grandReceived = 0, grandOutstanding = 0, grandOverdue = 0;
    
    for (const c of customers) {
        const invoices = (state.sales || []).filter(s => s.customerId === c.id || s.customerObj?.id === c.id);
        const invoiced = invoices.reduce((sum, s) => sum + parseAmount(s.total), 0);
        const received = invoices.reduce((sum, s) => sum + parseAmount(s.receivedAmount || 0), 0);
        const outstanding = invoices.reduce((sum, s) => sum + parseAmount(s.pendingAmount || (s.total - (s.receivedAmount || 0))), 0);
        const overdue = invoices.filter(s => s.pendingAmount > 0 && s.dueDate && s.dueDate < new Date().toISOString().split('T')[0])
            .reduce((sum, s) => sum + parseAmount(s.pendingAmount || (s.total - (s.receivedAmount || 0))), 0);
        grandInvoiced += invoiced;
        grandReceived += received;
        grandOutstanding += outstanding;
        grandOverdue += overdue;
        rows.push([c.name, formatCurrency(invoiced), formatCurrency(received), formatCurrency(outstanding), formatCurrency(overdue), invoices.length]);
    }
    
    const summary = `<div class="summary-row">Grand Invoiced: <strong>${formatCurrency(grandInvoiced)}</strong></div>
        <div class="summary-row">Grand Received: <strong>${formatCurrency(grandReceived)}</strong></div>
        <div class="summary-row">Grand Outstanding: <strong>${formatCurrency(grandOutstanding)}</strong></div>
        <div class="summary-row">Grand Overdue: <strong>${formatCurrency(grandOverdue)}</strong></div>
        <div class="summary-row">Customers: <strong>${customers.length}</strong></div>`;
    return { headers, rows, summary };
}

async function generateReceivablesAgeing(customerId) {
    const today = new Date().toISOString().split('T')[0];
    const customers = customerId !== 'All' 
        ? (state.customers || []).filter(c => c.id === customerId)
        : (state.customers || []);
    
    const headers = ['Customer', 'Not Due', '1-30 Days', '31-60 Days', '61-90 Days', '90+ Days', 'Total Outstanding'];
    const rows = [];
    
    for (const c of customers) {
        const invoices = (state.sales || []).filter(s => s.customerId === c.id || s.customerObj?.id === c.id);
        const buckets = { notDue: 0, '1-30': 0, '31-60': 0, '61-90': 0, '90+': 0 };
        
        for (const s of invoices) {
            const pending = parseAmount(s.pendingAmount || (s.total - (s.receivedAmount || 0)));
            if (pending <= 0) continue;
            const dueDate = s.dueDate;
            if (!dueDate || dueDate >= today) {
                buckets.notDue += pending;
            } else {
                const diffDays = Math.floor((new Date(today) - new Date(dueDate)) / (1000*60*60*24));
                if (diffDays <= 30) buckets['1-30'] += pending;
                else if (diffDays <= 60) buckets['31-60'] += pending;
                else if (diffDays <= 90) buckets['61-90'] += pending;
                else buckets['90+'] += pending;
            }
        }
        const total = Object.values(buckets).reduce((a,b) => a+b, 0);
        if (total > 0) {
            rows.push([c.name, formatCurrency(buckets.notDue), formatCurrency(buckets['1-30']), formatCurrency(buckets['31-60']), formatCurrency(buckets['61-90']), formatCurrency(buckets['90+']), formatCurrency(total)]);
        }
    }
    
    const totals = rows.reduce((acc, r) => {
        for (let i=1; i<r.length; i++) acc[i-1] += parseAmount(r[i]);
        return acc;
    }, [0,0,0,0,0,0]);
    rows.push(['TOTAL', formatCurrency(totals[0]), formatCurrency(totals[1]), formatCurrency(totals[2]), formatCurrency(totals[3]), formatCurrency(totals[4]), formatCurrency(totals[5])]);
    
    const summary = `<div class="summary-row">Total Outstanding: <strong>${formatCurrency(totals[5])}</strong></div>
        <div class="summary-row">Not Due: <strong>${formatCurrency(totals[0])}</strong> | 1-30: <strong>${formatCurrency(totals[1])}</strong> | 31-60: <strong>${formatCurrency(totals[2])}</strong> | 61-90: <strong>${formatCurrency(totals[3])}</strong> | 90+: <strong>${formatCurrency(totals[4])}</strong></div>`;
    return { headers, rows, summary };
}

async function generateSupplierPayables(supplierId) {
    const suppliers = supplierId !== 'All' 
        ? (state.suppliers || []).filter(s => s.id === supplierId)
        : (state.suppliers || []);
    
    const headers = ['Supplier', 'Total Billed', 'Total Paid', 'Outstanding', 'Overdue', 'Bill Count'];
    const rows = [];
    let grandBilled = 0, grandPaid = 0, grandOutstanding = 0, grandOverdue = 0;
    
    for (const s of suppliers) {
        const bills = (state.purchases || []).filter(p => p.supplierId === s.id || p.supplierObj?.id === s.id);
        const billed = bills.reduce((sum, p) => sum + parseAmount(p.total), 0);
        const paid = bills.reduce((sum, p) => sum + parseAmount(p.paidAmount || 0), 0);
        const outstanding = bills.reduce((sum, p) => sum + parseAmount(p.pendingAmount || (p.total - (p.paidAmount || 0))), 0);
        const overdue = bills.filter(p => p.pendingAmount > 0 && p.dueDate && p.dueDate < new Date().toISOString().split('T')[0])
            .reduce((sum, p) => sum + parseAmount(p.pendingAmount || (p.total - (p.paidAmount || 0))), 0);
        grandBilled += billed;
        grandPaid += paid;
        grandOutstanding += outstanding;
        grandOverdue += overdue;
        rows.push([s.name, formatCurrency(billed), formatCurrency(paid), formatCurrency(outstanding), formatCurrency(overdue), bills.length]);
    }
    
    const summary = `<div class="summary-row">Grand Billed: <strong>${formatCurrency(grandBilled)}</strong></div>
        <div class="summary-row">Grand Paid: <strong>${formatCurrency(grandPaid)}</strong></div>
        <div class="summary-row">Grand Outstanding: <strong>${formatCurrency(grandOutstanding)}</strong></div>
        <div class="summary-row">Grand Overdue: <strong>${formatCurrency(grandOverdue)}</strong></div>
        <div class="summary-row">Suppliers: <strong>${suppliers.length}</strong></div>`;
    return { headers, rows, summary };
}

async function generatePayablesAgeing(supplierId) {
    const today = new Date().toISOString().split('T')[0];
    const suppliers = supplierId !== 'All' 
        ? (state.suppliers || []).filter(s => s.id === supplierId)
        : (state.suppliers || []);
    
    const headers = ['Supplier', 'Not Due', '1-30 Days', '31-60 Days', '61-90 Days', '90+ Days', 'Total Outstanding'];
    const rows = [];
    
    for (const s of suppliers) {
        const bills = (state.purchases || []).filter(p => p.supplierId === s.id || p.supplierObj?.id === s.id);
        const buckets = { notDue: 0, '1-30': 0, '31-60': 0, '61-90': 0, '90+': 0 };
        
        for (const p of bills) {
            const pending = parseAmount(p.pendingAmount || (p.total - (p.paidAmount || 0)));
            if (pending <= 0) continue;
            const dueDate = p.dueDate;
            if (!dueDate || dueDate >= today) {
                buckets.notDue += pending;
            } else {
                const diffDays = Math.floor((new Date(today) - new Date(dueDate)) / (1000*60*60*24));
                if (diffDays <= 30) buckets['1-30'] += pending;
                else if (diffDays <= 60) buckets['31-60'] += pending;
                else if (diffDays <= 90) buckets['61-90'] += pending;
                else buckets['90+'] += pending;
            }
        }
        const total = Object.values(buckets).reduce((a,b) => a+b, 0);
        if (total > 0) {
            rows.push([s.name, formatCurrency(buckets.notDue), formatCurrency(buckets['1-30']), formatCurrency(buckets['31-60']), formatCurrency(buckets['61-90']), formatCurrency(buckets['90+']), formatCurrency(total)]);
        }
    }
    
    const totals = rows.reduce((acc, r) => {
        for (let i=1; i<r.length; i++) acc[i-1] += parseAmount(r[i]);
        return acc;
    }, [0,0,0,0,0,0]);
    rows.push(['TOTAL', formatCurrency(totals[0]), formatCurrency(totals[1]), formatCurrency(totals[2]), formatCurrency(totals[3]), formatCurrency(totals[4]), formatCurrency(totals[5])]);
    
    const summary = `<div class="summary-row">Total Outstanding: <strong>${formatCurrency(totals[5])}</strong></div>
        <div class="summary-row">Not Due: <strong>${formatCurrency(totals[0])}</strong> | 1-30: <strong>${formatCurrency(totals[1])}</strong> | 31-60: <strong>${formatCurrency(totals[2])}</strong> | 61-90: <strong>${formatCurrency(totals[3])}</strong> | 90+: <strong>${formatCurrency(totals[4])}</strong></div>`;
    return { headers, rows, summary };
}

async function generateCustomerReceipts(start, end, customerId) {
    const payments = (state.payments || []).filter(p => {
        if (p.type !== 'Customer Receipt') return false;
        const d = normalizeDate(p.date);
        if (start && d < start) return false;
        if (end && d > end) return false;
        if (customerId !== 'All' && p.partyId !== customerId) return false;
        return true;
    });
    const headers = ['Receipt #', 'Date', 'Customer', 'Amount', 'Method', 'Reference', 'Status'];
    const rows = payments.map(p => [p.paymentNo || p.id, formatDate(p.date), p.party, formatCurrency(p.amount), p.method, p.reference || '-', p.status || 'Posted']);
    const total = payments.reduce((sum, p) => sum + parseAmount(p.amount), 0);
    const summary = `<div class="summary-row">Total Receipts: <strong>${formatCurrency(total)}</strong></div><div class="summary-row">Count: <strong>${payments.length}</strong></div>`;
    return { headers, rows, summary };
}

async function generateSupplierPayments(start, end, supplierId) {
    const payments = (state.payments || []).filter(p => {
        if (p.type !== 'Supplier Payment') return false;
        const d = normalizeDate(p.date);
        if (start && d < start) return false;
        if (end && d > end) return false;
        if (supplierId !== 'All' && p.partyId !== supplierId) return false;
        return true;
    });
    const headers = ['Payment #', 'Date', 'Supplier', 'Amount', 'Method', 'Reference', 'Status'];
    const rows = payments.map(p => [p.paymentNo || p.id, formatDate(p.date), p.party, formatCurrency(p.amount), p.method, p.reference || '-', p.status || 'Posted']);
    const total = payments.reduce((sum, p) => sum + parseAmount(p.amount), 0);
    const summary = `<div class="summary-row">Total Payments: <strong>${formatCurrency(total)}</strong></div><div class="summary-row">Count: <strong>${payments.length}</strong></div>`;
    return { headers, rows, summary };
}

async function generateExpenseRegister(start, end) {
    const expenses = (state.expenses || []).filter(e => {
        const d = normalizeDate(e.date);
        if (start && d < start) return false;
        if (end && d > end) return false;
        return true;
    });
    const headers = ['Date', 'Category', 'Description', 'Employee', 'Payment By', 'Amount', 'Advance', 'Net'];
    const rows = expenses.map(e => [formatDate(e.date), e.category, e.description, e.employeeName, e.paymentBy, formatCurrency(e.amount), formatCurrency(e.advance || 0), formatCurrency(parseAmount(e.amount) - parseAmount(e.advance || 0))]);
    const totalAmount = expenses.reduce((sum, e) => sum + parseAmount(e.amount), 0);
    const totalAdvance = expenses.reduce((sum, e) => sum + parseAmount(e.advance || 0), 0);
    const summary = `<div class="summary-row">Total Expenses: <strong>${formatCurrency(totalAmount)}</strong></div><div class="summary-row">Total Advance: <strong>${formatCurrency(totalAdvance)}</strong></div><div class="summary-row">Net Expenses: <strong>${formatCurrency(totalAmount - totalAdvance)}</strong></div><div class="summary-row">Count: <strong>${expenses.length}</strong></div>`;
    return { headers, rows, summary };
}

async function generateExpenseSummary(start, end) {
    const expenses = (state.expenses || []).filter(e => {
        const d = normalizeDate(e.date);
        if (start && d < start) return false;
        if (end && d > end) return false;
        return true;
    });
    const catMap = {};
    expenses.forEach(e => {
        const cat = e.category || 'Others';
        catMap[cat] = (catMap[cat] || 0) + parseAmount(e.amount);
    });
    const headers = ['Category', 'Amount', 'Count', '% of Total'];
    const total = Object.values(catMap).reduce((a,b) => a+b, 0);
    const rows = Object.entries(catMap).sort((a,b) => b[1]-a[1]).map(([cat, amt]) => [cat, formatCurrency(amt), expenses.filter(e => e.category === cat).length, ((amt/total)*100).toFixed(1) + '%']);
    const summary = `<div class="summary-row">Total: <strong>${formatCurrency(total)}</strong></div><div class="summary-row">Categories: <strong>${Object.keys(catMap).length}</strong></div>`;
    return { headers, rows, summary };
}

async function generateCustomerStatement(customerId, start, end) {
    if (customerId === 'All') {
        return { headers: ['Customer'], rows: [['Please select a specific customer']], summary: '' };
    }
    const customer = state.customers?.find(c => c.id === customerId);
    if (!customer) return { headers: ['Error'], rows: [['Customer not found']], summary: '' };
    
    const invoices = (state.sales || []).filter(s => (s.customerId === customerId || s.customerObj?.id === customerId) && (!start || normalizeDate(s.date) >= start) && (!end || normalizeDate(s.date) <= end));
    const receipts = (state.payments || []).filter(p => p.type === 'Customer Receipt' && p.partyId === customerId && (!start || normalizeDate(p.date) >= start) && (!end || normalizeDate(p.date) <= end));
    
    const headers = ['Date', 'Type', 'Ref #', 'Debit', 'Credit', 'Balance'];
    let balance = 0;
    const rows = [];
    
    // Opening balance (all time before period)
    const allInvoices = (state.sales || []).filter(s => s.customerId === customerId || s.customerObj?.id === customerId);
    const allReceipts = (state.payments || []).filter(p => p.type === 'Customer Receipt' && p.partyId === customerId);
    const openingInvoices = allInvoices.filter(s => start && normalizeDate(s.date) < start);
    const openingReceipts = allReceipts.filter(p => start && normalizeDate(p.date) < start);
    balance = openingInvoices.reduce((sum, s) => sum + parseAmount(s.total), 0) - openingReceipts.reduce((sum, p) => sum + parseAmount(p.amount), 0);
    if (balance !== 0) rows.push(['', 'Opening Balance', '', '', '', formatCurrency(balance)]);
    
    const allEntries = [
        ...invoices.map(s => ({ date: s.date, type: 'Invoice', ref: s.id, debit: s.total, credit: 0 })),
        ...receipts.map(p => ({ date: p.date, type: 'Receipt', ref: p.paymentNo || p.id, debit: 0, credit: p.amount }))
    ].sort((a,b) => normalizeDate(a.date).localeCompare(normalizeDate(b.date)));
    
    allEntries.forEach(e => {
        balance += parseAmount(e.debit) - parseAmount(e.credit);
        rows.push([formatDate(e.date), e.type, e.ref, formatCurrency(e.debit), formatCurrency(e.credit), formatCurrency(balance)]);
    });
    
    const totalInvoiced = invoices.reduce((sum, s) => sum + parseAmount(s.total), 0);
    const totalReceived = receipts.reduce((sum, p) => sum + parseAmount(p.amount), 0);
    const summary = `<div class="summary-row"><strong>${customer.name}</strong></div>
        <div class="summary-row">Opening Balance: <strong>${formatCurrency(rows[0]?.includes('Opening Balance') ? parseAmount(rows[0][5]) : 0)}</strong></div>
        <div class="summary-row">Invoiced (Period): <strong>${formatCurrency(totalInvoiced)}</strong></div>
        <div class="summary-row">Received (Period): <strong>${formatCurrency(totalReceived)}</strong></div>
        <div class="summary-row">Closing Balance: <strong>${formatCurrency(balance)}</strong></div>`;
    return { headers, rows, summary };
}

async function generateSupplierStatement(supplierId, start, end) {
    if (supplierId === 'All') {
        return { headers: ['Supplier'], rows: [['Please select a specific supplier']], summary: '' };
    }
    const supplier = state.suppliers?.find(s => s.id === supplierId);
    if (!supplier) return { headers: ['Error'], rows: [['Supplier not found']], summary: '' };
    
    const bills = (state.purchases || []).filter(p => (p.supplierId === supplierId || p.supplierObj?.id === supplierId) && (!start || normalizeDate(p.date) >= start) && (!end || normalizeDate(p.date) <= end));
    const payments = (state.payments || []).filter(p => p.type === 'Supplier Payment' && p.partyId === supplierId && (!start || normalizeDate(p.date) >= start) && (!end || normalizeDate(p.date) <= end));
    
    const headers = ['Date', 'Type', 'Ref #', 'Debit', 'Credit', 'Balance'];
    let balance = 0;
    const rows = [];
    
    const allBills = (state.purchases || []).filter(p => p.supplierId === supplierId || p.supplierObj?.id === supplierId);
    const allPayments = (state.payments || []).filter(p => p.type === 'Supplier Payment' && p.partyId === supplierId);
    const openingBills = allBills.filter(p => start && normalizeDate(p.date) < start);
    const openingPayments = allPayments.filter(p => start && normalizeDate(p.date) < start);
    balance = openingBills.reduce((sum, p) => sum + parseAmount(p.total), 0) - openingPayments.reduce((sum, p) => sum + parseAmount(p.amount), 0);
    if (balance !== 0) rows.push(['', 'Opening Balance', '', '', '', formatCurrency(balance)]);
    
    const allEntries = [
        ...bills.map(p => ({ date: p.date, type: 'Bill', ref: p.id, debit: p.total, credit: 0 })),
        ...payments.map(p => ({ date: p.date, type: 'Payment', ref: p.paymentNo || p.id, debit: 0, credit: p.amount }))
    ].sort((a,b) => normalizeDate(a.date).localeCompare(normalizeDate(b.date)));
    
    allEntries.forEach(e => {
        balance += parseAmount(e.debit) - parseAmount(e.credit);
        rows.push([formatDate(e.date), e.type, e.ref, formatCurrency(e.debit), formatCurrency(e.credit), formatCurrency(balance)]);
    });
    
    const totalBilled = bills.reduce((sum, p) => sum + parseAmount(p.total), 0);
    const totalPaid = payments.reduce((sum, p) => sum + parseAmount(p.amount), 0);
    const summary = `<div class="summary-row"><strong>${supplier.name}</strong></div>
        <div class="summary-row">Opening Balance: <strong>${formatCurrency(rows[0]?.includes('Opening Balance') ? parseAmount(rows[0][5]) : 0)}</strong></div>
        <div class="summary-row">Billed (Period): <strong>${formatCurrency(totalBilled)}</strong></div>
        <div class="summary-row">Paid (Period): <strong>${formatCurrency(totalPaid)}</strong></div>
        <div class="summary-row">Closing Balance: <strong>${formatCurrency(balance)}</strong></div>`;
    return { headers, rows, summary };
}

async function generateProductSales(start, end, productId) {
    const sales = (state.sales || []).filter(s => {
        const d = normalizeDate(s.date);
        if (start && d < start) return false;
        if (end && d > end) return false;
        return true;
    });
    const productMap = {};
    for (const s of sales) {
        for (const item of s.items || []) {
            if (productId !== 'All' && item.productId !== productId && item.code !== productId) continue;
            const key = item.productId || item.code || item.name;
            if (!productMap[key]) productMap[key] = { name: item.name, sku: item.code || '', qty: 0, amount: 0 };
            productMap[key].qty += parseAmount(item.qty);
            productMap[key].amount += parseAmount(item.total);
        }
    }
    const headers = ['Product', 'SKU', 'Qty Sold', 'Total Sales'];
    const rows = Object.entries(productMap).map(([id, d]) => [d.name, d.sku, d.qty, formatCurrency(d.amount)]);
    const totalQty = Object.values(productMap).reduce((sum, d) => sum + d.qty, 0);
    const totalSales = Object.values(productMap).reduce((sum, d) => sum + d.amount, 0);
    const summary = `<div class="summary-row">Total Products: <strong>${Object.keys(productMap).length}</strong></div>
        <div class="summary-row">Total Qty: <strong>${totalQty}</strong></div>
        <div class="summary-row">Total Sales: <strong>${formatCurrency(totalSales)}</strong></div>`;
    return { headers, rows, summary };
}

async function generateStockOnHand(productId) {
    const products = productId !== 'All' 
        ? (state.inventory || []).filter(p => p.id === productId)
        : (state.inventory || []).filter(p => p.trackStock !== false);
    const headers = ['Product', 'SKU', 'Type', 'Current Stock', 'Min Stock', 'Unit', 'Value', 'Status'];
    const rows = products.map(p => {
        const stock = parseAmount(p.stock);
        const minStock = parseAmount(p.minStock);
        const value = stock * parseAmount(p.price);
        const status = minStock > 0 && stock < minStock ? 'LOW' : (stock === 0 ? 'OUT' : 'OK');
        return [p.name, p.sku, p.itemType || 'Product', stock, minStock, p.unit || '', formatCurrency(value), status];
    });
    const totalValue = products.reduce((sum, p) => sum + parseAmount(p.stock) * parseAmount(p.price), 0);
    const lowCount = products.filter(p => parseAmount(p.minStock) > 0 && parseAmount(p.stock) < parseAmount(p.minStock)).length;
    const outCount = products.filter(p => parseAmount(p.stock) === 0).length;
    const summary = `<div class="summary-row">Total Products: <strong>${products.length}</strong></div>
        <div class="summary-row">Total Stock Value: <strong>${formatCurrency(totalValue)}</strong></div>
        <div class="summary-row">Low Stock: <strong>${lowCount}</strong></div>
        <div class="summary-row">Out of Stock: <strong>${outCount}</strong></div>`;
    return { headers, rows, summary };
}

async function generateStockMovementsLedger(start, end, productId) {
    const movements = (state.stockMovements || []).filter(m => {
        const d = normalizeDate(m.date);
        if (start && d < start) return false;
        if (end && d > end) return false;
        if (productId !== 'All' && m.productId !== productId) return false;
        return true;
    });
    const headers = ['Date', 'Type', 'Product', 'Qty', 'Unit', 'Reference', 'Notes'];
    const rows = movements.map(m => [formatDate(m.date), m.type, m.productName, m.quantity > 0 ? '+' + m.quantity : m.quantity, m.unit, m.referenceId, m.notes || '']);
    const inQty = movements.filter(m => m.quantity > 0).reduce((sum, m) => sum + parseAmount(m.quantity), 0);
    const outQty = movements.filter(m => m.quantity < 0).reduce((sum, m) => sum + parseAmount(Math.abs(m.quantity)), 0);
    const summary = `<div class="summary-row">Total Movements: <strong>${movements.length}</strong></div>
        <div class="summary-row">Stock In: <strong>${inQty}</strong></div>
        <div class="summary-row">Stock Out: <strong>${outQty}</strong></div>
        <div class="summary-row">Net: <strong>${inQty - outQty}</strong></div>`;
    return { headers, rows, summary };
}

async function generateLowStockReport() {
    const products = (state.inventory || []).filter(p => p.trackStock !== false && parseAmount(p.minStock) > 0 && parseAmount(p.stock) < parseAmount(p.minStock));
    const headers = ['Product', 'SKU', 'Current Stock', 'Min Stock', 'Shortfall', 'Unit', 'Reorder Qty'];
    const rows = products.map(p => {
        const stock = parseAmount(p.stock);
        const minStock = parseAmount(p.minStock);
        const shortfall = minStock - stock;
        return [p.name, p.sku, stock, minStock, shortfall, p.unit, minStock * 2];
    });
    const summary = `<div class="summary-row">Low Stock Items: <strong>${products.length}</strong></div>`;
    return { headers, rows, summary };
}

async function generateLeadPipeline() {
    const leads = state.leads || [];
    const stages = ['New', 'Contacted', 'Qualified/Interested', 'Quotation Sent', 'Negotiation', 'Won', 'Lost'];
    const headers = ['Stage', 'Count', 'Total Value', 'Avg Value'];
    const rows = stages.map(stage => {
        const stageLeads = leads.filter(l => l.stage === stage);
        const totalValue = stageLeads.reduce((sum, l) => sum + parseAmount(l.estimatedValue), 0);
        const avgValue = stageLeads.length ? totalValue / stageLeads.length : 0;
        return [stage, stageLeads.length, formatCurrency(totalValue), formatCurrency(avgValue)];
    });
    const openLeads = leads.filter(l => !['Won', 'Lost'].includes(l.stage));
    const totalPipeline = openLeads.reduce((sum, l) => sum + parseAmount(l.estimatedValue), 0);
    const wonCount = leads.filter(l => l.stage === 'Won').length;
    const lostCount = leads.filter(l => l.stage === 'Lost').length;
    const summary = `<div class="summary-row">Open Leads: <strong>${openLeads.length}</strong></div>
        <div class="summary-row">Pipeline Value: <strong>${formatCurrency(totalPipeline)}</strong></div>
        <div class="summary-row">Won: <strong>${wonCount}</strong> | Lost: <strong>${lostCount}</strong></div>
        <div class="summary-row">Conversion Rate: <strong>${wonCount + lostCount > 0 ? ((wonCount/(wonCount+lostCount))*100).toFixed(1) : 0}%</strong></div>`;
    return { headers, rows, summary };
}

async function generateLeadConversion() {
    const leads = state.leads || [];
    const won = leads.filter(l => l.stage === 'Won');
    const lost = leads.filter(l => l.stage === 'Lost');
    const headers = ['Lead', 'Company', 'Stage', 'Value', 'Converted To', 'Conversion Date'];
    const rows = [...won.map(l => [l.name, l.company || '-', l.stage, formatCurrency(l.estimatedValue), l.convertedToCustomerId ? `Customer: ${l.convertedToCustomerId}` : 'Not Converted', l.convertedAt || '-']),
                  ...lost.map(l => [l.name, l.company || '-', l.stage, formatCurrency(l.estimatedValue), 'Lost: ' + (l.lostReason || 'No reason'), l.updatedAt || '-'])];
    const summary = `<div class="summary-row">Total Converted: <strong>${won.length}</strong></div>
        <div class="summary-row">Total Lost: <strong>${lost.length}</strong></div>
        <div class="summary-row">Conversion Rate: <strong>${won.length + lost.length > 0 ? ((won.length/(won.length+lost.length))*100).toFixed(1) : 0}%</strong></div>`;
    return { headers, rows, summary };
}

async function generateTaskStatusReport() {
    const tasks = state.tasks || [];
    const today = new Date().toISOString().split('T')[0];
    const headers = ['Title', 'Type', 'Due Date', 'Priority', 'Status', 'Assigned To', 'Linked'];
    const rows = tasks.map(t => [
        t.title, t.type, formatDate(t.dueDate), t.priority, t.status, t.assignedUserId || '-',
        t.linkedCustomerId ? `Customer: ${t.linkedCustomerId}` : (t.linkedLeadId ? `Lead: ${t.linkedLeadId}` : '-')
    ]);
    const overdue = tasks.filter(t => t.dueDate < today && t.status !== 'Completed').length;
    const dueToday = tasks.filter(t => t.dueDate === today && t.status !== 'Completed').length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const summary = `<div class="summary-row">Total Tasks: <strong>${tasks.length}</strong></div>
        <div class="summary-row">Overdue: <strong>${overdue}</strong> | Due Today: <strong>${dueToday}</strong> | Completed: <strong>${completed}</strong></div>`;
    return { headers, rows, summary };
}

async function generateQuotationRegister(start, end) {
    const quotations = (state.quotations || []).filter(q => {
        const d = normalizeDate(q.date);
        if (start && d < start) return false;
        if (end && d > end) return false;
        return true;
    });
    const headers = ['Quotation #', 'Date', 'Valid Until', 'Customer', 'Amount', 'Status', 'Converted'];
    const rows = quotations.map(q => [
        q.quotationNo || q.id, formatDate(q.date), formatDate(q.validUntil), q.customer,
        formatCurrency(q.grandTotal), q.status, q.convertedToInvoiceId ? 'Yes (' + q.convertedToInvoiceId + ')' : 'No'
    ]);
    const draft = quotations.filter(q => q.status === 'Draft').length;
    const sent = quotations.filter(q => q.status === 'Sent').length;
    const accepted = quotations.filter(q => q.status === 'Accepted').length;
    const converted = quotations.filter(q => q.status === 'Converted').length;
    const totalValue = quotations.reduce((sum, q) => sum + parseAmount(q.grandTotal), 0);
    const summary = `<div class="summary-row">Total Quotations: <strong>${quotations.length}</strong></div>
        <div class="summary-row">Total Value: <strong>${formatCurrency(totalValue)}</strong></div>
        <div class="summary-row">Draft: <strong>${draft}</strong> | Sent: <strong>${sent}</strong> | Accepted: <strong>${accepted}</strong> | Converted: <strong>${converted}</strong></div>`;
    return { headers, rows, summary };
}

async function generateRenewalRegister(start, end) {
    const renewals = (state.renewalReminders || []).filter(r => {
        const d = normalizeDate(r.renewalDate);
        if (start && d < start) return false;
        if (end && d > end) return false;
        return true;
    });
    const headers = ['Type', 'Invoice #', 'Party', 'Renewal Date', 'Frequency', 'Remind Before', 'Next Reminder', 'Status'];
    const rows = renewals.map(r => [
        r.module === 'sales' ? 'Sales' : 'Purchase', r.invoiceId, 
        r.module === 'sales' ? (state.sales?.find(s => s.id === r.invoiceId)?.customer || '-') : (state.purchases?.find(p => p.id === r.invoiceId)?.supplier || '-'),
        formatDate(r.renewalDate), r.reminderType, r.reminderBefore + ' days', formatDate(r.nextReminderDate), r.enabled ? 'Active' : 'Inactive'
    ]);
    const active = renewals.filter(r => r.enabled).length;
    const dueToday = renewals.filter(r => r.enabled && r.nextReminderDate === new Date().toISOString().split('T')[0]).length;
    const overdue = renewals.filter(r => r.enabled && r.nextReminderDate < new Date().toISOString().split('T')[0]).length;
    const summary = `<div class="summary-row">Total Reminders: <strong>${renewals.length}</strong></div>
        <div class="summary-row">Active: <strong>${active}</strong> | Due Today: <strong>${dueToday}</strong> | Overdue: <strong>${overdue}</strong></div>`;
    return { headers, rows, summary };
}

async function generateUserActivityReport(start, end) {
    const logs = (state.activityLogs || []).filter(l => {
        const d = normalizeDate(l.timestamp);
        if (start && d < start) return false;
        if (end && d > end) return false;
        return true;
    });
    const headers = ['Date/Time', 'User', 'Module', 'Event', 'Record', 'Result'];
    const rows = logs.map(l => [formatDate(l.timestamp) + ' ' + new Date(l.timestamp).toLocaleTimeString(), l.userId, l.module, l.eventType, l.recordId, l.result || 'Success']);
    const summary = `<div class="summary-row">Total Events: <strong>${logs.length}</strong></div>`;
    return { headers, rows, summary };
}

// ============================================================
// ACTIVITY LOGS
// ============================================================

window.applyActivityFilters = async () => {
    const moduleFilter = document.getElementById('activity-module-filter')?.value || 'All';
    const eventFilter = document.getElementById('activity-event-filter')?.value || 'All';
    const period = document.getElementById('activity-period')?.value || 'All';
    const startDate = document.getElementById('activity-start-date')?.value || '';
    const endDate = document.getElementById('activity-end-date')?.value || '';
    const searchTerm = (document.getElementById('activity-search')?.value || '').toLowerCase();
    
    const { start, end } = getDateRangeForPeriod(period, startDate, endDate);
    
    try {
        const result = await db.activityLogs.allDocs({ include_docs: true });
        let logs = result.rows.map(r => r.doc);
        
        if (moduleFilter !== 'All') logs = logs.filter(l => l.module === moduleFilter);
        if (eventFilter !== 'All') logs = logs.filter(l => l.eventType === eventFilter);
        if (start && end) logs = logs.filter(l => {
            const d = normalizeDate(l.timestamp);
            return d >= start && d <= end;
        });
        if (searchTerm) logs = logs.filter(l => 
            String(l.recordId || '').toLowerCase().includes(searchTerm) ||
            String(l.userId || '').toLowerCase().includes(searchTerm) ||
            String(l.module || '').toLowerCase().includes(searchTerm)
        );
        
        logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        
        const list = document.getElementById('activity-logs-list');
        if (list) {
            list.innerHTML = logs.slice(0, 500).map(l => `
                <tr>
                    <td>${formatDate(l.timestamp)} ${new Date(l.timestamp).toLocaleTimeString()}</td>
                    <td><span class="status-badge">${l.module || '-'}</span></td>
                    <td>${l.eventType || '-'}</td>
                    <td>${l.recordId || '-'}</td>
                    <td>${l.userId || '-'}</td>
                    <td>${l.details ? escapeHtml(JSON.stringify(l.details)).slice(0, 100) : '-'}</td>
                </tr>
            `).join('');
        }
    } catch (e) {
        console.error('Failed to load activity logs:', e);
    }
};

// Log activity helper
async function logActivity(data) {
    // data: { module, eventType, recordId, userId, details, result, operationId }
    if (!db.activityLogs) return;
    try {
        const log = {
            _id: `log_${Date.now()}_${Math.random().toString(36).slice(2,9)}`,
            timestamp: new Date().toISOString(),
            module: data.module,
            eventType: data.eventType,
            recordId: data.recordId,
            userId: data.userId || state.currentUser?.id || 'system',
            details: data.details || null,
            result: data.result || 'Success',
            operationId: data.operationId || null
        };
        await db.activityLogs.put(log);
        if (!state.activityLogs) state.activityLogs = [];
        state.activityLogs.unshift(log);
        if (state.activityLogs.length > 1000) state.activityLogs = state.activityLogs.slice(0, 1000);
    } catch (e) {
        console.error('Failed to log activity:', e);
    }
}

// ============================================================
// BACKUP & RESTORE
// ============================================================

window.createBackup = async () => {
    const type = document.getElementById('backup-type')?.value || 'full';
    const selectedDbs = type === 'selected' ? getSelectedBackupDatabases() : null;
    
    if (!confirm('Create backup? This may take a moment for large databases.')) return;
    
    try {
        showToast('Creating backup...', 'info');
        const backup = await exportBackup(type, selectedDbs);
        
        // Download
        const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `domange_backup_${type}_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        // Record in backup history
        await recordBackupHistory({ type, size: blob.size, tables: backup.tables, timestamp: new Date().toISOString() });
        
        showToast('Backup created and downloaded successfully!');
    } catch (e) {
        console.error('Backup failed:', e);
        showToast('Backup failed: ' + e.message, 'error');
    }
};

async function exportBackup(type, selectedDbs) {
    const dbNames = selectedDbs || getBackupDatabaseNames(type);
    const tables = {};
    let totalRecords = 0;
    
    for (const name of dbNames) {
        const dbInstance = db[name];
        if (!dbInstance) continue;
        
        const result = await dbInstance.allDocs({ include_docs: true });
        const docs = result.rows.map(r => r.doc).filter(doc => {
            // Exclude sensitive data
            if (doc.docType === 'user' && doc.password) {
                const { password, ...rest } = doc;
                return { ...rest, password: '[REDACTED]' };
            }
            return true;
        });
        
        tables[name] = docs;
        totalRecords += docs.length;
    }
    
    return {
        version: '1.0',
        type,
        timestamp: new Date().toISOString(),
        appVersion: '1.0.0',
        schemaVersion: (await db.settings.get('schema_version') || { version: 1 }).version,
        tables,
        recordCount: totalRecords,
        checksum: await calculateChecksum(JSON.stringify(tables))
    };
}

function getBackupDatabaseNames(type) {
    const allDbs = ['sales', 'purchases', 'inventory', 'customers', 'suppliers', 'expenses', 'leads', 'tasks', 'quotations', 'payments', 'stockMovements', 'notifications', 'activityLogs', 'settings', 'operationJournal', 'company', 'users', 'categories', 'rolePermissions'];
    if (type === 'business') {
        return ['sales', 'purchases', 'inventory', 'customers', 'suppliers', 'expenses', 'leads', 'tasks', 'quotations', 'payments', 'stockMovements', 'company'];
    }
    return allDbs;
}

function getSelectedBackupDatabases() {
    const checkboxes = document.querySelectorAll('#backup-db-checkboxes input:checked');
    return Array.from(checkboxes).map(cb => cb.value);
}

async function calculateChecksum(str) {
    const encoder = new TextEncoder();
    const data = encoder.encode(str);
    const hash = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function recordBackupHistory(backupInfo) {
    const settings = await db.settings.get('app_settings') || {};
    if (!settings.backupHistory) settings.backupHistory = [];
    settings.backupHistory.unshift(backupInfo);
    if (settings.backupHistory.length > 50) settings.backupHistory = settings.backupHistory.slice(0, 50);
    await db.settings.put({ _id: 'app_settings', ...settings });
    renderBackupHistory();
}

window.renderBackupHistory = async () => {
    const settings = await db.settings.get('app_settings') || {};
    const history = settings.backupHistory || [];
    const container = document.getElementById('backup-history-list');
    if (!container) return;
    container.innerHTML = history.map((b, i) => `
        <div style="padding:0.75rem;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;">
            <div>
                <strong>${b.type.toUpperCase()}</strong> - ${new Date(b.timestamp).toLocaleString()}
                <br><small>${b.recordCount} records, ${(b.size/1024).toFixed(1)} KB, ${b.tables} tables</small>
            </div>
        </div>
    `).join('') || '<p class="text-muted">No backup history</p>';
};

window.validateBackupFile = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
        try {
            const backup = JSON.parse(e.target.result);
            const preview = document.getElementById('restore-preview');
            preview.classList.remove('hidden');
            preview.innerHTML = `
                <strong>Backup Info:</strong><br>
                Type: ${backup.type}<br>
                Version: ${backup.version}<br>
                App Version: ${backup.appVersion}<br>
                Schema Version: ${backup.schemaVersion}<br>
                Timestamp: ${new Date(backup.timestamp).toLocaleString()}<br>
                Tables: ${backup.tables}<br>
                Records: ${backup.recordCount}<br>
                Checksum: ${backup.checksum ? 'Present' : 'Missing'}<br><br>
                <strong>Databases to restore:</strong> ${Object.keys(backup.tables).join(', ')}<br>
                <span class="text-danger">Warning: This will overwrite existing data. A recovery backup will be created first.</span>
            `;
            window.pendingRestoreBackup = backup;
        } catch (e) {
            showToast('Invalid backup file', 'error');
        }
    };
    reader.readAsText(file);
};

window.restoreBackup = async () => {
    const backup = window.pendingRestoreBackup;
    if (!backup) {
        showToast('No backup selected', 'error');
        return;
    }
    
    if (!confirm('WARNING: This will overwrite your current data. A recovery backup will be created first. Continue?')) return;
    
    try {
        showToast('Creating recovery backup...', 'info');
        // Create recovery backup first
        const recovery = await exportBackup('full');
        const recoveryBlob = new Blob([JSON.stringify(recovery, null, 2)], { type: 'application/json' });
        const recoveryUrl = URL.createObjectURL(recoveryBlob);
        const a = document.createElement('a');
        a.href = recoveryUrl;
        a.download = `domange_recovery_before_restore_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(recoveryUrl);
        
        showToast('Restoring backup...', 'info');
        
        // Restore each database
        let restored = 0, failed = 0;
        for (const [dbName, docs] of Object.entries(backup.tables)) {
            const dbInstance = db[dbName];
            if (!dbInstance) { failed++; continue; }
            
            try {
                // Clear existing (optional - could merge)
                const existing = await dbInstance.allDocs({ include_docs: true });
                const deletePromises = existing.rows.map(r => dbInstance.remove(r.doc));
                await Promise.all(deletePromises);
                
                // Bulk insert
                const bulkDocs = docs.map(doc => ({ ...doc }));
                await dbInstance.bulkDocs(bulkDocs);
                restored++;
            } catch (e) {
                console.error(`Failed to restore ${dbName}:`, e);
                failed++;
            }
        }
        
        // Reload app state
        await loadAppState();
        
        showToast(`Restore complete: ${restored} databases restored, ${failed} failed. Please refresh the page.`);
    } catch (e) {
        console.error('Restore failed:', e);
        showToast('Restore failed: ' + e.message, 'error');
    }
};

// ============================================================
// DEMO DATA MANAGEMENT
// ============================================================

window.toggleDemoData = async () => {
    const enabled = document.getElementById('demo-enabled').checked;
    if (enabled) {
        await loadDemoData();
    } else {
        await removeDemoData();
    }
    updateDemoCounts();
};

async function loadDemoData() {
    const batchId = `demo_${Date.now()}`;
    try {
        showToast('Loading demo data...', 'info');
        
        // Demo customers
        const demoCustomers = [
            { name: 'Acme Corporation', gstin: '27AAACA1234A1Z5', state: 'Maharashtra', phone: '9876543210', email: 'contact@acme.com', address: 'Mumbai, Maharashtra', isDemo: true, demoBatchId: batchId },
            { name: 'Globex Inc', gstin: '29AAACG5678B2Z6', state: 'Karnataka', phone: '9876543211', email: 'info@globex.com', address: 'Bangalore, Karnataka', isDemo: true, demoBatchId: batchId },
            { name: 'Wayne Enterprises', gstin: '07AAACW9012C3Z7', state: 'Delhi', phone: '9876543212', email: 'contact@wayne.com', address: 'New Delhi, Delhi', isDemo: true, demoBatchId: batchId }
        ];
        
        // Demo suppliers
        const demoSuppliers = [
            { name: 'Tech Supplies Ltd', gstin: '27AAACT1234D4Z8', state: 'Maharashtra', phone: '9876543220', email: 'sales@techsupplies.com', address: 'Pune, Maharashtra', isDemo: true, demoBatchId: batchId },
            { name: 'Office Essentials', gstin: '29AAACO5678E5Z9', state: 'Karnataka', phone: '9876543221', email: 'orders@officeessentials.com', address: 'Mysore, Karnataka', isDemo: true, demoBatchId: batchId }
        ];
        
        // Demo products
        const demoProducts = [
            { name: 'Laptop Pro 15', sku: 'LAP001', category: 'Electronics', price: 75000, stock: 10, minStock: 2, taxRate: 18, unit: 'PCS', hsn: '84713010', trackStock: true, itemType: 'Product', isDemo: true, demoBatchId: batchId },
            { name: 'Wireless Mouse', sku: 'MOU001', category: 'Electronics', price: 1200, stock: 50, minStock: 10, taxRate: 18, unit: 'PCS', hsn: '84716060', trackStock: true, itemType: 'Product', isDemo: true, demoBatchId: batchId },
            { name: 'Consulting Service', sku: 'CON001', category: 'Services', price: 50000, stock: 0, minStock: 0, taxRate: 18, unit: 'HRS', hsn: '998314', trackStock: false, itemType: 'Service', isDemo: true, demoBatchId: batchId }
        ];
        
        // Insert demo data
        for (const c of demoCustomers) await db.customers.put({ _id: c.name, id: c.name, ...c, createdAt: new Date().toISOString() });
        for (const s of demoSuppliers) await db.suppliers.put({ _id: s.name, id: s.name, ...s, createdAt: new Date().toISOString() });
        for (const p of demoProducts) await db.inventory.put({ _id: p.sku, id: p.sku, ...p, createdAt: new Date().toISOString() });
        
        await loadAppState();
        showToast('Demo data loaded successfully!');
        updateDemoCounts();
    } catch (e) {
        console.error('Failed to load demo data:', e);
        showToast('Failed to load demo data', 'error');
    }
}

window.removeDemoData = async () => {
    if (!confirm('This will permanently delete ALL demo data. A backup will be created first. Continue?')) {
        document.getElementById('demo-enabled').checked = true;
        return;
    }
    
    try {
        showToast('Creating backup before removal...', 'info');
        const backup = await exportBackup('full');
        const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `domange_pre_demo_removal_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showToast('Removing demo data...', 'info');
        
        const demoDbs = ['customers', 'suppliers', 'inventory', 'sales', 'purchases', 'expenses', 'leads', 'tasks', 'quotations', 'payments', 'stockMovements'];
        let removed = 0;
        
        for (const dbName of demoDbs) {
            const dbInstance = db[dbName];
            if (!dbInstance) continue;
            
            const result = await dbInstance.allDocs({ include_docs: true });
            const demoDocs = result.rows.filter(r => r.doc.isDemo === true).map(r => r.doc);
            
            if (demoDocs.length > 0) {
                await dbInstance.bulkDocs(demoDocs.map(d => ({ ...d, _deleted: true })));
                removed += demoDocs.length;
            }
        }
        
        await loadAppState();
        document.getElementById('demo-enabled').checked = false;
        updateDemoCounts();
        showToast(`Demo data removed: ${removed} records deleted. Backup saved.`);
    } catch (e) {
        console.error('Failed to remove demo data:', e);
        showToast('Failed to remove demo data', 'error');
    }
};

window.updateDemoCounts = async () => {
    const container = document.getElementById('demo-counts-container');
    if (!container) return;
    
    const demoDbs = ['customers', 'suppliers', 'inventory', 'sales', 'purchases', 'expenses', 'leads', 'tasks', 'quotations', 'payments', 'stockMovements'];
    let html = '';
    let total = 0;
    
    for (const dbName of demoDbs) {
        const dbInstance = db[dbName];
        if (!dbInstance) continue;
        try {
            const result = await dbInstance.allDocs({ include_docs: true });
            const count = result.rows.filter(r => r.doc.isDemo === true).length;
            if (count > 0) {
                html += `<div class="stat-card"><h3>${dbName}</h3><p class="stat-value">${count}</p></div>`;
                total += count;
            }
        } catch (e) {
            console.error(`Failed to count demo in ${dbName}:`, e);
        }
    }
    
    container.innerHTML = html || '<p class="text-muted">No demo data found</p>';
    const totalEl = document.createElement('div');
    totalEl.className = 'stat-card';
    totalEl.innerHTML = `<h3>Total Demo Records</h3><p class="stat-value">${total}</p>`;
    container.insertBefore(totalEl, container.firstChild);
};

// ============================================================
// HELP CENTER
// ============================================================

const helpArticles = {
    'Getting Started': [
        { title: 'Welcome to Domange', content: 'Domange is a local-first business management application for invoicing, inventory, CRM and more. All data is stored in your browser using PouchDB.' },
        { title: 'First-Time Setup', content: '1. Go to Settings → Business Profile and enter your company details. 2. Set up your invoice prefixes and defaults in Settings → Invoice & Billing. 3. Add your products/services in Inventory. 4. Add customers and suppliers. 5. Start creating invoices!' },
        { title: 'Navigation Overview', content: 'Use the left sidebar to switch between modules. The top header has global search (Ctrl+K) and notifications (bell icon).' }
    ],
    'Dashboard': [
        { title: 'Dashboard Overview', content: 'The dashboard shows financial KPIs, operational metrics, charts, and upcoming renewals. Use the period filter to change the date range.' },
        { title: 'Financial Health', content: 'Revenue, expenses, profit and margin are calculated from issued invoices, expenses and payments in the selected period.' }
    ],
    'Customers': [
        { title: 'Adding a Customer', content: 'Click "Add Customer" in the Customers module. Fill in name, contact details, GSTIN, address and save. Customers can be imported from Excel.' },
        { title: 'Customer Detail View', content: 'Click the view icon on any customer to see their complete history: invoices, payments, quotations, tasks and notes across 6 tabs.' }
    ],
    'Suppliers': [
        { title: 'Adding a Supplier', content: 'Similar to customers, use the Suppliers module to add and manage supplier records with GSTIN, contact and payment details.' },
        { title: 'Supplier Detail View', content: 'View purchase invoices, payments made, tasks and notes for each supplier.' }
    ],
    'Leads and Sales Pipeline': [
        { title: 'Managing Leads', content: 'Create leads in the Leads module. Use the Kanban board to drag leads through stages: New → Contacted → Qualified → Quotation Sent → Negotiation → Won/Lost.' },
        { title: 'Converting Leads', content: 'When a lead is Won, click "Convert to Customer". The system checks for existing customers by phone/email/GSTIN to prevent duplicates.' }
    ],
    'Products and Services': [
        { title: 'Product vs Service', content: 'Products track stock quantity. Services do not. Set "Track Stock" to No for services. Both can be added to invoices and quotations.' },
        { title: 'Stock Management', content: 'Stock decreases on sales and increases on purchases. Use Stock Adjustments for manual corrections. View history in Stock Movements.' }
    ],
    'Tasks and Follow-ups': [
        { title: 'Creating Tasks', content: 'Add tasks with due dates, priorities, reminders and links to customers/leads/invoices. Use views: My Tasks, Due Today, Overdue, etc.' },
        { title: 'Completing Tasks', content: 'Click the check icon on a task to mark it complete. Enter optional completion notes.' }
    ],
    'Quotations': [
        { title: 'Creating Quotations', content: 'Add line items from your product catalog. Set validity date, terms and conditions. Generate PDF to send to customers.' },
        { title: 'Converting to Invoice', content: 'When a quotation is Accepted, click "Convert to Invoice" to create a sales invoice with the same line items and stock movements.' }
    ],
    'Sales Invoices': [
        { title: 'Creating Invoices', content: 'Use the Sales module to create invoices. Select customer, add line items, set due date and payment terms. Save as Draft or Issue.' },
        { title: 'Invoice Lifecycle', content: 'Draft → Issued → Partially Paid → Paid. Overdue is calculated from due date. Void requires confirmation and reverses stock/payments.' }
    ],
    'Purchase Invoices': [
        { title: 'Recording Purchases', content: 'Use the Purchases module for supplier bills. Similar to sales but for purchases. Stock increases on save.' }
    ],
    'Payments and Receipts': [
        { title: 'Customer Receipts', content: 'Record payments received from customers. Select customer, see outstanding invoices, allocate amounts. Generates receipt.' },
        { title: 'Supplier Payments', content: 'Record payments made to suppliers. Select supplier, see outstanding bills, allocate amounts.' },
        { title: 'Reversing Payments', content: 'Posted payments can be reversed with a reason. This restores invoice/bill balances and keeps audit trail.' }
    ],
    'Inventory and Stock Movements': [
        { title: 'Stock Movement History', content: 'Every stock change is recorded: Purchase Receipt, Sales Issue, Returns, Adjustments, Corrections. Filter by type, product, date.' },
        { title: 'Stock Adjustments', content: 'Use "Stock Adjustment" for manual increases/decreases with reason. Updates product stock and records movement.' }
    ],
    'Expenses': [
        { title: 'Recording Expenses', content: 'Add expenses with category, amount, payment method, vendor/reference and optional receipt attachment.' }
    ],
    'Reports': [
        { title: 'Available Reports', content: '22 reports including Sales/Purchase Registers, Receivables/Payables Ageing, Customer/Supplier Statements, Stock Reports, Lead Pipeline, Task Status, and more.' },
        { title: 'Exporting Reports', content: 'Click "Export Excel" to download the current report. Click "Print" for a printable version.' }
    ],
    'Renewal Reminders': [
        { title: 'Setting Reminders', content: 'Enable renewal reminders on any invoice. Set frequency (Monthly/Yearly/Custom), renewal date and remind-before days. View on Dashboard.' }
    ],
    'Users and Permissions': [
        { title: 'Managing Users', content: 'Admins can add users and set roles. Use the Users module (Settings → Users & Roles tab) to configure module-level permissions.' }
    ],
    'Settings and Appearance': [
        { title: 'Customizing Appearance', content: 'Settings → Appearance: Choose Light/Dark/System theme, colors, fonts, density. Preview before saving.' },
        { title: 'Regional Settings', content: 'Settings → Regional: Set country, timezone, date/time format, week start, number format (Indian/US/UK).' }
    ],
    'Backup and Restore': [
        { title: 'Creating Backups', content: 'Settings → Backup & Restore: Choose Full, Business Records, or Selected databases. Download JSON backup file.' },
        { title: 'Restoring Backups', content: 'Select a backup file, review preview, confirm. A recovery backup is created automatically before restore.' }
    ],
    'Excel Import/Export': [
        { title: 'Bulk Import', content: 'Sales/Purchases → Bulk Import → Export Template. Fill the template (dropdowns, auto-fill formulas), then Import File.' },
        { title: 'Template Features', content: 'Templates have dropdowns for customers/products, VLOOKUP auto-fill, calculated columns. Hidden sheets hold master data.' }
    ],
    'Troubleshooting and Data Recovery': [
        { title: 'Data Not Saving', content: 'Check browser storage quota. Clear old data or increase quota. Check console for errors.' },
        { title: 'Duplicate Invoices', content: 'The system blocks duplicate invoice numbers. Use the Import preview to resolve conflicts before importing.' },
        { title: 'Sync Issues', content: 'This is a local-first app. Data does not sync across devices automatically. Use Backup/Restore to transfer data.' }
    ]
};

window.filterHelpArticles = (query) => {
    const q = query.toLowerCase();
    renderHelpCategories(q);
};

function renderHelpCategories(query = '') {
    const containers = ['help-categories', 'help-categories-standalone'];
    containers.forEach(containerId => {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        let html = '';
        Object.entries(helpArticles).forEach(([category, articles]) => {
            const filtered = articles.filter(a => 
                a.title.toLowerCase().includes(query) || a.content.toLowerCase().includes(query)
            );
            if (filtered.length === 0 && query) return;
            
            html += `<div class="help-category" style="margin-bottom:1.5rem;">`;
            html += `<h3 style="color:var(--primary);margin-bottom:0.5rem;border-bottom:1px solid var(--border);padding-bottom:0.25rem;">${category}</h3>`;
            filtered.forEach(article => {
                html += `<div class="help-article" style="margin-bottom:1rem;padding:1rem;background:var(--surface);border:1px solid var(--border);border-radius:4px;">`;
                html += `<h4 style="margin:0 0 0.5rem;color:var(--text);">${article.title}</h4>`;
                html += `<p style="margin:0;color:var(--text-light);line-height:1.6;">${article.content}</p>`;
                html += `</div>`;
            });
            html += `</div>`;
        });
        if (!html && query) html = '<p class="text-muted" style="text-align:center;padding:2rem;">No articles match your search</p>';
        container.innerHTML = html;
    });
}

// ============================================================
// ENHANCED DASHBOARD - Additional KPIs and Charts
// ============================================================

// Extend updateDashboardStats to include more metrics
const originalUpdateDashboardStats = window.updateDashboardStats || function(){};
window.updateDashboardStats = async function() {
    await originalUpdateDashboardStats.call(this);
    // Additional dashboard enhancements can be added here
};

// ============================================================
// UTILITY HELPERS
// ============================================================

function setValueById(id, value) {
    const el = document.getElementById(id);
    if (el) el.value = value ?? '';
}

function setCheckedById(id, checked) {
    const el = document.getElementById(id);
    if (el) el.checked = checked;
}

function escapeHtml(text) {
    if (text === undefined || text === null) return '';
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}
