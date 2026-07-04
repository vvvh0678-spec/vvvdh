// 等待页面加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 获取音乐元素和按钮
    var music = document.getElementById('bgMusic');
    var musicBtn = document.getElementById('musicBtn');
    
    // 如果找不到元素，直接返回
    if (!music || !musicBtn) {
        console.log('音乐元素未找到');
        return;
    }
    
    var isPlaying = false;
    var hasStarted = false;

    // 尝试自动播放
    music.play().then(function() {
        isPlaying = true;
        hasStarted = true;
        musicBtn.textContent = '🔊';
        console.log('音乐自动播放成功');
    }).catch(function() {
        console.log('等待用户点击启动音乐');
        // 用户点击页面任意位置时启动
        document.addEventListener('click', function startMusic() {
            if (!hasStarted) {
                music.play().then(function() {
                    isPlaying = true;
                    hasStarted = true;
                    musicBtn.textContent = '🔊';
                    console.log('用户点击后音乐启动成功');
                }).catch(function(err) {
                    console.log('音乐启动失败:', err);
                });
                document.removeEventListener('click', startMusic);
            }
        });
    });

    // 按钮切换 播放/暂停（暴露到全局）
    window.toggleMusic = function() {
        if (isPlaying) {
            music.pause();
            isPlaying = false;
            musicBtn.textContent = '🔇';
        } else {
            music.play().then(function() {
                isPlaying = true;
                musicBtn.textContent = '🔊';
            }).catch(function(err) {
                console.log('播放失败:', err);
                alert('请点击页面任意位置后，再开启音乐');
            });
        }
    };
});