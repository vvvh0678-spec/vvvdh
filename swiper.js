// 轮播图功能
// 获取轮播容器、所有图片项、前后切换按钮
const swiperWrap = document.querySelector('.swiper_wrap');
const items = document.querySelectorAll('.swiper_item');
const prevBtn = document.querySelector('.btn_prev');
const nextBtn = document.querySelector('.btn_next');

let index = 0;
const total = items.length;
let timer;

// 切换轮播图位置
function changeSlide() {
    swiperWrap.style.transform = `translateX(-${index * 100}%)`;
}

// 下一张
function nextSlide() {
    index = (index + 1) % total;
    changeSlide();
}

// 上一张
function prevSlide() {
    index = (index - 1 + total) % total;
    changeSlide();
}

// 自动播放
function autoPlay() {
    timer = setInterval(nextSlide, 3000);
}

// 鼠标悬停暂停
document.querySelector('.banner_swiper').addEventListener('mouseenter', () => clearInterval(timer));
document.querySelector('.banner_swiper').addEventListener('mouseleave', autoPlay);

// 绑定事件
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// 启动自动播放
autoPlay();