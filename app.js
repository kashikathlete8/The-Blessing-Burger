'use strict';
const menu = [
 {category:'Chicken smash burgers',filter:'Burgers',items:[['Blessing Classic Burger',159],['Mexican Classic Smash Burger',159],['Mushroom Chicken Smash Burger',189],['Thousand Island Chicken Smash Burger',179],['Chipotle Sauce Smash Burger',169],['Honey Mustard Sauce Smash Burger',169],['Double Patties Smash Burger',209],['Barbeque Chicken Burger',179]]},
 {category:'Veg smash burgers',filter:'Burgers',items:[['Blessing Classic Burger',139],['Mushroom Veg Burger',159],['Beetroot Paneer Burger',149],['Spicy Paneer Burger',159],['Barbeque Paneer Burger',159]]},
 {category:'Momos',filter:'Momos',items:[['Veg Momos',{Steam:119,Kurkure:149,Schezwan:159,Malai:159}],['Paneer Momos',{Steam:129,Kurkure:169,Schezwan:179,Malai:179}],['Chicken Momos',{Steam:129,Kurkure:169,Schezwan:169,Malai:189}]]},
 {category:'Rolls',filter:'Rolls',items:[['Veg Roll',99],['Paneer Roll',119],['Chicken Roll',119],['Egg Roll',119]]},
 {category:'Fries',filter:'Fries',items:[['French Fries',99],['Peri-Peri Fries',129],['Cheese Fries',139],['Loaded Fries',149]]},
 {category:'Noodles',filter:'Noodles & pasta',items:[['Hakka Noodles',{Veg:99,Paneer:119,Chicken:119}],['Chilli Garlic Noodles',{Veg:109,Paneer:129,Chicken:129}],['Chowmein',{Veg:109,Paneer:129,Chicken:129}],['Singapore Noodles (Paneer)',129]]},
 {category:'Pasta',filter:'Noodles & pasta',items:[['Red Sauce Pasta',129],['White Sauce Pasta',139],['Pink Sauce Pasta',139]]},
 {category:'Sandwiches',filter:'Sandwiches',items:[['Veg Pizza Sandwich',119],['Paneer Pizza Sandwich',129],['Chicken Pizza Sandwich',129]]},
 {category:'Chicken & chilli items',filter:'Sides & soups',items:[['Chilli Chicken',199],['Chilli Paneer',199],['Chilli Potato',149],['Kali Mirch Chicken',199]]},
 {category:'Soups',filter:'Sides & soups',items:[['Manchow Soup',{Veg:79,'Non-veg':89}],['Hot and Sour Soup',{Veg:79,'Non-veg':89}],['Tomato Basil Soup',{Veg:99,'Non-veg':99}]]},
 {category:'Drinks',filter:'Drinks',items:[['Mint Mojito',79],['Fresh Lime Soda',79],['Blue Lagoon',89],['Peach Ice Tea',89],['Masala Cola',69]]},
 {category:'Coffee',filter:'Drinks',items:[['Cold Coffee',99],['Cold Coffee with Ice Cream',109],['Hot Coffee',99]]},
 {category:'Shakes',filter:'Drinks',items:[['Chocolate Shake',99],['Strawberry Shake',99],['Oreo Shake',99]]},
 {category:'Salads',filter:'Salads',items:[['Paneer Protein Salad',199],['Greek Salad',179],['Egg Salad',179],['Roasted Chicken Salad',199]]}
];
const $ = id => document.getElementById(id);
const featured = $('featured'), sticky = featured.querySelector('.orbit-sticky');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const compactViewport = window.matchMedia('(max-width:640px) and (max-height:540px), (max-width:1000px) and (max-height:500px)');
const assetSets = [
 ['burgers',0,4,4],['burgers',8,4,4],['burgers',13,4,4],
 ['sides',0,4,4],['sides',4,4,4],['sides',8,4,4],['sides',12,4,4],
 ['meals',0,4,4],['meals',3,4,4],['meals',7,4,4],
 ['drinks',0,4,3],['drinks',5,4,3],['drinks',8,4,3],['meals',10,4,4]
];
const tones=['#f4e9d3','#f5e7ce','#f1e5d1','#f5e5c8'];
const features=menu.flatMap((group,g)=>group.items.map(([name,prices],i)=>{
 const [sheet,start,columns,rows]=assetSets[g],position=start+i;
 return {name,category:group.category,groupIndex:g,prices,sheet,columns,rows,position,bg:tones[g%tones.length]};
}));
const firstOfGroup=menu.map((group,g)=>features.findIndex(f=>f.groupIndex===g));
const narrowScreen=window.matchMedia('(max-width:640px)');
const mobileCategoryNames={0:'Chicken smash',1:'Veg smash',8:'Chicken sides'};
featured.style.setProperty('--steps',String(features.length-1));
$('dish-scrub').max=String(features.length);
menu.forEach((group,g)=>{const option=document.createElement('option');option.value=String(g);option.textContent=narrowScreen.matches?(mobileCategoryNames[g]||group.category):group.category;$('category-jump').append(option)});
narrowScreen.addEventListener('change',()=>{[...$('category-jump').options].forEach((option,g)=>option.textContent=narrowScreen.matches?(mobileCategoryNames[g]||menu[g].category):menu[g].category)});
let current=-1, shownIndex=0;
const plates=features.map(f=>{
 const el=document.createElement('div');el.className='plate';
 el.style.backgroundImage=`url("assets/${f.sheet}.webp")`;
 el.style.backgroundSize=`${f.columns*100}% ${f.rows*100}%`;
 el.style.backgroundPosition=`${(f.position%f.columns)/(f.columns-1)*100}% ${Math.floor(f.position/f.columns)/(f.rows-1)*100}%`;
 el.setAttribute('role','img');el.setAttribute('aria-label',`Illustration of ${f.name}`);el.setAttribute('aria-hidden','true');$('plates').append(el);return el
});
function setFeature(index){
 if(index===current)return;
 current=index;
 const f=features[index];
 plates.forEach((p,i)=>{p.className='plate'+(i===index?' active':i===index-1?' before':i===index+1?' after':'');p.setAttribute('aria-hidden',String(i!==index))});
 $('prev').disabled=index===0;$('next').disabled=index===features.length-1;
 $('dish-scrub').value=String(index+1);
 $('dish-scrub').setAttribute('aria-valuetext',`${index+1} of ${features.length}: ${f.name}`);
 $('dish-scrub').style.setProperty('--range-progress',`${index/(features.length-1)*100}%`);
 $('scrub-count').textContent=`${index+1} / ${features.length}`;
 $('dish-count').textContent=`${String(index+1).padStart(2,'0')} / ${String(features.length).padStart(2,'0')}`;
 $('category-jump').value=String(f.groupIndex);
 featured.style.setProperty('--hero-bg',f.bg);
 const render=()=>{
  shownIndex=index; $('add-featured').setAttribute('aria-label',`Add ${f.name} to order`);
  $('dish-category').textContent=f.category.toUpperCase();$('dish-name').textContent=f.name;
  const variantBox=$('dish-variants');variantBox.replaceChildren();
  if(typeof f.prices==='number'){$('dish-price').textContent=`₹${f.prices}`;variantBox.hidden=true;}
  else {$('dish-price').textContent=`From ₹${Math.min(...Object.values(f.prices))}`;variantBox.hidden=false;for(const [label,price] of Object.entries(f.prices)){
   const line=document.createElement('span');line.textContent=`${label} ₹${price}`;variantBox.append(line);
  }}
  $('dish-copy').classList.remove('changing');
 };
 render();
}
function scrollGeometry(){
 const header=document.querySelector('.site-header').getBoundingClientRect().height;
 const start=window.scrollY+featured.getBoundingClientRect().top-header;
 const distance=Math.max(1,featured.offsetHeight-sticky.offsetHeight);return {start,distance}
}
function goTo(index,instant=false){
 const i=Math.max(0,Math.min(features.length-1,index));
 if(compactViewport.matches){
  setFeature(i);
  if(featured.getBoundingClientRect().bottom<100||featured.getBoundingClientRect().top>innerHeight/2)featured.scrollIntoView({behavior:'instant',block:'start'});
  return;
 }
 const {start,distance}=scrollGeometry();
 const direct=instant||narrowScreen.matches||motion.matches||Math.abs(i-current)>2;
 window.scrollTo({top:Math.max(0,start+distance*i/(features.length-1)),behavior:direct?'instant':'smooth'});
 if(direct)setFeature(i);
}
let queued=false;
function sync(){queued=false;if(compactViewport.matches){if(current<0)setFeature(0);return;}const {start,distance}=scrollGeometry();const p=Math.min(1,Math.max(0,(window.scrollY-start)/distance));setFeature(Math.round(p*(features.length-1)))}
function queueSync(){if(!queued){queued=true;requestAnimationFrame(sync)}}
window.addEventListener('scroll',queueSync,{passive:true});window.addEventListener('resize',queueSync,{passive:true});
compactViewport.addEventListener('change',()=>{if(!compactViewport.matches&&featured.getBoundingClientRect().bottom>0)goTo(Math.max(0,current),true);else queueSync()});
$('prev').addEventListener('click',()=>goTo(current-1));
$('next').addEventListener('click',()=>goTo(current+1));
$('category-jump').addEventListener('change',event=>goTo(firstOfGroup[Number(event.target.value)],true));
$('dish-scrub').addEventListener('input',event=>goTo(Number(event.target.value)-1,true));
let touchX=0,touchY=0;const visual=document.querySelector('.orbit-visual');
visual.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX;touchY=e.changedTouches[0].clientY},{passive:true});
visual.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touchX;const dy=e.changedTouches[0].clientY-touchY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.8)goTo(current+(dx<0?1:-1))},{passive:true});
sync();
const filters=['All',...new Set(menu.map(group=>group.filter))];let selected='All';
const filterButtons=filters.map(name=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.setAttribute('aria-pressed',String(name===selected));b.addEventListener('click',()=>{selected=name;filterButtons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.textContent===selected)));renderMenu()});$('filters').append(b);return b});
function renderMenu(){const query=$('search').value.trim().toLowerCase();const fragment=document.createDocumentFragment();let count=0;for(const group of menu){if(selected!=='All'&&group.filter!==selected)continue;const items=group.items.filter(([name])=>!query||(`${name} ${group.category}`).toLowerCase().includes(query));if(!items.length)continue;count+=items.length;const article=document.createElement('article');article.className='menu-card';const h=document.createElement('h3');h.textContent=group.category;article.append(h);for(const [name,prices] of items){const row=document.createElement('div');row.className='menu-row'+(typeof prices==='number'?'':' has-variants');const item=document.createElement('button');item.type='button';item.className='item-title dish-link';item.textContent=name;item.setAttribute('aria-label',`View ${name} in ${group.category}`);item.addEventListener('click',()=>goTo(features.findIndex(f=>f.name===name&&f.category===group.category),true));row.append(item);if(typeof prices==='number'){const price=document.createElement('span');price.className='price';price.textContent=`₹${prices}`;row.append(price)}else {const variants=document.createElement('div');variants.className='menu-variants';for(const [variant,price] of Object.entries(prices)){const line=document.createElement('div'),label=document.createElement('span'),value=document.createElement('strong');line.className='variant';label.textContent=variant;value.textContent=`₹${price}`;line.append(label,value);variants.append(line)}row.append(variants)}const add=document.createElement('button');add.type='button';add.className='menu-add';add.textContent='Add +';add.setAttribute('aria-label',`Add ${name} from ${group.category} to order`);add.addEventListener('click',()=>chooseDish(features.findIndex(f=>f.name===name&&f.category===group.category)));row.append(add);article.append(row)}fragment.append(article)}if(count===0){const empty=document.createElement('div');empty.className='empty';empty.textContent='No matching dishes. Try another search or category.';fragment.append(empty)}$('menu-grid').replaceChildren(fragment);$('menu-count').textContent=`${count} ${count===1?'item':'items'}`}
$('search').addEventListener('input',renderMenu);renderMenu();

/* Dine-in ordering — all prices and variants come from the menu data above. */
const whatsappNumber=String(window.BLESSINGS_CONFIG?.whatsappNumber||'').replace(/[\s+()-]/g,'');
const whatsappReady=/^[1-9]\d{7,14}$/.test(whatsappNumber);
const tableFromQR=String(new URLSearchParams(location.search).get('table')||'').replace(/[^\p{L}\p{N}\s-]/gu,'').trim().slice(0,20);
const money=n=>'₹'+Number(n).toLocaleString('en-IN');
const cartDialog=$('cart-dialog'), variantDialog=$('variant-dialog');
const cartStorageKey='blessings-order-v1';
let cart=[], orderRef='', pendingDish=-1, toastTimer=0;
const keyFor=(index,variant)=>JSON.stringify([index,variant]);
function getPrice(index,variant){
  const dish=features[index];
  if(!dish)return null;
  if(typeof dish.prices==='number')return variant===null?dish.prices:null;
  return typeof variant==='string'&&Object.hasOwn(dish.prices,variant)?dish.prices[variant]:null;
}
function restoreCart(){
 try{
  const saved=JSON.parse(sessionStorage.getItem(cartStorageKey)||'null');
  if(!saved||typeof saved!=='object')return;
  if((saved.sourceTable||'')!==tableFromQR)return;
  if(Array.isArray(saved.cart))cart=saved.cart.filter(l=>Number.isInteger(l.index)&&getPrice(l.index,l.variant)!==null&&Number.isInteger(l.quantity)&&l.quantity>0&&l.quantity<=99).map(l=>({index:l.index,variant:l.variant,quantity:l.quantity}));
  orderRef=typeof saved.orderRef==='string'?saved.orderRef.slice(0,30):'';
  $('table-number').value=String(saved.table||'').slice(0,20);
  $('order-notes').value=String(saved.notes||'').slice(0,180);
 }catch{}
}
function saveCart(){
 try{sessionStorage.setItem(cartStorageKey,JSON.stringify({cart,orderRef,sourceTable:tableFromQR,table:$('table-number').value.trim(),notes:$('order-notes').value.trim()}))}catch{}
}
function getOrderRef(){if(!orderRef)orderRef='BB-'+Date.now().toString(36).slice(-6).toUpperCase()+'-'+Math.random().toString(36).slice(2,5).toUpperCase();return orderRef}
function totalCount(){return cart.reduce((sum,l)=>sum+l.quantity,0)}
function totalPrice(){return cart.reduce((sum,l)=>sum+(getPrice(l.index,l.variant)||0)*l.quantity,0)}
function showToast(message){clearTimeout(toastTimer);$('toast-message').textContent=message;$('cart-toast').hidden=false;toastTimer=setTimeout(()=>$('cart-toast').hidden=true,3500)}
function addLine(index,variant){
 const price=getPrice(index,variant);
 if(price===null)return;
 const existing=cart.find(l=>keyFor(l.index,l.variant)===keyFor(index,variant));
 if(existing&&existing.quantity>=99){showToast('Maximum quantity is 99.');return}
 if(existing)existing.quantity++;else cart.push({index,variant,quantity:1});
 getOrderRef();saveCart();renderCart();
 const dish=features[index];showToast(dish.name+(variant?' · '+variant:'')+' added');
}
function chooseDish(index){
 const dish=features[index];if(!dish)return;
 if(typeof dish.prices==='number'){addLine(index,null);return}
 pendingDish=index;$('variant-heading').textContent=dish.name;
 const fieldset=$('variant-options');fieldset.replaceChildren();
 const legend=document.createElement('legend');legend.className='visually-hidden';legend.textContent='Select a variant';fieldset.append(legend);
 for(const [variant,price] of Object.entries(dish.prices)){
  const label=document.createElement('label');label.className='variant-choice';
  const input=document.createElement('input');input.type='radio';input.name='variant';input.value=variant;input.required=true;
  const title=document.createElement('span');title.textContent=variant;
  const amount=document.createElement('strong');amount.textContent=money(price);
  label.append(input,title,amount);fieldset.append(label);
 }
 $('confirm-variant').disabled=true;
 variantDialog.showModal();
}
$('variant-options').addEventListener('change',()=>$('confirm-variant').disabled=!$('variant-options').querySelector('input:checked'));
$('variant-form').addEventListener('submit',event=>{
 event.preventDefault();const choice=$('variant-options').querySelector('input:checked');
 if(!choice||pendingDish<0)return;const chosen=pendingDish;variantDialog.close();addLine(chosen,choice.value)
});
$('close-variant').addEventListener('click',()=>variantDialog.close());
variantDialog.addEventListener('click',event=>{if(event.target===variantDialog)variantDialog.close()});
$('add-featured').addEventListener('click',()=>chooseDish(shownIndex));
function updateQuantity(index,variant,delta){
 const entry=cart.find(l=>keyFor(l.index,l.variant)===keyFor(index,variant));if(!entry)return;
 const next=entry.quantity+delta;
 if(next<=0)cart=cart.filter(l=>l!==entry);else entry.quantity=Math.min(99,next);
 if(!cart.length)orderRef='';
 saveCart();renderCart();
}
function makeQuantityButton(label,aria,action){
 const button=document.createElement('button');button.type='button';button.className='qty-button';button.textContent=label;button.setAttribute('aria-label',aria);button.addEventListener('click',action);return button;
}
function renderCart(){
 const count=totalCount();$('cart-count').textContent=String(count);$('cart-header-count').textContent='('+count+')';$('open-cart').setAttribute('aria-label','Open your order, '+count+' '+(count===1?'item':'items'));
 $('cart-total').textContent=money(totalPrice());$('review-order').disabled=!count;
 const fragment=document.createDocumentFragment();
 if(!cart.length){const empty=document.createElement('div');empty.className='cart-empty';const h=document.createElement('h3');h.textContent='Your order is empty';const text=document.createElement('p');text.textContent='Add a burger, momo or any favourite dish from the menu.';empty.append(h,text);const btn=document.createElement('button');btn.type='button';btn.className='secondary-btn';btn.textContent='Browse menu';btn.addEventListener('click',()=>{cartDialog.close();location.hash='menu'});empty.append(btn);fragment.append(empty)}
 for(const line of cart){
  const f=features[line.index],unit=getPrice(line.index,line.variant);
  const row=document.createElement('div');row.className='cart-line';
  const description=document.createElement('div');description.className='line-description';const name=document.createElement('strong');name.textContent=f.name;
  const details=document.createElement('span');details.textContent=f.category+(line.variant?' · '+line.variant:'')+' · '+money(unit)+' each';description.append(name,details);
  const right=document.createElement('div');right.className='line-right';
  const stepper=document.createElement('div');stepper.className='qty-stepper';const label=f.name+' '+f.category+(line.variant?' '+line.variant:'');
  const minus=makeQuantityButton('−','Decrease '+label+' quantity',()=>updateQuantity(line.index,line.variant,-1));const q=document.createElement('span');q.className='qty-value';q.textContent=line.quantity;const plus=makeQuantityButton('+','Increase '+label+' quantity',()=>updateQuantity(line.index,line.variant,1));plus.disabled=line.quantity>=99;
  stepper.append(minus,q,plus);const amount=document.createElement('strong');amount.textContent=money(unit*line.quantity);right.append(stepper,amount);
  row.append(description,right);fragment.append(row);
 }
 $('cart-lines').replaceChildren(fragment);
}
function backToCart(){$('order-review').hidden=true;$('order-form').hidden=false;$('review-feedback').textContent='';}
function openCart(){clearTimeout(toastTimer);$('cart-toast').hidden=true;backToCart();renderCart();if(!cartDialog.open)cartDialog.showModal()}
$('open-cart').addEventListener('click',openCart);$('toast-cart').addEventListener('click',openCart);$('close-cart').addEventListener('click',()=>cartDialog.close());
cartDialog.addEventListener('click',event=>{if(event.target===cartDialog)cartDialog.close()});
$('table-number').addEventListener('input',saveCart);$('order-notes').addEventListener('input',saveCart);
function makeOrderMessage(){
 const table=$('table-number').value.trim().replace(/[\r\n]+/g,' ');
 const notes=$('order-notes').value.trim().replace(/\r/g,'');
 const lines=cart.map(l=>{
   const f=features[l.index],unit=getPrice(l.index,l.variant);
   return l.quantity+' × '+f.name+' ['+f.category+(l.variant?' · '+l.variant:'')+'] — '+money(unit*l.quantity);
 });
 return ['NEW DINE-IN ORDER — THE BLESSINGS BURGER','Order reference: '+getOrderRef(),'Table: '+table,'Seating: Upstairs','','Items:',...lines,'','Menu total: '+money(totalPrice()),...(notes?['','Special instructions: '+notes]:[]),'','Please confirm receipt and acceptance.'].join('\n')
}
$('order-form').addEventListener('submit',event=>{
 event.preventDefault();if(!cart.length)return;
 const table=$('table-number');table.value=table.value.trim();
 if(!table.value){table.reportValidity();return}
 saveCart();$('order-preview').value=makeOrderMessage();$('order-form').hidden=true;$('order-review').hidden=false;$('review-feedback').textContent='';
 $('whatsapp-send').disabled=!whatsappReady;$('new-order').hidden=true;
 $('whatsapp-status').textContent=whatsappReady?'WhatsApp will open with your order message. Tap Send there, then wait for restaurant staff to accept.':'WhatsApp ordering is not connected yet. You can review or copy your order, but it will not be sent.';
 $('order-preview').focus({preventScroll:true});
});
$('edit-order').addEventListener('click',backToCart);
$('copy-order').addEventListener('click',async()=>{
 const box=$('order-preview');let copied=false;
 try{if(navigator.clipboard){await navigator.clipboard.writeText(box.value);copied=true}}catch{}
 if(!copied){box.focus();box.select();try{copied=document.execCommand('copy')}catch{}}
 $('review-feedback').textContent=copied?'Order details copied. No message has been sent.':'Select and copy the order details above.';
});
$('whatsapp-send').addEventListener('click',()=>{
 if(!whatsappReady)return;
 const message=$('order-preview').value;const url='https://wa.me/'+whatsappNumber+'?text='+encodeURIComponent(message);
 // This only hands the message off to WhatsApp; no delivery or acceptance is assumed.
 window.open(url,'_blank','noopener,noreferrer');
 $('review-feedback').textContent='If WhatsApp opens, tap Send there and wait for staff to confirm. If it does not open, copy the order details.';$('new-order').hidden=false;
});
restoreCart();
if(tableFromQR){if(!$('table-number').value)$('table-number').value=tableFromQR;$('table-help').textContent='Table number was filled from this QR code. Check that it matches your table.'}
renderCart();saveCart();

$('new-order').addEventListener('click',()=>{
 if(!window.confirm('Start a fresh order? Only continue after you have sent the previous order, or if you want to discard it.'))return;
 cart=[];orderRef='';$('order-notes').value='';saveCart();renderCart();backToCart();cartDialog.close();showToast('Ready for a new order.');
});
// Jump straight to the menu instead of scrolling through all 56 slides.
document.querySelectorAll('a[href="#menu"],a[href="#featured"],a[href="#top"]').forEach(link=>link.addEventListener('click',event=>{
 const target=document.querySelector(link.getAttribute('href'));if(!target)return;
 event.preventDefault();target.scrollIntoView({behavior:'instant',block:'start'});
 try{history.replaceState(null,'',link.getAttribute('href'))}catch{}
}));
