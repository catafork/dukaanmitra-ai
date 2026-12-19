const demoProducts = [
  {name:"College Notebook",category:"Stationery",price:120,stock:34,icon:"📓"},
  {name:"Blue Ball Pen",category:"Stationery",price:25,stock:80,icon:"🖊️"},
  {name:"Black T-shirt",category:"Clothing",price:800,stock:12,icon:"👕"},
  {name:"Rain Umbrella",category:"Accessories",price:450,stock:18,icon:"☂️"}
];
function money(n){return "NPR "+Number(n).toLocaleString("en-IN")}
function renderProducts(){
 const el=document.getElementById("products"); if(!el)return;
 el.innerHTML=demoProducts.map(p=>`<article class="product"><div class="product-icon">${p.icon}</div><h3>${p.name}</h3><small>${p.category} · ${p.stock} in demo stock</small><div class="price">${money(p.price)}</div></article>`).join("");
}
function answerFor(q){
 const text=q.toLowerCase();
 const matches=demoProducts.filter(p=>(p.name+" "+p.category).toLowerCase().includes(text) || text.split(/\s+/).some(w=>w.length>3 && (p.name+" "+p.category).toLowerCase().includes(w)));
 if(matches.length)return "I found: "+matches.map(p=>`${p.name} (${money(p.price)}, demo stock ${p.stock})`).join("; ")+". These are sample catalogue entries.";
 if(text.includes("college")||text.includes("notebook")||text.includes("pen"))return "For college, this demo shop has a College Notebook for NPR 120 and Blue Ball Pen for NPR 25.";
 if(text.includes("rain")||text.includes("umbrella"))return "This demo shop lists a Rain Umbrella for NPR 450. The sample stock is 18.";
 return "I can help with the sample catalogue: College Notebook, Blue Ball Pen, Black T-shirt and Rain Umbrella. Try asking about one of these. This is a rule-based demo, not a live AI connection yet.";
}
function ask(){
 const input=document.getElementById("question"); if(!input)return;
 const q=input.value.trim(); if(!q)return;
 const chat=document.getElementById("chat");
 chat.insertAdjacentHTML("beforeend",`<p class="bubble user-bubble">${escapeHtml(q)}</p><p class="bubble bot-bubble">${escapeHtml(answerFor(q))}</p>`);
 input.value=""; chat.scrollTop=chat.scrollHeight;
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderInventory(){
 const el=document.getElementById("inventory"); if(!el)return;
 el.innerHTML=demoProducts.map(p=>`<tr><td>${p.icon} ${p.name}</td><td>${p.category}</td><td>${money(p.price)}</td><td>${p.stock}</td></tr>`).join("");
 const count=document.getElementById("productCount");if(count)count.textContent=demoProducts.length;
}
document.getElementById("askBtn")?.addEventListener("click",ask);
document.getElementById("question")?.addEventListener("keydown",e=>{if(e.key==="Enter")ask()});
document.getElementById("searchBtn")?.addEventListener("click",()=>{
 const q=document.getElementById("search").value.trim(); if(!q)return;
 document.getElementById("question").value=q; ask();
 document.getElementById("products").scrollIntoView({behavior:"smooth"});
});
document.getElementById("search")?.addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("searchBtn").click()});
document.getElementById("addProduct")?.addEventListener("click",()=>{
 const name=prompt("Demo product name?");if(!name)return;
 const price=Number(prompt("Price in NPR?","100"));if(!Number.isFinite(price)||price<0){alert("Enter a valid price.");return;}
 demoProducts.push({name,category:"Other",price,stock:1,icon:"📦"});renderInventory();alert("Added to this demo session.");
});
document.getElementById("newIdea")?.addEventListener("click",()=>{
 const ideas=["Create a stationery bundle for students using notebooks and pens in the catalogue.","Highlight the rain umbrella and explain its practical use during rainy days.","Create a weekend T-shirt promotion after confirming available stock."];
 const note=document.getElementById("ideaNote");note.textContent=ideas[Math.floor(Math.random()*ideas.length)]+" (Illustrative suggestion — review before use.)";
});
renderProducts();renderInventory();
