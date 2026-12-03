const stages={"initial": {"kicker": "INITIAL SCENE", "title": "先让策略面对挑战。", "description": "书柜位于房间中间，茶几和扶手椅共同影响目标的可见性与接近路径。执行反馈中出现目标混淆、遮挡以及过早停止。", "ordinary": 4, "assisted": 3, "note": "反馈：两组成功率都低，先降低难度。"}, "edit1": {"kicker": "EASE · EDIT 01", "title": "打开视线，疏通接近空间。", "description": "将书柜移向侧边，调整茶几和扶手椅的位置与朝向，并携带书本和杯子。物理与可达性验证通过后，两组都更容易完成任务。", "ordinary": 13, "assisted": 14, "note": "反馈：两组多数成功，继续探索增难方案。"}, "edit11": {"kicker": "ADD FURNITURE · EDIT 11", "title": "生成并新增一组低书架。", "description": "在扶手椅已移至餐厅的分支上，沿原资产生成流程新增约 1.20 × 0.35 × 0.71 米的低书架，放在阅读区入口至沙发之间，改变局部遮挡与接近空间。目标沙发和辅助提示保持不变。", "ordinary": 5, "assisted": 9, "note": "辅助组多成功 4 次；5 对仅辅助成功，5 对两组均失败。"}};
const tabs=[...document.querySelectorAll('[role=tab]')];
function selectStage(button){const key=button.dataset.stage,s=stages[key];tabs.forEach(t=>{t.setAttribute('aria-selected',String(t===button));t.tabIndex=t===button?0:-1});document.getElementById('scene-panel').setAttribute('aria-labelledby',button.id);const image=document.getElementById('stage-image');image.src=`assets/${key}.png`;image.alt=`${button.textContent}的阅读休息区俯视图`;['kicker','title','description','note'].forEach(field=>document.getElementById(`stage-${field}`).textContent=s[field]);['ordinary','assisted'].forEach(field=>document.getElementById(`${field}-score`).innerHTML=`${s[field]}<small>/15</small>`)}
tabs.forEach((button,index)=>{button.addEventListener('click',()=>selectStage(button));button.addEventListener('keydown',event=>{let i;if(event.key==='ArrowRight')i=(index+1)%tabs.length;else if(event.key==='ArrowLeft')i=(index+tabs.length-1)%tabs.length;else if(event.key==='Home')i=0;else if(event.key==='End')i=tabs.length-1;else return;event.preventDefault();tabs[i].focus();selectStage(tabs[i])})});

const video=document.getElementById('rollout');
document.querySelectorAll('[data-video-format]').forEach(button=>button.addEventListener('click',()=>{
 const time=video.currentTime||0,playing=!video.paused;
 video.src=`assets/low-shelf-compatible-v2.${button.dataset.videoFormat}`;
 video.addEventListener('loadedmetadata',()=>{video.currentTime=Math.min(time,video.duration||time);if(playing)video.play().catch(()=>{});},{once:true});
 video.load();
 document.querySelectorAll('[data-video-format]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 document.getElementById('playback-status').textContent=`已切换为${button.textContent}`;
}));
