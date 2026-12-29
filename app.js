const $=id=>document.getElementById(id),g=$('c').getContext('2d');
const Cy='#6fe3f0',Ye='#ffd166',Pk='#ff7eb6',Wh='#f2f5fa',Gr='#5fe0b5',Te='#2fae8a';
const ring=(R,r,o)=>({id:'ring',t:'ring',x:180,y:215,R,r,color:Te,...o});
const ln=(id,x1,y1,x2,y2,color)=>({id,t:'line',x1,y1,x2,y2,color});
const tx=(id,text,x,y,color=Wh,size=30)=>({id,t:'text',text,x,y,color,size});
function demoData(){
const R=ring(140,100),A='π(|R²#6fe3f0| − |r²#ffd166|)',area=tx('area',A,180,420),
ch=ln('chord',82,115,278,115,Pk),n8=tx('n8','8',180,95,Pk),h=ln('h',180,215,180,115,Ye),hy=ln('hyp',180,215,278,115,Cy),
a=ln('a',180,126,191,126,Wh),b=ln('b',191,126,191,115,Wh),lr=tx('lr','r',164,165,Ye,26),lR=tx('lR','R',242,183,Cy,26),n4=tx('n4','4',229,95,Pk),
tri=[{id:'tri',t:'shape',points:'180,215 180,115 278,115',color:Wh},ch,h,hy,a,b,n4,lr,lR],rad=ln('rR',180,215,301,285,Cy),Rt=tx('lR0','R',248,239,Cy,26),rd=ln('rr',180,215,93,265,Ye),rt=tx('lr0','r',142,223,Ye,26);
const s=(d,cap,items)=>({d,cap,items});
return [s(5,'A big circle with radius R has area πR².',[ring(140,0),rad,Rt,tx('e1','π|R²#6fe3f0',180,420)]),
s(5,'Cut out a circle with radius r, and subtract its area.',[R,rad,Rt,rd,rt,tx('e2','π|R²#6fe3f0| − π|r²#ffd166',180,420)]),
s(4,'Factor out π. But we don’t know R or r.',[R,rad,Rt,rd,rt,area]),
s(6,'All we know: this chord is 8 long and just touches the inner circle.',[R,ch,n8,area,tx('q','area = ?',180,475,Gr)]),
s(6,'A radius to the touching point meets the chord at a right angle.',[R,ch,n8,h,a,b,lr,hy,lR,area]),
s(6,'It cuts the chord in half. Now there is a right triangle.',[R,...tri,area]),
s(7,'Pythagoras gives r² + 4² = R², so R² − r² = 4².',[R,...tri,tx('p1','r²#ffd166| + |4²#ff7eb6| = |R²#6fe3f0',180,420),tx('p2','4²#ff7eb6| = |R²#6fe3f0| − |r²#ffd166',180,475)]),
s(6,'So the ring’s area is π × 4² = 16π.',[R,ch,n4,tx('p3','π(|4²#ff7eb6|)',180,420),tx('p4','= 16π#5fe0b5',180,485,Gr,42)]),
s(4,'Check: shrink the hole to nothing, keeping the chord at 8.',[R,ch,n8]),
s(7,'You get a circle of radius 4, with the same area.',[ring(98,0,{move:4}),{...ln('chord',82,215,278,215,Pk),move:4},{...tx('n8','8',180,195,Pk),move:4},tx('p5','π|4²#ff7eb6| = 16π#5fe0b5',180,420,Wh,38)])];}
const copy=o=>JSON.parse(JSON.stringify(o));
let scenes=demoData(),time=0,playing=false,last=0,recorder=null,cur=0;
const total=()=>scenes.reduce((a,s)=>a+s.d,0),ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};

function item(o,old,u){
 const p=ease(u/(o.move||1.5)),v={...o};
 if(old)for(const k in o)if(typeof o[k]=='number'&&typeof old[k]=='number')v[k]=old[k]+(o[k]-old[k])*p;
 const q=old?1:p;
 g.strokeStyle=g.fillStyle=g.shadowColor=v.color;g.shadowBlur=14;g.lineCap='round';g.lineWidth=3;
 if(v.t=='line'){g.beginPath();g.moveTo(v.x1,v.y1);g.lineTo(v.x1+(v.x2-v.x1)*q,v.y1+(v.y2-v.y1)*q);g.stroke()}
 if(v.t=='ring'){const a=-Math.PI/2,b=a+q*Math.PI*2,R=Math.abs(v.R),r=Math.abs(v.r);
  g.shadowBlur=0;g.beginPath();g.arc(v.x,v.y,R,a,b);if(r)g.arc(v.x,v.y,r,b,a,true);else g.lineTo(v.x,v.y);
  if(v.color==Te){const f=g.createLinearGradient(v.x-R,v.y-R,v.x+R,v.y+R);f.addColorStop(0,Te);f.addColorStop(1,'#1d6253');g.fillStyle=f}g.fill();
  g.strokeStyle=g.shadowColor='#8ff0d4';g.shadowBlur=10;g.lineWidth=2;for(const z of [R,r])if(z){g.beginPath();g.arc(v.x,v.y,z,a,b);g.stroke()}
  g.fillStyle=Wh;g.beginPath();g.arc(v.x,v.y,4,0,7);g.fill()}
 if(v.t=='shape'){const pts=String(v.points).trim().split(/\s+/).map(s=>s.split(',').map(Number));g.globalAlpha=.3*q;g.beginPath();pts.forEach(n=>g.lineTo(n[0],n[1]));g.closePath();g.fill()}
 if(v.t=='text'){g.globalAlpha=q;g.font=v.size+'px "Comic Neue",system-ui,sans-serif';g.textBaseline='middle';
  const parts=String(v.text).split('|').map(s=>{const m=s.match(/^(.*?)(#[0-9a-f]{6})?$/is);return [m[1],m[2]||v.color]});
  const full=parts.reduce((a,x)=>a+g.measureText(x[0]).width,0),fit=Math.min(1,340/full);
  g.save();g.translate(v.x,v.y);g.scale(fit,fit);let x=-full/2;for(const [s,c] of parts){g.fillStyle=g.shadowColor=c;g.fillText(s,x,0);x+=g.measureText(s).width}g.restore()}
 g.globalAlpha=1;g.shadowBlur=0;
}
function draw(){
 let i=0,u=time;while(i<scenes.length-1&&u>=scenes[i].d)u-=scenes[i++].d;
 g.setTransform(2,0,0,2,0,0);g.fillStyle='#141a2a';g.fillRect(0,0,360,560);
 for(const o of scenes[i].items)item(o,i?scenes[i-1].items.find(a=>a.id==o.id&&a.t==o.t):null,u);
 // Captions are part of the picture so exported videos include them
 g.fillStyle=Wh;g.font='14px system-ui';let line='',y=525;
 for(const w of scenes[i].cap.split(' ')){if(g.measureText(line+w).width>330){g.fillText(line,15,y);y+=18;line=''}line+=w+' '}g.fillText(line,15,y);
 $('seek').value=time;
}
function stop(){playing=false;$('play').textContent='Play';if(recorder){recorder.stop();recorder=null}}
function tick(now){if(!playing)return;time=Math.min(total(),time+Math.max(0,Math.min(.1,(now-last)/1000)));last=now;draw();if(time>=total())stop();else requestAnimationFrame(tick)}
function start(){if(time>=total())time=0;playing=true;$('play').textContent='Pause';last=performance.now();requestAnimationFrame(tick)}
$('play').onclick=()=>playing?stop():start();
$('seek').oninput=()=>{const v=+$('seek').value;stop();time=v;draw()};
$('rec').onclick=()=>{
 if(!window.MediaRecorder||!$('c').captureStream)return $('msg').textContent='This browser can’t export video. Try Chrome.';
 stop();time=0;draw();
 const type=['video/mp4','video/webm'].find(t=>MediaRecorder.isTypeSupported(t)),chunks=[];
 recorder=new MediaRecorder($('c').captureStream(30),{mimeType:type,videoBitsPerSecond:5e6});
 recorder.ondataavailable=e=>chunks.push(e.data);
 recorder.onstop=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(chunks,{type}));a.download='animation.'+(type.includes('mp4')?'mp4':'webm');a.click();$('msg').textContent='Video exported.'};
 $('msg').textContent='Recording. Keep this screen open until it finishes.';recorder.start();start()};

function refresh(){stop();$('seek').max=total();cur=Math.min(cur,scenes.length-1);
 $('sel').replaceChildren(...scenes.map((s,i)=>new Option('Scene '+(i+1),i)));$('sel').value=cur;
 time=scenes.slice(0,cur).reduce((a,s)=>a+s.d,0)+Math.min(3,scenes[cur].d-.1);draw();edit()}
function field(box,obj,k){const l=document.createElement('label'),n=document.createElement('input');l.textContent={d:'Seconds',cap:'Caption'}[k]||k;
 n.type=k=='color'?'color':typeof obj[k]=='number'?'number':'text';n.value=obj[k];
 n.onchange=()=>{obj[k]=n.type=='number'?(k=='d'?Math.max(1,+n.value||1):+n.value||0):n.value;$('seek').max=total();draw()};l.append(n);box.append(l)}
function edit(){const s=scenes[cur],ed=$('ed');ed.replaceChildren();const top=document.createElement('div');top.className='row';field(top,s,'d');field(top,s,'cap');ed.append(top);
 s.items.forEach((o,i)=>{const d=document.createElement('details'),sm=document.createElement('summary'),r=document.createElement('div'),x=document.createElement('button');
  sm.textContent=o.t+': '+(o.text||o.id);r.className='row';for(const k in o)if(k!='id'&&k!='t')field(r,o,k);
  x.textContent='Remove';x.onclick=()=>{s.items.splice(i,1);refresh()};d.append(sm,r,x);ed.append(d)})}
$('sel').onchange=()=>{cur=+$('sel').value;refresh()};
$('dup').onclick=()=>{scenes.splice(cur+1,0,copy(scenes[cur]));cur++;refresh()};
$('del').onclick=()=>{if(scenes.length>1){scenes.splice(cur,1);refresh()}};
$('add').onclick=()=>{const t=$('type').value,base={text:{text:'New text',x:180,y:420,size:30,color:Wh},line:{x1:80,y1:250,x2:280,y2:250,color:Cy},ring:{x:180,y:215,R:100,r:0,color:Te},shape:{points:'100,300 260,300 180,150',color:Wh}}[t];scenes[cur].items.push({id:'n'+Date.now(),t,...base});refresh()};

// Accept only well-formed data from the AI or storage
function clean(a){const nums={ring:['x','y','R','r'],line:['x1','y1','x2','y2'],text:['x','y','size'],shape:[]};
 if(!Array.isArray(a)||!a.length)throw Error('No scenes found');
 return a.map(s=>({d:Math.max(1,+s.d||5),cap:String(s.cap||''),items:(s.items||[]).filter(o=>Object.hasOwn(nums,o.t)).map(o=>{const v={...o,id:String(o.id),color:/^#[0-9a-f]{6}$/i.test(o.color)?o.color:Wh};for(const k of nums[o.t])v[k]=+v[k]||0;return v})}))}
const use=a=>{scenes=clean(a);cur=0;refresh();time=0;draw()};
$('save').onclick=()=>{try{localStorage.setItem('anim',JSON.stringify(scenes));$('msg').textContent='Saved on this device.'}catch(e){$('msg').textContent='Could not save.'}};
$('load').onclick=()=>{try{use(JSON.parse(localStorage.getItem('anim')));$('msg').textContent='Loaded.'}catch(e){$('msg').textContent='Nothing saved yet.'}};
$('demo').onclick=()=>use(demoData());
try{$('key').value=localStorage.getItem('key')||''}catch(e){}
$('ai').onclick=async()=>{const key=$('key').value.trim(),q=$('prob').value.trim();
 if(!key||!q)return $('msg').textContent='Enter a problem and your API key.';
 try{localStorage.setItem('key',key)}catch(e){}
 $('ai').disabled=true;$('msg').textContent='Generating…';
 const prompt=`Make an animated math explanation as JSON only: an array of 4 to 10 scenes {d:seconds,cap:short sentence,items:[]}. Canvas is 360 wide, 560 tall; keep drawings in y 40-370, equations in y 400-495, nothing below 500.
Item types: ring{id,t:"ring",x,y,R,r,color} (r=0 is a disk); line{id,t:"line",x1,y1,x2,y2,color}; shape{id,t:"shape",points:"x,y x,y x,y",color}; text{id,t:"text",text,x,y,size,color} (x is the centre; colour parts of an equation like "a²#6fe3f0| + b²").
Keep the same id across scenes for the same object so it morphs; repeat every item that stays visible. Colors are #rrggbb; use ${Te} for filled circles. Check the math. Problem: ${q}`;
 try{const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent($('model').value.trim())}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{responseMimeType:'application/json'}})});
  const j=await r.json();if(!r.ok)throw Error(j.error?.message||r.status);
  use(JSON.parse(j.candidates[0].content.parts.map(p=>p.text||'').join('')));$('msg').textContent='Done. Check the math before you share it.';start();
 }catch(e){$('msg').textContent='Could not generate: '+e.message}
 $('ai').disabled=false};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
refresh();time=0;draw();
