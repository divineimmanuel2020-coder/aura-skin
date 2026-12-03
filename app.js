const P=[
{id:1,n:"Cloud Cleanser",c:"cleanse",d:"Cushiony daily gel-cream wash",p:18500,r:4.9,t:"Bestseller",bg:"#cfd9c4",fill:"#fbf8fa",sz:["150ml","300ml"],k:"Oat, glycerin, amino acids",u:"Morning and night",for:["oily","calm","dry"],x:"Lifts sunscreen, sweat and city grime without leaving skin tight."},
{id:2,n:"Milk Melt Balm",c:"cleanse",d:"Melts makeup and SPF",p:21000,r:4.7,t:"",bg:"#f0d36a",fill:"#fbf8fa",sz:["100ml"],k:"Shea, squalane, vitamin E",u:"Evening, on dry skin",for:["dry","sun"],x:"A silky balm that turns to milk with water and rinses clean."},
{id:3,n:"Dew Drop Serum",c:"treat",d:"Hydration and calm in 2 drops",p:26500,r:4.8,t:"Daily favourite",bg:"#e5b8c9",fill:"#b02a55",sz:["30ml","50ml"],k:"4% niacinamide, hyaluronic acid",u:"Morning and night",for:["oily","calm","dry"],x:"A weightless serum that balances shine and plumps skin that feels dehydrated."},
{id:4,n:"Clear Tone Drops",c:"treat",d:"Fades dark marks, gently",p:28000,r:4.8,t:"New",bg:"#e8c9a8",fill:"#25152e",sz:["30ml"],k:"3% tranexamic acid, azelaic acid",u:"Evening",for:["dark","oily"],x:"Made for deeper skin tones prone to dark marks after breakouts or sun."},
{id:5,n:"Soft Reset Mask",c:"treat",d:"A slow Sunday in a jar",p:22000,r:4.6,t:"Weekend ritual",bg:"#cfd9c4",fill:"#6a7a5c",sz:["75ml"],k:"Kaolin, aloe, honey",u:"Once or twice weekly",for:["oily","dark"],x:"Ten minutes to clear pores and soften without over-drying."},
{id:6,n:"The Daily Veil",c:"moisturise",d:"Comfort, sealed in",p:24000,r:4.9,t:"",bg:"#f2ecf0",fill:"#b02a55",sz:["50ml","100ml"],k:"Shea butter, ceramides, squalane",u:"Morning and night",for:["dry","calm"],x:"A breathable cream that locks in water and calms a stressed barrier."},
{id:7,n:"Water Gel Lite",c:"moisturise",d:"Oil-free for humid days",p:19500,r:4.7,t:"",bg:"#cde3e6",fill:"#fbf8fa",sz:["50ml"],k:"Aloe, niacinamide, green tea",u:"Morning and night",for:["oily"],x:"A cooling gel that hydrates without a trace of grease."},
{id:8,n:"First Light SPF 30",c:"protect",d:"Sheer. No white cast.",p:29500,r:4.9,t:"Back in stock",bg:"#f0d36a",fill:"#25152e",sz:["50ml"],k:"Micronised zinc oxide, vitamin E",u:"Every morning, last step",for:["sun","dark","calm"],x:"A mineral sunscreen that vanishes on deep skin and wears well under makeup."}];
const IMG={1:"1619451427882-6aaaded0cc61",2:"1585945037805-5fd82c2e60b1",3:"1608571423902-eed4a5ad8108",4:"1620916297397-a4a5402a3c6c",5:"1552046122-03184de85e08",6:"1567721913486-6585f069b332",7:"1763986668655-413d55a24f6a",8:"1620916566398-39f1143ab7be"};
const img=(p,w)=>`<img src="https://images.unsplash.com/photo-${IMG[p.id]}?auto=format&fit=crop&w=${w}&q=80" alt="${p.n}" loading="lazy" onerror="this.remove()">`;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],M=n=>"₦"+n.toLocaleString("en-NG");
const bottle=(c,f)=>`<svg viewBox="0 0 60 110" aria-hidden="true"><rect x="22" y="2" width="16" height="16" rx="4" fill="${f}"/><rect x="10" y="16" width="40" height="92" rx="14" fill="${c==="#f2ecf0"?"#e4d6df":"#fff"}" opacity=".92"/><rect x="16" y="50" width="28" height="34" rx="5" fill="${f}" opacity=".9"/></svg>`;
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
let cart=get("aura-cart",[]),wish=get("aura-wish",[]),flt="all",q="",sort="feat";
const find=id=>P.find(p=>p.id===id);
function toast(m){const t=$(".toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("show"),2200)}
function save(){try{localStorage.setItem("aura-cart",JSON.stringify(cart));localStorage.setItem("aura-wish",JSON.stringify(wish))}catch(e){}drawCart();$$(".bc").forEach(e=>e.textContent=cart.reduce((n,x)=>n+x.q,0));$(".wc").textContent=wish.length}
function list(){let l=P.filter(p=>(flt==="all"||p.c===flt)&&[p.n,p.d,p.c,p.k].join(" ").toLowerCase().includes(q));
if(sort==="lo")l.sort((a,b)=>a.p-b.p);if(sort==="hi")l.sort((a,b)=>b.p-a.p);if(sort==="rate")l.sort((a,b)=>b.r-a.r);
$("#grid").innerHTML=l.length?l.map(p=>`<article class="card"><div class="vis" style="background:${p.bg}" data-v="${p.id}">${bottle(p.bg,p.fill)}${img(p,700)}${p.t?`<span class="tag">${p.t}</span>`:""}<button class="heart" data-w="${p.id}" aria-label="${wish.includes(p.id)?"Remove from":"Save to"} wishlist: ${p.n}">${wish.includes(p.id)?"♥":"♡"}</button><button class="quick" data-a="${p.id}">Add to bag</button></div><div class="info"><h3>${p.n}</h3><p>${p.d}</p><div class="meta"><span>${M(p.p)}</span><i>★ ${p.r}</i></div></div></article>`).join(""):'<p class="empty">Nothing matched. Try another search.</p>'}
function drawCart(){const b=$(".items"),s=cart.reduce((a,x)=>a+find(x.id).p*x.q,0),L=75000;
b.innerHTML=cart.length?cart.map(x=>{const p=find(x.id);return `<div class="row"><div class="mini" style="background:${p.bg}">${bottle(p.bg,p.fill).replace("<svg",'<svg width="28"')}${img(p,200)}</div><div><h3>${p.n}</h3><p>${M(p.p)}</p><div class="qty"><button data-q="${p.id}" data-d="-1" aria-label="Less">−</button>${x.q}<button data-q="${p.id}" data-d="1" aria-label="More">+</button></div></div><button class="rm" data-r="${p.id}">Remove</button></div>`}).join(""):'<p class="empty">Your bag is empty. Let\'s fix that.</p>';
$("#sub").textContent=M(s);$("#meter").style.width=Math.min(100,s/L*100)+"%";$("#free-t").textContent=s>=L?"You've unlocked free delivery.":`${M(L-s)} away from free delivery`}
function add(id,n=1){const i=cart.find(x=>x.id===id);i?i.q+=n:cart.push({id,q:n});save();toast(`${find(id).n} added`)}
function drawer(o){$(".drawer").classList.toggle("open",o);$(".drawer").setAttribute("aria-hidden",!o);$(".veil").hidden=!o;document.body.classList.toggle("lock",o)}
function modal(id){const p=find(id),m=$("#modal");m.innerHTML=`<div class="veil" style="position:absolute" data-x></div><div class="mbox" style="position:relative;z-index:1"><button class="x" data-x aria-label="Close">×</button><div class="vis" style="background:${p.bg}">${bottle(p.bg,p.fill)}${img(p,900)}</div><div class="mtxt"><h2>${p.n}</h2><p>${p.x}</p><div class="sizes">${p.sz.map((s,i)=>`<button class="${i?"":"on"}">${s}</button>`).join("")}</div><dl><dt>Key actives</dt><dd>${p.k}</dd><dt>How to use</dt><dd>${p.u}</dd><dt>Rating</dt><dd>★ ${p.r} from verified buyers</dd></dl><button class="btn dark wide" data-a="${p.id}" data-close>Add to bag · ${M(p.p)}</button></div></div>`;m.hidden=false;document.body.classList.add("lock");m.querySelector(".x").focus()}
function closeModal(){$("#modal").hidden=true;document.body.classList.remove("lock")}
document.addEventListener("click",e=>{const t=e.target,g=a=>t.closest(`[${a}]`);let x;
if(x=g("data-a")){add(+x.dataset.a);if(x.hasAttribute("data-close"))closeModal();else if(x.classList.contains("quick")){}return}
if(x=g("data-w")){const i=+x.dataset.w;wish=wish.includes(i)?wish.filter(w=>w!==i):[...wish,i];save();list();return}
if(x=g("data-v")){modal(+x.dataset.v);return}
if(g("data-x")){closeModal();return}
if(x=g("data-q")){const i=cart.find(c=>c.id===+x.dataset.q);i.q+=+x.dataset.d;if(i.q<1)cart=cart.filter(c=>c!==i);save();return}
if(x=g("data-r")){cart=cart.filter(c=>c.id!==+x.dataset.r);save();return}
if(x=g("data-f")){flt=x.dataset.f;$$(".f").forEach(b=>b.classList.toggle("on",b===x));list();return}
if(x=g("data-c")){$$(".chips button").forEach(b=>b.classList.toggle("on",b===x));const c=x.dataset.c,r=P.filter(p=>p.for.includes(c)).slice(0,3);$(".result").innerHTML=r.map(p=>`<button class="pick" data-v="${p.id}"><span class="mini" style="background:${p.bg}">${bottle(p.bg,p.fill).replace("<svg",'<svg width="22"')}${img(p,200)}</span><div><strong>${p.n}</strong><span>${p.d} · ${M(p.p)}</span></div></button>`).join("");return}
if(g("data-set")){[1,3,6].forEach(i=>add(i));drawer(true);return}
if(t.closest(".wish-link")){flt="all";q="";$("#q").value="";const w=wish.length;toast(w?`${w} saved item${w>1?"s":""}`:"Nothing saved yet. Tap a heart.");return}
if(t.closest(".nav a")){$(".nav").classList.remove("open");$(".menu").setAttribute("aria-expanded","false")}});
$("#bag-open").onclick=()=>drawer(true);$("#bag-close").onclick=()=>drawer(false);$(".veil").onclick=()=>drawer(false);
$("#co").onclick=()=>{if(!cart.length)return toast("Add something first");cart=[];save();drawer(false);toast("Demo order placed. Nothing was charged.")};
$("#s-open").onclick=()=>{$(".search").hidden=false;$("#q").focus()};$("#s-close").onclick=()=>{$(".search").hidden=true;q="";$("#q").value="";list()};
$("#q").oninput=e=>{q=e.target.value.toLowerCase();location.hash="#shop";list()};
$("#sort").onchange=e=>{sort=e.target.value;list()};
$(".menu").onclick=e=>{const o=$(".nav").classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",o)};
$("#nf").onsubmit=e=>{e.preventDefault();$(".msg").textContent="Welcome to the list. (Demo: nothing was saved.)";e.target.reset()};
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeModal();drawer(false)}});
list();save();
