const stay=document.querySelector('.stay')
if(stay){
 const recalculate=()=>{stay.querySelector('output').textContent='£'+125*stay.elements.nights.value+' total'}
 stay.oninput=recalculate;window.addEventListener('pageshow',recalculate)
}
const form=document.querySelector('#task')
if(form){
const site=document.body.className, fields=document.querySelector('#fields'),out=form.querySelector('output'),button=form.querySelector('button'),result=form.querySelector('#result')
const get=id=>document.getElementById(id),val=id=>get(id).value,num=id=>get(id).selectedIndex
function select(id,label,options){const row=document.createElement('label'),el=document.createElement('select');row.append(label,el);el.id=id;options.forEach(x=>el.add(new Option(x,x)));fields.append(row)}
let quote
function suggestion(){
 const alternative=document.createElement('button')
 alternative.type='button';alternative.className='do alternative';alternative.hidden=true
 out.after(alternative)
 return alternative
}
if(site==='garage'){
 select('job','Workshop service',['Oil service','MOT appointment','Diagnostics'])
 select('day','Sample diary',['Tuesday','Wednesday','Thursday'])
 select('time','Drop-off time',[])
 const other=suggestion()
 const slots=[[['08:30','11:00'],[],['10:30','14:00']],[['10:15'],['09:00','15:00'],[]],[[],['11:30'],['08:00','13:15']]]
 quote=event=>{
 const times=slots[num('job')][num('day')]
 if(event?.target.id!=='time')get('time').replaceChildren(...times.map(x=>new Option(x,x)))
 button.disabled=get('time').disabled=!times.length
 other.hidden=!!times.length
 if(!times.length){
  const days=slots[num('job')],day=days.findIndex((list,i)=>i>num('day')&&list.length)
  const target=day<0?days.findIndex(list=>list.length):day
  other.textContent='Try '+get('day').options[target].text+' at '+days[target][0]+' →'
  other.onclick=()=>{get('day').selectedIndex=target;update();get('time').focus()}
 }
 return times.length?val('job')+' · '+val('day')+' at '+val('time'):'Fully booked for this job. Choose another day.'
 }
}
if(site==='garden'){
 const findings=document.createElement('details');findings.innerHTML='<summary>What to bring to a site visit</summary><p>Sketch the space and mark the doors, paths and areas you want to keep. Take a photograph from each corner, including the access route.</p>'
 result.after(findings)
 
 select('area','Approximate area',['Under 25 m²','25–75 m²','Over 75 m²'])
 select('goal','Priority',['Outdoor dining','Pollinators','Privacy'])
 select('aspect','Light',['Mostly sunny','Mostly shaded'])
 select('access','Site access',['Side gate','Through the house','Wide driveway'])
 quote=()=>[val('area')+' · '+val('goal'),[['A stone terrace with thyme between the paving.','A sheltered dining area with ferns along the edge.'],['A long flowering border of lavender and salvia.','A woodland bed with foxgloves and hellebores.'],['A freestanding trellis with climbing roses.','An evergreen holly screen with a narrow fern border.']][num('goal')][num('aspect')],['Measure the gate before choosing slab sizes.','Plan for hand-carried materials and floor protection.','Allow space for materials on the drive.'][num('access')]].join('\n')
}
if(site==='pizza'){
 select('base','Pizza',['Classic red','Forest','Hot honey'])
 select('extra','Extra topping',['None','Olives +£1','Mushrooms +£1','Pepperoni +£2'])
 select('qty','How many of this pizza?',['1','2','3','4','5','6'])
 select('time','Sample collection time',['17:45','18:15','19:00'])
 const basket=[]
 const edit=document.createElement('div');edit.className='editOrder';out.after(edit)
 function basketControls(){
  edit.replaceChildren()
  basket.forEach((item,j)=>{
   const minus=document.createElement('button');minus.type='button'
   minus.textContent='Remove '+item.name;minus.className='amend'
   minus.onclick=()=>{basket.splice(j,1);update();(edit.children[j]||edit.lastElementChild||add).focus()}
   edit.append(minus)
  })
 }
 const add=document.createElement('button'),undo=document.createElement('button')
 for(const b of [add,undo]){b.type='button';b.className='do';b.style.margin='4px 12px 10px 0';fields.append(b)}
 add.textContent='Add to basket';undo.textContent='Remove last'
 add.onclick=()=>{basket.push({name:val('qty')+' × '+val('base')+(num('extra')?' with '+val('extra').split(' +')[0]:''),cost:price()});update()}
 undo.onclick=()=>{basket.pop();update()}
 function price(){return val('qty')*([9,11,12][num('base')]+[0,1,1,2][num('extra')])}
 quote=()=>{basketControls();add.textContent='Add to basket · £'+price();button.disabled=undo.disabled=!basket.length;return basket.length?basket.map(x=>x.name+'   £'+x.cost).join('\n')+'\nTotal £'+basket.reduce((a,x)=>a+x.cost,0)+' · Collect at '+val('time'):'Your basket is empty.'}
}
if(site==='cabin'){
 const other=suggestion()
 const date=new Date(),today=new Date(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()))
 const iso=d=>new Date(+today+86400000*d).toISOString().slice(0,10)
 fields.innerHTML='<label>Arrival<input id="arrival" type="date" required min="'+iso(0)+'" max="'+iso(87)+'" value="'+iso(1)+'"></label>'
 select('nights','Length of stay',['2 nights','3 nights','4 nights','5 nights'])
 select('guests','Guests',['1 guest','2 guests'])
 const fmt=n=>new Date(iso(n)).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})
 fields.insertAdjacentHTML('beforeend','<p>£125 per night. The sample diary is full on '+fmt(5)+' and '+fmt(6)+', and the same two nights every fortnight.</p>'.replace('every second weekend starting seven days later','the same two nights every fortnight'))
 quote=()=>{const n=(get('arrival').valueAsNumber-today)/86400000,len=num('nights')+2
 const full=Array.from({length:len},(_,j)=>n+j).some(x=>[5,6].includes(x%14))
 button.disabled=full||!get('arrival').validity.valid
 other.hidden=true
 if(full&&get('arrival').validity.valid){
  let next=n+1
  while(next<=87&&Array.from({length:len},(_,i)=>[5,6].includes((next+i)%14)).some(Boolean))next++
  if(next<=87){
   other.hidden=false;other.textContent='Try '+fmt(next)+' to '+fmt(next+len)+' →'
   other.onclick=()=>{get('arrival').value=iso(next);update();get('arrival').focus()}
  }
 }
 return !get('arrival').validity.valid?'Choose a date in the sample diary.':full?'Those nights overlap a booking. Try a different date.':fmt(n)+' to '+fmt(n+len)+' · '+val('guests')+' · £'+125*len}
}
function update(e){result.textContent='';out.textContent=quote(e)}
const query=new URLSearchParams(location.search)
for(const id of ['job','base','goal','nights','guests']){
 const field=get(id), value=query.get(id)
 if(!field||!/^\d+$/.test(value))continue
 const index=Number(value)-(id==='nights'?2:id==='guests'?1:0)
 if(index>=0&&index<field.length)field.selectedIndex=index
}
if(site==='garage'&&num('job')===2)get('day').selectedIndex=1
form.oninput=update;update()
form.onsubmit=e=>{e.preventDefault();if(button.disabled)return;result.textContent='Preview only. Nothing has been sent or reserved.\n'+out.textContent;result.focus()}
}

// A demo can also run in the portfolio's preview window.
if (window.parent !== window) {
 const leave=kind=>parent.postMessage(kind,'*')
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&!document.querySelector('dialog[open]'))leave('exit-preview')
 })
 document.addEventListener('click',event=>{
  const a=event.target.closest('a[href*="/web#"]')
  if(a){event.preventDefault();leave(a.hash.startsWith('#idea-')?'use-preview':'exit-preview')}
 })
}
