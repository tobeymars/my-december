'use strict';
const c=window.CHRISTMAS,$=id=>document.getElementById(id),music=$('music');
let timer,opening=false,position=0,run=0,muted=false;
const photos=c.photos.length?c.photos:[{src:'',caption:'A little love ♡'}];
$('greeting').textContent=`A little gift, just for ${c.recipient.toLowerCase()==="you"?"you":c.recipient}…`;
$('letter').textContent=c.message;$('sender').textContent=c.sender;
music.volume=Math.max(0,Math.min(1,c.musicVolume));
const canvas=$('snow'),ctx=canvas.getContext('2d');let w,h,flakes=[];
function resize(){w=canvas.clientWidth;h=canvas.clientHeight;const d=Math.min(devicePixelRatio||1,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);flakes=Array.from({length:65},()=>({x:Math.random()*w,y:Math.random()*h,r:1+Math.random()*3,v:.45+Math.random()*1.2,a:Math.random()*6}));}resize();addEventListener('resize',resize);
function snow(){ctx.clearRect(0,0,w,h);for(const f of flakes){f.y+=f.v;f.x+=Math.sin(f.a+=.012)*.4;if(f.y>h+5){f.y=-5;f.x=Math.random()*w}ctx.beginPath();ctx.fillStyle='rgba(255,255,255,.82)';ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill()}requestAnimationFrame(snow)}if(!matchMedia('(prefers-reduced-motion: reduce)').matches)snow();
const dots=$('dots');for(let i=0;i<=photos.length;i++){const d=document.createElement('span');d.className='dot';dots.append(d)}
function progress(ms){const b=$('bar');b.style.transition='none';b.style.width='0';void b.offsetWidth;b.style.transition=`width ${ms}ms linear`;b.style.width='100%'}
function display(index){clearTimeout(timer);const token=++run;position=index;Array.from(dots.children).forEach((d,i)=>d.classList.toggle('active',i===index));const final=index===photos.length; $('frame').hidden=final;$('finale').hidden=!final;$('show').classList.toggle('is-final',final);$('heading').textContent=final?'A Christmas wish':'Little moments, big memories';const ms=1000*Math.max(1,final?c.finalSeconds:c.secondsPerPhoto);if(!final){const item=photos[index],img=$('photo');img.hidden=true;$('placeholder').hidden=false;$('caption').textContent=item.caption||'♡';img.classList.remove('motion');img.onload=()=>{if(token!==run)return;img.hidden=false;$('placeholder').hidden=true;img.style.animationDuration=`${ms}ms`;void img.offsetWidth;img.classList.add('motion')};img.onerror=()=>{if(token===run){img.hidden=true;$('placeholder').hidden=false}};if(item.src)img.src=item.src;else img.removeAttribute('src')}
progress(ms);if(!final||c.loop)timer=setTimeout(()=>display(final?0:index+1),ms)}
function syncMusicButton(){const quiet=music.paused||music.muted;$('mute').textContent=quiet?'♪':'♫';$('mute').setAttribute('aria-label',quiet?'Play music':'Mute music')}
function play(){music.muted=muted;return music.play().then(syncMusicButton).catch(syncMusicButton)}
function unlockMusic(event){if(event.target.closest&&event.target.closest('#mute'))return;if(!muted&&music.paused)play()}
music.addEventListener('play',syncMusicButton);music.addEventListener('pause',syncMusicButton);music.addEventListener('volumechange',syncMusicButton);
document.addEventListener('click',unlockMusic);document.addEventListener('keydown',unlockMusic);
syncMusicButton();play();
function start(){if(opening)return;opening=true;play();$('gift').classList.add('open');setTimeout(()=>{$('intro').hidden=true;$('show').hidden=false;$('controls').hidden=false;$('replay').hidden=false;display(0)},650)}
$('gift').onclick=start;$('start').onclick=start;$('mute').onclick=()=>{if(music.paused){muted=false;play()}else{muted=!muted;music.muted=muted}syncMusicButton()};$('replay').onclick=()=>{music.currentTime=0;play();display(0)};
