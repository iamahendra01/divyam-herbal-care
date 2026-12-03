const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const IMG="images/";
const page=document.body.dataset.page;
const links=[["index.html","Home","home"],["products.html","Products","products"],["gallery.html","Gallery","gallery"],["about.html","About","about"],["contact.html","Contact","contact"]];

/* Reusable, dependency-free SVG icons */
const ICONS={
 whatsapp:{view:"0 0 24 24",body:'<path fill="currentColor" stroke="none" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.898 9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.464 3.488"/>'},
 phone:{body:'<path d="M13 5l8 8-5 6c4 7 7 10 14 14l6-5 8 8-4 6c-2 3-7 4-11 2C16 38 9 31 4 18 2 14 3 9 6 7l7-2z"/>'},
 pin:{body:'<path d="M24 43S10 28 10 17a14 14 0 0 1 28 0c0 11-14 26-14 26z"/><circle cx="24" cy="17" r="5"/>'},
 herbal:{body:'<path d="M12 39C14 25 23 13 38 7c2 15-6 29-23 32z" fill="var(--leaf)" fill-opacity=".22"/><path d="M12 39C22 27 29 18 38 7M22 28l-6-8M28 21l9-1M17 34l-5-1"/>'},
 handmade:{body:'<path d="M10 26V16a3 3 0 0 1 6 0v7-12a3 3 0 0 1 6 0v12-10a3 3 0 0 1 6 0v11-7a3 3 0 0 1 6 0v15c0 8-5 12-12 12-5 0-8-3-11-7l-7-9c-2-3 1-6 4-4l6 5"/><path d="M16 23l6 5"/>'},
 chemical:{body:'<path d="M19 6h10M22 6v13L11 37c-1 3 1 5 4 5h18c3 0 5-2 4-5L26 19V6"/><path d="M16 31h16M8 8l32 32" stroke="var(--red)"/>'},
 order:{body:'<path d="M10 14h28l-3 27H13L10 14z"/><path d="M18 17V9a6 6 0 0 1 12 0v8M18 29l4 4 8-9"/>'},
 neem:{body:'<path d="M10 40C20 29 26 19 34 7"/><path d="M18 31C8 30 7 22 8 18c8 0 13 5 10 13zM25 23c-7-5-4-13-1-16 7 3 9 9 1 16zM28 28c9 1 13-5 13-10-8-2-14 2-13 10zM34 17c8-1 10-7 9-11-7 0-11 4-9 11z" fill="var(--leaf)" fill-opacity=".3"/>'},
 tulsi:{body:'<path d="M24 42V12M24 32L12 22M24 26l12-11"/><path d="M12 22C4 20 5 10 7 7c9 0 15 7 5 15zM36 15c9-1 8-10 6-13-8 1-14 7-6 13zM24 14C16 10 19 3 24 1c6 4 7 10 0 13z" fill="var(--leaf)" fill-opacity=".28"/>'},
 haldi:{body:'<path d="M12 34c7-9 15-8 21-4 5 3 5 8 1 10-6 3-11-3-17 0-5 2-9-2-5-6z" fill="var(--gold)" fill-opacity=".35"/><path d="M19 31l-3-7M27 30l3-8M14 37l-5 4M33 36l5 4"/><path d="M31 21C27 12 32 5 40 4c2 9-1 15-9 17z" fill="var(--leaf)" fill-opacity=".3"/>'},
 chandan:{body:'<path d="M8 30l22-12 10 8-22 13zM8 30v8l10 8v-7M18 38l22-12v-8"/><ellipse cx="29" cy="22" rx="8" ry="5" transform="rotate(-28 29 22)" fill="var(--gold)" fill-opacity=".25"/><path d="M25 22c2-3 6-4 8-2"/>'},
 rose:{body:'<path d="M24 42V27M24 35l-9-6M24 32l8-6"/><path d="M24 29c-12 0-15-11-9-15-2-8 7-12 10-6 6-5 14 2 10 8 7 5 1 14-11 13z" fill="var(--red)" fill-opacity=".18"/><path d="M17 15c3-5 12-4 14 1 2 6-5 10-10 7-4-2-2-7 2-7 3 0 4 3 2 5"/>'},
 honey:{body:'<path d="M14 18h22l-2 23H16l-2-23zM12 18h26M17 12h16" fill="var(--gold)" fill-opacity=".18"/><path d="M30 3v17M27 5h6M27 9h6M27 13h6"/><path d="M23 24c-5 7-5 9 0 11 5-2 5-4 0-11z" fill="var(--gold)" fill-opacity=".45"/>'},
 coconut:{body:'<circle cx="24" cy="24" r="18" fill="var(--gold)" fill-opacity=".22"/><circle cx="24" cy="24" r="12" fill="var(--cream)"/><circle cx="18" cy="15" r="1.5" fill="currentColor"/><circle cx="25" cy="12" r="1.5" fill="currentColor"/><circle cx="30" cy="17" r="1.5" fill="currentColor"/>'},
 hibiscus:{body:'<path d="M24 24C8 24 5 11 13 7c6-3 11 3 11 17zm0 0C24 8 37 5 41 13c3 6-3 11-17 11zm0 0c16 0 19 13 11 17-6 3-11-3-11-17zm0 0c0 16-13 19-17 11-3-6 3-11 17-11z" fill="var(--red)" fill-opacity=".2"/><circle cx="24" cy="24" r="4" fill="var(--gold)"/><path d="M25 24l12 12M34 33l4-1M32 36l-1 4"/>'},
 lemongrass:{body:'<path d="M19 42C13 26 12 12 17 3c5 14 6 25 5 39M24 42c0-18 5-30 12-37-1 16-5 28-9 37M17 42C9 31 5 22 5 12c8 7 13 17 15 30" fill="var(--leaf)" fill-opacity=".22"/><path d="M15 42h15M18 37h12"/>'},
 aloe:{body:'<path d="M24 43C17 26 18 11 24 2c6 10 7 24 0 41zM22 43C10 34 6 21 8 10c9 7 15 18 14 33zM26 43c12-9 16-22 14-33-9 7-15 18-14 33z" fill="var(--leaf)" fill-opacity=".25"/><path d="M12 42h24"/>'},
 saffron:{body:'<path d="M24 41V20M24 34c-8-1-12-6-12-12 8 0 12 5 12 12zM24 30c8-1 12-6 12-12-8 0-12 5-12 12z" fill="var(--leaf)" fill-opacity=".25"/><path d="M24 22C10 22 8 8 15 5c5-2 9 5 9 17zm0 0C38 22 40 8 33 5c-5-2-9 5-9 17z" fill="var(--sand)"/><path d="M24 23V4M20 21l-3-15M28 21l3-15" stroke="var(--red)"/>'},
 greentea:{body:'<path d="M8 23h27v7c0 8-5 12-13 12S8 38 8 30v-7zM35 26h3c6 0 6 9 0 9h-4M12 46h25"/><path d="M18 17C9 14 11 5 15 2c7 2 10 9 3 15zM27 18c-2-8 4-13 10-12 1 7-3 12-10 12z" fill="var(--leaf)" fill-opacity=".28"/>'}
};
const svgIcon=(name,cls="")=>{const i=ICONS[name];return i?`<svg class="icon ${cls}" viewBox="${i.view||"0 0 48 48"}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${i.body}</svg>`:"";};

/* Header & footer */
$("#header").innerHTML=`
<div class="topbar">🌿 100% Herbal • Handmade • Order on WhatsApp: <a href="tel:+917903851060">+91 79038 51060</a></div>
<nav class="nav"><div class="wrap nav-in">
 <a href="index.html" class="brand"><img src="${IMG}logo-sm.png" alt="Divyam Herbal Soap logo"></a>
 <ul class="menu">${links.map(l=>`<li><a href="${l[0]}" class="${page===l[2]?'active':''}">${l[1]}</a></li>`).join("")}</ul>
 <div class="nav-act"><button class="cart-btn" aria-label="Open cart">🛒<span id="cartCount">0</span></button>
 <button class="burger" aria-label="Menu"><span></span><span></span><span></span></button></div>
</div></nav>
<div class="drawer-bg"></div>
<aside class="drawer" aria-label="Cart"><div class="drawer-h"><h3>Your Cart</h3><button class="x" aria-label="Close cart">✕</button></div>
<div id="cartItems"></div><div class="drawer-f"><div class="tot"><span>Total</span><b id="cartTotal">₹0</b></div>
<input id="cName" placeholder="Your name"><textarea id="cAddr" rows="2" placeholder="Delivery address"></textarea>
<button class="btn wa full" id="checkout">Order on WhatsApp</button></div></aside>
<div class="toast" id="toast"></div>
<a class="wa-float" href="https://wa.me/${WHATSAPP}" target="_blank" aria-label="WhatsApp">${svgIcon("whatsapp","wa-glyph")}</a>`;

$("#footer").innerHTML=`<footer class="footer"><div class="wrap fgrid">
<div><img src="${IMG}logo-sm.png" class="flogo" alt="Divyam"><p>Divyam हर्बल Soap Pvt. लिमिटेड – pure, handmade Ayurvedic soaps made with herbs from Bihar's soil.</p>
<a class="social" href="https://www.instagram.com/amarkant.jha.31392" target="_blank">📸 Instagram</a></div>
<div><h4>Quick Links</h4>${links.map(l=>`<a href="${l[0]}">${l[1]}</a>`).join("")}</div>
<div><h4>Contact</h4><p class="fcontact"><a class="fcontact-link" href="tel:+917903851060">${svgIcon("phone","footer-icon")}<span>+91 7903851060</span></a></p><p class="fcontact"><a class="fcontact-link" href="https://wa.me/${WHATSAPP}" target="_blank">${svgIcon("whatsapp","footer-icon wa-contact-icon")}<span>WhatsApp us</span></a></p>
<p class="fcontact faddress">${svgIcon("pin","footer-icon")}<span>At. Post. Kapan, Ward No 6, Near Hanuman Temple East, Bibhutipur, Samastipur, Bihar – 848236</span></p></div>
</div><div class="copy">© ${new Date().getFullYear()} Divyam हर्बल Soap Pvt. लिमिटेड. All rights reserved.</div></footer>`;

$$('[data-icon]').forEach(el=>{el.innerHTML=svgIcon(el.dataset.icon);});

/* Mobile menu */
$(".burger").onclick=()=>document.body.classList.toggle("menu-open");
addEventListener("scroll",()=>$(".nav").classList.toggle("scrolled",scrollY>30));

/* Cart */
let cart=JSON.parse(localStorage.getItem("divyamCart")||"[]");
const findProduct=id=>ALL_PRODUCTS.find(p=>p.id===id);
const save=()=>{localStorage.setItem("divyamCart",JSON.stringify(cart));renderCart();};
function addToCart(id,q=1){const it=cart.find(c=>c.id===id);it?it.q+=q:cart.push({id,q});save();toast("Added to cart ✓");const b=$(".cart-btn");b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump");}
function setQty(id,d){const it=cart.find(c=>c.id===id);if(!it)return;it.q+=d;if(it.q<1)cart=cart.filter(c=>c.id!==id);save();}
function renderCart(){
 const n=cart.reduce((a,c)=>a+c.q,0);$("#cartCount").textContent=n;
 let tot=0,hasAsk=false;
 $("#cartItems").innerHTML=cart.length?cart.map(c=>{const p=findProduct(c.id);if(p.price==null){hasAsk=true;}else{tot+=p.price*c.q;}
  const rate=p.price==null?`${c.q} × Price on WhatsApp`:`₹${p.price} × ${c.q}`;
  return `<div class="ci"><img src="${IMG}${p.img}" alt=""><div><b>${p.name}</b><small>${rate}</small>
  <div class="qty"><button onclick="setQty(${p.id},-1)">−</button><span>${c.q}</span><button onclick="setQty(${p.id},1)">+</button></div></div></div>`}).join("")
  :`<p class="empty">Your cart is empty 🌿<br><a href="products.html">Browse soaps</a></p>`;
 $("#cartTotal").textContent=hasAsk?(tot?`₹${tot} + cleaner price on WhatsApp`:"Price on WhatsApp"):"₹"+tot;
}
const openCart=()=>document.body.classList.add("cart-open"), closeCart=()=>document.body.classList.remove("cart-open");
$(".cart-btn").onclick=openCart;$(".x").onclick=closeCart;$(".drawer-bg").onclick=closeCart;
$("#checkout").onclick=()=>{
 if(!cart.length)return toast("Cart is empty");
 let tot=0,hasAsk=false;const lines=cart.map((c,i)=>{const p=findProduct(c.id);if(p.price==null){hasAsk=true;return `${i+1}. ${p.name} x ${c.q} = Price on WhatsApp`;}tot+=p.price*c.q;return `${i+1}. ${p.name} x ${c.q} = ₹${p.price*c.q}`});
 const total=hasAsk?(tot?`*Total: ₹${tot} + cleaner prices on WhatsApp*`:"*Prices: Confirm on WhatsApp*"):`*Total: ₹${tot}*`;
 const msg=`🌿 *New Order – Divyam Herbal Soap*\n\n${lines.join("\n")}\n\n${total}\n\nName: ${$("#cName").value||"-"}\nAddress: ${$("#cAddr").value||"-"}`;
 window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,"_blank");
};
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("show");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("show"),1800);}
renderCart();

/* Product cards */
const priceHTML=p=>p.price==null?`<b class="ask-price">Price on WhatsApp</b>`:`<b>₹${p.price}</b>${p.mrp?`<s>₹${p.mrp}</s>`:""}`;
const orderText=p=>`Hi, I want to order: ${p.name}${p.price==null?" (Price on WhatsApp)":" (₹"+p.price+")"}`;
function card(p){const discount=p.price!=null&&p.mrp?Math.round((1-p.price/p.mrp)*100):0;return `<div class="pcard reveal"><div class="pimg" onclick="openProduct(${p.id})"><img src="${IMG}${p.img}" alt="${p.name}" loading="lazy">${discount>0?`<span class="off">${discount}% OFF</span>`:""}</div>
<div class="pbody"><small class="cat">${p.cat}</small><h3 onclick="openProduct(${p.id})">${p.name}</h3><p class="hi">${p.hi}</p>
<div class="price">${priceHTML(p)}<span class="stars">★★★★★</span></div>
<div class="pbtns"><button class="btn sm" onclick="addToCart(${p.id})">Add to Cart</button><a class="btn sm wa" target="_blank" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(orderText(p))}">WhatsApp</a></div></div></div>`;}
window.renderProducts=(el,list)=>{el.innerHTML=list.map(card).join("");observe();};

/* Product modal */
document.body.insertAdjacentHTML("beforeend",`<div class="modal" id="modal"><div class="mbox"><button class="mx" aria-label="Close">✕</button><div id="mcontent"></div></div></div>`);
window.openProduct=id=>{const p=findProduct(id);
 $("#mcontent").innerHTML=`<div class="mgrid"><img src="${IMG}${p.img}" alt="${p.name}"><div><small class="cat">${p.cat}</small><h2>${p.name}</h2><p class="hi">${p.hi}</p>
 <div class="price big">${priceHTML(p)}</div><p>${p.desc}</p><ul class="ticks">${p.benefits.map(b=>`<li>${b}</li>`).join("")}</ul>
 <p class="muted">${p.meta||(p.cat==="Home Care"?"Divyam Home Care • Daily cleaning":"Weight: 100 g • Handmade • Paraben free")}</p><div class="pbtns"><button class="btn" onclick="addToCart(${p.id})">Add to Cart</button>
 <a class="btn wa" target="_blank" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(orderText(p))}">Buy on WhatsApp</a></div></div></div>`;
 $("#modal").classList.add("show");};
$("#modal").onclick=e=>{if(e.target.id==="modal"||e.target.classList.contains("mx"))$("#modal").classList.remove("show");};

/* Lightbox */
document.body.insertAdjacentHTML("beforeend",`<div class="lightbox" id="lb"><img alt=""></div>`);
document.addEventListener("click",e=>{const g=e.target.closest("[data-lb]");if(g){$("#lb img").src=g.dataset.lb;$("#lb").classList.add("show");}else if(e.target.closest("#lb"))$("#lb").classList.remove("show");});

/* Scroll reveal + counters */
let io;function observe(){io=io||new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);
 const c=en.target.dataset.count;if(c){let v=0;const t=setInterval(()=>{v+=Math.ceil(c/40);if(v>=c){v=c;clearInterval(t);}en.target.textContent=v+(en.target.dataset.suf||"");},30);}}}),{threshold:.12});
 $$(".reveal:not(.in),[data-count]").forEach(e=>io.observe(e));}
observe();

/* Product page filters */
const grid=$("#productGrid");
if(grid){let cat="All",q="";const cats=["All",...new Set(PRODUCTS.map(p=>p.cat))];
 $("#filters").innerHTML=cats.map(c=>`<button class="chip ${c==="All"?"on":""}" data-c="${c}">${c}</button>`).join("");
 const draw=()=>renderProducts(grid,PRODUCTS.filter(p=>(cat==="All"||p.cat===cat)&&(p.name+p.hi).toLowerCase().includes(q)));
 $("#filters").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;cat=b.dataset.c;$$(".chip").forEach(x=>x.classList.toggle("on",x===b));draw();};
 $("#search").oninput=e=>{q=e.target.value.toLowerCase();draw();};draw();}
const cleanerGrid=$("#cleanerGrid");if(cleanerGrid)renderProducts(cleanerGrid,CLEANERS);
const feat=$("#featured");if(feat)renderProducts(feat,PRODUCTS.slice(0,8));
const gal=$("#galleryGrid");if(gal){const all=[...PRODUCTS.map(p=>p.img),"hero.jpg","making.jpg","ingredients.jpg","bath.jpg",...RANGE];
 gal.innerHTML=all.map(i=>`<div class="gitem reveal" data-lb="${IMG}${i}"><img src="${IMG}${i}" loading="lazy" alt="Divyam gallery"></div>`).join("");observe();}
const rng=$("#rangeGrid");if(rng){rng.innerHTML=RANGE.map(i=>`<div class="gitem reveal" data-lb="${IMG}${i}"><img src="${IMG}${i}" loading="lazy" alt="Divyam cleaning product"></div>`).join("");observe();}

/* Testimonial slider with pause */
const ts=$("#tslider");if(ts){let i=0,on=!matchMedia("(prefers-reduced-motion: reduce)").matches;const s=$$(".tcard",ts);
 const show=n=>s.forEach((x,k)=>x.classList.toggle("on",k===n));show(0);
 setInterval(()=>{if(on){i=(i+1)%s.length;show(i);}},4000);
 $("#tpause").onclick=e=>{on=!on;e.target.textContent=on?"⏸ Pause":"▶ Play";};}

/* Contact form -> WhatsApp */
const cf=$("#contactForm");if(cf)cf.onsubmit=e=>{e.preventDefault();const f=new FormData(cf);
 const msg=`📩 *Enquiry – Divyam Website*\nName: ${f.get("name")}\nPhone: ${f.get("phone")}\nSubject: ${f.get("subject")}\nMessage: ${f.get("message")}`;
 window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,"_blank");cf.reset();toast("Opening WhatsApp…");};
