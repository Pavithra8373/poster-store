let cart=JSON.parse(localStorage.getItem("cart"))||[];
function addToCart(n,p){cart.push({n,p});localStorage.setItem("cart",JSON.stringify(cart));alert("Added")}
if(document.getElementById("cart-items")){
let t=0;
cart.forEach(i=>{let li=document.createElement("li");li.innerText=`${i.n} - ₹${i.p}`;document.getElementById("cart-items").appendChild(li);t+=i.p})
document.getElementById("total").innerText=t}