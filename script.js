let girish_menu = document.querySelector('.girish_menu');
let duzetme_menu = document.querySelector('.duzetme');
let oyun_menu = document.querySelector('.oyun');
let netije_box = document.querySelector('.netije_box');
let start_btn = duzetme_menu.querySelector('.next_btn');
let next_btn = girish_menu.querySelector('.next_btn');
let body = document.body;
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebar = document.getElementById('sidebar');

let timeCount;
let dogry_jogap = 0;
let nacenji_sorag = 0;

const beepSound = new Audio('beep.mp3');

next_btn.onclick = () => {
    girish_menu.classList.add('activeGirish');
    duzetme_menu.classList.add('activeDuzetme');
};

start_btn.onclick = () => {
    dogry_jogap = 0;
    nacenji_sorag = 0;

    let user_belgi = duzetme_menu.querySelector('.userBelgi').value;
    let user_wagty = duzetme_menu.querySelector('.userWagty').value;
    let user_mukdary = duzetme_menu.querySelector('.userMukdary').value;

    duzetme_menu.classList.remove('activeDuzetme');
    oyun_menu.classList.add('activeOyun');

    sidebar.classList.remove('active');
    sidebarToggle.classList.remove('active');
    sidebarToggle.style.display = 'none';

    myTime(user_belgi, user_wagty, user_mukdary);
};

function myTime(user_belgi, user_wagty, user_mukdary) {
    if (timeCount) {
        clearInterval(timeCount);
    }

    timeCount = setInterval(() => {
        if (nacenji_sorag < user_mukdary) {
            nacenji_sorag++;
            let gorkeziji_san;
            gorkeziji_san = Math.random();
            gorkeziji_san = gorkeziji_san * 9 + 1;
            gorkeziji_san = gorkeziji_san * 10 ** (user_belgi - 1);
            gorkeziji_san = Math.floor(gorkeziji_san);

            dogry_jogap += gorkeziji_san;

            let oyun_san = oyun_menu.querySelector('.oyun_san');
            let b = '<span>' + gorkeziji_san + '</span>';
            oyun_san.innerHTML = b;

            beepSound.play();
            beepSound.currentTime = 0;

        } else {
            clearInterval(timeCount);
            oyun_menu.classList.remove('activeOyun');
            netije_box.classList.add('activeNetije');
            sidebarToggle.style.display = 'flex';
            netije_box.querySelector('.netije_input').value = '';
            netije_box.querySelector('.dogry_netije').classList.remove('activeNetije');
            netije_box.querySelector('.btnAct').classList.remove('actt');
            body.classList.remove('flash-green', 'flash-red', 'flash-gray');
            document.querySelector('.reset').classList.remove('act');
        }
    }, 1000 * user_wagty);
}

let netije_btn = netije_box.querySelector('.netije_barla button');

netije_btn.onclick = () => {
    const netije_input_element = netije_box.querySelector('.netije_input');
    const user_netije = netije_input_element.value;

    let c = netije_box.querySelector('.dogry_netije');
    c.classList.add('activeNetije');

    body.classList.remove('flash-green', 'flash-red', 'flash-gray');

    if (user_netije.trim() === '') {
        let d = '<span>Jogap giriziň!</span>';
        c.innerHTML = d;
        c.style.color = '#000';
        c.style.fontSize = '24px';
        c.style.marginTop = '-10px'
        body.classList.add('flash-gray');
        document.querySelector('.reset').classList.remove('act');
    } else if (parseInt(user_netije) === dogry_jogap) {
        let d = '<span>Dogry bildiňiz! Jogap: ' + dogry_jogap + '</span>';
        c.innerHTML = d;
        c.style.color = '#00FF1E';
        c.style.fontSize = '30px';
        c.style.marginTop = '50px';
        netije_btn.classList.add('actt');
        body.classList.add('flash-green');

        const reset_button = document.querySelector('.reset');
        reset_button.classList.add('act');
    } else {
        let d = '<span>Ýalňyş. Dogry jogap: ' + dogry_jogap + '</span>';
        c.innerHTML = d;
        c.style.color = 'red';
        c.style.fontSize = '30px';
        c.style.marginTop = '50px'
        body.classList.add('flash-red');

        netije_btn.classList.add('actt');

        const reset_button = document.querySelector('.reset');
        reset_button.classList.add('act');
    }
};

function resetGame() {
    clearInterval(timeCount);

    dogry_jogap = 0;
    nacenji_sorag = 0;

    // This line should hide the entire girish_menu, including the logo and button
    girish_menu.classList.add('activeGirish');
    duzetme_menu.classList.add('activeDuzetme');
    oyun_menu.classList.remove('activeOyun');
    netije_box.classList.remove('activeNetije');

    oyun_menu.querySelector('.oyun_san').innerHTML = '';
    netije_box.querySelector('.netije_input').value = '';
    netije_box.querySelector('.dogry_netije').innerHTML = '';

    netije_box.querySelector('.btnAct').classList.remove('actt');
    document.querySelector('.reset').classList.remove('act');
    netije_box.querySelector('.dogry_netije').classList.remove('activeNetije');

    body.classList.remove('flash-green', 'flash-red', 'flash-gray');

    duzetme_menu.querySelector('.userBelgi').value = "1";
    duzetme_menu.querySelector('.userWagty').value = "1";
    duzetme_menu.querySelector('.userMukdary').value = "10";

    sidebarToggle.style.display = 'flex';
}

const resetButtonElement = document.querySelector('.netije_box .reset');
if (resetButtonElement) {
    resetButtonElement.onclick = resetGame;
}

sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
    sidebarToggle.classList.toggle('active');
});
