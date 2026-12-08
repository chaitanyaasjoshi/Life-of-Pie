/* ===== Life of Pie — shared script ===== */
const WHATSAPP = "918871536802"; // +91 88715 36802

/* ---------- MENU DATA ---------- */
const CATS = ["Cakes","Pastries","Cookies","Cupcakes","Tea Cakes","Croissants","Breads","Beverages"];
const MENU = [
  // CAKES
  {id:"choc-truffle",cat:"Cakes",name:"Belgian Chocolate Truffle",price:749,wt:"500 g · serves 4–6",img:"images/cake-chocolate.jpg",
   desc:"Rich dark chocolate sponge layered with silky Belgian ganache and finished with chocolate shavings.",
   ing:["Refined flour","Belgian dark chocolate","Fresh cream","Butter","Cocoa","Sugar","Eggs (eggless on request)","Vanilla"]},
  {id:"red-velvet",cat:"Cakes",name:"Red Velvet",price:699,wt:"500 g · serves 4–6",img:"images/cake-redvelvet.jpg",
   desc:"Our signature velvety cocoa sponge with tangy cream-cheese frosting and fresh strawberries.",
   ing:["Flour","Cocoa","Buttermilk","Cream cheese","Butter","Sugar","Beetroot-based colour","Vanilla","Eggs"]},
  {id:"black-forest",cat:"Cakes",name:"Black Forest Gateau",price:679,wt:"500 g · serves 4–6",img:"images/cake-blackforest.jpg",
   desc:"A timeless classic — chocolate sponge soaked in cherry syrup, layered with whipped cream and cherries.",
   ing:["Flour","Cocoa","Whipped cream","Black cherries","Sugar","Butter","Eggs","Dark chocolate curls"]},
  {id:"vanilla-fruit",cat:"Cakes",name:"Vanilla Fruit Gateau",price:629,wt:"500 g · serves 4–6",img:"images/cake-vanilla.jpg",
   desc:"Light vanilla-bean sponge topped with fresh seasonal fruit and a glossy chocolate drizzle.",
   ing:["Flour","Fresh cream","Seasonal fruit","Vanilla bean","Butter","Sugar","Eggs","Dark chocolate"]},
  {id:"choco-rasp",cat:"Cakes",name:"Choco-Raspberry Torte",price:769,wt:"500 g · serves 4–6",img:"images/cake-chocoraspberry.jpg",
   desc:"A decadent chocolate torte with a bright raspberry compote centre and ganache glaze.",
   ing:["Dark chocolate","Flour","Raspberries","Fresh cream","Butter","Sugar","Eggs","Cocoa"]},
  {id:"lemon-cheesecake",cat:"Cakes",name:"Baked Lemon Cheesecake",price:789,wt:"450 g · serves 4–6",img:"images/cake-cheesecake.jpg",
   desc:"Zesty, creamy baked lemon cheesecake set on a buttery biscuit base.",
   ing:["Cream cheese","Lemon","Digestive biscuits","Butter","Sugar","Eggs","Fresh cream"]},
  // PASTRIES
  {id:"choc-pastry",cat:"Pastries",name:"Chocolate Pastry",price:85,wt:"110 g · single serve",img:"images/pastry-chocolate.jpg",
   desc:"A single-serve slice of moist chocolate sponge and smooth ganache — our bestseller.",
   ing:["Flour","Cocoa","Chocolate","Fresh cream","Sugar","Butter","Eggs"]},
  {id:"lemon-tart",cat:"Pastries",name:"Lemon Tart",price:95,wt:"120 g · single serve",img:"images/pastry-lemontart.jpg",
   desc:"Crisp buttery tart shell filled with tangy lemon curd and topped with fresh fruit.",
   ing:["Flour","Butter","Lemon","Eggs","Sugar","Cream","Blackberries"]},
  {id:"fruit-tartlets",cat:"Pastries",name:"Mini Fruit Tartlets",price:160,wt:"set of 3 · 150 g",img:"images/pastry-tartlets.jpg",
   desc:"Bite-size buttery tartlets piped with vanilla cream and topped with fruit.",
   ing:["Flour","Butter","Custard cream","Assorted fruit","Sugar","Vanilla"]},
  {id:"butterscotch-slice",cat:"Pastries",name:"Butterscotch Caramel Slice",price:90,wt:"120 g · single serve",img:"images/pastry-butterscotch.jpg",
   desc:"Light butterscotch mousse slice with a caramel glaze and praline crunch.",
   ing:["Flour","Butterscotch","Caramel","Fresh cream","Praline","Sugar","Butter","Eggs"]},
  // COOKIES
  {id:"choco-chip",cat:"Cookies",name:"Choco Chip Cookies",price:199,wt:"box of 6 · 180 g",img:"images/cookies-chocochip.jpg",
   desc:"Chewy centres, crisp edges, loaded with melting chocolate chips.",
   ing:["Flour","Butter","Brown sugar","Chocolate chips","Eggs","Vanilla","Baking soda"]},
  {id:"butter-cookies",cat:"Cookies",name:"Assorted Butter Cookies",price:179,wt:"box of 8 · 200 g",img:"images/cookies-assorted.jpg",
   desc:"A classic box of melt-in-the-mouth butter cookies, perfect with tea.",
   ing:["Flour","Butter","Sugar","Vanilla","Milk solids"]},
  // CUPCAKES
  {id:"vanilla-cupcake",cat:"Cupcakes",name:"Classic Vanilla Cupcakes",price:199,wt:"set of 4 · 240 g",img:"images/cupcake-classic.jpg",
   desc:"Fluffy vanilla cupcakes crowned with pastel pink & blue buttercream swirls.",
   ing:["Flour","Butter","Sugar","Vanilla","Eggs","Milk","Food-grade colour"]},
  {id:"choc-cupcake",cat:"Cupcakes",name:"Double Chocolate Cupcakes",price:229,wt:"set of 4 · 260 g",img:"images/cupcake-chocolate.jpg",
   desc:"Rich chocolate cupcakes topped with a generous chocolate buttercream swirl.",
   ing:["Flour","Cocoa","Chocolate","Butter","Sugar","Eggs","Fresh cream"]},
  // TEA CAKES
  {id:"tiramisu",cat:"Tea Cakes",name:"Tiramisu Tea Cake",price:120,wt:"130 g · single serve",img:"images/teacake-tiramisu.jpg",
   desc:"Coffee-soaked sponge layered with mascarpone cream and dusted with cocoa.",
   ing:["Flour","Mascarpone","Coffee","Cocoa","Fresh cream","Sugar","Eggs"]},
  {id:"honey-berry",cat:"Tea Cakes",name:"Honey-Berry Tea Cake",price:110,wt:"130 g · single serve",img:"images/teacake-honeyberry.jpg",
   desc:"A soft tea-time cake drizzled with honey and crowned with fresh berries.",
   ing:["Flour","Honey","Butter","Mixed berries","Sugar","Eggs","Vanilla"]},
  {id:"pancake-stack",cat:"Tea Cakes",name:"Fluffy Pancake Stack",price:150,wt:"200 g · serves 1–2",img:"images/teacake-pancake.jpg",
   desc:"A warm stack of buttermilk pancakes with fresh fruit and maple syrup.",
   ing:["Flour","Buttermilk","Eggs","Butter","Maple syrup","Fresh fruit"]},
  // CROISSANTS
  {id:"butter-croissant",cat:"Croissants",name:"Butter Croissant",price:90,wt:"70 g · each",img:"images/croissant-butter.jpg",
   desc:"Flaky, golden, 24-hour laminated all-butter croissant baked fresh each morning.",
   ing:["Flour","French butter","Milk","Yeast","Sugar","Salt"]},
  {id:"blueberry-danish",cat:"Croissants",name:"Blueberry Danish",price:120,wt:"90 g · each",img:"images/croissant-danish.jpg",
   desc:"Buttery laminated danish pastry with a sweet blueberry compote.",
   ing:["Flour","Butter","Blueberries","Cream cheese","Sugar","Yeast"]},
  // BREADS
  {id:"baguette",cat:"Breads",name:"Artisan Baguette",price:120,wt:"250 g · loaf",img:"images/bread-baguette.jpg",
   desc:"Crusty French-style baguette with a soft, airy crumb — baked fresh daily.",
   ing:["Flour","Water","Yeast","Salt"]},
  {id:"sourdough",cat:"Breads",name:"Sourdough Loaf",price:220,wt:"500 g · loaf",img:"images/bread-sourdough.jpg",
   desc:"Slow-fermented 24-hour sourdough with a crackly crust and tangy crumb.",
   ing:["Flour","Water","Natural sourdough starter","Salt"]},
  // BEVERAGES
  {id:"masala-chai",cat:"Beverages",name:"Masala Chai",price:60,wt:"200 ml",img:"images/bev-chai.jpg",
   desc:"Home-style spiced tea brewed with fresh ginger, cardamom and cloves.",
   ing:["Tea","Milk","Ginger","Cardamom","Cloves","Sugar"]},
  {id:"hot-choc",cat:"Beverages",name:"Classic Hot Chocolate",price:130,wt:"250 ml",img:"images/bev-hotchocolate.jpg",
   desc:"Thick, warm drinking chocolate made with real dark cocoa and cream.",
   ing:["Milk","Dark chocolate","Cocoa","Sugar","Fresh cream"]},
  {id:"cappuccino",cat:"Beverages",name:"Cappuccino",price:120,wt:"200 ml",img:"images/bev-coffee.jpg",
   desc:"Freshly pulled espresso topped with steamed milk and silky foam art.",
   ing:["Espresso","Milk","Sugar (optional)"]},
  {id:"lemon-ice-tea",cat:"Beverages",name:"Lemon Iced Tea",price:90,wt:"300 ml",img:"images/bev-tea.jpg",
   desc:"Chilled black tea with fresh lemon and a hint of honey.",
   ing:["Black tea","Lemon","Honey","Ice"]},
  {id:"cold-coffee",cat:"Beverages",name:"Cold Coffee Parfait",price:140,wt:"300 ml",img:"images/bev-coldcoffee.jpg",
   desc:"Creamy blended cold coffee layered and topped with whipped cream.",
   ing:["Coffee","Milk","Fresh cream","Sugar","Chocolate"]},
];
const byId = id => MENU.find(m=>m.id===id);
const rupee = n => "₹"+n.toLocaleString("en-IN");

/* ---------- CART (localStorage) ---------- */
let cart = [];
function loadCart(){ try{ cart = JSON.parse(localStorage.getItem("lop_cart")||"[]"); }catch(e){ cart=[]; } }
function saveCart(){ try{ localStorage.setItem("lop_cart",JSON.stringify(cart)); }catch(e){} }
function cartQty(){ return cart.reduce((s,c)=>s+c.qty,0); }
function cartTotal(){ return cart.reduce((s,c)=>{const m=byId(c.id);return s+(m?m.price*c.qty:0);},0); }
function addToCart(id,qty=1){
  const ex = cart.find(c=>c.id===id);
  if(ex) ex.qty+=qty; else cart.push({id,qty});
  saveCart(); renderCart(); updateCartCount();
  toast(`Added ${byId(id).name} to cart`);
}
function setQty(id,qty){
  const ex=cart.find(c=>c.id===id); if(!ex)return;
  ex.qty=qty; if(ex.qty<=0) cart=cart.filter(c=>c.id!==id);
  saveCart(); renderCart(); updateCartCount();
}
function updateCartCount(){ const el=document.getElementById("cartCount"); if(el){ const q=cartQty(); el.textContent=q; el.style.display=q?"flex":"none"; } }

function renderCart(){
  const box=document.getElementById("cartItems"), foot=document.getElementById("cartFoot");
  if(!box) return;
  if(!cart.length){ box.innerHTML=`<div class="cart-empty">Your cart is empty.<br>Add some treats! 🧁</div>`; if(foot) foot.style.display="none"; return; }
  if(foot) foot.style.display="block";
  box.innerHTML = cart.map(c=>{const m=byId(c.id); if(!m)return"";return `
    <div class="citem">
      <img src="${m.img}" alt="${m.name}">
      <div class="ci-b">
        <h5>${m.name}</h5>
        <div class="ci-wt">${m.wt}</div>
        <div class="ci-row">
          <div class="ci-qty">
            <button onclick="setQty('${m.id}',${c.qty-1})" aria-label="decrease">−</button>
            <span>${c.qty}</span>
            <button onclick="setQty('${m.id}',${c.qty+1})" aria-label="increase">+</button>
          </div>
          <div class="ci-price">${rupee(m.price*c.qty)}</div>
        </div>
        <button class="ci-remove" onclick="setQty('${m.id}',0)">Remove</button>
      </div>
    </div>`;}).join("");
  const sub=cartTotal();
  document.getElementById("cartSub").textContent=rupee(sub);
  document.getElementById("cartGrand").textContent=rupee(sub);
}
function openCart(){ document.getElementById("cartDrawer").classList.add("open"); document.getElementById("overlay").classList.add("open"); }
function closeCart(){ document.getElementById("cartDrawer").classList.remove("open"); document.getElementById("overlay").classList.remove("open"); }
function checkoutWhatsApp(){
  if(!cart.length) return;
  let msg="Hi Life of Pie! 🧁 I'd like to order:%0A";
  cart.forEach(c=>{const m=byId(c.id); msg+=`• ${m.name} (${m.wt}) × ${c.qty} — ${rupee(m.price*c.qty)}%0A`;});
  msg+=`%0ATotal: ${rupee(cartTotal())}%0A%0AName:%0AAddress (for delivery):%0APreferred date/time:`;
  window.open(`https://wa.me/${WHATSAPP}?text=${msg}`,"_blank");
}

/* ---------- TOAST ---------- */
let toastT;
function toast(text){
  let t=document.getElementById("toast");
  if(!t){ t=document.createElement("div"); t.id="toast"; t.className="toast";
    t.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg><span></span>`;
    document.body.appendChild(t); }
  t.querySelector("span").textContent=text;
  t.classList.add("show"); clearTimeout(toastT);
  toastT=setTimeout(()=>t.classList.remove("show"),2200);
}

/* ---------- MENU RENDER + SEARCH ---------- */
function renderMenu(){
  const list=document.getElementById("menuList"); if(!list) return;
  list.innerHTML = CATS.map(cat=>{
    const items=MENU.filter(m=>m.cat===cat);
    return `<div class="cat reveal" data-cat="${cat.toLowerCase()}">
      <div class="cat-title"><h3>${cat}</h3><span class="rule"></span></div>
      <div class="items">
        ${items.map(m=>`
          <div class="item" data-name="${m.name.toLowerCase()}" data-cat="${cat.toLowerCase()}" data-ing="${m.ing.join(' ').toLowerCase()}" onclick="openModal('${m.id}')">
            <div class="pic">
              <img src="${m.img}" alt="${m.name}" loading="lazy">
              <button class="quick" onclick="event.stopPropagation();addToCart('${m.id}')" aria-label="Add to cart">
                <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
              </button>
            </div>
            <div class="body">
              <div class="top"><h4>${m.name}</h4><span class="price">${rupee(m.price)}</span></div>
              <div class="wt">${m.wt}</div>
              <p class="desc">${m.desc}</p>
            </div>
          </div>`).join("")}
      </div>
    </div>`;
  }).join("");
  observeReveal();
}
function runSearch(){
  const q=(document.getElementById("search").value||"").trim().toLowerCase();
  const active=document.querySelector(".chip.active");
  const filt=active?active.dataset.filter:"all";
  let shown=0;
  document.querySelectorAll(".cat").forEach(sec=>{
    let vis=0;
    sec.querySelectorAll(".item").forEach(it=>{
      const matchQ=!q||it.dataset.name.includes(q)||it.dataset.cat.includes(q)||it.dataset.ing.includes(q);
      const matchC=filt==="all"||it.dataset.cat===filt;
      const ok=matchQ&&matchC; it.style.display=ok?"":"none"; if(ok){vis++;shown++;}
    });
    sec.style.display=vis?"":"none";
  });
  document.getElementById("empty").style.display=shown?"none":"block";
  const note=document.getElementById("searchNote");
  note.textContent = q?`${shown} ${shown===1?"treat":"treats"} found for "${document.getElementById('search').value.trim()}"`:"";
}

/* ---------- PRODUCT MODAL + SIMILAR ---------- */
let modalQty=1, modalId=null;
function openModal(id){
  const m=byId(id); if(!m) return; modalId=id; modalQty=1;
  const sim=MENU.filter(x=>x.cat===m.cat&&x.id!==id).slice(0,3);
  const mb=document.getElementById("modalBody");
  mb.innerHTML=`
    <button class="modal-close" onclick="closeModal()" aria-label="Close">×</button>
    <div class="mcat">${m.cat}</div>
    <h2>${m.name}</h2>
    <div class="modal-meta"><span class="mprice">${rupee(m.price)}</span><span class="mwt">${m.wt}</span></div>
    <p class="mdesc">${m.desc}</p>
    <div class="ing-title">Ingredients</div>
    <div class="ing-list">${m.ing.map(i=>`<span>${i}</span>`).join("")}</div>
    <div class="modal-actions">
      <div class="qty">
        <button onclick="modalQtyChange(-1)">−</button><span id="modalQty">1</span><button onclick="modalQtyChange(1)">+</button>
      </div>
      <button class="btn btn-pink" onclick="addFromModal()">Add to cart</button>
    </div>`;
  document.getElementById("modalImg").innerHTML=`<img src="${m.img}" alt="${m.name}">`;
  const simBox=document.getElementById("modalSimilar");
  if(sim.length){
    simBox.style.display="block";
    simBox.innerHTML=`<h4>You may also like</h4><div class="sim-grid">${sim.map(s=>`
      <div class="sim" onclick="openModal('${s.id}')">
        <img src="${s.img}" alt="${s.name}">
        <div class="si"><h5>${s.name}</h5><div class="sp">${rupee(s.price)}</div></div>
      </div>`).join("")}</div>`;
  } else simBox.style.display="none";
  document.getElementById("productModal").classList.add("open");
  document.getElementById("overlay").classList.add("open");
  document.getElementById("productModal").scrollTop=0;
}
function modalQtyChange(d){ modalQty=Math.max(1,modalQty+d); document.getElementById("modalQty").textContent=modalQty; }
function addFromModal(){ addToCart(modalId,modalQty); closeModal(); }
function closeModal(){ document.getElementById("productModal").classList.remove("open"); if(!document.getElementById("cartDrawer").classList.contains("open")) document.getElementById("overlay").classList.remove("open"); }

/* ---------- REVEAL ON SCROLL ---------- */
let io;
function observeReveal(){
  if(!("IntersectionObserver" in window)){ document.querySelectorAll(".reveal").forEach(e=>e.classList.add("in")); return; }
  io=io||new IntersectionObserver((ents)=>{ents.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.12});
  document.querySelectorAll(".reveal:not(.in)").forEach(e=>io.observe(e));
}

/* ---------- NAV / FORMS ---------- */
function initCommon(){
  loadCart(); updateCartCount(); renderCart();
  const mb=document.getElementById("menuBtn");
  if(mb) mb.addEventListener("click",()=>document.getElementById("navLinks").classList.toggle("open"));
  document.querySelectorAll("#navLinks a").forEach(a=>a.addEventListener("click",()=>document.getElementById("navLinks").classList.remove("open")));
  const cb=document.getElementById("cartOpenBtn"); if(cb) cb.addEventListener("click",openCart);
  const cc=document.getElementById("cartCloseBtn"); if(cc) cc.addEventListener("click",closeCart);
  const ov=document.getElementById("overlay"); if(ov) ov.addEventListener("click",()=>{closeCart();closeModal();});
  const co=document.getElementById("checkoutBtn"); if(co) co.addEventListener("click",checkoutWhatsApp);
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeCart();closeModal();}});
  observeReveal();
}

/* ---------- INIT per page ---------- */
document.addEventListener("DOMContentLoaded",()=>{
  initCommon();
  if(document.getElementById("menuList")){
    renderMenu();
    const s=document.getElementById("search"); if(s) s.addEventListener("input",runSearch);
    document.querySelectorAll(".chip").forEach(ch=>ch.addEventListener("click",()=>{
      document.querySelectorAll(".chip").forEach(c=>c.classList.remove("active"));
      ch.classList.add("active"); runSearch();
    }));
    const of=document.getElementById("orderForm");
    if(of) of.addEventListener("submit",e=>{e.preventDefault();document.getElementById("formMsg").style.display="block";of.querySelector("button[type=submit]").textContent="Request sent ✓";});
  }
  if(document.getElementById("reviewsList")) initReviews();
});

/* ---------- REVIEWS ---------- */
const SEED_REVIEWS=[
  {name:"Ananya Mehta",rating:5,text:"The Belgian chocolate truffle cake was the star of my sister's birthday. So fresh and not too sweet. Will order again!",date:"2026-11-28"},
  {name:"Rohan Verma",rating:5,text:"Ordered a custom red velvet for our anniversary — Pawni and Chaitanyaa nailed the design and it tasted amazing. Delivery was right on time.",date:"2026-11-20"},
  {name:"Sneha Pillai",rating:4,text:"Love the cookies and the masala chai combo. Cosy home-bakery feel and the packaging was really cute.",date:"2026-11-14"},
  {name:"Imran Qureshi",rating:5,text:"Sourdough is genuinely the best I've had in the area. You can tell it's made with real care.",date:"2026-11-05"},
  {name:"Kavya Nair",rating:5,text:"Cupcakes for my daughter's class party were a huge hit — the blue and pink swirls looked adorable. Thank you!",date:"2026-10-29"},
];
function starStr(n){ return "★".repeat(n)+"☆".repeat(5-n); }
function loadReviews(){ try{ const s=JSON.parse(localStorage.getItem("lop_reviews")||"null"); return s||SEED_REVIEWS.slice(); }catch(e){ return SEED_REVIEWS.slice(); } }
function saveReviews(r){ try{ localStorage.setItem("lop_reviews",JSON.stringify(r)); }catch(e){} }
let revRating=0;
function initReviews(){
  renderReviews();
  document.querySelectorAll("#starPick span").forEach(st=>{
    st.addEventListener("mouseenter",()=>paintStars(+st.dataset.v));
    st.addEventListener("click",()=>{revRating=+st.dataset.v;paintStars(revRating);});
  });
  const sp=document.getElementById("starPick");
  if(sp) sp.addEventListener("mouseleave",()=>paintStars(revRating));
  const f=document.getElementById("reviewForm");
  if(f) f.addEventListener("submit",e=>{
    e.preventDefault();
    const name=document.getElementById("revName").value.trim();
    const text=document.getElementById("revText").value.trim();
    if(!name||!text||!revRating){ document.getElementById("revMsg").textContent="Please add your name, a rating and a few words."; document.getElementById("revMsg").style.display="block"; return; }
    const all=loadReviews();
    all.unshift({name,rating:revRating,text,date:new Date().toISOString().slice(0,10)});
    saveReviews(all); renderReviews();
    f.reset(); revRating=0; paintStars(0);
    document.getElementById("revMsg").style.color=""; document.getElementById("revMsg").textContent="Thank you! Your review has been added. 💛";
    document.getElementById("revMsg").style.display="block";
  });
}
function paintStars(n){ document.querySelectorAll("#starPick span").forEach(s=>s.classList.toggle("on",+s.dataset.v<=n)); }
function renderReviews(){
  const all=loadReviews();
  const list=document.getElementById("reviewsList");
  list.innerHTML=all.map(r=>`
    <div class="review reveal">
      <div class="rh">
        <div class="ravt">${r.name.charAt(0).toUpperCase()}</div>
        <div><div class="rn">${escapeHtml(r.name)}</div><div class="rd">${fmtDate(r.date)}</div></div>
        <div class="rstars">${starStr(r.rating)}</div>
      </div>
      <p>${escapeHtml(r.text)}</p>
    </div>`).join("");
  const avg=(all.reduce((s,r)=>s+r.rating,0)/all.length)||0;
  const an=document.getElementById("avgNum"), as=document.getElementById("avgStars"), ac=document.getElementById("avgCount");
  if(an){ an.textContent=avg.toFixed(1); as.textContent=starStr(Math.round(avg)); ac.textContent=`${all.length} review${all.length!==1?"s":""}`; }
  observeReveal();
}
function fmtDate(d){ try{ return new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}); }catch(e){ return d; } }
function escapeHtml(s){ return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
