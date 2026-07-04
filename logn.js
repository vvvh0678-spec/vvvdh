// ===== 切换登录/注册 =====
function switchTab(tab) {
    var items = document.querySelectorAll('.tab_item');
    items.forEach(function(el) { el.classList.remove('active'); });

    var loginForm = document.getElementById('loginForm');
    var registerForm = document.getElementById('registerForm');

    if (tab === 'login') {
        document.querySelector('.tab_item[data-tab="login"]').classList.add('active');
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
    } else {
        document.querySelector('.tab_item[data-tab="register"]').classList.add('active');
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
    }
}

// ===== Toast 提示 =====
function showToast(msg, type) {
    var toast = document.getElementById('msgToast');
    toast.textContent = msg;
    toast.className = 'toast ' + (type || '');
    void toast.offsetWidth;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function() {
        toast.classList.remove('show');
    }, 2500);
}

// ===== 登录处理 =====
function handleLogin(e) {
    e.preventDefault();
    var user = document.getElementById('loginUser').value.trim();
    var pass = document.getElementById('loginPass').value.trim();

    if (!user || !pass) {
        showToast('请输入用户名和密码', 'error');
        return false;
    }

    var saved = localStorage.getItem('reg_users');
    var users = saved ? JSON.parse(saved) : [];

    var found = null;
    for (var i = 0; i < users.length; i++) {
        if (users[i].username === user && users[i].password === pass) {
            found = users[i];
            break;
        }
    }

    if (found) {
        showToast('登录成功！欢迎回来 🎉', 'success');
        // 保存登录状态
        localStorage.setItem('current_user', JSON.stringify(found));
        setTimeout(function() {
            window.location.href = '../index.html';
        }, 1200);
    } else {
        var exists = false;
        for (var j = 0; j < users.length; j++) {
            if (users[j].username === user) {
                exists = true;
                break;
            }
        }
        if (exists) {
            showToast('密码错误，请重试', 'error');
        } else {
            showToast('用户不存在，请先注册', 'error');
        }
    }
    return false;
}

// ===== 注册处理 =====
function handleRegister(e) {
    e.preventDefault();
    var user = document.getElementById('regUser').value.trim();
    var pass = document.getElementById('regPass').value.trim();
    var confirm = document.getElementById('regConfirm').value.trim();

    if (!user || !pass || !confirm) {
        showToast('请完整填写所有信息', 'error');
        return false;
    }

    if (user.length < 2) {
        showToast('用户名至少2个字符', 'error');
        return false;
    }

    if (pass.length < 6) {
        showToast('密码至少6位', 'error');
        return false;
    }

    if (pass !== confirm) {
        showToast('两次密码输入不一致', 'error');
        return false;
    }

    var saved = localStorage.getItem('reg_users');
    var users = saved ? JSON.parse(saved) : [];
    
    var exists = false;
    for (var k = 0; k < users.length; k++) {
        if (users[k].username === user) {
            exists = true;
            break;
        }
    }
    
    if (exists) {
        showToast('用户名已被占用', 'error');
        return false;
    }

    users.push({ username: user, password: pass });
    localStorage.setItem('reg_users', JSON.stringify(users));

    showToast('注册成功！请去登录 🎉', 'success');

    document.getElementById('regUser').value = '';
    document.getElementById('regPass').value = '';
    document.getElementById('regConfirm').value = '';

    setTimeout(function() {
        switchTab('login');
        document.getElementById('loginUser').value = user;
    }, 1500);

    return false;
}

// ===== 检查是否已登录（页面加载时自动执行） =====
(function checkLogin() {
    var current = localStorage.getItem('current_user');
    if (current) {
        var user = JSON.parse(current);
        // 如果已登录，自动跳转或显示欢迎信息
        console.log('当前已登录：' + user.username);
    }
})();