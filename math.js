'use strict'
function requireValue(ok,message){if(!ok)throw new Error(message)}
function quilt(values){
 const [w,h,m,f,s]=values.map(x=>{
  requireValue(/^(?:\d{1,4}(?:\.\d{1,4})?|\.\d{1,4})$/.test(x.trim()),'Use nonnegative decimal inches, up to four decimal places.')
  return Math.round(Number(x)*10000)
 })
 requireValue(w>0&&h>0&&f>2*s,'Check the top dimensions. Fabric must be wider than twice the seam allowance.')
 const width=w+2*m,length=h+2*m
 const count=1+Math.max(0,Math.ceil((width-f)/(f-2*s)))
 requireValue(count<=100,'Over 100 panels. Check your measurements.')
 return {count,width:width/10000,length:length/10000,yards:Math.ceil(count*length/45000)/8,covered:(count*f-2*(count-1)*s)/10000}
}
function loom([seq,end,shafts]){
 const ends=Number(end),n=Number(shafts)
 requireValue(/^\d{1,5}$/.test(end.trim())&&ends>0&&/^\d{1,2}$/.test(shafts.trim())&&n>0&&n<=32,'Use 1–99,999 ends and 1–32 shafts.')
 const order=seq.split(',').map(x=>x.trim())
 requireValue(order.every(x=>/^\d{1,2}$/.test(x)&&+x>=1&&+x<=n),'Use comma-separated shaft numbers between 1 and '+n+'.')
 const full=Math.floor(ends/order.length),extra=ends%order.length,counts=Array(n).fill(0)
 order.forEach((shaft,i)=>{counts[+shaft-1]+=full+(i<extra?1:0)})
 return {full,extra,counts,ends}
}
if(typeof module!=='undefined')module.exports={quilt,loom}
if(typeof document!=='undefined'){
 const form=document.querySelector('form'),answer=document.querySelector('#answer'),chart=document.querySelector('#drawing')
 function show(){
  const fields=Array.from(form.querySelectorAll('input'),f=>f.value)
  chart.replaceChildren()
  try{
   if(document.body.dataset.lesson==='0'){
    const {count,width,length,yards,covered}=quilt(fields)
    answer.innerHTML='<strong>'+yards+' yd</strong>Cut '+count+' × '+length+'″ along the bolt. Target '+width+'″ × '+length+'″. Joined width before trimming is '+covered+'″.'
    chart.innerHTML='<div class="cloth" aria-hidden="true">'+Array.from({length:Math.min(count,12)},(_,i)=>'<span>'+(i+1)+'</span>').join('')+'</div>'+ (count>12?'First 12 panels shown · ':'')+(count-1)+' seam'+(count===2?'':'s')+' · rounded up to ⅛ yd'
   }else{
    const {full,extra,counts,ends}=loom(fields)
    answer.innerHTML='<strong>'+ends+' heddles</strong>'+full+' full repeats + '+extra+' extra ends'
    chart.innerHTML=counts.map((c,i)=>'<div class="shaft"><span>S'+(i+1)+'</span><div><i style="display:block;width:'+100*c/Math.max(...counts)+'%"></i></div><b>'+c+'</b></div>').join('')
   }
  }catch(e){answer.textContent=e.message}
 }
 form.addEventListener('input',show)
 form.addEventListener('submit',e=>e.preventDefault())
 form.addEventListener('reset',event=>{event.preventDefault();for(const input of form.querySelectorAll('input'))input.value=input.defaultValue;show()})
 show()
}

