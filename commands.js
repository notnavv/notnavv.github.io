const home = document.querySelector('#home')

function openGroup(hash) {
  const target = document.getElementById(hash.slice(1))
  const section = target?.closest('section')?.querySelector('details.section-group')
  if (section) section.open = true
  const group = target?.closest('details.club')
  if (group) group.open = true
}
window.addEventListener('hashchange', () => openGroup(location.hash))
openGroup(location.hash)

const destinations=document.querySelector('.destinations')
if(destinations){
  document.addEventListener('click',event=>{
    if(!destinations.contains(event.target)) destinations.open=false
  })
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape' && destinations.open){
      destinations.open=false
      destinations.querySelector('summary').focus()
    }
  })
  window.addEventListener('pageshow',event=>{
    if(event.persisted) destinations.open=false
  })
  // Keep the outgoing menu out of the page transition.
  window.addEventListener('pageswap',()=>destinations.open=false)
  destinations.addEventListener('toggle',()=>{
    if(home && destinations.open) destinations.scrollIntoView({block:'nearest'})
  })
}
for(const button of document.querySelectorAll('[data-preview]')){
  button.onclick=()=>document.getElementById(button.dataset.preview).showModal()
}
if(home){
  const id=location.hash.slice(1)
  const route={experience:'experience',football:'experience',bonleven:'experience',founder:'experience',work:'projects',artificial:'projects',extracurriculars:'extracurriculars'}[id]
  if(typeof route==='string'||/^project-[1-7]$/.test(id))location.replace((route||'projects')+'.html'+location.hash)
}
