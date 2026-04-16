const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

const switchTab = (isLogin) => {
    loginTab.classList.toggle('bg-slate-700', isLogin);
    loginTab.classList.toggle('text-white', isLogin);
    loginTab.classList.toggle('text-slate-400', !isLogin);
    
    signupTab.classList.toggle('bg-slate-700', !isLogin);
    signupTab.classList.toggle('text-white', !isLogin);
    signupTab.classList.toggle('text-slate-400', isLogin);

    loginForm.classList.toggle('hidden', !isLogin);
    signupForm.classList.toggle('hidden', isLogin);
};

loginTab.onclick = () => switchTab(true);
signupTab.onclick = () => switchTab(false);

const handleAuth = async (e, endpoint) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    try {
        const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const result = await res.json();
        if (res.ok) {
            if (result.redirect) window.location.href = result.redirect;
            else { alert('Success! Try logging in.'); switchTab(true); }
        } else {
            alert(result.message);
        }
    } catch (err) { alert('An error occurred.'); }
};

loginForm.onsubmit = (e) => handleAuth(e, '/auth/login');
signupForm.onsubmit = (e) => handleAuth(e, '/auth/signup');
