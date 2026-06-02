import { AIPlan } from '../types';

/**
 * AI 任务规划器 - 模拟 AI 分析并规划任务时间
 * 根据任务内容智能分配到上午/中午/下午/晚上
 */
export function planTasksWithAI(rawTasks: string): AIPlan {
  const tasks = rawTasks
    .split(/[\n,，;；]/)
    .map(t => t.trim())
    .filter(t => t.length > 0);

  const plan: AIPlan = {
    morning: [],
    noon: [],
    afternoon: [],
    evening: [],
  };

  // 关键词匹配规则
  const morningKeywords = ['学习', '读书', '阅读', '背单词', '晨练', '跑步', '运动', '健身', '早', '晨读', '复习', '预习', '上课', '工作', '会议', '报告', '代码', '编程', '开发'];
  const noonKeywords = ['午餐', '吃饭', '午休', '午睡', '休息', '散步', '放松', '冥想'];
  const afternoonKeywords = ['工作', '项目', '会议', '讨论', '代码', '编程', '开发', '设计', '写作', '论文', '实验', '练习', '做题', '刷题', '下午', '调研', '分析'];
  const eveningKeywords = ['晚餐', '吃饭', '娱乐', '游戏', '电影', '追剧', '阅读', '学习', '夜跑', '散步', '总结', '复盘', '计划', '休闲', '放松', '社交', '聊天', '晚上'];

  tasks.forEach(task => {
    const lowerTask = task.toLowerCase();
    let scores = { morning: 0, noon: 0, afternoon: 0, evening: 0 };

    morningKeywords.forEach(kw => { if (lowerTask.includes(kw)) scores.morning += 2; });
    noonKeywords.forEach(kw => { if (lowerTask.includes(kw)) scores.noon += 2; });
    afternoonKeywords.forEach(kw => { if (lowerTask.includes(kw)) scores.afternoon += 2; });
    eveningKeywords.forEach(kw => { if (lowerTask.includes(kw)) scores.evening += 2; });

    // 根据任务长度和复杂度微调
    if (task.length > 10) scores.afternoon += 1;

    // 选择最高分的时间段
    const maxScore = Math.max(scores.morning, scores.noon, scores.afternoon, scores.evening);

    if (maxScore === 0) {
      // 没有匹配到关键词，根据任务顺序分配
      const total = plan.morning.length + plan.noon.length + plan.afternoon.length + plan.evening.length;
      const periods: (keyof AIPlan)[] = ['morning', 'noon', 'afternoon', 'evening'];
      plan[periods[total % 4]].push(task);
    } else {
      if (scores.morning === maxScore) plan.morning.push(task);
      else if (scores.noon === maxScore) plan.noon.push(task);
      else if (scores.afternoon === maxScore) plan.afternoon.push(task);
      else plan.evening.push(task);
    }
  });

  return plan;
}

/**
 * 智能总结任务名称
 */
export function summarizeTask(taskName: string): string {
  // 去除多余空格和标点
  let summary = taskName.trim();

  // 如果太长，提取关键词
  if (summary.length > 8) {
    // 尝试提取核心动作 + 对象
    const patterns = [
      /([学习|读|看|写|做|练|跑|吃|开|编|审|查|听|说|想|整理|总结|复习|预习|开发|设计|测试|部署|会议|讨论|分析|研究|实验|练习|刷]+)(.+)/,
    ];

    for (const pattern of patterns) {
      const match = summary.match(pattern);
      if (match) {
        const action = match[1];
        const target = match[2].trim();
        if (target.length > 0) {
          // 取目标的前几个字
          const shortTarget = target.length > 4 ? target.slice(0, 4) + '...' : target;
          summary = action + shortTarget;
          break;
        }
      }
    }

    // 如果还是太长，直接截断
    if (summary.length > 10) {
      summary = summary.slice(0, 8) + '...';
    }
  }

  return summary;
}

/**
 * 生成任务颜色 - 使用罗小黑配色
 */
export function getTaskColor(index: number): string {
  const colors = [
    '#93cac1', // 青绿色
    '#8dbb7b', // 草绿色
    '#c9b24c', // 金黄色
    '#c48f75', // 浅驼色
    '#879fb6', // 灰蓝色
    '#4aab8a', // 青翠绿
    '#9ec741', // 嫩绿色
    '#dbb890', // 麦秆黄
    '#c3a1b0', // 藕荷色
    '#ba5363', // 玫红色
  ];
  return colors[index % colors.length];
}
