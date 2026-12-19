(()=>{
 const stride=document.getElementById('stride'),visor=document.getElementById('visor')
 // Knee, ankle and toe offsets for one stride, in sprite pixels.
 const legs=[
 [28,32,29,43,35,44],[27,34,26,46,32,46],[24,36,21,46,27,46],
 [19,37,16,46,22,46],[15,36,10,45,16,46],[12,35,5,43,10,46],
 [10,34,2,37,5,42],[10,33,2,31,3,37],[12,33,3,28,3,34],
 [16,34,6,30,6,36],[22,34,11,35,15,40],[27,32,20,39,26,42]]
 const frames=legs.map((_,i)=>{
  const y=[0,1,2,2,1,0][i%6], pixels=new Set()
  function line(x,y,u,v,r){
   const n=Math.max(Math.abs(u-x),Math.abs(v-y),1)
   for(let k=0;k<=n;k++){
    const a=Math.round(x+(u-x)*k/n),b=Math.round(y+(v-y)*k/n)
    for(let dx=-r;dx<=r;dx++)for(let dy=-r;dy<=r;dy++)
     if(dx*dx+dy*dy<=r*r+1)pixels.add((b+dy)*64+a+dx+8)
   }
  }
  line(17,26+y,23,14+y,4)
  for(const j of [i,(i+6)%12]){
   const [kx,ky,ax,ay,tx,ty]=legs[j]
   line(17,26+y,kx,ky,3);line(kx,ky,ax,ay,2);line(ax,ay,tx,ty,2)
   const a=Math.cos((j+.25)*Math.PI/6)
   const ex=Math.round(21-9*a),ey=Math.round(23+y-6*a*a-3*a)
   const wx=Math.round(ex+2-10*a),wy=Math.round(ey+7*a-2)
   line(22,14+y,ex,ey,2);line(ex,ey,wx,wy,2)
  }
  let d='M25 '+(1+y)+'h7v2h2v6h-2v2h-7V9'.replace('V9','v-2')+'h-2v-6h2z'
  for(let row=0;row<=49;row++){
   let x=0
   while(x<64){
    if(!pixels.has(row*64+x)){x++;continue}
    const start=x
    while(x<64&&pixels.has(row*64+x))x++
    d+='M'+(start-8)+' '+row+'v1h'+(x-start)+'v-1z'
   }
  }
  return [d,'M27 '+(5+y)+'h8v2h-8zM20 '+(16+y)+'h2v4h-2v3h-2v-4h2z']
 })
 let last=-1
 function draw(t){
  const i=Math.floor(t/60)%frames.length
  if(i===last)return
  last=i
  stride.setAttribute('d',frames[i][0]);visor.setAttribute('d',frames[i][1])
 }
 draw(0)
 const city=document.getElementById('skyline')
 const scroll=city.animate([{transform:'translateX(0px)'},{transform:'translateX(-100px)'}],{duration:1350,iterations:Infinity})
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let id
 function tick(t){draw(t);id=requestAnimationFrame(tick)}
 function sync(){
  cancelAnimationFrame(id)
  if(reduced.matches||document.hidden){scroll.pause();draw(0)}
  else{scroll.play();id=requestAnimationFrame(tick)}
 }
 reduced.addEventListener('change',sync)
 document.addEventListener('visibilitychange',sync)
 sync()
})()
