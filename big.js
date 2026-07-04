window.addEventListener('load', function(){
  const loading = document.querySelector('.big');
  setTimeout(()=>{
    loading.classList.add('hide');
  }, 4000);
});