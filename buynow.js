import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, set, get } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyC43G9hbPxmfbpmKN3lkAOUcL2VCV-jUk4",
  authDomain: "shree-ram-papad.firebaseapp.com",
  databaseURL: "https://shree-ram-papad-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "shree-ram-papad",
  storageBucket: "shree-ram-papad.appspot.com",
  messagingSenderId: "120187659552",
  appId: "1:120187659552:web:ec586fd319f462b3e92345",
  measurementId: "G-EMGKX0B3GY"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// DOM Elements
const orderForm = document.getElementById("order-form");
const viewOrderBtn = document.getElementById("view-order-btn");
const orderDetails = document.getElementById("order-details");
const orderSummary = document.getElementById("order-summary");

// Example cart
if(!localStorage.getItem("cartProducts")) localStorage.setItem("cartProducts","Papad, Mathiya");
if(!localStorage.getItem("cartSubtotal")) localStorage.setItem("cartSubtotal","500");

// Auto-set hidden inputs
document.getElementById("productsInput").value = localStorage.getItem("cartProducts");
document.getElementById("subtotalInput").value = localStorage.getItem("cartSubtotal");

// 1️⃣ Submit Order (Save by Name)
orderForm.addEventListener("submit", async (e)=>{
  e.preventDefault();

  const name = document.getElementById("full-name").value.trim();
  const address = document.getElementById("address").value.trim();
  const pincode = document.getElementById("pincode").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const products = localStorage.getItem("cartProducts") || "No Products";
  const subtotal = localStorage.getItem("cartSubtotal") || "0";

  if(!name || !address || !pincode || !mobile){
    alert("⚠ Please fill all fields!");
    return;
  }

  const firebaseNameKey = name.replace(/\s+/g, "_");
  const timestamp = Date.now();
  const orderData = { name, address, pincode, mobile, products, subtotal, datetime: new Date().toLocaleString() };

  try{
    const ordersRef = ref(db, `orders/${firebaseNameKey}/${timestamp}`);
    await set(ordersRef, orderData);

    localStorage.setItem("currentUserName", firebaseNameKey);

    alert("✅ Order Submitted Successfully!");
    orderForm.reset();
    localStorage.removeItem("cartProducts");
    localStorage.removeItem("cartSubtotal");

  }catch(err){
    console.error(err);
    alert("❌ Error submitting order!");
  }
});

// 2️⃣ View Orders for this User
viewOrderBtn.addEventListener("click", async ()=>{
  orderDetails.style.display = "block";
  orderSummary.innerHTML = "";

  const userNameKey = localStorage.getItem("currentUserName");
  if(!userNameKey){
    orderSummary.innerHTML = "⚠ No user information found!";
    return;
  }

  try{
    const userRef = ref(db, `orders/${userNameKey}`);
    const snapshot = await get(userRef);

    if(snapshot.exists()){
      const orders = snapshot.val();
      const lastTimestamp = Object.keys(orders).pop();
      const lastOrder = orders[lastTimestamp];

      orderSummary.innerHTML = `
        <strong>Name:</strong> ${lastOrder.name}<br>
        <strong>Address:</strong> ${lastOrder.address}<br>
        <strong>Pincode:</strong> ${lastOrder.pincode}<br>
        <strong>Mobile:</strong> ${lastOrder.mobile}<br>
        <strong>Products:</strong> ${lastOrder.products}<br>
        <strong>Total Price:</strong> ₹${lastOrder.subtotal}<br>
        <strong>Order Time:</strong> ${lastOrder.datetime}
      `;

    }else{
      orderSummary.innerHTML = "No orders found for this user!";
    }

  }catch(err){
    console.error(err);
    orderSummary.innerHTML = "Error fetching orders!";
  }
});
