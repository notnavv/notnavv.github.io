const calm = matchMedia('(prefers-reduced-motion: reduce)')
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const shadow='<ellipse cx="150" cy="157" rx="73" ry="6" fill="#161414" opacity=".55"/>'
const drawings={
gaming:shadow+`<g class="shell">
<circle cx="150" cy="91" r="53" fill="#292229"/>
<path fill="#eee9e1" d="M97 96h106a53 53 0 0 1-106 0"/>
<path fill="#b6b7bf" d="M101 111q49 49 98 0a53 53 0 0 1-98 0"/>
<g class="lid"><path fill="#eb5145" d="M97 86a53 53 0 0 1 106 0Z"/>
<path fill="#b93639" d="M97 86q90-5 88-40 18 14 18 40Z"/>
<path stroke="#ffc5ad" stroke-width="7" fill="none" d="M111 66q6-14 21-20"/>
<circle cx="150" cy="91" r="18" fill="#201f26"/><circle cx="150" cy="91" r="12" fill="ivory"/><circle cx="150" cy="91" r="8" stroke="#bfb8c1" fill="white"/></g>
</g><g class="stars" fill="#d3aaff">${[[76,63],[218,109],[198,33],[111,115]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0-12L3-3 10 0 3 3 0 12-3 3-10 0-3-3Z"/>`).join('')}</g>`,
swimming:`<defs><linearGradient id="pool" x2="1" y2="0"><stop stop-color="#238baf" stop-opacity="0"/><stop offset=".5" stop-color="#238baf" stop-opacity=".45"/><stop offset="1" stop-color="#238baf" stop-opacity="0"/></linearGradient></defs>
<path d="M9 32h282v118H9z" fill="url(#pool)"/>
${[33,149].map(y=>`<path d="M21 ${y}h258" stroke="#89deee" stroke-width="5" stroke-dasharray="5 5"/><path d="M21 ${y}h258" stroke="#317cbe" stroke-width="5" stroke-dasharray="5 35"/>`).join('')}
<g class="wake" stroke="#99deef" stroke-width="2" fill="none">${repeat(6,i=>`<path d="M${36+i%3*40} ${53+i*15}h${i%2?22:14}"/>`)}</g>
<g class="body"><g stroke="#ce906d" stroke-width="9"><path class="leg" d="M123 85l-42-2-7-3"/><path class="leg" d="M123 96l-42 2-7 3"/></g>
<path fill="#323955" d="M143 80v21h-32V80Z"/><path fill="#e2a77c" d="M135 81l41-7q15 17 0 33l-41-7Z"/>
<g stroke="#edb68a" stroke-width="10" fill="none"><path class="arm" d="M174 78L131 62"/><path class="arm" d="M174 103L131 119"/></g>
<circle cx="194" cy="90" r="14" fill="#e8ae82"/><path fill="#ffae49" d="M196 76a14 14 0 0 1 0 28Z"/>
<path stroke="#193952" stroke-width="5" stroke-dasharray="5 4" d="M194 83v15"/><path stroke="#8fe6f6" d="M194 84v2m0 7v2"/></g>`,
music:shadow+`<g class="disc"><circle cx="144" cy="88" r="67" fill="#101011" stroke="#625958"/>
${repeat(15,i=>`<circle cx="144" cy="88" r="${26+i*2.6}" stroke="#393538" fill="none" stroke-width=".8"/>`)}
<path d="M85 65l33 11-20-29M202 114l-33-15 22 30" fill="#f9e5c9" opacity=".17"/>
<circle cx="144" cy="88" r="24" fill="#c5cf91"/><text x="144" y="81" fill="#222" style="font-size:8px">SIDE A</text><circle cx="144" cy="88" r="4" fill="#171616"/></g>
<g class="needle"><path d="M231 45v62l-16 18" stroke="#d3caca" stroke-width="5" fill="none"/><path d="M218 121l-8 9" stroke="#eee2cf" stroke-width="10"/></g><circle cx="231" cy="45" r="12" fill="#77716a"/><circle cx="231" cy="45" r="7" fill="#ded0c0"/>`,
sports:`<path d="M32 151h235M251 40v79" stroke="#719bff" stroke-width="5"/><path d="M208 80l7 27h23l8-27m-34 2 23 25m5-25-24 25" stroke="#eee" fill="none" stroke-width="2"/>
<path d="M205 80h46" stroke="#ff803a" stroke-width="5"/><rect x="89" y="158" width="122" height="19" rx="4" fill="#19191c"/><text x="150" y="171" fill="#fba05c" class="score" style="font-size:10px;text-anchor:middle">NYK 99 · PHI 101</text>
<g class="ball"><circle cx="53" cy="126" r="20" fill="#ff8738"/><path d="M33 126h40m-20-20v40m-13-35q19 15 0 30m26-30q-19 15 0 30" stroke="#512b25" stroke-width="2" fill="none"/></g>`,
sneakers:shadow+`<path fill="#c7e3ed" d="M42 111l8-45 41 5 30-21 61 42 63 9q15 1 17 25l-11 9H48Z"/>
<path fill="#5991bf" d="M44 124L48 65l31 13 31 47ZM109 57l14-12 68 44-11 13ZM176 124l17-29 56 5 12 13-61-3-4 14Z"/>
<path fill="#eb544a" d="M48 66l27 8-4 12-26-5Z"/>
<path class="swoosh" fill="#254970" d="M62 80l102 18q14 2 17-8c2 19-12 24-24 20Z"/>
<path stroke="#f8f3df" stroke-width="6" d="M112 70l25-7m-14 16 24-7m-11 15 22-7m-9 16 21-8"/>
<path fill="#fcf4e2" d="M40 118q128 9 221-1l-3 15-14 5H47Z"/><path stroke="#90b9d3" stroke-width="6" d="M46 137h196l13-4"/>
<text x="65" y="111" fill="#fbe078">?</text>`,
fashion:shadow+`<g stroke="#19191a" stroke-width="2"><path fill="#e8ad82" d="M139 33h22v22h-22Z"/><circle fill="#e3a27c" cx="150" cy="27" r="15"/>
<path fill="#1a1717" d="M135 30q-6-20 4-18 6-10 12-3 16-3 14 19l-8-8-13 6-3-4Z"/>
<path fill="#f5e9dc" d="M125 143h20v10h-29q0-6 9-10m31 0h20l9 10h-29Z"/>
<path stroke="#dd9872" stroke-width="10" d="M112 75l-4 27m80-27 4 27"/>
<g class="bottom"></g><g class="topper"></g></g>`
}
const tops=[
 '<path fill="#7f96ac" d="M136 44l-22 7-14 42 16 5 10-24-2 19h52l-2-19 10 24 16-5-14-42-22-7q-14 12-28 0Z"/><path d="M150 50v43m-19-12 9-7m20 0 9 7"/>',
 '<path fill="#eee5cf" d="M136 44l-23 7-12 23 19 6 4-8-2 25h56l-2-25 4 8 19-6-12-23-23-7q-14 17-28 0Z"/><path stroke="#9a504d" stroke-width="6" d="M128 68h44"/>',
 '<path fill="#886051" d="M128 51q-10-15 8-15l14 12 14-12q18 0 8 15l15 5 12 39-17 4-9-24 3 22h-52l3-22-9 24-17-4 12-39Z"/><path fill="none" d="M135 85l6-7h18l6 7m-21-31v11m12-11v11"/>'
]
const pants=[
 '<path fill="#515052" d="M125 85h50l4 61h-24l-5-40-5 40h-24Z"/>',
 '<path fill="#b9a989" d="M125 85h50l7 61h-24l-8-40-8 40h-24Z"/><path d="M122 109h15v13h-16m57-13h-15v13h16" fill="none"/>',
 '<path fill="#435e7a" d="M125 85h50l10 61h-30l-5-36-5 36h-30Z"/><path d="M130 99l-5 43m45-43 5 43" stroke="#7692a8"/>'
]
for(const card of document.querySelectorAll('.collection article')){
 const key=card.id,button=card.querySelector('button'),svg=button.querySelector('svg'),note=card.querySelector('output')
 svg.innerHTML=drawings[key]
 if(key==='gaming'){
   const sprite=new Image()
   sprite.onload=()=>{
     const image=document.createElementNS(svg.namespaceURI,'image')
     // Center the visible sprite, accounting for the transparent top margin.
     for(const [name,value] of Object.entries({href:sprite.src,x:47,y:-44,width:200,height:200,class:'gengar'})){
       image.setAttribute(name,value)
     }
     svg.insertBefore(image,svg.querySelector('.stars'))
   }
   sprite.src='images/gengar.png'
 }
 const find=s=>svg.querySelector(s)
 let interval,step=0,strokeFrame
 const originalNote=note.innerHTML
 function outfit(){
   find('.topper').innerHTML=tops[step%3]
   find('.bottom').innerHTML=pants[Math.floor(step/2)%3]
   note.querySelector('span').textContent=['Zip jacket','Striped tee','Hoodie'][step%3]+' + '+['trousers','cargos','jeans'][Math.floor(step/2)%3]
   step++
 }
 if(key==='fashion')outfit()
 function stop(){
   clearInterval(interval)
   cancelAnimationFrame(strokeFrame)
   if(key==='swimming')svg.innerHTML=drawings.swimming
   svg.getAnimations({subtree:true}).forEach(a=>a.cancel())
   card.classList.remove('playing')
   button.setAttribute('aria-pressed','false')
 }
 calm.addEventListener('change',stop)
 button.onclick=()=>{
  if(key==='sports')stop()
  if(card.classList.contains('playing') && !(calm.matches&&key==='fashion')){stop();return}
  card.classList.add('playing')
  button.setAttribute('aria-pressed','true')
  note.hidden=false
  if(key==='fashion'){
   outfit()
   if(!calm.matches)interval=setInterval(()=>{
    outfit()
    for(const s of ['.topper','.bottom'])find(s).animate([{opacity:.3,transform:'translateY(-3px)'},{opacity:1,transform:'translateY(0)'}],{duration:200})
   },1150)
   note.setAttribute('aria-live','off')
  }
  if(key==='sports'){
   const sport=step++%3
   svg.innerHTML=drawings.sports
   note.innerHTML=originalNote
   if(sport){
    const football=sport===1
    note.innerHTML=football?'<small>Football</small><span>I’m a New York Giants fan.</span>':'<small>Tennis</small><span>Four years of high school tennis and three sectional titles.</span>'
    svg.innerHTML=shadow+(football?
     '<g><g transform="translate(150 90) rotate(-28) scale(.62) translate(-150 -90)"><path fill="#a75536" stroke="#522820" stroke-width="3" d="M65 90Q150-8 235 90Q150 188 65 90Z"/><path d="M92 65q-7 25 0 50m116-50q7 25 0 50" stroke="ivory" stroke-width="10" fill="none"/><path d="M120 79h60M130 71v16m10-16v16m10-16v16m10-16v16m10-16v16" stroke="ivory" stroke-width="4"/></g></g>':
     '<g><circle cx="150" cy="91" r="52" fill="#c7df56"/><path d="M114 54q55 36 0 74m72-74q-55 36 0 74" fill="none" stroke="ivory" stroke-width="5"/></g>')
    const ball=find('g')
    ball.style.transformOrigin='150px 90px'
    if(!calm.matches)ball.animate(football?[{translate:'-80px 20px',rotate:'-60deg'},{translate:'0 0',rotate:'0deg'}]:[{translate:'0 -40px'},{translate:'0 10px'},{translate:'0 -12px'},{translate:'0 0'}],{duration:650,easing:'ease-out'})
    button.setAttribute('aria-pressed','false')
    card.classList.remove('playing')
    return
   }
   const label=find('.score')
   label.textContent='NYK 99 · PHI 101'
   if(calm.matches){label.textContent='NYK 102 · PHI 101';return}
   const frames=Array.from({length:41},(_,i)=>{
    const t=i/40
    return {transform:'translate('+(174*t)+'px,'+(-46*t-222*t*(1-t))+'px) rotate('+(540*t)+'deg)',offset:.75*t}
   })
   find('.ball').style.transformOrigin='53px 126px'
   frames.push({transform:'translate(174px,2px) rotate(620deg)',offset:1})
   const flight=find('.ball').animate(frames,{duration:1150,easing:'linear',fill:'forwards'})
   flight.onfinish=()=>{
    label.textContent='NYK 102 · PHI 101'
    label.animate([{opacity:.15},{opacity:1}],{duration:300})
    button.setAttribute('aria-pressed','false')
    card.classList.remove('playing')
    flight.cancel()
   }
  }
  if(key==='swimming'&&!calm.matches){
   const loop=(el,frames,duration,delay=0)=>el.animate(frames,{duration,delay,iterations:Infinity,easing:'linear'})
   const arms=svg.querySelectorAll('.arm'), legs=svg.querySelectorAll('.leg')
   const start=performance.now()
   function stroke(now){
    const t=(now-start)/1850
    const blend=Math.min(1,t*3)
    arms.forEach((arm,i)=>{
     // Project a straight recovery above the water and a bent underwater pull.
     const phase=(t+i*.5)*Math.PI*2
     const side=i?1:-1, y=i?103:78
     const reach=-Math.cos(phase), pull=Math.max(0,-Math.sin(phase))
     const x=174+45*reach, spread=8+pull*20
     const elbowX=153+blend*(21+reach*22+pull*10)
     const elbowY=y+side*(8+blend*(pull*22-4))
     arm.setAttribute('d',`M174 ${y} L${elbowX} ${elbowY} L${131+blend*(x-131)} ${y+side*(16+blend*(spread-16))}`)
     arm.style.opacity=1-.42*pull*blend
     const kick=Math.sin(phase*3)*blend
     const hip=i?96:85
     legs[i].setAttribute('d',`M123 ${hip}l-23 ${side*2} l${-22+kick*4} ${side*2} l-7 ${side*2}`)
    })
    strokeFrame=requestAnimationFrame(stroke)
   }
   strokeFrame=requestAnimationFrame(stroke)
   loop(find('.wake'),[{translate:'32px 0',opacity:0},{opacity:1},{translate:'-30px 0',opacity:0}],1000)
   loop(find('.body'),[{translate:'0 0'},{translate:'10px 0'},{translate:'0 0'}],1650)
  }
 }
}
