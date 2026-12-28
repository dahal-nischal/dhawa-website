
const dishes=[{"a": "Chicken Dum", "b": "Biriyani", "price": "$21.90", "word": "Biriyani", "desc": "Saffron basmati and chicken, slow-cooked under a dough seal.", "no": "01", "img": "images/dish-1.webp"}, {"a": "Butter", "b": "Chicken", "price": "$22.90", "word": "Makhani", "desc": "Charred thigh in tomato, cream and fenugreek.", "no": "02", "img": "images/dish-2.webp"}, {"a": "Tandoori", "b": "Chicken", "price": "$16.90", "word": "Tandoori", "desc": "Yoghurt and chilli marinade, blistered in clay.", "no": "03", "img": "images/dish-3.webp"}, {"a": "Lamb Seekh", "b": "Kebab", "price": "$18.90", "word": "Seekh", "desc": "Minced lamb, mint and cumin, turned over coals.", "no": "04", "img": "images/dish-4.webp"}, {"a": "Paneer", "b": "Tikka", "price": "$17.90", "word": "Tikka", "desc": "Fresh paneer and peppers with smoked spice.", "no": "05", "img": "images/dish-5.webp"}, {"a": "Dal", "b": "Makhani", "price": "$17.90", "word": "Dal", "desc": "Black lentils simmered overnight with butter.", "no": "06", "img": "images/dish-6.webp"}, {"a": "Garlic Butter", "b": "Naan", "price": "$5.50", "word": "Naan", "desc": "Stretched by hand, brushed while blistering.", "no": "07", "img": "images/dish-7.webp"}, {"a": "Mango", "b": "Lassi", "price": "$7.50", "word": "Lassi", "desc": "Ripe mango, thick yoghurt, a breath of cardamom.", "no": "08", "img": "images/dish-8.webp"}], steps=[1,2,3,4,5].map(i=>`images/step-${i}.webp`);
const layers=document.querySelector('#layers'),infos=document.querySelector('#infos'),words=document.querySelector('#words'),side=document.querySelector('#side');
dishes.forEach(d=>{
 layers.insertAdjacentHTML('beforeend',`<div class="layer"><img src="${d.img}" alt="${d.a} ${d.b}"></div>`);
 infos.insertAdjacentHTML('beforeend',`<div class="info"><div class="no serif">${d.no}</div><h2 class="serif">${d.a} <em>${d.b}</em></h2><p>${d.desc}</p><p class="micro price">${d.price}</p></div>`);
 words.insertAdjacentHTML('beforeend',`<div class="word serif">${d.word}</div>`);
 side.insertAdjacentHTML('beforeend',`<div>${d.a} ${d.b} ●</div>`);
 document.querySelector('#rows').insertAdjacentHTML('beforeend',`<div class="row"><span>${d.a} ${d.b}</span><i></i><b>${d.price}</b></div>`);
});

const phrases=['Dum Pukht','Sealed in Copper','Saffron','Basmati','Ghee','Ninety Minutes'];
document.querySelector('#track').innerHTML=[...phrases,...phrases,...phrases,...phrases].map((x,i)=>`<span class="${i%2?'':''}">${i%2?`<em>${x}</em>`:x} ◆</span>`).join('');
const stepData=[['Marinate','Yoghurt, chilli and a long night.'],['Parboil','Basmati pulled while it still has bite.'],['Layer','Meat, rice, saffron, then again.'],['Seal','Dough closes every gap.'],['Lift','The lid breaks and the steam rises.']];
document.querySelector('#process').innerHTML=stepData.map((s,i)=>`<figure><img src="${steps[i]}" alt="${s[0]} stage of dum biryani preparation" loading="lazy" decoding="async"><h3 class="serif"><em>0${i+1}</em> ${s[0]}</h3><p>${s[1]}</p></figure>`).join('');
const L=[...document.querySelectorAll('.layer')],I=[...document.querySelectorAll('.info')],W=[...document.querySelectorAll('.word')],S=[...side.children],wrap=document.querySelector('#heroWrap'),ring=document.querySelector('#ring');
const clamp=x=>Math.max(0,Math.min(1,x)), ease=x=>x*x*(3-2*x);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hero=document.querySelector('#hero'),proc=document.querySelector('#process'),story=document.querySelector('#story'),head=document.querySelector('header');
document.querySelector('.big').style.setProperty('--food',`url(../${dishes[0].img})`);
if(still){document.documentElement.classList.add('still');L.forEach((l,i)=>hero.append(l,I[i]))}
const box=document.createElement('div');proc.before(box);box.append(proc);
const tw=document.createTreeWalker(story,NodeFilter.SHOW_TEXT),nodes=[];while(tw.nextNode())nodes.push(tw.currentNode);
nodes.forEach(n=>n.replaceWith(...n.textContent.split(/(\s+)/).map(t=>{if(!t.trim())return t;const e=document.createElement('span');e.textContent=t;return e})));
const words_=[...story.querySelectorAll('span')];
let dist=0,last=0,queued=false;
function size(){
 dist=proc.scrollWidth-document.documentElement.clientWidth;
 const pin=!still&&innerHeight>600&&dist>0;box.classList.toggle('pin',pin);
 box.style.height=pin?`${innerHeight+dist}px`:'';if(!pin)dist=0;else dist=proc.scrollWidth-proc.clientWidth;
 render();
}
function render(){
 queued=false;
 head.classList.toggle('off',scrollY>last&&scrollY>100);last=scrollY;
 if(still)return;
 const p=clamp((scrollY-wrap.offsetTop)/(wrap.offsetHeight-innerHeight)),pos=p*(dishes.length-1),idx=Math.round(pos);
 ring.style.setProperty('--p',p);
 dishes.forEach((_,i)=>{
  const local=pos-i,enter=ease(clamp(1-Math.abs(local)/.9)),text=ease(clamp((.5-Math.abs(local))/.3));
  L[i].style.opacity=enter;L[i].style.visibility=enter?'visible':'hidden';
  L[i].style.transform=`translateY(${local*-7}svh) scale(${.9+enter*.13})`;
  L[i].style.filter=innerWidth>767&&enter<1?`blur(${(1-enter)*10}px)`:'';
  for(const el of [I[i],W[i]]){el.style.opacity=text;el.style.transform=`translateY(${local*-50}px)`}
  I[i].setAttribute('aria-hidden',i!==idx);S[i].className=i===idx?'on':'';
 });
 if(box.classList.contains('pin'))proc.scrollLeft=clamp(-box.getBoundingClientRect().top/(box.offsetHeight-innerHeight))*dist;
 const r=story.getBoundingClientRect(),sp=clamp((innerHeight*.8-r.top)/(r.height*.8));
 words_.forEach((w,i)=>w.style.opacity=i/words_.length<sp?1:.15);
}
S.forEach((el,i)=>{el.tabIndex=0;el.setAttribute('role','button');
 const go=()=>scrollTo({top:wrap.offsetTop+(wrap.offsetHeight-innerHeight)*i/(dishes.length-1)});
 el.onclick=go;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}});
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(render)}},{passive:true});
addEventListener('resize',size);addEventListener('load',size);size();

if(!still){
const cv=document.createElement('canvas');cv.id='food';cv.setAttribute('aria-hidden','true');document.querySelector('#layers').after(cv);
const g=cv.getContext('2d'),art=[];
dishes.forEach((d,n)=>{const im=new Image();im.onload=()=>{
 const soft=document.createElement('canvas');soft.width=40;soft.height=60;soft.getContext('2d').drawImage(im,0,0,40,60);
 const c=document.createElement('canvas');c.width=130;c.height=195;const x=c.getContext('2d');x.drawImage(im,0,0,130,195);
 const a=x.getImageData(0,0,130,195).data,dots=[];
 for(let k=0;k<a.length;k+=4)if(a[k+3]>90&&Math.max(a[k],a[k+1],a[k+2])>55){const i=k/4;
  dots.push({x:(i%130+Math.random())/130-.5,y:(Math.floor(i/130)+Math.random())/195-.5,c:`rgb(${a[k]*.68+77|0},${a[k+1]*.68+69|0},${a[k+2]*.68+54|0})`,r:Math.random(),p:Math.random()*6.28,s:.5+Math.random()*.8})}
 dots.sort(()=>Math.random()-.5);art[n]={im,soft,dots:dots.slice(0,innerWidth<640?3000:7000)}};im.src=d.img});
let now=0;
function mist(d,v,t,cx,cy,w,h){ // v: 0 = solid dish, 1 = fully evaporated
 if(!d||v>=1)return;
 const sharp=1-ease(clamp(v/.6)),fog=Math.sin(Math.PI*clamp(v/.9)),grow=1+ease(v)*.07,lift=ease(v)*h*.05;
 const put=(img,al)=>{if(al<.01)return;g.globalAlpha=al;g.drawImage(img,cx-w*grow/2,cy-h*grow/2-lift,w*grow,h*grow)};
 put(d.im,sharp);put(d.soft,fog*.42);
 if(v<=0)return;
 g.globalCompositeOperation='lighter';
 for(const o of d.dots){
  const e=clamp((v-(o.y+.5)*.3-Math.sin(o.x*7)*.035-o.r*.07)/.58);if(e<=0||e>=1)continue;
  const m=ease(e),sway=Math.sin(o.y*8+m*3+t/1600)*.11+Math.cos(o.x*6+m*2+t/2100)*.05;
  g.globalAlpha=Math.sin(Math.PI*Math.min(1,e*1.08))*(1-e*.5)*.9;g.fillStyle=o.c;
  const z=(o.s+.35)*(1-m*.45);
  g.fillRect(cx+o.x*w*(1+m*.12)+sway*m*w,cy+o.y*h-m*e*h*(.2+o.r*.14),z,z);
 }
 g.globalCompositeOperation='source-over';
}
function frame(t){
 requestAnimationFrame(frame);
 if(scrollY>wrap.offsetTop+wrap.offsetHeight)return;
 const W_=cv.clientWidth,H=cv.clientHeight,r=Math.min(devicePixelRatio,1.5);
 if(cv.width!==Math.round(W_*r)){cv.width=Math.round(W_*r);cv.height=Math.round(H*r)}
 g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,W_,H);
 const target=clamp((scrollY-wrap.offsetTop)/(wrap.offsetHeight-innerHeight))*(dishes.length-1);
 now+=(target-now)*.065;
 const i=Math.min(dishes.length-2,Math.floor(now)),q=clamp((now-i-.18)/.64);
 const phone=W_<640,short=H<520;
 const h=(phone?H*.5:short?H*.82:H*.76)*(1+Math.sin(t/1800)*.01),w=h*2/3,cx=short?W_*.72:W_/2,cy=(phone?H*.33:short?H*.5:H*.43)+Math.sin(t/1400)*4;
 mist(art[i],clamp(q/.7),t,cx,cy,w,h);
 mist(art[i+1],1-clamp((q-.24)/.76),t,cx,cy,w,h);
 g.globalAlpha=1;
}
requestAnimationFrame(frame);
}

const big=document.querySelector('.big'),zoom=document.createElement('div');zoom.id='zoom';big.before(zoom);zoom.append(big);big.innerHTML='<b>BIRIYANI</b>';
const pop=new Image(),fill=new Image();pop.src=fill.src=dishes[0].img;pop.alt='Chicken dum biryani';fill.alt='';pop.className='pop';fill.className='pop fill';big.append(pop);
const word=big.querySelector('b'),outBack=x=>1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2),span=(q,a,b)=>clamp((q-a)/(b-a));
let q=0,goal=0,run=false;
function paint(){
 q+=(goal-q)*.085;if(Math.abs(goal-q)<.0005)q=goal;
 const g=ease(span(q,0,.46));
 word.style.transform=`scale(${.45+.45*ease(span(q,0,.18))+Math.pow(span(q,.18,.5),2.4)*7})`;
 word.style.opacity=1-ease(span(q,.36,.5));
 fill.style.opacity=ease(span(q,.3,.44))*(1-ease(span(q,.48,.66)));
 fill.style.transform=`translate(-50%,-50%) scale(${1.4+g*1.2})`;
 const inP=span(q,.44,.68),down=ease(span(q,.68,.95)),k=(.25+1.2*outBack(inP))*(1-down)+down;
 pop.style.opacity=ease(span(q,.44,.54));
 pop.style.transform=`translate(-50%,-50%) translateY(${(1-ease(inP))*10}svh) rotate(${(1-ease(inP))*-10}deg) scale(${k})`;
 if(q!==goal)requestAnimationFrame(paint);else run=false;
}
function grow(){if(still)return;const r=zoom.getBoundingClientRect();goal=clamp((innerHeight*.5-r.top)/(r.height-innerHeight*.5));if(!run){run=true;requestAnimationFrame(paint)}}
addEventListener('scroll',grow,{passive:true});grow();size();
