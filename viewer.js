let viewer=document.querySelector('#scene-model');
const statusLabel=document.querySelector('#model-status'), trigger=document.querySelector('#load-model'), shell=document.querySelector('.model-shell');
const zh=document.documentElement.lang.startsWith('zh');let currentScene=0;
customElements.whenDefined('model-viewer').then(()=>{customElements.get('model-viewer').modelCacheSize=0;});
function prepare(){
 viewer.removeAttribute('src');const next=viewer.cloneNode(true);viewer.replaceWith(next);viewer=next;
 shell.style.backgroundImage=`url("assets/models/${SCENES[currentScene].id}-preview.png?v=layout")`;
 trigger.hidden=false;statusLabel.hidden=true;
 viewer.addEventListener('load',()=>{statusLabel.hidden=true;viewer.querySelector('.load-bar').hidden=true;shell.style.backgroundImage='none';});
 viewer.addEventListener('error',()=>{statusLabel.hidden=false;statusLabel.textContent=zh?'加载失败，可稍后重试。':'Unable to load. Try again later.';trigger.hidden=false;});
 viewer.addEventListener('progress',e=>{viewer.querySelector('.load-bar span').style.width=(e.detail.totalProgress*100)+'%';});
}
trigger.addEventListener('click',()=>{trigger.hidden=true;statusLabel.hidden=false;statusLabel.textContent=zh?'正在加载…':'Loading…';viewer.src='assets/models/'+SCENES[currentScene].id+'-layout.glb';viewer.loading='eager';});
document.querySelectorAll('[data-model]').forEach(b=>b.addEventListener('click',()=>{currentScene=Number(b.dataset.model);prepare();document.querySelectorAll('[data-model]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}));
document.querySelector('#reset-view').addEventListener('click',()=>{viewer.cameraOrbit='35deg 30deg auto';viewer.cameraTarget='auto auto auto';});
document.querySelector('#top-view').addEventListener('click',()=>{viewer.cameraOrbit='0deg 5deg auto';});
document.querySelector('#fullscreen-view').addEventListener('click',async()=>{if(document.fullscreenElement)await document.exitFullscreen();else await shell.requestFullscreen();});
document.querySelectorAll('[data-thumb]').forEach(e=>e.style.backgroundImage=`url("assets/models/${e.dataset.thumb}-preview.png?v=layout")`);
prepare();
