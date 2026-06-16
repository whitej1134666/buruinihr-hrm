/* ========== 全局数据存储 ========== */
const HRM = {
    currentUser: null,
    data: {
        employees: [
            { id: 'E001', name: '张明远', gender: '男', age: 28, dept: '留学规划部', position: '资深留学顾问', phone: '138-0000-1001', email: 'zhangmy@buruini.com', hireDate: '2023-03-15', status: '在职', type: '正式', education: '硕士', school: '英国伦敦大学学院' },
            { id: 'E002', name: '李欣怡', gender: '女', age: 26, dept: '留学规划部', position: '留学顾问', phone: '138-0000-1002', email: 'lixy@buruini.com', hireDate: '2024-01-10', status: '在职', type: '正式', education: '本科', school: '美国南加州大学' },
            { id: 'E003', name: '王浩然', gender: '男', age: 30, dept: '文案部', position: '文书主管', phone: '138-0000-1003', email: 'wanghr@buruini.com', hireDate: '2022-09-01', status: '在职', type: '正式', education: '硕士', school: '澳大利亚悉尼大学' },
            { id: 'E004', name: '陈思雨', gender: '女', age: 24, dept: '留学规划部', position: '助理顾问', phone: '138-0000-1004', email: 'chensy@buruini.com', hireDate: '2025-04-20', status: '试用期', type: '试用', education: '本科', school: '加拿大多伦多大学' },
            { id: 'E005', name: '刘子涵', gender: '男', age: 27, dept: '市场部', position: '市场专员', phone: '138-0000-1005', email: 'liuzh@buruini.com', hireDate: '2024-06-15', status: '在职', type: '正式', education: '本科', school: '英国曼彻斯特大学' },
            { id: 'E006', name: '赵雪婷', gender: '女', age: 29, dept: '文案部', position: '高级文书', phone: '138-0000-1006', email: 'zhaox@buruini.com', hireDate: '2023-08-10', status: '在职', type: '正式', education: '硕士', school: '美国哥伦比亚大学' },
            { id: 'E007', name: '孙博文', gender: '男', age: 25, dept: '留学规划部', position: '留学顾问', phone: '138-0000-1007', email: 'sunbw@buruini.com', hireDate: '2025-02-18', status: '试用期', type: '试用', education: '本科', school: '英国爱丁堡大学' },
            { id: 'E008', name: '周雅文', gender: '女', age: 32, dept: '人事部', position: 'HR经理', phone: '138-0000-1008', email: 'zhouyw@buruini.com', hireDate: '2021-11-05', status: '在职', type: '正式', education: '硕士', school: '香港中文大学' },
        ],
        candidates: [
            { id: 'C001', name: '吴俊熙', gender: '男', position: '留学顾问', phone: '139-1111-2001', email: 'wujx@163.com', source: '智联招聘', applyDate: '2026-06-10', stage: '一面', education: '硕士', school: '英国华威大学', experience: '3年留学行业经验' },
            { id: 'C002', name: '林梦琪', gender: '女', position: '文书顾问', phone: '139-1111-2002', email: 'linmq@qq.com', source: 'BOSS直聘', applyDate: '2026-06-12', stage: '简历筛选', education: '硕士', school: '美国波士顿大学', experience: '2年文案经验' },
            { id: 'C003', name: '徐子轩', gender: '男', position: '市场专员', phone: '139-1111-2003', email: 'xuzx@gmail.com', source: '官网投递', applyDate: '2026-06-14', stage: '二面', education: '本科', school: '澳大利亚墨尔本大学', experience: '1年市场经验' },
            { id: 'C004', name: '黄诗涵', gender: '女', position: '留学顾问', phone: '139-1111-2004', email: 'huangsh@126.com', source: '内部推荐', applyDate: '2026-06-08', stage: 'offer中', education: '本科', school: '英国伦敦国王学院', experience: '2年留学顾问' },
            { id: 'C005', name: '何梓豪', gender: '男', position: '前台行政', phone: '139-1111-2005', email: 'hezh@163.com', source: '智联招聘', applyDate: '2026-06-15', stage: '简历筛选', education: '本科', school: '国内一本', experience: '应届生' },
            { id: 'C006', name: '邓雨欣', gender: '女', position: '高级文书', phone: '139-1111-2006', email: 'dengyx@qq.com', source: '猎聘', applyDate: '2026-06-13', stage: '一面', education: '硕士', school: '美国约翰霍普金斯', experience: '4年文书经验' },
            { id: 'C007', name: '罗俊杰', gender: '男', position: '留学顾问', phone: '139-1111-2007', email: 'luobj@126.com', source: 'BOSS直聘', applyDate: '2026-06-11', stage: '简历筛选', education: '本科', school: '英国布里斯托大学', experience: '1年留学顾问' },
        ],
        contracts: [
            { id: 'CT001', name: '张明远', type: '正式劳动合同', startDate: '2023-03-15', endDate: '2026-03-14', duration: '3年', salary: 18000, status: '生效中', signDate: '2023-03-10' },
            { id: 'CT002', name: '李欣怡', type: '正式劳动合同', startDate: '2024-01-10', endDate: '2027-01-09', duration: '3年', salary: 15000, status: '生效中', signDate: '2024-01-08' },
            { id: 'CT003', name: '陈思雨', type: '试用期合同', startDate: '2025-04-20', endDate: '2025-10-19', duration: '6个月', salary: 10000, status: '生效中', signDate: '2025-04-15' },
            { id: 'CT004', name: '黄诗涵', type: '正式劳动合同', startDate: '2026-07-01', endDate: '2029-06-30', duration: '3年', salary: 16000, status: '待签署', signDate: '' },
        ],
        trainings: [
            { id: 'T001', name: '陈思雨', title: '新员工入职培训', date: '2025-04-22', duration: '1天', content: '公司文化、规章制度、业务介绍', status: '已完成', score: 92 },
            { id: 'T002', name: '孙博文', title: '新员工入职培训', date: '2025-02-20', duration: '1天', content: '公司文化、规章制度、业务介绍', status: '已完成', score: 88 },
            { id: 'T003', name: '陈思雨', title: '留学业务专业培训', date: '2025-05-15', duration: '3天', content: '英美澳加申请流程、专业匹配', status: '已完成', score: 90 },
            { id: 'T004', name: '孙博文', title: '客户沟通技巧培训', date: '2025-03-10', duration: '2天', content: '咨询技巧、异议处理', status: '已完成', score: 85 },
            { id: 'T005', name: '陈思雨', title: '试用期中期培训', date: '2025-07-20', duration: '1天', content: '业务回顾、问题解答', status: '待安排', score: null },
        ],
        reviews: [
            { id: 'R001', name: '陈思雨', dept: '留学规划部', position: '助理顾问', probationStart: '2025-04-20', probationEnd: '2025-10-19', reviewDate: '2025-10-15', status: '待审核', workScore: null, attitudeScore: null, abilityScore: null, result: '', comment: '' },
            { id: 'R002', name: '孙博文', dept: '留学规划部', position: '留学顾问', probationStart: '2025-02-18', probationEnd: '2025-08-17', reviewDate: '2025-08-13', status: '已通过', workScore: 88, attitudeScore: 90, abilityScore: 85, result: '提前转正', comment: '工作积极,客户满意度高' },
        ],
        kpis: [
            { id: 'K001', name: '张明远', dept: '留学规划部', period: '2026年Q1', target: 30, actual: 34, achievement: 113, score: 92, rank: 'A' },
            { id: 'K002', name: '李欣怡', dept: '留学规划部', period: '2026年Q1', target: 25, actual: 22, achievement: 88, score: 78, rank: 'B' },
            { id: 'K003', name: '王浩然', dept: '文案部', period: '2026年Q1', target: 50, actual: 48, achievement: 96, score: 85, rank: 'B' },
            { id: 'K004', name: '赵雪婷', dept: '文案部', period: '2026年Q1', target: 45, actual: 52, achievement: 116, score: 95, rank: 'A' },
            { id: 'K005', name: '刘子涵', dept: '市场部', period: '2026年Q1', target: 20, actual: 17, achievement: 85, score: 75, rank: 'C' },
            { id: 'K006', name: '张明远', dept: '留学规划部', period: '2026年Q2', target: 30, actual: 18, achievement: 60, score: 70, rank: 'C' },
        ],
        todos: [
            { id: 'TD001', title: '吴俊熙 一面面试', due: '2026-06-17 14:00', priority: 'high', category: '面试', completed: false },
            { id: 'TD002', title: '邓雨欣 一面面试', due: '2026-06-17 16:30', priority: 'high', category: '面试', completed: false },
            { id: 'TD003', title: '准备黄诗涵劳动合同', due: '2026-06-18 12:00', priority: 'high', category: '合同', completed: false },
            { id: 'TD004', title: '陈思雨试用期中期培训', due: '2026-06-20 09:00', priority: 'mid', category: '培训', completed: false },
            { id: 'TD005', title: '孙博文转正材料准备', due: '2026-06-22 18:00', priority: 'mid', category: '转正', completed: false },
            { id: 'TD006', title: 'Q2绩效考核评分汇总', due: '2026-06-25 18:00', priority: 'mid', category: '考核', completed: false },
            { id: 'TD007', title: '徐子轩二面反馈', due: '2026-06-17 17:00', priority: 'low', category: '面试', completed: false },
            { id: 'TD008', title: '更新员工档案信息', due: '2026-06-30 17:00', priority: 'low', category: '档案', completed: false },
        ],
        events: [
            { id: 'EV001', date: '2026-06-17', time: '14:00-15:00', title: '吴俊熙 一面面试', type: 'interview', related: 'C001' },
            { id: 'EV002', date: '2026-06-17', time: '16:30-17:30', title: '邓雨欣 一面面试', type: 'interview', related: 'C006' },
            { id: 'EV003', date: '2026-06-18', time: '10:00-11:00', title: '黄诗涵 Offer沟通', type: 'interview', related: 'C004' },
            { id: 'EV004', date: '2026-06-18', time: '14:00-15:00', title: '黄诗涵 二面面试', type: 'interview', related: 'C004' },
            { id: 'EV005', date: '2026-06-18', time: '16:00-17:00', title: '黄诗涵 合同签署', type: 'contract', related: 'C004' },
            { id: 'EV006', date: '2026-06-20', time: '09:00-17:00', title: '陈思雨 试用期中期培训', type: 'training', related: 'E004' },
            { id: 'EV007', date: '2026-06-22', time: '14:00-16:00', title: '孙博文 转正评审会', type: 'review', related: 'E007' },
            { id: 'EV008', date: '2026-06-25', time: '10:00-11:00', title: 'Q2绩效评审会议', type: 'review', related: '' },
            { id: 'EV009', date: '2026-06-30', time: '15:00-16:00', title: '6月HR月报提交', type: 'review', related: '' },
        ]
    }
};

/* 登录用户初始化 */
const DEFAULT_USER = { name: '周雅文', role: 'HR经理', dept: '人事部' };
HRM.currentUser = DEFAULT_USER;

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

/* ========== 公共布局:侧边栏 + Topbar ========== */
function renderLayout(activeNav, pageTitle, breadcrumb) {
    const layout = `
    <aside class="sidebar">
        <div class="sidebar-logo">
            <img src="/logo.png" alt="布瑞尼教育" />
            <div class="name">布瑞尼教育<small>HRM System</small></div>
        </div>
        <nav class="nav-menu">
            <div class="nav-section-title">核心工作台</div>
            <a href="dashboard.html" class="nav-item ${activeNav==='dashboard'?'active':''}"><span class="nav-icon">📊</span><span>工作台首页</span></a>
            <a href="todo.html" class="nav-item ${activeNav==='todo'?'active':''}"><span class="nav-icon">✅</span><span>待办事项</span></a>
            <a href="calendar.html" class="nav-icon" style="display:none"></a>
            <a href="calendar.html" class="nav-item ${activeNav==='calendar'?'active':''}"><span class="nav-icon">📅</span><span>日历时间表</span></a>

            <div class="nav-section-title">招聘流程</div>
            <a href="recruit.html" class="nav-item ${activeNav==='recruit'?'active':''}"><span class="nav-icon">🎯</span><span>招聘管理</span></a>

            <div class="nav-section-title">员工管理</div>
            <a href="employee.html" class="nav-item ${activeNav==='employee'?'active':''}"><span class="nav-icon">👥</span><span>人事档案</span></a>
            <a href="contract.html" class="nav-item ${activeNav==='contract'?'active':''}"><span class="nav-icon">📝</span><span>劳动合同</span></a>
            <a href="training.html" class="nav-item ${activeNav==='training'?'active':''}"><span class="nav-icon">📚</span><span>入职培训</span></a>
            <a href="review.html" class="nav-item ${activeNav==='review'?'active':''}"><span class="nav-icon">🏆</span><span>转正审核</span></a>
            <a href="kpi.html" class="nav-item ${activeNav==='kpi'?'active':''}"><span class="nav-icon">📈</span><span>绩效考核</span></a>

            <div class="nav-section-title">报表中心</div>
            <a href="report.html" class="nav-item ${activeNav==='report'?'active':''}"><span class="nav-icon">📑</span><span>HR月报生成</span></a>
        </nav>
    </aside>
    <div class="main">
        <header class="topbar">
            <div class="topbar-left">
                <h1>${pageTitle}</h1>
                <div class="breadcrumb">布瑞尼教育 · ${breadcrumb}</div>
            </div>
            <div class="topbar-right">
                <div class="topbar-action" onclick="location.href='calendar.html'" title="日历">
                    📅
                    <span class="badge">${HRM.data.events.filter(e=>e.date >= formatDate(new Date())).length}</span>
                </div>
                <div class="topbar-action" onclick="location.href='todo.html'" title="待办">
                    ✅
                    <span class="badge">${HRM.data.todos.filter(t=>!t.completed).length}</span>
                </div>
                <div class="user-info">
                    <div class="avatar">${HRM.currentUser.name.charAt(0)}</div>
                    <div>
                        <div class="name">${HRM.currentUser.name}</div>
                        <div class="role">${HRM.currentUser.role} · ${HRM.currentUser.dept}</div>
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

/* 数据保存到 localStorage */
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
            // 合并,保留新字段
            HRM.data = { ...HRM.data, ...parsed };
        }
    } catch(e) {}
}

// 页面加载时尝试加载本地存储
loadData();