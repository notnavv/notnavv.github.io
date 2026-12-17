const el=id=>document.getElementById(id)
const quiet=matchMedia('(prefers-reduced-motion: reduce)')
const sky=el('sky'), radar=el('radar')
const view=sky.getContext('2d'), map=radar.getContext('2d')
const points=[[58,53],[143,128],[197,44],[269,151],[322,76]]
const ship={x:37,y:153,angle:-1}
let target,stars,speed=1,flightFrame,previous
const hint=el('flight').textContent
function resetFlight(){
 Object.assign(ship,{x:37,y:153,angle:-1})
 target=null
 stars=points.map(([x,y])=>({x,y,hit:false}))
 el('score').textContent='0 / 5 stars'
 el('flight').textContent=hint
 render()
}
function render(){
 const gradient=view.createLinearGradient(0,0,0,216)
 ;['#151931','#443874','#ba6684','#ffa476'].forEach((c,i)=>gradient.addColorStop(i/3,c))
 view.fillStyle=gradient;view.fillRect(0,0,360,216)
 for(let i=0;i<99;i++){
  view.fillStyle=i%4?'#fff7d777':'#fff9e8'
  view.fillRect((i*137)%360,(i*i*59)%164,1,1)
 }
 view.fillStyle='#ffb882';view.beginPath();view.arc(92,164,39,0,Math.PI*2);view.fill()
 for(let j=0;j<3;j++){
  view.fillStyle=['#91506d','#4e335a','#211e3e'][j]
  for(let x=0;x<360;x+=3){
   const y=175+j*15+Math.sin(x*.038+j*8)*10+Math.sin(x*.09+j)*4
   view.fillRect(x,Math.round(y/3)*3,3,60)
  }
 }
 map.fillStyle='#102429';map.fillRect(0,0,240,180)
 map.fillStyle='#204046'
 for(let x=0;x<240;x+=24)map.fillRect(x,0,1,180)
 for(let y=0;y<180;y+=20)map.fillRect(0,y,240,1)
 map.strokeStyle='#4e807d';map.setLineDash([3,4]);map.beginPath()
 points.forEach(([x,y])=>map.lineTo(x*2/3,y*5/6));map.stroke()
 for(const star of stars){
  const {x,y,hit}=star
  map.fillStyle=hit?'#446365':'#ffdd83';map.fillRect(x*2/3-4,y*5/6-4,8,8)
  if(hit)continue
  view.save();view.fillStyle='#ffed9d';view.shadowColor='#ffcc62';view.shadowBlur=10
  ;[2,4,8,16,8,4,2].forEach((w,i)=>view.fillRect(x-w/2,y-7+i*2,w,2))
  view.restore()
 }
 map.fillStyle='#8dfff4';map.beginPath();map.arc(ship.x*2/3,ship.y*5/6,5,0,7);map.fill()
 view.save();view.translate(ship.x,ship.y);view.rotate(ship.angle)
 view.fillStyle='#ff8259';view.fillRect(-13,-2,target?10:5,4)
 view.fillStyle='#f9efe7';view.beginPath();view.moveTo(12,0);view.lineTo(-8,-8);view.lineTo(-5,0);view.lineTo(-8,8);view.fill()
 view.fillStyle='#53ccf4';view.fillRect(-2,-2,5,4);view.restore()
}
function fly(time){
 flightFrame=null
 const dx=target.x-ship.x,dy=target.y-ship.y
 const distance=Math.hypot(dx,dy)
 const step=quiet.matches?distance:Math.min(distance,Math.min(40,time-previous)*.19*speed)
 previous=time
 ship.angle=Math.atan2(dy,dx)
 ship.x+=Math.cos(ship.angle)*step;ship.y+=Math.sin(ship.angle)*step
 if(step>=distance)target=null
 for(const s of stars){
  if(s.hit||Math.hypot(s.x-ship.x,s.y-ship.y)>16)continue
  s.hit=true
  const n=stars.filter(s=>s.hit).length
  el('score').textContent=n+' / 5 stars'
  if(n===5){el('flight').textContent='All five stars collected! Restart to fly again.';target=null}
 }
 render()
 if(target)flightFrame=requestAnimationFrame(fly)
}
function steer(x,y){
 target={x:Math.max(10,Math.min(350,x)),y:Math.max(10,Math.min(206,y))}
 if(!flightFrame){previous=performance.now();flightFrame=requestAnimationFrame(fly)}
}
for(const screen of [sky,radar]){
 screen.onclick=e=>{
  const r=screen.getBoundingClientRect()
  steer((e.clientX-r.left)*360/r.width,(e.clientY-r.top)*216/r.height)
 }
}
sky.onkeydown=e=>{
 const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key]
 if(!dir)return
 e.preventDefault()
 steer(ship.x+dir[0]*15,ship.y+dir[1]*15)
}
el('restart').onclick=()=>{cancelAnimationFrame(flightFrame);flightFrame=null;resetFlight()}
el('layout').onclick=()=>{
 const stacked=el('displays').classList.toggle('stacked')
 el('layout').textContent=stacked?'Side by side':'Stack screens'
 el('layout').setAttribute('aria-pressed',stacked)
}
el('swap').onclick=()=>el('displays').classList.toggle('swapped')
el('speed').onclick=()=>{
 speed=speed===1?2:1
 el('speed').textContent=speed+'× Speed'
 el('speed').setAttribute('aria-pressed',speed===2)
}
resetFlight()

const keys=[], swatches=['#ffab87','#e78fbe','#bfa1ff','#72ceff','#79edc1']
let color=swatches[0], mode='Paint', dragging=false
const instructions=el('instructions').textContent
const rows=['1 2 3 4 5 6 7 8 9 0 - = ⌫','Tab Q W E R T Y U I O P [ ]','Caps A S D F G H J K L ; ↵','⇧ Z X C V B N M , . / ⇧','Ctrl ⌥ ⌘ Space ⌘ ⌥ ← ↑ ↓ →']
function light(key,value){key.style.setProperty('--light',value)}
function defaults(){
 keys.forEach((key,i)=>light(key,swatches[Math.floor(i/13)]))
}
function activate(key){
 if(mode==='Paint'){light(key,color);return}
 const x=key.offsetLeft+key.offsetWidth/2,y=key.offsetTop
 for(const k of keys){
  k.getAnimations().forEach(a=>a.cancel())
  const delay=mode==='Wave'?k.offsetLeft*.7:Math.hypot(k.offsetLeft+k.offsetWidth/2-x,k.offsetTop-y)*.85
  if(quiet.matches){light(k,k===key?color:swatches[(k.cell+1)%5]);continue}
  k.animate([{background:color,color:'#28242a',boxShadow:'0 0 22px '+color},{background:'#2b282c'}],{delay,duration:460,easing:'ease-out'})
 }
}
rows.forEach(row=>{
 const line=document.createElement('div')
 line.className='keyrow';el('keys').append(line)
 for(const label of row.split(' ')){
  const k=document.createElement('button')
  k.textContent=label;k.cell=keys.length
  k.style.setProperty('--units',label==='Space'?5:label.length>1||'⌫↵⇧'.includes(label)?1.6:1)
  line.append(k);keys.push(k)
  k.onpointerdown=e=>{dragging=true;activate(k)}
  k.onclick=e=>{if(!e.detail)activate(k)}
 }
})
el('keys').onpointermove=e=>{
 if(!dragging||mode!=='Paint')return
 const key=document.elementFromPoint(e.clientX,e.clientY)
 if(keys.includes(key))light(key,color)
}
for(const event of ['pointerup','pointercancel','blur'])window.addEventListener(event,()=>dragging=false)
function selectColor(c){
 color=c
 Array.from(el('colors').children).forEach((button,i)=>button.setAttribute('aria-pressed',swatches[i]===c))
}
swatches.forEach((c,i)=>{
 const button=document.createElement('button')
 button.setAttribute('aria-label',['Peach','Pink','Lilac','Blue','Mint'][i])
 button.style.setProperty('--swatch',c);button.onclick=()=>selectColor(c)
 el('colors').append(button)
})
function selectMode(button){
 mode=button.textContent
 for(const b of el('modes').children)b.setAttribute('aria-pressed',b===button)
 el('instructions').textContent=mode==='Paint'?instructions:'Tap a key to send a '+mode.toLowerCase()+' across the keyboard.'
 if(mode!=='Paint')activate(keys[32])
}
for(const b of el('modes').children)b.onclick=()=>selectMode(b)
el('clear').onclick=()=>{
 keys.forEach(k=>k.getAnimations().forEach(a=>a.cancel()))
 defaults();selectColor(swatches[0]);selectMode(el('modes').firstElementChild)
}
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.key.length!==1||e.key===' '||e.repeat)return
 const key=keys.find(k=>k.textContent===e.key.toUpperCase())
 if(key && key.getBoundingClientRect().top>0 && key.getBoundingClientRect().bottom<innerHeight)activate(key)
})
defaults();selectColor(color)
