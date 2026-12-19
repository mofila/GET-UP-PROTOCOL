(()=>{
 const machine=document.querySelector('.printer')
 const paper=machine.querySelector('.strip')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')

 const actors=[...paper.querySelectorAll('svg g[transform]')].map(group=>{
  const [body,,effect]=group.children
  const original=body.getAttribute('d')
  const parts=original.match(/M[^Z]*Z/g)
  const upper=parts.slice(0,2).join('')
  const legs=parts.at(-1)
  return {body,effect,original,upper,legs}
 })
 const lift=['M18 16H13V20H10V33H15V23H18Z','M18 16H12V19H6V15H2V24H14V21H18Z','M18 16H10V8H5V21H18Z','M18 17H15V11H12V2H7V14H10V21H18Z']
 const reach=['M31 16H36V24H41V30H35V27H32V21H31Z','M31 16H40V12H45V20H36V21H31Z','M31 16H36V11H40V7H47V13H43V16H40V20H31Z','M30 16H34V12H38V8H42V4H45V1H50V8H46V12H42V16H38V20H30Z']
 const punch=['M31 17H36V12H42V19H39V23H31Z','M31 16H38V14H45V22H31Z','M31 16H46V14H53V22H46V21H31Z']
 function mirror(path){
  return path.replace(/([MH])(\d+)/g,(_,cmd,x)=>cmd+(50-x))
 }
 function pose(index,arms,show,flip=false){
  const {body,upper,legs,effect}=actors[index]
  body.setAttribute('d',upper+arms+legs)
  body.setAttribute('transform',flip?'translate(50 0) scale(-1 1)':'')
  effect.setAttribute('transform',flip?'translate(50 0) scale(-1 1)':'')
  effect.style.opacity=show?1:0
 }
 let timer
 function reset(){
  clearInterval(timer)
  for(const {body,original,effect} of actors){
   body.setAttribute('d',original)
   body.removeAttribute('transform')
   effect.removeAttribute('transform')
   effect.style.opacity=1
  }
 }
 function play(){
  let frame=0
  timer=setInterval(()=>{
   const up=[3,3,3,2,1,0,0,0,1,2,3,3][Math.floor(frame/2)%12]
   pose(0,lift[up]+mirror(lift[up]),up===3)
   const t=Math.floor(frame/2)%20
   const hand=[3,3,2,1,0,0,1,2,3,3][t%10]
   pose(1,mirror(reach[0])+reach[hand],hand>=2,t>=5&&t<15)
   const jab=[2,2,1,0,0,0,1,2,1,0,0,0,0,1][frame%14]
   pose(2,'M19 16H12V19H8V26H12V29H21V23H14V21H19Z'+punch[jab],jab===2)
   frame++
  },80)
 }
 let job
 function printStrip(){
  observer.disconnect()
  machine.classList.remove('waiting')
  reset()
  if(job)job.onfinish=null
  job?.cancel()
  if(reduced.matches)return
  job=paper.animate([
   {transform:'translateY(-101%)',easing:'steps(90,end)'},
   {transform:'translateY(-1%)',offset:.91,easing:'ease-out'},
   {transform:'translateY(10px) rotate(-3deg)'}
  ],{duration:3000})
  job.onfinish=()=>{if(!reduced.matches)play()}
 }
 const observer=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting))printStrip()
 },{rootMargin:'0px 0px -12% 0px'})
 machine.classList.add('waiting')
 observer.observe(machine)
 document.getElementById('reprint').addEventListener('click',printStrip)
 reduced.addEventListener('change',()=>{if(reduced.matches){job?.cancel();reset()}else if(!machine.classList.contains("waiting"))play()})
})()
