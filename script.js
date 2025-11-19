// -----------------------------
// PRODUCT DATA
// -----------------------------
const PRODUCT_DATA = {
  "Mathiya": 200,
  "Chorafadi": 200,
  "Papad": 200,
  "papadi": 200,
  "Khakhra": 200,
  "Mathri": 200,
};

// -----------------------------
// CART SYSTEM
// -----------------------------
let cart = [];

function updateCartUI() {
  const cartList = document.getElementById("cartList");
  const subtotalEl = document.getElementById("cartSubtotal");
  const countEl = document.getElementById("cart-count");

  cartList.innerHTML = "";
  let subtotal = 0;

  if (cart.length === 0) {
    cartList.innerHTML = "<p>Cart is empty</p>";
    subtotalEl.innerText = "0";
    countEl.innerText = "0";
    return;
  }

  cart.forEach((item, index) => {
    subtotal += item.price;

    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `
      <div>${item.name}</div>
      <div>₹${item.price}</div>
      <button class="remove-btn" data-index="${index}">Remove</button>
    `;
    cartList.appendChild(row);
  });

  subtotalEl.innerText = subtotal;
  countEl.innerText = cart.length;

  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.onclick = () => {
      cart.splice(btn.dataset.index, 1);
      updateCartUI();
    };
  });
}

function addToCart(productName) {
  cart.push({
    name: productName,
    price: PRODUCT_DATA[productName] || 100
  });
  updateCartUI();
}

// -----------------------------
// CART OPEN / CLOSE
// -----------------------------
const cartModal = document.getElementById("cart-modal");
document.getElementById("nav-cart").addEventListener("click", () => {
  cartModal.style.display = "flex";
});
document.getElementById("closeCartBtn").addEventListener("click", () => {
  cartModal.style.display = "none";
});

// -----------------------------
// ADD TO CART BUTTONS (Cards)
// -----------------------------
document.querySelectorAll(".add-cart-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    addToCart(btn.dataset.product);
  });
});

// -----------------------------
// VIEWER SYSTEM
// -----------------------------
const viewer = document.getElementById("viewer");
const viewerTitle = document.getElementById("viewerTitle");
const gallery = document.getElementById("gallery");
let currentProduct = "";

function openViewer(name, image) {
  currentProduct = name;
  
  viewerTitle.innerText = name;
  gallery.innerHTML = `<img src="${image}" class="full-img">`;

  viewer.style.display = "flex";
}

function closeViewer() {
  viewer.style.display = "none";
}

// -----------------------------
// PRODUCT “OPEN” BUTTONS
// -----------------------------
document.querySelectorAll(".open-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const product = btn.dataset.product;
    const imgSrc = btn.closest(".card").querySelector("img").src;
    openViewer(product, imgSrc);
  });
});

// viewer add to cart
document.getElementById("viewerAdd").addEventListener("click", () => {
  addToCart(currentProduct);
});

// -----------------------------
// CUBE CLICK = OPEN VIEWER
// -----------------------------
document.querySelectorAll(".face").forEach(face => {
  face.addEventListener("click", () => {
    const productIndex = face.dataset.product;

    if (!productIndex) return;

    const img = face.querySelector("img").src;
    const name = face.querySelector(".face-label").innerText;

    openViewer(name, img);
  });
});

// -----------------------------
// NAVIGATION BUTTONS
// -----------------------------
document.getElementById("openProducts").onclick = () => {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
};

document.getElementById("openContact").onclick = () => {
  window.location.href = "contact.html";
};







// Open image popup
function openImg(img){
    document.getElementById("popupImg").src = img;
    document.getElementById("imgPopup").style.display = "flex";
}

// Close popup
function closeImgPopup(){
    document.getElementById("imgPopup").style.display = "none";
}
function openViewer() {}


const productCard = button.closest('.card');
const productPrice = productCard.dataset.price; // 200


// Open image in popup with smooth fade
function openImg(imgSrc) {
  const popup = document.getElementById('imgPopup');
  const popupImg = document.getElementById('popupImg');

  popupImg.src = imgSrc;
  popup.style.display = 'flex';
  popup.style.opacity = 0;

  // Smooth fade-in
  let opacity = 0;
  const fadeIn = setInterval(() => {
    opacity += 0.05;
    popup.style.opacity = opacity;
    if(opacity >= 1) clearInterval(fadeIn);
  }, 20);
}

function closeImgPopup() {
  const popup = document.getElementById('imgPopup');
  popup.style.opacity = 1;

  // Smooth fade-out
  let opacity = 1;
  const fadeOut = setInterval(() => {
    opacity -= 0.05;
    popup.style.opacity = opacity;
    if(opacity <= 0) {
      clearInterval(fadeOut);
      popup.style.display = 'none';
    }
  }, 20);
}











// Open image popup
function openImg(src) {
  const popup = document.getElementById('imgPopup');
  const img = document.getElementById('popupImg');
  img.src = src;
  popup.style.display = 'flex';
  popup.style.opacity = 0;
  setTimeout(() => { popup.style.opacity = 1; }, 10);
}

function closeImgPopup() {
  const popup = document.getElementById('imgPopup');
  popup.style.opacity = 0;
  setTimeout(() => { popup.style.display = 'none'; }, 300);
}



const itemPrices = document.querySelectorAll(".itemPrice");
itemPrices.forEach(price => {
    price.innerText = "200"; // Fixed price
});







// Scene, camera, renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Cube geometry
const geometry = new THREE.BoxGeometry();

// Cube materials with white light effect for each face
const materials = [
  new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.1 }),
  new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.1 }),
  new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.1 }),
  new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.1 }),
  new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.1 }),
  new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.1 })
];

const cube = new THREE.Mesh(geometry, materials);
scene.add(cube);

// Light for scene
const light = new THREE.AmbientLight(0xffffff, 1); // 0.5 -> 1
scene.add(light);

camera.position.z = 5;

// Animation loop
let clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();
    
    // Cube rotation (same as existing animation)
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    // Slow pulsating white light on each face
    cube.material.forEach(mat => {
        mat.emissiveIntensity = 0.6 + Math.sin(time * 0.7) * 0.5; // slow glow
    });

    renderer.render(scene, camera);
}

animate();




