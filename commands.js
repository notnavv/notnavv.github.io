const menu=document.createElement('dialog')
menu.setAttribute('aria-label','Quick navigation')
menu.innerHTML='<form method="dialog"><input aria-label="Search commands" placeholder="Search projects and pages…" autocomplete="off"><button>Esc</button></form><div class="results"></div><output aria-live="polite"></output>'
const trigger=document.createElement('button')
trigger.className='command'
trigger.textContent=navigator.platform.includes('Mac')?'⌘ K':'Ctrl K'
trigger.setAttribute('aria-label','Open command palette')
document.querySelector('header').append(trigger)
document.body.append(menu)
const input=menu.querySelector('input')
const results=menu.querySelector('.results')
const message=menu.querySelector('output')
const home=document.querySelector('#home')
const commands=[
 ['Home','index.html'],['Experience','index.html#experience'],['Projects','index.html#work'],['Extracurriculars','index.html#extracurriculars'],
 ['NutriHall','nutrihall.html'],['Bullets','bullets.html'],
 ['UCLA Football','index.html#football'],['BonLeven Healthcare','index.html#bonleven'],['SoundSpy','index.html#project-3'],
 ['Art.Ificial','index.html#artificial'],
 ...['Tinder for Food','Outfit Generator','What Makes Short-Form Content Go Viral'].map((name,i)=>[name,'index.html#project-'+(i+5)]),
 ['Now','now.html'],['Writing','writing.html'],['Resume','resume.html'],['GitHub','https://github.com/notnavv'],
 ['Copy email',async()=>{
   try{await navigator.clipboard.writeText('adharia9@ucla.edu');message.textContent='✓ Email copied'}
   catch{message.textContent='adharia9@ucla.edu'}
 }],
 ...(home&&!document.querySelector('header button').hidden?[['Replay intro',()=>{menu.close();document.querySelector('header button').click()}]]:[])
]
let selected=0
function select(n){
 const rows=results.children
 if(!rows.length)return
 selected=(n+rows.length)%rows.length
 for(const row of rows) row.classList.toggle('chosen',row===rows[selected])
 rows[selected].scrollIntoView({block:'nearest',behavior:'instant'})
}
function render(){
 results.replaceChildren()
 for(const [name,action] of commands){
   if(!name.toLowerCase().includes(input.value.trim().toLowerCase()))continue
   const row=document.createElement(typeof action==='string'?'a':'button')
   row.textContent=name
   if(typeof action==='string'){
     row.href=home&&action.startsWith('index.html#')?action.slice(10):action
     row.onclick=()=>{
       menu.close()
       if (home && row.hash) openGroup(row.hash)
     }
   }else row.onclick=action
   results.append(row)
 }
 message.textContent=results.children.length?'':'No matching commands'
 select(0)
}
trigger.onclick=()=>{
 menu.showModal()
 input.value=''
 render()
 input.focus()
}
input.oninput=render
input.onkeydown=e=>{
 if(e.key==='Enter'){e.preventDefault();results.children[selected]?.click()}
 if(['ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault()
   select(selected+(e.key==='ArrowDown'?1:-1))
 }
}
menu.onclick=e=>{if(e.target===menu)menu.close()}
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
   e.preventDefault()
   if(menu.open)menu.close()
   else trigger.click()
 }
})

function openGroup(hash) {
  const target = document.getElementById(hash.slice(1))
  const section = target?.closest('section')?.querySelector('details.section-group')
  if (section) section.open = true
  const group = target?.closest('details.club')
  if (group) group.open = true
}
document.querySelectorAll('.jump a').forEach(link => {
  link.addEventListener('click', () => openGroup(link.hash))
})
window.addEventListener('hashchange', () => openGroup(location.hash))
openGroup(location.hash)
