(function(){'use strict';
var cards=Array.prototype.slice.call(document.querySelectorAll('.track[data-track]'));
function pauseOthers(keep){document.querySelectorAll('audio,video').forEach(function(media){if(media!==keep)media.pause()})}
document.addEventListener('play',function(event){if(event.target.tagName==='AUDIO'||event.target.tagName==='VIDEO')pauseOthers(event.target)},true);
function full(video,status){function fallback(){if(typeof video.webkitEnterFullscreen==='function'){try{video.webkitEnterFullscreen();return}catch(e){}}status.textContent='Använd videospelarens helskärmsknapp för större bild.'}if(document.fullscreenElement===video)return;if(typeof video.requestFullscreen==='function'){try{var p=video.requestFullscreen();if(p&&p.catch)p.catch(fallback);return}catch(e){}}fallback()}
var observer=typeof IntersectionObserver==='function'?new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.checkVideo();observer.unobserve(entry.target)}})},{rootMargin:'240px'}):null;
cards.forEach(function(card){
 var audio=card.querySelector('audio'),video=card.querySelector('video'),picture=card.querySelector('.picture-link'),actions=card.querySelector('.card-video-actions'),show=card.querySelector('.card-play-video'),back=card.querySelector('.card-back'),status=card.querySelector('.card-status');
 var state='unchecked';
 function restore(){video.pause();video.hidden=true;picture.hidden=false;back.hidden=true;show.setAttribute('aria-expanded','false')}
 function missing(){state='missing';restore();actions.hidden=true;status.textContent=''}
 card.checkVideo=function(){if(state==='ready'||state==='checking')return;state='checking';video.preload='metadata';video.setAttribute('src',video.dataset.video);video.load()};
 video.addEventListener('loadedmetadata',function(){state='ready';actions.hidden=false});video.addEventListener('error',missing);
 show.addEventListener('click',function(){if(state!=='ready')return;pauseOthers(video);picture.hidden=true;video.hidden=false;back.hidden=false;show.setAttribute('aria-expanded','true');status.textContent='';try{var p=video.play();if(p&&p.catch)p.catch(function(e){if(e.name==='AbortError')return;if(e.name==='NotAllowedError')status.textContent='Tryck på play i videospelaren.';else missing()})}catch(e){missing();return}full(video,status)});
 back.addEventListener('click',restore);
 audio.addEventListener('error',function(){status.textContent='Ljudfilen kunde inte läsas: '+audio.getAttribute('src')});
 if(observer)observer.observe(card);else card.checkVideo();
});
window.addEventListener('pagehide',function(){pauseOthers(null)});
window.addEventListener('pageshow',function(event){if(event.persisted)cards.forEach(function(card){card.checkVideo()})});
})();