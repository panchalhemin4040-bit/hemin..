const addBtn = document.getElementById("add-to-cart");
const cartMsg = document.getElementById("cart-msg");

addBtn.addEventListener("click", ()=>{
  const qtyMathiya = parseInt(document.getElementById("qty-mathiya").value) || 0;
  const qtyPapad = parseInt(document.getElementById("qty-papad").value) || 0;
  const qtyChorafadi = parseInt(document.getElementById("qty-chorafadi").value) || 0;
  const qtyPapdi = parseInt(document.getElementById("qty-papdi").value) || 0;

  if(qtyMathiya+qtyPapad+qtyChorafadi+qtyPapdi === 0){
    alert("Please select at least 1 product!");
    return;
  }

  // Product Prices
  const priceMathiya = 50;
  const pricePapad = 30;
  const priceChorafadi = 40;
  const pricePapdi = 20;

  let productsArr = [];
  let subtotal = 0;

  if(qtyMathiya>0){ productsArr.push(`Mathiya x${qtyMathiya}`); subtotal += qtyMathiya*priceMathiya; }
  if(qtyPapad>0){ productsArr.push(`Papad x${qtyPapad}`); subtotal += qtyPapad*pricePapad; }
  if(qtyChorafadi>0){ productsArr.push(`Chorafadi x${qtyChorafadi}`); subtotal += qtyChorafadi*priceChorafadi; }
  if(qtyPapdi>0){ productsArr.push(`Papdi x${qtyPapdi}`); subtotal += qtyPapdi*pricePapdi; }

  const productsStr = productsArr.join(", ");

  // Save to localStorage
  localStorage.setItem("cartProducts", productsStr);
  localStorage.setItem("cartSubtotal", subtotal);

  cartMsg.textContent = "✅ Products added to cart successfully!";
});
