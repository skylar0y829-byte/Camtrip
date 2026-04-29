
function showToast(message){
  const toast = document.getElementById("toast");
  if(!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(()=>toast.classList.remove("show"),2600);
}

function getCart(){
  try { return JSON.parse(localStorage.getItem("camtripCart")) || []; }
  catch(e){ return []; }
}
function saveCart(cart){
  localStorage.setItem("camtripCart", JSON.stringify(cart));
  updateCartCount();
}
function addItem(name,type,price,deposit,provider){
  const cart = getCart();
  cart.push({name,type,price:Number(price),deposit:Number(deposit),provider});
  saveCart(cart);
  showToast(name + " added to cart.");
}
function removeItem(index){
  const cart = getCart();
  cart.splice(index,1);
  saveCart(cart);
  renderCartPage();
  showToast("Item removed from cart.");
}
function updateCartCount(){
  const count = document.getElementById("cartCount");
  if(count) count.textContent = getCart().length;
}
function renderCartPage(){
  const list = document.getElementById("cartItems");
  if(!list) return;
  const cart = getCart();
  if(cart.length === 0){
    list.innerHTML = '<div class="card">Your cart is empty. Add a camera model or accessory from the model pages or set builder.</div>';
  } else {
    list.innerHTML = cart.map((item,index)=>`
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong><br>
          <span class="small">${item.type} · ${item.provider} · £${item.price}/day · deposit £${item.deposit}</span>
        </div>
        <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
      </div>
    `).join("");
  }
  const daily = cart.reduce((s,i)=>s+i.price,0);
  const deposit = cart.reduce((s,i)=>s+i.deposit,0);
  const fee = cart.length ? Math.max(3, Math.round(daily * 0.15)) : 0;
  const dailyEl = document.getElementById("cartTotal");
  const feeEl = document.getElementById("serviceFee");
  const depositEl = document.getElementById("depositTotal");
  if(dailyEl) dailyEl.textContent = "£" + daily + "/day";
  if(feeEl) feeEl.textContent = "£" + fee;
  if(depositEl) depositEl.textContent = "£" + deposit;
}
function bindAddButtons(){
  document.querySelectorAll("[data-add-item]").forEach(btn=>{
    btn.addEventListener("click",()=>{
      addItem(btn.dataset.name, btn.dataset.type, btn.dataset.price, btn.dataset.deposit, btn.dataset.provider);
    });
  });
}
function bindForms(){
  document.querySelectorAll("[data-demo-form]").forEach(form=>{
    form.addEventListener("submit",(event)=>{
      event.preventDefault();
      const success = form.querySelector(".success");
      if(success) success.classList.add("show");
      showToast("Prototype form submitted.");
      form.reset();
    });
  });
  const checkout = document.getElementById("checkoutBtn");
  if(checkout){
    checkout.addEventListener("click",()=>{
      if(getCart().length === 0) showToast("Add at least one item before checkout.");
      else showToast("Checkout simulated. No payment is collected.");
    });
  }
}
function bindQuiz(){
  const quiz = document.getElementById("cameraQuiz");
  if(!quiz) return;
  quiz.addEventListener("submit",(event)=>{
    event.preventDefault();
    const data = new FormData(quiz);
    const purpose = data.get("purpose");
    const style = data.get("style");
    let page = "ccd.html";
    let result = "Retro CCD Cameras";
    let text = "Best for vintage city photos, soft colours and nostalgic social media posts.";
    if(purpose === "party" || style === "instant"){
      page = "instant.html"; result = "Instant Cameras"; text = "Best for birthdays, house parties, graduation and printed memories.";
    } else if(purpose === "creator" || style === "video"){
      page = "creator.html"; result = "Creator Cameras & Accessories"; text = "Best for stabilised vlogs, TikTok, Instagram Reels and travel content.";
    } else if(style === "clean"){
      page = "compact.html"; result = "Compact Travel Cameras"; text = "Best for clean travel shots, casual clips and lightweight city breaks.";
    }
    const box = document.getElementById("quizResult");
    box.innerHTML = `<h3>Your match: ${result}</h3><p>${text}</p><div class="actions"><a class="btn btn-primary" href="${page}">View recommended models</a></div>`;
    box.classList.add("card");
    showToast("Recommendation generated.");
  });
}
document.addEventListener("DOMContentLoaded",()=>{
  updateCartCount();
  renderCartPage();
  bindAddButtons();
  bindForms();
  bindQuiz();
});
