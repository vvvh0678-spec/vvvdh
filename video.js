const video = document.getElementById('myVideo');
const playBtn = document.getElementById('playPause');
const muteBtn = document.getElementById('ismuted');

// 播放暂停
function playPause() {
  if(video.paused){
    video.play();
    playBtn.innerText = '暂停';
  }else{
    video.pause();
    playBtn.innerText = '播放';
  }
}
// 快进快退
function goBack(sec) {
  video.currentTime += sec;
}
// 静音切换
function ismuted() {
  video.muted = !video.muted;
  muteBtn.innerText = video.muted ? '取消静音' : '静音';
}