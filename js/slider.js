
document.querySelectorAll('.slider').forEach(slider=>{
  const left = slider.parentElement.querySelector('.left');
  const right = slider.parentElement.querySelector('.right');
  left.onclick = ()=> slider.scrollBy({left:-300,behavior:'smooth'});
  right.onclick = ()=> slider.scrollBy({left:300,behavior:'smooth'});
});
