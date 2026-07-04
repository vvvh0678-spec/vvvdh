var c = document.getElementById("myCanvas")
var hb = c.getContext("2d")
c.width = 900
c.height = 500
c.style.border = "1px solid #000"
hb.fillStyle = "#ffffff"
hb.fillRect(0, 0, c.width, c.height)

// 全局变量
window.flag = 0
window.penColor = "#000000"
window.signContent = "请输入签名"
window.zhangImgObj = null  // 存储印章图片对象
window.zhangPath = "../img/印章/1.png"  // 当前印章路径

// 预加载印章图片
function loadZhang(path) {
    var img = new Image()
    img.crossOrigin = "anonymous"
    img.src = path
    window.zhangImgObj = img
}
loadZhang(window.zhangPath)

// 切换印章
function changeZhang() {
    var select = document.getElementById("zhangSelect")
    var img = document.getElementById("zhangImg")
    window.zhangPath = select.value
    img.src = select.value
    loadZhang(select.value)
}

// 盖章模式
function zhang() {
    window.flag = 2
}

// 喷绘笔触
function changepen() {
    window.flag = 1
}

// 切换签名模式
function myname() {
    window.flag = 3
}

// 画笔粗细
function mypen() {
    window.flag = 0
    var pen = document.getElementById("pen")
    var pensize = document.getElementById("pensize")
    pensize.innerHTML = "画笔的大小为" + pen.value
    hb.lineWidth = pen.value
}

// 颜色选择（用 oninput 触发）
function mycolor() {
    window.flag = 0
    var colorInput = document.getElementById("mycolor")
    window.penColor = colorInput.value
    hb.strokeStyle = window.penColor
    hb.fillStyle = window.penColor
}

// 确认签名文字
function setSignText() {
    let input = document.getElementById("signText")
    window.signContent = input.value
}

// 清空画布
function clik() {
    hb.fillStyle = "#ffffff"
    hb.fillRect(0, 0, c.width, c.height)
    // 恢复画笔颜色
    hb.fillStyle = window.penColor
    hb.strokeStyle = window.penColor
}

var x, y
var imgxc = new Image()
imgxc.src = "img/xc.png"

// 鼠标按下
c.onmousedown = function (e) {
    // 盖章模式
    if (window.flag === 2) {
        x = e.clientX - c.getBoundingClientRect().left
        y = e.clientY - c.getBoundingClientRect().top
        if (window.zhangImgObj && window.zhangImgObj.complete && window.zhangImgObj.naturalWidth > 0) {
            hb.drawImage(window.zhangImgObj, x - 30, y - 30, 60, 60)
        } else {
            // 如果图片还没加载好，重新加载
            var tempImg = new Image()
            tempImg.crossOrigin = "anonymous"
            tempImg.onload = function() {
                window.zhangImgObj = tempImg
                hb.drawImage(tempImg, x - 30, y - 30, 60, 60)
            }
            tempImg.src = window.zhangPath
        }
        return
    }

    x = e.clientX - c.getBoundingClientRect().left
    y = e.clientY - c.getBoundingClientRect().top
    hb.beginPath()

    if (window.flag === 3) {
        // 签名绘制文字
        hb.font = "26px Microsoft YaHei"
        hb.fillStyle = window.penColor
        hb.fillText(window.signContent, x, y)
        c.onmousemove = null
        return
    } else if (window.flag === 0) {
        hb.moveTo(x, y)
    } else if (window.flag === 1) {
        hb.drawImage(imgxc, x, y)
    }

    c.onmousemove = function (e) {
        x = e.clientX - c.getBoundingClientRect().left
        y = e.clientY - c.getBoundingClientRect().top
        if (window.flag === 1) {
            hb.drawImage(imgxc, x, y)
        } else if (window.flag === 0) {
            hb.lineTo(x, y)
            hb.stroke()
        }
    }

    c.onmouseup = function () {
        c.onmousemove = null
    }
}
// ===== 保存心愿 =====
function saveDrawing() {
    // 获取当前画布内容
    var dataURL = c.toDataURL('image/png');
    
    // 获取已保存的心愿列表
    var saved = localStorage.getItem('wishList');
    var wishes = saved ? JSON.parse(saved) : [];
    
    // 获取当前用户（如果有登录）
    var currentUser = localStorage.getItem('current_user');
    var userName = currentUser ? JSON.parse(currentUser).username : '匿名粉丝';
    
    // 创建心愿对象
    var wish = {
        id: Date.now(),
        user: userName,
        image: dataURL,
        time: new Date().toLocaleString()
    };
    
    wishes.push(wish);
    localStorage.setItem('wishList', JSON.stringify(wishes));
    
    // 显示成功提示
    showWishToast('💖 心愿保存成功！', 'success');
}

// ===== 查看心愿墙 =====
function showWall() {
    var wall = document.getElementById('wishWall');
    var gallery = document.getElementById('wishGallery');
    
    // 获取心愿列表
    var saved = localStorage.getItem('wishList');
    var wishes = saved ? JSON.parse(saved) : [];
    
    if (wishes.length === 0) {
        gallery.innerHTML = '<p style="color:#999;font-size:18px;padding:40px;">还没有心愿，快来留下你的第一份祝福吧 ✨</p>';
    } else {
        // 显示所有心愿（按时间倒序）
        var html = '';
        for (var i = wishes.length - 1; i >= 0; i--) {
            var w = wishes[i];
            html += `
                <div style="background:#fff;border-radius:12px;padding:12px;box-shadow:0 4px 15px rgba(0,0,0,0.1);width:200px;text-align:center;transition:transform 0.3s;">
                    <img src="${w.image}" style="width:100%;height:160px;object-fit:contain;border-radius:8px;background:#f5f5f5;" />
                    <p style="margin:8px 0 4px;font-weight:600;color:#333;font-size:14px;">✍️ ${w.user}</p>
                    <p style="margin:0;color:#999;font-size:11px;">${w.time}</p>
                </div>
            `;
        }
        gallery.innerHTML = html;
    }
    
    wall.style.display = 'block';
    // 滚动到心愿墙位置
    wall.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== 简易 Toast 提示（与登录页风格一致） =====
function showWishToast(msg, type) {
    var toast = document.createElement('div');
    toast.textContent = msg;
    toast.style.cssText = `
        position:fixed;top:50%;left:50%;transform:translate(-50%,-50%) scale(0.8);
        padding:20px 40px;border-radius:16px;font-size:18px;font-weight:600;
        color:#fff;z-index:9999;opacity:0;
        transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        background: ${type === 'success' ? 'rgba(46, 180, 80, 0.92)' : 'rgba(220, 60, 60, 0.92)'};
        box-shadow: 0 8px 40px rgba(0,0,0,0.25);
        pointer-events:none;
    `;
    document.body.appendChild(toast);
    
    // 触发动画
    requestAnimationFrame(function() {
        toast.style.opacity = '1';
        toast.style.transform = 'translate(-50%,-50%) scale(1)';
    });
    
    setTimeout(function() {
        toast.style.opacity = '0';
        toast.style.transform = 'translate(-50%,-50%) scale(0.8)';
        setTimeout(function() {
            document.body.removeChild(toast);
        }, 400);
    }, 2000);
}