// Configurable settings
const MAINTENANCE_DAYS = 4; // Change this number of days as needed
const CONTACT_PHONE_NUMBER = "+919615211211"; // Replace with your mobile number (e.g., +91XXXXXXXXXX)

// Inject phone link text and href if provided
(function setPhone(){
  const phoneLink = document.getElementById('phone-link');
  if(!phoneLink) return;
  const normalized = (CONTACT_PHONE_NUMBER || '').trim();
  if(normalized){
    phoneLink.href = `tel:${normalized}`;
    phoneLink.textContent = normalized;
  } else {
    phoneLink.removeAttribute('href');
  }
})();

// Countdown logic based on days from now
(function countdown(){
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  if(!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const msInDay = 24*60*60*1000;
  const endAt = Date.now() + Math.max(0, MAINTENANCE_DAYS)*msInDay;

  function update(){
    const diff = Math.max(0, endAt - Date.now());
    const totalSeconds = Math.floor(diff/1000);
    const days = Math.floor(totalSeconds / (24*3600));
    const hours = Math.floor((totalSeconds % (24*3600)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = String(days);
    hoursEl.textContent = String(hours).padStart(2,'0');
    minutesEl.textContent = String(minutes).padStart(2,'0');
    secondsEl.textContent = String(seconds).padStart(2,'0');
  }

  update();
  const timer = setInterval(()=>{
    update();
    if(Date.now() >= endAt){
      clearInterval(timer);
    }
  }, 1000);
})();

// Small interaction: pulse segments on update of seconds
(function animateOnTick(){
  const secondsEl = document.getElementById('seconds');
  if(!secondsEl) return;
  const segment = secondsEl.closest('.time-segment');
  if(!segment) return;
  setInterval(()=>{
    segment.style.transform = 'scale(1.03)';
    setTimeout(()=>{ segment.style.transform = ''; }, 160);
  }, 1000);
})();

