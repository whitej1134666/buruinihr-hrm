/* ========== 全局数据存储 ========== */
const HRM = {
    currentUser: null,
    data: {
        // 业务数据全部清空,等你录入
        employees: [],
        candidates: [],
        contracts: [],
        trainings: [],
        reviews: [],
        kpis: [],
        todos: [],
        events: [],

        // 账号系统 - 包含你(管理员)+ 内置一个 admin 超级管理员
        accounts: [
            {
                id: 'admin',
                username: 'admin',
                password: 'admin123',
                name: '系统管理员',
                role: '超级管理员',
                dept: '人事部',
                email: 'admin@buruini.com',
                permissions: ['all'],
                isAdmin: true,
                createdAt: '2026-06-16'
            },
            {
                id: 'U001',
                username: 'wangyj',
                password: 'wangyj123',
                name: '王彦珺',
                role: 'HR主管',
                dept: '人事部',
                email: 'wangyj@buruini.com',
                phone: '138-0000-0001',
                permissions: ['employee', 'recruit', 'contract', 'training', 'review', 'kpi', 'report', 'todo', 'calendar', 'account'],
                isAdmin: false,
                createdAt: '2026-06-16'
            }
        ],
        currentAccountId: null  // 当前登录账号
    }
};

/* ========== 工具函数 ========== */
function $(sel, root = document) { return root.querySelector(sel); }
function $$(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }

function toast(msg, type = 'info') {
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => {
        t.style.opacity = '0';
        t.style.transform = 'translateX(100%)';
        t.style.transition = 'all 0.3s';
        setTimeout(() => t.remove(), 300);
    }, 2200);
}

function openModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.add('active');
}
function closeModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.remove('active');
}

function formatDate(d) {
    if (!d) return '';
    const dt = new Date(d);
    if (isNaN(dt)) return d;
    return `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`;
}

function genId(prefix) {
    return prefix + String(Date.now()).slice(-6);
}

/* ========== 登录 & 账号系统 ========== */
function doLogin(username, password) {
    const accounts = HRM.data.accounts || [];
    const account = accounts.find(a => a.username === username && a.password === password);
    if (!account) {
        return { ok: false, msg: '账号或密码错误' };
    }
    HRM.data.currentAccountId = account.id;
    HRM.currentUser = {
        id: account.id,
        name: account.name,
        role: account.role,
        dept: account.dept,
        isAdmin: account.isAdmin,
        permissions: account.permissions
    };
    sessionStorage.setItem('hrm_current_account_id', account.id);
    saveData();
    return { ok: true, account };
}

function doLogout() {
    HRM.data.currentAccountId = null;
    HRM.currentUser = null;
    sessionStorage.removeItem('hrm_current_account_id');
    sessionStorage.removeItem('hrm_logged_in');
    window.location.href = 'login.html';
}

function getCurrentAccount() {
    const id = HRM.data.currentAccountId;
    if (!id) return null;
    return HRM.data.accounts.find(a => a.id === id);
}

function hasPermission(perm) {
    const u = HRM.currentUser;
    if (!u) return false;
    if (u.isAdmin) return true;
    if (u.permissions && u.permissions.includes('all')) return true;
    return u.permissions && u.permissions.includes(perm);
}

/* ========== 公共布局:侧边栏 + Topbar ========== */
function renderLayout(activeNav, pageTitle, breadcrumb) {
    const u = HRM.currentUser || { name: '未登录', role: '-', dept: '-', isAdmin: false };
    const layout = `
    <aside class="sidebar">
        <div class="sidebar-logo">
            <img src="/logo.png" alt="布瑞尼教育" />
            <div class="name">布瑞尼教育<small>HRM System</small></div>
        </div>
        <nav class="nav-menu">
            <div class="nav-section-title">核心工作台</div>
            <a href="/dashboard.html" class="nav-item ${activeNav==='dashboard'?'active':''}"><span class="nav-icon">📊</span><span>工作台首页</span></a>
            <a href="/todo.html" class="nav-item ${activeNav==='todo'?'active':''}"><span class="nav-icon">✅</span><span>待办事项</span></a>
            <a href="/calendar.html" class="nav-item ${activeNav==='calendar'?'active':''}"><span class="nav-icon">📅</span><span>日历时间表</span></a>

            <div class="nav-section-title">招聘流程</div>
            <a href="/recruit.html" class="nav-item ${activeNav==='recruit'?'active':''}"><span class="nav-icon">🎯</span><span>招聘管理</span></a>

            <div class="nav-section-title">员工管理</div>
            <a href="/employee.html" class="nav-item ${activeNav==='employee'?'active':''}"><span class="nav-icon">👥</span><span>人事档案</span></a>
            <a href="/contract.html" class="nav-item ${activeNav==='contract'?'active':''}"><span class="nav-icon">📝</span><span>劳动合同</span></a>
            <a href="/training.html" class="nav-item ${activeNav==='training'?'active':''}"><span class="nav-icon">📚</span><span>入职培训</span></a>
            <a href="/review.html" class="nav-item ${activeNav==='review'?'active':''}"><span class="nav-icon">🏆</span><span>转正审核</span></a>
            <a href="/kpi.html" class="nav-item ${activeNav==='kpi'?'active':''}"><span class="nav-icon">📈</span><span>绩效考核</span></a>

            <div class="nav-section-title">报表中心</div>
            <a href="/report.html" class="nav-item ${activeNav==='report'?'active':''}"><span class="nav-icon">📑</span><span>HR月报生成</span></a>

            ${u.isAdmin ? `
            <div class="nav-section-title">系统管理</div>
            <a href="/accounts.html" class="nav-item ${activeNav==='accounts'?'active':''}"><span class="nav-icon">🔐</span><span>账号管理</span></a>
            ` : ''}

            <div class="nav-section-title" style="margin-top:30px;"></div>
            <a href="javascript:void(0)" class="nav-item" onclick="doLogout()" style="color:rgba(255,255,255,0.5);"><span class="nav-icon">🚪</span><span>退出登录</span></a>
        </nav>
    </aside>
    <div class="main">
        <header class="topbar">
            <div class="topbar-left">
                <h1>${pageTitle}</h1>
                <div class="breadcrumb">布瑞尼教育 · ${breadcrumb}</div>
            </div>
            <div class="topbar-right">
                <div class="topbar-action" onclick="location.href='/calendar.html'" title="日历">
                    📅
                    <span class="badge">${HRM.data.events.filter(e=>e.date >= formatDate(new Date())).length}</span>
                </div>
                <div class="topbar-action" onclick="location.href='/todo.html'" title="待办">
                    ✅
                    <span class="badge">${HRM.data.todos.filter(t=>!t.completed).length}</span>
                </div>
                <div class="user-info">
                    <div class="avatar">${u.name ? u.name.charAt(0) : '?'}</div>
                    <div>
                        <div class="name">${u.name}</div>
                        <div class="role">${u.role}${u.isAdmin ? ' · 👑' : ''} · ${u.dept}</div>
                    </div>
                </div>
            </div>
        </header>
        <main class="content" id="pageContent"></main>
    </div>
    `;
    document.body.classList.add('app-layout-host');
    document.body.innerHTML = layout;
    document.body.insertAdjacentHTML('beforeend', `
        <div class="modal-mask" id="globalModal" onclick="if(event.target===this)closeModal('globalModal')">
            <div class="modal" id="globalModalInner"></div>
        </div>
    `);
}

function showModal(html, size = '') {
    const inner = $('#globalModalInner');
    inner.className = 'modal' + (size ? ' ' + size : '');
    inner.innerHTML = html;
    openModal('globalModal');
}

/* ========== 数据持久化 ========== */
function saveData() {
    try {
        localStorage.setItem('hrm_data', JSON.stringify(HRM.data));
    } catch(e) {}
}

function loadData() {
    try {
        const stored = localStorage.getItem('hrm_data');
        if (stored) {
            const parsed = JSON.parse(stored);
            HRM.data = { ...HRM.data, ...parsed };
        }
        // 恢复当前登录账号
        const id = sessionStorage.getItem('hrm_current_account_id');
        if (id) {
            const account = HRM.data.accounts.find(a => a.id === id);
            if (account) {
                HRM.data.currentAccountId = account.id;
                HRM.currentUser = {
                    id: account.id,
                    name: account.name,
                    role: account.role,
                    dept: account.dept,
                    isAdmin: account.isAdmin,
                    permissions: account.permissions
                };
            }
        }
    } catch(e) {}
}

// 页面加载时尝试加载本地存储
loadData();