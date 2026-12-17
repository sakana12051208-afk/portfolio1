const pagetop = document.querySelector('#js-page-top')

pagetop.addEventListener('click',()=>{
    window.scrollTo({top:0,behavior:'smooth'});
});

const loadingScreen =document.querySelector('#loading');
const timerElement =document.querySelector('#timer');

const DURATION = 1000;

let startTime = null;

 
 
const formatTime = (ms) => {
  const seconds = Math.floor(ms/1000);  
  const remainderMs = ms% 1000;
  const centiseconds = Math.floor(remainderMs / 10)
  .toString()
  .padStart(2,'0'); 
  const subSeconds = Math.floor((remainderMs % 10)*10)
  .toString()
  .padStart(2,'0');
  return `${seconds}:${centiseconds}:${subSeconds}`;
};

const updateCountdown = (timestamp) => {
  if (!startTime) {
    startTime = timestamp;
  }

  const elapsed = timestamp - startTime;   
  const remaining = Math.max(0,DURATION - elapsed); 
  timerElement.textContent = formatTime(remaining);
  if (remaining > 0) {
    requestAnimationFrame(updateCountdown);
  } else {
    loadingScreen.classList.add('is-hidden');
  }
};
requestAnimationFrame(updateCountdown);