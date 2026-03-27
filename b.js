JS (Main logic — multi-store, products, Stripe checkout)

main.js (load all stores)

const stores = [
  { id: 1, name: "AI Tech Store" },
  { id: 2, name: "Smart Gadgets" }
];

const storeList = document.getElementById("storeList");
stores.forEach(s => {
  const div = document.createElement("div");
  div.className="card";
  div.innerHTML=`<h3>${s.name}</h3><a href="store.html?id=${s.id}">Visit Store</a>`;
  storeList.appendChild(div);
});

store.js (load products)

const params = new URLSearchParams(window.location.search);
const storeId = params.get("id");

const productsData = {
  1: [{id:1,name:"AI Headphones",price:199},{id:2,name:"Smart Glasses",price:299}],
  2: [{id:3,name:"Pro Keyboard",price:149}]
};

document.getElementById("storeName").innerText = "Store #" + storeId;
const productList = document.getElementById("productList");

productsData[storeId].forEach(p=>{
  const div = document.createElement("div");
  div.className="card";
  div.innerHTML=`<h3>${p.name}</h3><p>$${p.price}</p><a href="product.html?id=${p.id}&store=${storeId}">View</a>`;
  productList.appendChild(div);
});

product.js (Stripe buy)

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
const storeId = params.get("store");

const products = {
  1:{name:"AI Headphones",desc:"Premium AI sound",price:199},
  2:{name:"Smart Glasses",desc:"Augmented reality",price:299},
  3:{name:"Pro Keyboard",desc:"Mechanical precision",price:149}
};

const product = products[productId];
document.getElementById("productName").innerText = product.name;
document.getElementById("productDesc").innerText = product.desc;
document.getElementById("productPrice").innerText = "$"+product.price;

document.getElementById("buyBtn").addEventListener("click", ()=>{
  // Redirect to your Stripe Checkout
  window.location.href=`checkout.html?price=${product.price}&store=${storeId}&product=${productId}`;
});