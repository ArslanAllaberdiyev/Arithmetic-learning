const translations = {
    en: { title: "ARITHMETIC ENGINE", subtitle: "LOGIC AND SPEED TRAINER", initialize: "INITIALIZE", execute: "EXECUTE", digits: "DIGITS", interval: "INTERVAL", quantity: "QUANTITY", system_status: "[ SYSTEM STATUS ]", high_score: "High Score", accuracy: "Accuracy", streak: "Daily Streak", input_res: "INPUT RESULT:", verify: "VERIFY", reboot: "REBOOT SYSTEM", test_complete: "TEST COMPLETE", placeholder: "ENTER A NUMBER!", success: "SUCCESS", error: "ERROR" },
    zh: { title: "心算引擎", subtitle: "逻辑与速度训练", initialize: "初始化", execute: "开始执行", digits: "位数", interval: "间隔", quantity: "数量", system_status: "[ 系统状态 ]", high_score: "最高分", accuracy: "准确率", streak: "连续天数", input_res: "输入结果:", verify: "验证答案", reboot: "重启系统", test_complete: "测试完成", placeholder: "请输入数字!", success: "成功", error: "错误" }
};

const RANKS = [
    { name: "NOVICE", minXp: 0, color: "#00f2fe" },
    { name: "APPRENTICE", minXp: 2500, color: "#38bdf8" },
    { name: "ELITE", minXp: 10000, color: "#22c55e" },
    { name: "MASTER", minXp: 25000, color: "#a855f7" },
    { name: "GRANDMASTER", minXp: 50000, color: "#ff0055" }
];

let currentLang = 'en';
const beepSound = new Audio('beep.mp3');

function setLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active-lang'));
    document.getElementById(`btn-${lang}`).classList.add('active-lang');
    document.querySelectorAll('[data-i18n]').forEach(el => { el.innerText = translations[lang][el.getAttribute('data-i18n')]; });
    localStorage.setItem('preferredLang', lang);
}

function renderXpAndRank() {
    const xp = parseInt(localStorage.getItem('userXp')) || 0;
    let currentRank = RANKS[0], nextRank = RANKS[1];
    for (let i = RANKS.length - 1; i >= 0; i--) { 
        if (xp >= RANKS[i].minXp) { 
            currentRank = RANKS[i]; 
            nextRank = RANKS[i+1] || { name: "MAX", minXp: xp }; 
            break; 
        } 
    }
    const rD = document.getElementById('rankDisplay'); 
    rD.innerText = currentRank.name; 
    rD.style.color = currentRank.color; 
    rD.style.borderColor = currentRank.color;
    document.getElementById('currentXpDisplay').innerText = xp; 
    document.getElementById('nextRankXp').innerText = nextRank.minXp;
    let prog = ((xp - currentRank.minXp) / (nextRank.minXp - currentRank.minXp)) * 100;
    document.getElementById('xpBarInner').style.width = (nextRank.name === "MAX" ? 100 : prog) + "%";
}

function updateStats(isCorrect) {
    let total = (parseInt(localStorage.getItem('totalAttempts')) || 0) + 1;
    let correct = (parseInt(localStorage.getItem('correctAttempts')) || 0) + (isCorrect ? 1 : 0);
    localStorage.setItem('totalAttempts', total);
    localStorage.setItem('correctAttempts', correct);
    
    if (isCorrect) {
        let xp = parseInt(localStorage.getItem('userXp')) || 0;
        const d = parseInt(document.querySelector('.userBelgi').value) || 1;
        const i = parseFloat(document.querySelector('.userWagty').value) || 1;
        const q = parseInt(document.querySelector('.userMukdary').value) || 10;
        xp += Math.round((d * q * 10) / i); 
        localStorage.setItem('userXp', xp);
        renderXpAndRank();
    }

    document.getElementById('accuracyDisplay').innerText = Math.round((correct / total) * 100);
    const today = new Date().toDateString();
    const lastDate = localStorage.getItem('lastPlayedDate');
    let streak = parseInt(localStorage.getItem('dailyStreak')) || 0;
    if (lastDate !== today) {
        const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
        streak = (lastDate === yesterday.toDateString()) ? streak + 1 : 1;
        localStorage.setItem('dailyStreak', streak);
        localStorage.setItem('lastPlayedDate', today);
    }
    document.getElementById('streakDisplay').innerText = streak;
}

window.onload = () => {
    document.getElementById('highScoreDisplay').innerText = localStorage.getItem('arithmeticHighScore') || 0;
    let total = parseInt(localStorage.getItem('totalAttempts')) || 0;
    let correct = parseInt(localStorage.getItem('correctAttempts')) || 0;
    document.getElementById('accuracyDisplay').innerText = total > 0 ? Math.round((correct / total) * 100) : 0;
    document.getElementById('streakDisplay').innerText = localStorage.getItem('dailyStreak') || 0;
    renderXpAndRank();
    setLanguage(localStorage.getItem('preferredLang') || 'en');
};

document.getElementById('sidebarToggle').onclick = (e) => { e.stopPropagation(); document.getElementById('sidebar').classList.toggle('active'); };
document.addEventListener('click', (e) => { if (!document.getElementById('sidebar').contains(e.target) && !document.getElementById('sidebarToggle').contains(e.target)) document.getElementById('sidebar').classList.remove('active'); });

document.querySelector('.girish_menu .next_btn').onclick = () => { document.querySelector('.girish_menu').classList.remove('activeGirish'); document.querySelector('.duzetme').classList.add('activeDuzetme'); };

document.querySelector('.start-btn').onclick = () => {
    let dogry_jogap = 0, nacenji_sorag = 0;
    const belgi = parseInt(document.querySelector('.userBelgi').value) || 1, wagty = parseFloat(document.querySelector('.userWagty').value) || 1, mukdary = parseInt(document.querySelector('.userMukdary').value) || 10;
    document.querySelector('.duzetme').classList.remove('activeDuzetme');
    const oyun_menu = document.querySelector('.oyun');
    oyun_menu.classList.add('activeOyun');
    oyun_menu.innerHTML = `<div class="progress-container"><div class="progress-bar" id="pBar"></div></div><div class="oyun_san"></div>`;
    const min = Math.pow(10, belgi - 1), max = Math.pow(10, belgi) - 1;
    let gameInterval = setInterval(() => {
        if (nacenji_sorag < mukdary) {
            nacenji_sorag++; let num = Math.floor(Math.random() * (max - min + 1)) + min; dogry_jogap += num;
            document.querySelector('.oyun_san').innerHTML = `<span>${num}</span>`;
            const pBar = document.getElementById('pBar'); pBar.style.transition = 'none'; pBar.style.width = '100%';
            setTimeout(() => { pBar.style.transition = `width ${wagty}s linear`; pBar.style.width = '0%'; }, 50);
            beepSound.currentTime = 0; beepSound.play().catch(()=>{}); 
        } else { clearInterval(gameInterval); oyun_menu.classList.remove('activeOyun'); document.querySelector('.netije_box').classList.add('activeNetije'); window.currentAnswer = dogry_jogap; }
    }, 1000 * wagty);
};

document.querySelector('.btnAct').onclick = () => {
    const inputField = document.querySelector('.netije_input');
    if (!inputField.value.trim()) { inputField.classList.add('shake'); setTimeout(() => inputField.classList.remove('shake'), 400); return; }
    const isCorrect = parseInt(inputField.value) === window.currentAnswer;
    updateStats(isCorrect);
    const feedback = document.querySelector('.dogry_netije'); feedback.classList.add('activeNetije');
    feedback.innerHTML = `<span style="color:${isCorrect ? '#00FF1E' : '#ff3e3e'}">${isCorrect ? translations[currentLang].success : translations[currentLang].error}: ${window.currentAnswer}</span>`;
    if (isCorrect && window.currentAnswer > (parseInt(localStorage.getItem('arithmeticHighScore')) || 0)) { localStorage.setItem('arithmeticHighScore', window.currentAnswer); document.getElementById('highScoreDisplay').innerText = window.currentAnswer; }
    document.querySelector('.btnAct').style.display = 'none'; document.querySelector('.reset').style.display = 'block';
};
function resetGame() { window.location.reload(); }
