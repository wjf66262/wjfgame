// 20道关于王佳凡优点的题目，前5题按要求设置，后续延续优点提问，仅肯定选项为正确答案
const questions = [
    {
        title: "王佳凡美不美？",
        options: ["不美", "一般般", "美极了", "不知道"],
        answer: 2
    },
    {
        title: "王佳凡善良吗？",
        options: ["不善良", "没感觉", "非常善良", "不好说"],
        answer: 2
    },
    {
        title: "王佳凡可爱吗？",
        options: ["不可爱", "还行吧", "超可爱的", "不清楚"],
        answer: 2
    },
    {
        title: "王佳凡大方吗？",
        options: ["很小气", "比较抠", "特别大方", "不了解"],
        answer: 2
    },
    {
        title: "王佳凡动人吗？",
        options: ["不动人", "很普通", "特别动人", "没印象"],
        answer: 2
    },
    {
        title: "王佳凡乐观吗？",
        options: ["很悲观", "一般化", "超乐观的", "不清楚"],
        answer: 2
    },
    {
        title: "王佳凡真诚吗？",
        options: ["不真诚", "还行吧", "非常真诚", "不好说"],
        answer: 2
    },
    {
        title: "王佳凡温柔吗？",
        options: ["很暴躁", "没感觉", "特别温柔", "不了解"],
        answer: 2
    },
    {
        title: "王佳凡勤奋吗？",
        options: ["很懒惰", "一般般", "超级勤奋", "不清楚"],
        answer: 2
    },
    {
        title: "王佳凡有趣吗？",
        options: ["很无聊", "还行吧", "超有趣的", "不好说"],
        answer: 2
    },
    {
        title: "王佳凡细心吗？",
        options: ["很粗心", "没感觉", "特别细心", "不了解"],
        answer: 2
    },
    {
        title: "王佳凡勇敢吗？",
        options: ["很胆小", "一般化", "非常勇敢", "不清楚"],
        answer: 2
    },
    {
        title: "王佳凡爱笑吗？",
        options: ["不爱笑", "偶尔笑", "超爱笑的", "不好说"],
        answer: 2
    },
    {
        title: "王佳凡体贴吗？",
        options: ["很冷漠", "还行吧", "特别体贴", "不了解"],
        answer: 2
    },
    {
        title: "王佳凡聪明吗？",
        options: ["不聪明", "一般般", "超级聪明", "不清楚"],
        answer: 2
    },
    {
        title: "王佳凡有耐心吗？",
        options: ["没耐心", "一般化", "很有耐心", "不好说"],
        answer: 2
    },
    {
        title: "王佳凡有活力吗？",
        options: ["没活力", "还行吧", "活力满满", "不了解"],
        answer: 2
    },
    {
        title: "王佳凡讲义气吗？",
        options: ["不讲义气", "一般般", "特别讲义气", "不清楚"],
        answer: 2
    },
    {
        title: "王佳凡懂礼貌吗？",
        options: ["没礼貌", "还行吧", "很懂礼貌", "不好说"],
        answer: 2
    },
    {
        title: "王佳凡招人喜欢吗？",
        options: ["不招人喜欢", "一般般", "超招人喜欢", "不清楚"],
        answer: 2
    }
];

// DOM元素获取
const currentQuestionSpan = document.getElementById('current-question');
const progressFill = document.getElementById('progress-fill');
const questionTitle = document.getElementById('question-title');
const optionsContainer = document.getElementById('options-container');
const feedback = document.getElementById('feedback');
const nextBtn = document.getElementById('next-btn');
const resultModal = document.getElementById('result-modal');
const finalScoreSpan = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');

// 游戏状态
let currentQuestionIndex = 0;
let score = 0;
let canSelect = true;

// 初始化题目
function loadQuestion() {
    const currentQ = questions[currentQuestionIndex];
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    // 更新进度条
    const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressFill.style.width = `${progressPercent}%`;

    // 渲染题目和选项
    questionTitle.textContent = currentQ.title;
    optionsContainer.innerHTML = '';
    currentQ.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.dataset.index = index;
        btn.addEventListener('click', () => selectOption(btn, index));
        optionsContainer.appendChild(btn);
    });

    feedback.textContent = '';
    nextBtn.style.display = 'none';
    canSelect = true;
}

// 选择选项逻辑 - 只有选肯定答案才算对
function selectOption(btn, selectedIndex) {
    if (!canSelect) return;
    canSelect = false;
    const currentQ = questions[currentQuestionIndex];
    const isCorrect = selectedIndex === currentQ.answer;

    // 标记所有选项的对错
    const allOptions = document.querySelectorAll('.option-btn');
    allOptions.forEach((optionBtn, index) => {
        if (index === currentQ.answer) {
            optionBtn.classList.add('correct');
        } else if (index === selectedIndex) {
            optionBtn.classList.add('wrong');
        }
    });

    // 显示反馈
    if (isCorrect) {
        score += 5; // 每题5分，满分100
        feedback.textContent = '回答正确！这就是王佳凡的优点~';
        feedback.className = 'feedback correct';
    } else {
        feedback.textContent = `回答错误！正确答案是：${currentQ.options[currentQ.answer]}`;
        feedback.className = 'feedback wrong';
    }

    // 显示下一题按钮
    nextBtn.style.display = 'block';
}

// 下一题/通关逻辑
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        // 全部通关
        finalScoreSpan.textContent = score;
        resultModal.classList.add('active');
    }
}

// 重新开始游戏
function restartGame() {
    currentQuestionIndex = 0;
    score = 0;
    resultModal.classList.remove('active');
    loadQuestion();
}

// 事件绑定
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartGame);

// 页面加载初始化第一题
window.addEventListener('load', loadQuestion);