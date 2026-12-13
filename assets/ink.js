;(()=>{
const logo=document.querySelector('#dust'),g=logo.getContext('2d'),replay=document.querySelector('#again')
const ink='#244964',rose='#c37c90',W=390,H=183,P=85
const mask=document.createElement('canvas');mask.width=W*2;mask.height=H*2
const ctx=mask.getContext('2d');ctx.scale(2,2)
const strokes=[];let pen=0
const orderMap=new Uint16Array(W*H)
let state=290,rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
function stroke(start,parts,pink=false){
 let [x,y,w]=start,points=[]
 for(const [a,b,c,d,e,f,end,count] of parts){
 for(let j=0;j<count;j++){
 let t=j/count,u=1-t,calc=(x,a,c,e)=>u*u*u*x+3*u*u*t*a+3*u*t*t*c+t*t*t*e
 points.push([calc(x,a,c,e),calc(y,b,d,f),w+(end-w)*t])
 }
 x=e;y=f;w=end
 }
 points.push([x,y,w]);const strands=[];strokes.push({points,strands,pink})
 for(const [x,y,w] of points){
  pen++
  const radius=Math.ceil(w*.63)+3
  for(let yy=Math.max(0,Math.floor(y-radius));yy<=Math.min(H-1,y+radius);yy++){
   for(let xx=Math.max(0,Math.floor(x-radius));xx<=Math.min(W-1,x+radius);xx++){
    if((xx-x)**2+(yy-y)**2<=radius*radius&&!orderMap[yy*W+xx])orderMap[yy*W+xx]=pen
   }
  }
 }
 for(let i=0;i<86;i++){
 let k=(i/85-.5)*2,edge=Math.abs(k),phase=rand()*7,off=rand()*.12
 let shade=rand(),width=(.32+rand()*.55)*(edge>.78?.55:1)
 ctx.strokeStyle=pink?(shade<.4?'#b8627b':'#d08b9c'):shade<.14?'#52758b':shade<.43?'#173a52':'#254e69'
 ctx.globalAlpha=(.42+rand()*.52)*(edge>.84?.58:1)
 ctx.lineWidth=width;ctx.beginPath();const coords=[];strands.push({color:ctx.strokeStyle,alpha:ctx.globalAlpha,width,coords})
 let gap=false
 for(let j=0;j<points.length;j++){
 const [x,y,w]=points[j],s=j/points.length
 let z=k*w*(.53+.028*Math.sin(j*.14+phase))+.13*Math.sin(j*.55+phase)
 const X=x+z+.21*Math.cos(phase+j*.26),Y=y+z*.36+Math.sin(j*.21+phase)*.26
 if(s<off*edge**3||1-s<off*edge**3||edge>.7&&Math.sin(phase*5+j*.11)>.92){coords.push(null);gap=true;continue}
 coords.push([X,Y]);if(gap||!j)ctx.moveTo(X,Y);else ctx.lineTo(X,Y)
 gap=false
 }
 ctx.stroke()
 }
 ctx.globalAlpha=1
}
stroke([9,98,.4],[[14,74,64,19,78,23,6,60],[84,24,66,56,53,80,19,56],[37,108,19,133,10,144,.2,53]])
stroke([30,126,2],[[73,66,109,18,118,24,6,74],[121,30,91,81,83,105,18,65],[77,120,85,116,95,100,3,26],[121,63,161,11,175,15,6,63],[182,21,140,77,133,107,22,71],[128,133,143,130,175,90,.2,56]])
stroke([190,72,3],[[192,76,174,100,173,111,15,36],[171,128,198,104,214,86,.4,40]])
stroke([203,42,1],[[210,48,201,55,194,58,13,22],[193,59,191,60,189,61,.2,8]])
stroke([207,81,.5],[[216,83,243,62,253,70,13,38],[257,75,209,105,203,118,4,52],[202,121,230,105,247,108,16,40],[257,110,263,103,271,93,.5,21]])
stroke([282,66,1],[[282,79,255,106,269,110,16,39],[281,112,318,65,326,62,3,55],[326,69,299,124,276,147,18,72],[251,175,222,177,231,161,4,43],[248,136,332,99,373,87,.15,98]])
stroke([354,106,1],[[363,108,360,119,352,121,16,19],[348,122,347,121,349,116,5,11]],true)
const navInk=$('#signature').getContext('2d');navInk.imageSmoothingQuality='high';navInk.drawImage(mask,0,0,312,146)
const brush=document.createElement('canvas');brush.id='pen';brush.width=820;brush.height=1040;brush.hidden=true;brush.setAttribute('aria-hidden','true');document.body.append(brush)
const b=brush.getContext('2d')
const paper=document.createElement('canvas');paper.width=780;paper.height=366;const pc=paper.getContext('2d');pc.scale(2,2)
let writing=false,penFrame=0,startTime=0,prevX=0,prevY=0,bend=0,angle=.54
const lim=x=>Math.max(0,Math.min(1,x)),smooth=x=>x*x*(3-2*x)
const times=[.66,1.08,.39,.21,.62,.89,.24],gaps=[.32,.115,.105,.18,.12,.11,.2]
let endTime=0
strokes.forEach((s,i)=>{s.start=endTime+gaps[i];s.end=s.start+times[i];endTime=s.end})
function progress(st,n){
 const j=st.drawn
 if(n<=j)return
 for(const {coords,color,width,alpha} of st.strands){
  pc.strokeStyle=color;pc.lineWidth=width;pc.globalAlpha=alpha;pc.beginPath()
  let first=true
  for(let i=j;i<=n;i++){const p=coords[i];if(!p){first=true;continue}if(first)pc.moveTo(...p);else pc.lineTo(...p);first=false}
  pc.stroke()
 }
 st.drawn=n
}
function grad(x1,y1,x2,y2,colors){
 let v=b.createLinearGradient(x1,y1,x2,y2)
 colors.forEach((c,i)=>v.addColorStop(i/(colors.length-1),c));return v
}
const hairs=Array.from({length:88},(_,n)=>[n/43.5-1,rand(),rand(),rand()])
function paintPen(x,y,pressure,lift,pink,alpha){
 const rect=logo.parentElement.getBoundingClientRect(),k=rect.width/W
 brush.style.width=410*k+'px';brush.style.height=520*k+'px'
 brush.style.transform='translate3d('+(rect.left+(x-65)*k)+'px,'+(rect.top+(y-467)*k)+'px,0)'
 b.setTransform(2,0,0,2,130,934);b.clearRect(-65,-467,410,520)
 let vx=x-prevX,vy=y-prevY;prevX=x;prevY=y
 bend+=(Math.max(-11,Math.min(11,vx*.92+vy*.47))-bend)*.35
 angle+=(.49+.08*Math.sin(x/95)+bend*.005-angle)*.21
 alpha*=1-.54*lift;b.globalAlpha=alpha;b.save()
 b.fillStyle='rgba(43,46,49,'+(.085-.07*lift)+')';b.filter='blur('+(4+lift*5)+'px)'
 b.beginPath();b.ellipse(11,0,21+pressure*4,5+pressure*4,-.28,0,Math.PI*2);b.fill();b.restore()
 b.save();b.translate(7*lift,-20*lift);b.rotate(angle)
 const length=52-pressure*13,tip=pressure*10+.22,hue=pink?'#ad536c':'#102739'
 b.save();b.translate(bend,-length)
 const wash=pink?'#b97c90':'#567f9b'
 const sway=6*Math.sin(x*.025+y*.014)+bend*.6
 b.fillStyle=grad(0,1,0,-92,['#2b485e','#486881d4',wash+'75',wash+'27',wash+'00'])
 b.beginPath();b.moveTo(-7,1);b.bezierCurveTo(-7,-39,12+sway,-65,9+sway,-94);b.bezierCurveTo(16+sway,-70,6,-27,7,1);b.fill()
 for(const [k,r,j,z] of hairs){
  let h=32+64*z,base=k*6
  b.beginPath();b.moveTo(base,0)
  b.bezierCurveTo(base,-30,base*1.4+sway+4,-h*.66,base*1.6+9+sway,-h)
  b.lineWidth=.35+r*.48;b.strokeStyle=grad(0,1,0,-h,[wash+'82',wash+'37',wash+'00']);b.stroke()
  if(r>.59){
   let f=(z+(x*.002-y*.001)+1)%1
   b.globalAlpha=alpha*(.15+.41*j)*Math.sin(f*Math.PI)
   b.fillStyle=j>.83?'#cd8a9e':wash
   b.beginPath();b.arc(k*(9+f*12)+sway*f+5*f,-16-78*f,.38+j*.95,0,Math.PI*2);b.fill()
   b.globalAlpha=alpha
  }
 }
 b.fillStyle=grad(-7,0,7,0,['#233e55','#547287','#27445b'])
 b.fillRect(-7,-9,14,10)
 b.fillStyle='#dab3a2';b.fillRect(-7,-7,14,1.1)
 b.restore()
 function thread(t){
 let tx=t*tip,ty=t*tip*-.14
 b.moveTo(tx,ty)
 b.bezierCurveTo(bend*.21+t*(3+pressure*15),-length*.19,bend+t*(12+pressure*3),-length*.54,bend+t*7,-length)
 }
 b.beginPath();thread(-1);b.lineTo(bend+7,-length)
 b.bezierCurveTo(bend+12+pressure*3,-length*.54,bend*.21+3+pressure*15,-length*.19,tip,-tip*.14)
 b.closePath();b.fillStyle=grad(0,0,0,-length,[hue,hue,pink?'#8a5057':'#24303a','#4d6271','#95afbe','#c1d2d9','#748fa3']);b.fill()
 for(const [t,r,j,z] of hairs){
 b.beginPath();thread(t*(1+(z>.95?.115:0)));b.lineWidth=.3+.73*r;b.globalAlpha=alpha*(.18+j*.32)
 b.strokeStyle=grad(0,0,0,-length,[hue,r>.66?'#657681':hue,j>.56?'#a0b6c7':'#213d55',r>.5?'#e4eceb':'#53748b',r>.5?'#bacbd2':'#35536b']);b.stroke()
 }
 b.restore()
 b.globalCompositeOperation='destination-in';b.globalAlpha=1
 b.fillStyle=grad(0,-38,0,-126,['#000','#000d','#0005','#0000']);b.fillRect(-65,-467,410,520)
 b.globalCompositeOperation='source-over'
}
function stopPen(){$('.kicker').classList.remove('writing');replay.inert=false;writing=false;cancelAnimationFrame(penFrame);brush.hidden=true}
function write(){
 if(paused)return
 reset();clear();pc.clearRect(0,0,W,H);strokes.forEach(s=>s.drawn=0)
 writing=true;$('.kicker').classList.add('writing');replay.inert=true;brush.hidden=false;startTime=performance.now();prevX=9;prevY=98
 penFrame=requestAnimationFrame(scriptFrame)
}
function scriptFrame(now){
 if(!writing)return
 const t=(now-startTime)/1000
 if(t>endTime+.48){reset();return}
 let x=0,y=0,w=0,lift=0,pink=false,opacity=lim(t/.2)
 for(let i=0;i<strokes.length;i++){
 const st=strokes[i],points=st.points,n=points.length-1;pink=st.pink
 if(t<st.start){
 const u=lim((t-st.start+gaps[i])/gaps[i]),s=smooth(u)
 const [a,c]=i?strokes[i-1].points.at(-1):[48,42]
 x=a+(points[0][0]-a)*s;y=c+(points[0][1]-c)*s
 lift=i?Math.sin(Math.PI*u)*.51:1-s
 break
 }
 const f=lim((t-st.start)/(st.end-st.start)),v=(.58*f+.42*smooth(f))*n
 const j=Math.floor(v),p=points[j],q=points[Math.min(n,j+1)]
 progress(st,Math.ceil(v));x=p[0]+(q[0]-p[0])*(v-j);y=p[1]+(q[1]-p[1])*(v-j);w=p[2]
 if(t<=st.end)break
 if(i===strokes.length-1){lift=lim((t-endTime)/.36);opacity=1-smooth(lift);x+=lift*38;y-=lift*15}
 }
 clear();g.drawImage(paper,0,0,W,H)
 g.save()
 g.globalCompositeOperation='source-atop'
 for(const st of strokes){
  const duration=st.end-st.start
  if(t<st.start||t>st.end+.82)continue
  g.fillStyle=st.pink?'#813347':'#061829'
  for(let j=0;j<=st.drawn;j+=2){
   const [ax,ay,aw]=st.points[j]
   const wet=lim(1-(t-st.start-duration*j/(st.points.length-1))/.82)
   if(wet<=0)continue
   g.globalAlpha=.29*wet*wet
   g.beginPath();g.arc(ax,ay,aw*.57+.8,0,2*Math.PI);g.fill()
  }
 }
 g.restore()
 if(lift===0&&w>0){g.fillStyle=pink?'#ac5a73':'#132e43';g.beginPath();g.ellipse(x,y,Math.max(1,w*.45),1.25,.27,0,Math.PI*2);g.fill()}
 paintPen(x,y,lim(w/21)*(1-lift),lift,pink,opacity)
 penFrame=requestAnimationFrame(scriptFrame)
}

const pixels=ctx.getImageData(0,0,W*2,H*2).data
let seed=417,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const pts=[]
for(let y=0;y<H*2;y+=4)for(let x=0;x<W*2;x+=4){
 let sum=0
 for(let j=0;j<4;j++)for(let i=0;i<4;i++)sum+=pixels[((y+j)*W*2+x+i)*4+3]||0
 if(sum<280)continue
 let a=x/2+1,b=y/2+1
 pts.push({a,b,x:a,y:b,vx:0,vy:0,q:r(),size:2.15*Math.sqrt(sum/4080),color:a>342&&b>103?rose:ink})
}
let frame=0,visible=true,last=0,birth=-1e5,touched=-1e5,mx=-999,my=-999,down=false,stopped=false
function clear(){g.clearRect(-P,-P,W+P*2,H+P*2)}
function solid(alpha=1){g.globalAlpha=alpha;g.drawImage(mask,0,0,W,H);g.globalAlpha=1}
function resize(){const k=Math.min(2.6,(devicePixelRatio||1)*logo.clientWidth/(W+P*2));logo.width=Math.round((W+P*2)*k);logo.height=Math.round((H+P*2)*k);g.setTransform(k,0,0,k,k*P,k*P);if(!writing)solid();wake()}
function wake(){if(!writing&&!frame&&!paused&&visible&&!document.hidden)frame=requestAnimationFrame(tick)}
function reset(){stopPen();cancelAnimationFrame(frame);frame=0;birth=touched=-1e5;mx=-999;down=false;for(const p of pts){p.x=p.a;p.y=p.b;p.vx=p.vy=0}clear();solid()}
function gather(){
 if(paused)return
 birth=performance.now();touched=-1e5;mx=-999
 for(const p of pts){
 let a=r()*Math.PI*2,dist=20+80*r()
 p.x=p.a+Math.cos(a)*dist+(p.a-197)*.21;p.y=p.b+Math.sin(a)*dist*.74
 p.vx=(p.b-92)*1.8;p.vy=(190-p.a)*1.14;p.delay=.025+1.35*(orderMap[p.b*W+p.a]||pen)/pen+r()*.072
 }
 last=birth;wake()
}
function tick(now){
 frame=0
 if(paused||!visible||document.hidden)return
 let age=(now-birth)/1000,since=(now-touched)/1000,dt=Math.min(.064,Math.max(.001,(now-last)/1000));last=now
 if(age>2.66&&since>1.48){reset();return}
 let pull=since<.23?Math.max(0,1-since/.23):0
 let blend=Math.min(1,Math.max(0,Math.min((age-2.02)/.46,(since-1.02)/.4)))
 clear()
 const steps=Math.ceil(dt*110),h=dt/steps
 for(const p of pts){
 let waiting=age<p.delay&&since>1.5
 if(!waiting){
 for(let j=0;j<steps;j++){
 let dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy),f=d<62?pull*(1-d/62)**2*19500/(d+.8):0
 let k=age<2.6&&since>1.5?107:145
 p.vx+=((p.a-p.x)*k-p.vx*15+f*(dx-.44*dy))*h
 p.vy+=((p.b-p.y)*k-p.vy*15+f*(dy+.44*dx))*h
 p.x+=p.vx*h;p.y+=p.vy*h
 }
 }else{p.x+=dt*p.vx*.12;p.y+=dt*p.vy*.12}
 let dist=Math.abs(p.x-p.a)+Math.abs(p.y-p.b)
 let size=p.size*(dist>5?.52+.45*p.q:1)
 g.globalAlpha=(1-blend)*(waiting?.07+p.q*.22:1)*Math.min(1,Math.max(.02,age*4))
 g.fillStyle=dist>8?(p.q<.21?rose:p.q>.65?'#759bb4':p.color):p.color
 g.fillRect(p.x-size/2,p.y-size/2,size,size)
 }
 solid(blend);wake()
}
const hit=logo.parentElement
function move(e){
 if(writing){if(e.type==="pointerdown")reset();else return}
 if(paused)return
 const box=hit.getBoundingClientRect()
 mx=(e.clientX-box.left)*W/box.width;my=(e.clientY-box.top)*H/box.height;touched=performance.now()
 if(e.type==='pointerdown'){
 down=true
 for(const p of pts){const x=p.x-mx,y=p.y-my,d=Math.hypot(x,y)+.1,s=Math.max(0,1-d/160)*820*(.5+p.q)/d;p.vx+=x*s;p.vy+=y*s}
 }
 wake()
}
hit.onpointermove=move;hit.onpointerdown=move
replay.onclick=write
$('#pause').addEventListener('click',()=>{if(paused)reset();replay.disabled=paused})
new ResizeObserver(resize).observe(hit)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(!visible)reset();else wake()}).observe(hit)
document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();else wake()})
resize();if(!quiet)write();else replay.hidden=true
})()
