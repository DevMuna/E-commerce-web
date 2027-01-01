// ===== HALKAN KU QOR LAMBARADAADA =====
const WHATSAPP="252616975477"; //  + lambarka, bilaa + iyo bilaa 0
const PAY_NUMBERS={"EVC Plus":"0616975477","Zaad":"0636975477","Sahal":"0906975477"};
// =====================================

const categories=[
{name:"Fashion & Clothing",img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80"},
{name:"Electronics",img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80"},
{name:"Shoes & Footwear",img:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80"},
{name:"Home & Living",img:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80"},
{name:"Beauty & Skincare",img:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80"},
{name:"Bags & Accessories",img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"},
{name:"Jewelry & Watches",img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"},
{name:"Sports & Fitness",img:"https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80"},
{name:"Kids & Baby",img:"https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=600&q=80"},
{name:"Grocery & Essentials",img:"https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80"},
{name:"Office & Stationery",img:"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=80"},
{name:"Outdoor & Travel",img:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80"}
];
const products=[
{id:1,name:"Everyday Minimal Backpack",cat:"Bags & Accessories",price:39.99,img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",tag:"BESTSELLER"},
{id:2,name:"Wireless Studio Headphones",cat:"Electronics",price:79,img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",tag:"POPULAR"},
{id:3,name:"Classic Everyday Sneakers",cat:"Shoes & Footwear",price:64.5,img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",tag:"NEW"},
{id:4,name:"Soft Knit Weekend Sweater",cat:"Fashion & Clothing",price:48,img:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80"},
{id:5,name:"Modern Ceramic Table Set",cat:"Home & Living",price:32,img:"https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=700&q=80"},
{id:6,name:"Daily Glow Skincare Kit",cat:"Beauty & Skincare",price:27.5,img:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80"},
{id:7,name:"Timeless Analog Watch",cat:"Jewelry & Watches",price:89,img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80"},
{id:8,name:"Training & Fitness Bottle",cat:"Sports & Fitness",price:18.99,img:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=80"},
{id:9,name:"Compact Bluetooth Speaker",cat:"Electronics",price:45,img:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=80"},
{id:10,name:"Structured Everyday Tote",cat:"Bags & Accessories",price:52,img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80"},
{id:11,name:"Cozy Home Throw Blanket",cat:"Home & Living",price:36,img:"https://images.unsplash.com/photo-1600369671236-e74521d4b6ad?auto=format&fit=crop&w=700&q=80"},
{id:12,name:"Essential Baby Care Bundle",cat:"Kids & Baby",price:24.99,img:"https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=700&q=80"},
{id:13,name:"Relaxed Fit Cotton Shirt",cat:"Fashion & Clothing",price:29.5,img:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80"},
{id:14,name:"Smart Watch Active",cat:"Electronics",price:99,img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80"},
{id:15,name:"Everyday Leather Wallet",cat:"Bags & Accessories",price:22,img:"https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=700&q=80"},
{id:16,name:"Minimal Gold Hoop Earrings",cat:"Jewelry & Watches",price:19.99,img:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80"},
{id:17,name:"Home Fragrance Candle",cat:"Home & Living",price:16.5,img:"https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=80"},
{id:18,name:"Makeup Essentials Set",cat:"Beauty & Skincare",price:34,img:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=80"},
{id:19,name:"Yoga Mat & Stretch Band",cat:"Sports & Fitness",price:31,img:"https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=700&q=80"},
{id:20,name:"Kids Colorful Backpack",cat:"Kids & Baby",price:26,img:"https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=700&q=80"},
{id:21,name:"Organic Pantry Starter Box",cat:"Grocery & Essentials",price:42,img:"https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80"},
{id:22,name:"Notebook & Desk Set",cat:"Office & Stationery",price:15.99,img:"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=700&q=80"},
{id:23,name:"Travel Organizer Pouch",cat:"Outdoor & Travel",price:21,img:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80"},
{id:24,name:"Portable Power Bank",cat:"Electronics",price:28,img:"https://images.unsplash.com/photo-1609592806596-b43bada4?auto=format&fit=crop&w=700&q=80"},
{id:25,name:"Premium Running Shoes",cat:"Shoes & Footwear",price:74,img:"https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=700&q=80"},
{id:26,name:"Soft Cotton Bath Towels",cat:"Home & Living",price:25,img:"https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=700&q=80"},
{id:27,name:"Sunglasses Classic Frame",cat:"Fashion & Clothing",price:23,img:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80"},
{id:28,name:"Daily Hydration Bottle",cat:"Sports & Fitness",price:14,img:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=80"},
{id:29,name:"Silver Chain Necklace",cat:"Jewelry & Watches",price:29,img:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=80"},
{id:30,name:"Gentle Baby Blanket",cat:"Kids & Baby",price:20,img:"https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=700&q=80"}
];
let activeFilter="All",cart={},toastTimer;const $=s=>document.querySelector(s);const money=n=>"$"+n.toFixed(2);
function renderCategories(){$("#categories").innerHTML=categories.map(c=>`<button class="category-card" data-category="${c.name}"><img src="${c.img}" alt="${c.name}" loading="lazy"><span>${c.name} <b>↗</b></span></button>`).join("");}
function renderFilters(){let cats=["All",...new Set(products.map(p=>p.cat))];$("#filters").innerHTML=cats.map(c=>`<button class="filter ${c===activeFilter?"active":""}" data-filter="${c}">${c==="All"?"All items":c}</button>`).join("");}
function renderProducts(){let list=products.filter(p=>(activeFilter==="All"||p.cat===activeFilter)&&p.name.toLowerCase().includes($("#search").value.toLowerCase()));let sort=$("#sort").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);$("#products").innerHTML=list.map(p=>`<article class="product-card"><span class="sale-tag">${p.tag||"NOVA PICK"}</span><img class="product-image" src="${p.img}" alt="${p.name}" loading="lazy"><div class="product-info"><span class="product-category">${p.cat}</span><h3>${p.name}</h3><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div></div></article>`).join("");$("#empty").hidden=list.length>0;}
function updateCart(){try{localStorage.setItem("cart",JSON.stringify(cart))}catch(e){}let items=Object.values(cart);$("#cart-count").textContent=items.reduce((a,b)=>a+b.qty,0);$("#subtotal").textContent=money(items.reduce((a,b)=>a+b.qty*b.product.price,0));$("#cart-items").innerHTML=items.length?items.map(({product:p,qty})=>`<div class="cart-item"><img src="${p.img}" alt=""><div><h4>${p.name}</h4><p>${money(p.price)}</p><div class="quantity"><button data-qty="${p.id}" data-change="-1">−</button><span>${qty}</span><button data-qty="${p.id}" data-change="1">+</button><button data-remove="${p.id}">Remove</button></div></div></div>`).join(""):'<p style="padding:25px 0;color:#7b857e">Your bag is empty. Find something you love.</p>';}
function showToast(msg){$("#toast").textContent=msg;$("#toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("#toast").classList.remove("show"),2200);}
function openCart(){$("#cart-drawer").classList.add("open");$("#overlay").classList.add("show");}function closeCart(){$("#cart-drawer").classList.remove("open");$("#overlay").classList.remove("show");}
try{cart=JSON.parse(localStorage.getItem("cart"))||{}}catch(e){}
renderCategories();renderFilters();renderProducts();updateCart();
document.addEventListener("click",e=>{let f=e.target.closest("[data-filter]");if(f){activeFilter=f.dataset.filter;renderFilters();renderProducts();}let c=e.target.closest("[data-category]");if(c){activeFilter=products.some(p=>p.cat===c.dataset.category)?c.dataset.category:"All";renderFilters();renderProducts();$("#shop").scrollIntoView({behavior:"smooth"});}let a=e.target.closest("[data-add]");if(a){let p=products.find(p=>p.id===+a.dataset.add);cart[p.id]?cart[p.id].qty++:cart[p.id]={product:p,qty:1};updateCart();showToast("Added to your bag");}let q=e.target.closest("[data-qty]");if(q){let id=q.dataset.qty;cart[id].qty+=+q.dataset.change;if(cart[id].qty<=0)delete cart[id];updateCart();}let r=e.target.closest("[data-remove]");if(r){delete cart[r.dataset.remove];updateCart();}});
$("#search").addEventListener("input",renderProducts);$("#sort").addEventListener("change",renderProducts);$("#cart-open").addEventListener("click",openCart);$("#cart-close").addEventListener("click",closeCart);$("#overlay").addEventListener("click",closeCart);$("#menu-toggle").addEventListener("click",()=>$("#nav").classList.toggle("open"));$("#nav").addEventListener("click",e=>{if(e.target.matches("a"))$("#nav").classList.remove("open");});$("#search-toggle").addEventListener("click",()=>{$("#shop").scrollIntoView({behavior:"smooth"});$("#search").focus();});
const waUrl=text=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const sendWa=text=>window.open(waUrl(text),"_blank","noopener");
const total=()=>Object.values(cart).reduce((a,b)=>a+b.qty*b.product.price,0);
$("#wa-float").href=waUrl("Asc, NovaMart!");
document.querySelectorAll(".wa-link").forEach(a=>{a.href=waUrl("Asc, NovaMart!");a.textContent="+"+WHATSAPP;});
function payHelp(){const m=$("#pay-form").elements.method.value;$("#pay-help").textContent=PAY_NUMBERS[m]?`U dir ${money(total())} lambarka ${PAY_NUMBERS[m]} (${m}), kaddibna dalabka dir.`:"Lacagta bixi markaad alaabta hesho.";}
$("#checkout").addEventListener("click",()=>{if(!Object.keys(cart).length)return showToast("Bag-gaagu waa madhan yahay.");closeCart();$("#pay-total").textContent=money(total());payHelp();$("#pay").showModal();});
$("#pay-form").addEventListener("change",payHelp);
$("#pay-close").addEventListener("click",()=>$("#pay").close());
$("#pay-form").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.target);const lines=Object.values(cart).map(({product:p,qty})=>`- ${p.name} x${qty} = ${money(p.price*qty)}`).join("\n");sendWa(`DALAB CUSUB\n${lines}\nWadarta: ${money(total())}\nLacag bixin: ${d.get("method")}\nMagac: ${d.get("name")}\nTel: ${d.get("phone")}\nGoob: ${d.get("address")}`);$("#pay").close();});
$("#contact-form").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.target);sendWa(`${d.get("topic")}\nMagac: ${d.get("name")}\nTel: ${d.get("phone")}\nFariin: ${d.get("message")}`);});
