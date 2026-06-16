/* ========== ECharts 图表工具 ========== */
const Charts = {
    /* 默认主题色 */
    palette: ['#1a2b5c', '#d4a857', '#3498db', '#2ecc71', '#f39c12', '#e74c3c', '#9b59b6', '#1abc9c'],

    /* 通用配置 */
    defaultOption: {
        textStyle: { fontFamily: '"PingFang SC", "Microsoft YaHei", sans-serif' },
        color: ['#1a2b5c', '#d4a857', '#3498db', '#2ecc71', '#f39c12', '#e74c3c'],
    },

    init(el, option) {
        const dom = typeof el === 'string' ? document.getElementById(el) : el;
        if (!dom) return null;
        const chart = echarts.init(dom);
        chart.setOption({ ...this.defaultOption, ...option });
        window.addEventListener('resize', () => chart.resize());
        return chart;
    },

    /* 员工部门分布 - 饼图 */
    employeeDeptPie(data) {
        const deptCount = {};
        data.forEach(e => { deptCount[e.dept] = (deptCount[e.dept] || 0) + 1; });
        return {
            tooltip: { trigger: 'item', formatter: '{b}<br/>{c}人 ({d}%)' },
            legend: { bottom: 0, textStyle: { fontSize: 12 } },
            series: [{
                type: 'pie',
                radius: ['45%', '70%'],
                avoidLabelOverlap: true,
                itemStyle: { borderRadius: 6, borderColor: '#fff', borderWidth: 2 },
                label: { show: true, formatter: '{b}\n{c}人', fontSize: 11 },
                data: Object.entries(deptCount).map(([k, v]) => ({ name: k, value: v }))
            }]
        };
    },

    /* 招聘漏斗 - 漏斗图 */
    recruitFunnel(candidates) {
        const stages = ['简历筛选', '一面', '二面', 'offer中', '已入职'];
        const data = stages.map(s => ({ name: s, value: candidates.filter(c => c.stage === s).length }));
        // 补0处理
        stages.forEach(s => { if (!data.find(d => d.name === s)) data.push({ name: s, value: 0 }); });
        return {
            tooltip: { trigger: 'item', formatter: '{b}: {c}人' },
            series: [{
                type: 'funnel',
                left: '10%',
                right: '10%',
                top: 20,
                bottom: 20,
                sort: 'descending',
                gap: 4,
                label: { show: true, position: 'inside', formatter: '{b}\n{c}人', fontSize: 12, color: '#fff', fontWeight: 600 },
                labelLine: { length: 10, lineStyle: { width: 1 } },
                itemStyle: { borderColor: '#fff', borderWidth: 2 },
                data: data
            }]
        };
    },

    /* 月度招聘趋势 - 折线图(根据候选人数据动态生成) */
    monthlyRecruit() {
        // 从全局数据动态统计
        const candidates = (window.HRM && HRM.data && HRM.data.candidates) || [];
        const employees = (window.HRM && HRM.data && HRM.data.employees) || [];

        // 按月分组(近6个月)
        const now = new Date();
        const months = [];
        const monthLabels = [];
        for (let i = 5; i >= 0; i--) {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            months.push(`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`);
            monthLabels.push(`${d.getMonth()+1}月`);
        }

        const resumeCount = months.map(m => candidates.filter(c => c.applyDate && c.applyDate.startsWith(m)).length);
        const interviewCount = months.map(m => candidates.filter(c => c.applyDate && c.applyDate.startsWith(m) && (c.stage === '一面' || c.stage === '二面' || c.stage === 'offer中')).length);
        const hireCount = months.map(m => employees.filter(e => e.hireDate && e.hireDate.startsWith(m)).length);

        // 全 0 时显示空状态
        const isEmpty = resumeCount.every(v => v === 0) && hireCount.every(v => v === 0);

        return {
            tooltip: { trigger: 'axis' },
            legend: { bottom: 0, textStyle: { fontSize: 12 } },
            grid: { left: 30, right: 20, top: 20, bottom: 50 },
            xAxis: {
                type: 'category',
                data: monthLabels,
                axisLine: { lineStyle: { color: '#e2e8f0' } }
            },
            yAxis: { type: 'value', splitLine: { lineStyle: { color: '#f0f0f0' } } },
            series: isEmpty ? [] : [
                {
                    name: '收到简历',
                    type: 'line',
                    smooth: true,
                    symbolSize: 8,
                    data: resumeCount,
                    itemStyle: { color: '#1a2b5c' },
                    areaStyle: { color: 'rgba(26,43,92,0.1)' }
                },
                {
                    name: '面试人数',
                    type: 'line',
                    smooth: true,
                    symbolSize: 8,
                    data: interviewCount,
                    itemStyle: { color: '#d4a857' },
                    areaStyle: { color: 'rgba(212,168,87,0.15)' }
                },
                {
                    name: '入职人数',
                    type: 'line',
                    smooth: true,
                    symbolSize: 8,
                    data: hireCount,
                    itemStyle: { color: '#2ecc71' }
                }
            ]
        };
    },

    /* 部门人数 - 横向柱状图 */
    deptBar(employees) {
        const deptMap = {};
        employees.forEach(e => { deptMap[e.dept] = (deptMap[e.dept] || 0) + 1; });
        const sorted = Object.entries(deptMap).sort((a,b) => a[1]-b[1]);
        return {
            tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
            grid: { left: 100, right: 30, top: 10, bottom: 30 },
            xAxis: { type: 'value', splitLine: { lineStyle: { color: '#f0f0f0' } } },
            yAxis: {
                type: 'category',
                data: sorted.map(s => s[0]),
                axisLine: { show: false },
                axisTick: { show: false }
            },
            series: [{
                type: 'bar',
                data: sorted.map(s => s[1]),
                barWidth: 18,
                itemStyle: {
                    color: { type: 'linear', x: 0, y: 0, x2: 1, y2: 0,
                        colorStops: [{ offset: 0, color: '#1a2b5c' }, { offset: 1, color: '#d4a857' }]
                    },
                    borderRadius: [0, 4, 4, 0]
                },
                label: { show: true, position: 'right', color: '#4a5568' }
            }]
        };
    },

    /* 学历分布 - 玫瑰图 */
    eduPie(employees) {
        const eduCount = {};
        employees.forEach(e => { eduCount[e.education] = (eduCount[e.education] || 0) + 1; });
        return {
            tooltip: { trigger: 'item', formatter: '{b}<br/>{c}人 ({d}%)' },
            legend: { bottom: 0, textStyle: { fontSize: 12 } },
            series: [{
                type: 'pie',
                radius: [20, 70],
                center: ['50%', '45%'],
                roseType: 'area',
                itemStyle: { borderRadius: 4 },
                data: Object.entries(eduCount).map(([k, v]) => ({ name: k, value: v }))
            }]
        };
    },

    /* 绩效排名 - 柱状图 */
    kpiBar(kpis) {
        const sorted = [...kpis].sort((a,b) => b.score - a.score);
        return {
            tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
            grid: { left: 80, right: 30, top: 30, bottom: 30 },
            xAxis: { type: 'value', max: 100, splitLine: { lineStyle: { color: '#f0f0f0' } } },
            yAxis: {
                type: 'category',
                data: sorted.map(k => k.name),
                axisLine: { show: false },
                axisTick: { show: false }
            },
            series: [{
                type: 'bar',
                data: sorted.map(k => ({
                    value: k.score,
                    itemStyle: {
                        color: k.rank === 'A' ? '#2ecc71' : k.rank === 'B' ? '#d4a857' : k.rank === 'C' ? '#f39c12' : '#e74c3c',
                        borderRadius: [0, 4, 4, 0]
                    }
                })),
                barWidth: 18,
                label: { show: true, position: 'right', formatter: '{c}分' }
            }]
        };
    },

    /* 合同状态 - 环形图 */
    contractRing(contracts) {
        const statusCount = {};
        contracts.forEach(c => { statusCount[c.status] = (statusCount[c.status] || 0) + 1; });
        return {
            tooltip: { trigger: 'item', formatter: '{b}<br/>{c}份 ({d}%)' },
            legend: { bottom: 0, textStyle: { fontSize: 12 } },
            series: [{
                type: 'pie',
                radius: ['50%', '75%'],
                avoidLabelOverlap: true,
                itemStyle: { borderRadius: 6, borderColor: '#fff', borderWidth: 2 },
                label: { show: true, formatter: '{b}\n{c}份', fontSize: 11 },
                data: Object.entries(statusCount).map(([k, v]) => ({ name: k, value: v }))
            }]
        };
    },

    /* 月度HR数据汇总 - 综合仪表盘 */
    dashboardSummary(stats) {
        return {
            tooltip: { trigger: 'item', formatter: '{b}: {c}' },
            series: [{
                type: 'pie',
                radius: ['60%', '85%'],
                startAngle: 180,
                endAngle: 360,
                center: ['50%', '70%'],
                avoidLabelOverlap: true,
                label: {
                    show: true,
                    position: 'outside',
                    formatter: '{b}\n{c}'
                },
                data: stats.map(s => ({ name: s.name, value: s.value }))
            }]
        };
    }
};