import { CloudDB } from './cloud-db.js';

if (localStorage.getItem('tg_familyCode') && localStorage.getItem('tg_userName')) {
    window.location.href = 'dashboard.html';
}

document.getElementById('btnLogin').addEventListener('click', async () => {
    const familyCode = document.getElementById('familyCode').value.trim().toUpperCase();
    const userName = document.getElementById('userName').value.trim();

    if (!familyCode || !userName) {
        alert("Por favor, preencha o código da família e o seu nome!");
        return;
    }

    // Aguarda o banco responder
    const result = await CloudDB.requestAccess(familyCode, userName);

    if (result.error) {
        alert(result.error);
        return;
    }

    if (result.status === 'approved') {
        localStorage.setItem('tg_familyCode', familyCode);
        localStorage.setItem('tg_userName', userName);
        localStorage.setItem('tg_userRole', result.role);
        window.location.href = 'dashboard.html';
    } 
    else if (result.status === 'pending' || result.status === 'added_to_queue') {
        alert(result.message);
    }
}); 