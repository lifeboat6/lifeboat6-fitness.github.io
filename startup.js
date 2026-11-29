function connectivity(){$('#online').textContent=navigator.onLine?'LOCAL':'OFFLINE'}window.addEventListener('online',connectivity);window.addEventListener('offline',connectivity);document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateTimer()});setInterval(updateTimer,1000);connectivity();save();render();if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('Offline setup failed:',e));

function syncAvatarMotion(){document.documentElement.classList.toggle('motion-paused',document.hidden)}
document.addEventListener('visibilitychange',syncAvatarMotion);syncAvatarMotion();
