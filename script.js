/* =========================
   PAGE SWITCH
   ========================= */
function showPage(id) {
  document.querySelectorAll("section").forEach(s => {
    s.classList.remove("active");
    s.style.display = "none";
  });

  const page = document.getElementById(id);
  page.classList.add("active");
  page.style.display = "block";

  document.querySelectorAll(".bg-cube").forEach(cube => {
    cube.style.display = (id === "home") ? "block" : "none";
  });

  if (id === "cart") renderCart();
}

/* =========================
   🛒 FLY TO CART ANIMATION
   ========================= */
function flyToCart(imgElement) {
  const cart = document.getElementById("realCartBtn");
  if (!cart || !imgElement) return;

  const imgRect = imgElement.getBoundingClientRect();
  const cartRect = cart.getBoundingClientRect();

  const flyingImg = imgElement.cloneNode(true);
  flyingImg.style.position = "fixed";
  flyingImg.style.left = imgRect.left + "px";
  flyingImg.style.top = imgRect.top + "px";
  flyingImg.style.width = imgRect.width + "px";
  flyingImg.style.height = imgRect.height + "px";
  flyingImg.style.transition = "all 0.8s ease-in-out";
  flyingImg.style.zIndex = "9999";
  flyingImg.style.pointerEvents = "none";
  flyingImg.style.borderRadius = "12px";

  document.body.appendChild(flyingImg);

  setTimeout(() => {
    flyingImg.style.left = cartRect.left + "px";
    flyingImg.style.top = cartRect.top + "px";
    flyingImg.style.width = "30px";
    flyingImg.style.height = "30px";
    flyingImg.style.opacity = "0.5";
  }, 10);

  setTimeout(() => {
    flyingImg.remove();
    cart.style.transition = "transform 0.2s";
    cart.style.transform = "scale(1.2)";
    setTimeout(() => cart.style.transform = "scale(1)", 200);
  }, 800);
}

/* =========================
   CART DATA
   ========================= */
const cart = [];

function updateCartCount() {
  document.getElementById("cartCount").innerText = cart.length;
}

function addItemToCart(item) {
  cart.push(item);
  updateCartCount();
  renderCart();
}

/* =========================
   CHECKOUT
   ========================= */
function calculateTotal() {
  let total = 0;
  cart.forEach(item => total += item.price);
  return total;
}

function checkout() {
  const total = calculateTotal();
  alert("Your total is: $" + total.toFixed(2) + "\nProceeding to checkout...");
}

let currentProduct = null;

document.addEventListener("DOMContentLoaded", () => {

  /* BACKGROUND CUBES */
  function addBackgroundCube(side) {
    const bgCube = document.createElement("img");
    bgCube.src = "images/Background Image.png";
    bgCube.className = "bg-cube " + (side === "left" ? "bg-cube-left" : "bg-cube-right");
    bgCube.style.position = "fixed";
    bgCube.style.top = "50%";
    bgCube.style.width = "850px";
    bgCube.style.opacity = "0.09";
    bgCube.style.zIndex = "-1";
    bgCube.style.pointerEvents = "none";

    if (side === "right") {
      bgCube.style.right = "-180px";
      bgCube.style.transform = "translateY(-50%) rotate(-18deg)";
    } else {
      bgCube.style.left = "-180px";
      bgCube.style.transform = "translateY(-50%) rotate(18deg)";
    }
    document.body.appendChild(bgCube);
  }

  addBackgroundCube("left");
  addBackgroundCube("right");
  document.body.style.overflowX = "hidden";

  /* =========================
     PRODUCTS
     ========================= */
  const productData = [
    { name: "Banana Blast", img: "Bannana.png" },
    { name: "Strawberry Shock", img: "Strawberry.png" },
    { name: "Fiery Mango", img: "Fiery Mango.png" },
    { name: "Tropical Shock", img: "Tropical Shock.png" },
    { name: "Lemon Lightning", img: "Lemon.png" },
    { name: "Watermelon Wave", img: "Watermelon.png" },
    { name: "Crsip Apple Bite", img: "Crisp Apple Bite.png" },
    { name: "Cinnamon Twists", img: "Cinnamon Twists.png" },
    { name: "Blueberry Blast", img: "Blueberry Blast.png" },
    { name: "Sour Blueberry Lemonade", img: "Sour Blueberry Lemonade.png" },
    { name: "Cotton Candy", img: "biteback-logo.png" },
    { name: "Prickly Pear", img: "Prickly Pear.png" }
  ];

  const productContainer = document.getElementById("productContainer");
  let productId = 0;

  for (let row = 0; row < 4; row++) {
    const rowDiv = document.createElement("div");
    rowDiv.className = "product-row";

    const gallery = document.createElement("div");
    gallery.className = "gallery";

    for (let i = 0; i < 3; i++) {
      if (productId >= productData.length) break;
      const product = productData[productId];

      const card = document.createElement("div");
      card.className = "card";

      const img = document.createElement("img");
      img.src = "images/" + product.img;
      img.onclick = () => openModal(product);

      const cartBtn = document.createElement("button");
      cartBtn.className = "mini-cart-btn";
      cartBtn.innerText = "🛒";
      cartBtn.onclick = (e) => {
        e.stopPropagation();
        flyToCart(img);
        addItemToCart({ title: product.name, price: 5.99 });
      };

      const title = document.createElement("div");
      title.innerText = product.name;

      const price = document.createElement("div");
      price.className = "price";
      price.innerText = "$5.99";

      // Add glow class based on flavor for continuous glow
      const name = product.name.toLowerCase();
      if (name.includes("strawberry")) card.classList.add("glow-pink");
      else if (name.includes("banana")) card.classList.add("glow-yellow");
      else if (name.includes("lemon")) card.classList.add("glow-yellow");
      else if (name.includes("watermelon")) card.classList.add("glow-green");
      else if (name.includes("mango")) card.classList.add("glow-orange");
      else if (name.includes("blueberry")) card.classList.add("glow-blue");
      else if (name.includes("apple")) card.classList.add("glow-green");
      else if (name.includes("cinnamon")) card.classList.add("glow-red");
      else if (name.includes("cotton")) card.classList.add("glow-pink");
      else card.classList.add("glow-purple"); // default mystery glow

      card.append(img, cartBtn, title, price);
      gallery.appendChild(card);
      productId++;
    }

    rowDiv.appendChild(gallery);
    productContainer.appendChild(rowDiv);
  }

  /* =========================
     BUNDLES
     ========================= */
  const bundleTrack = document.getElementById("bundleTrack");

  for (let i = 0; i < 5; i++) {
    const card = document.createElement("div");
    card.className = "bundle-card";

    const image = document.createElement("img");
    image.className = "bundle-image";
    image.src = "images/Mystery.png";

    // 🔥 CLICK IMAGE = POPUP
    image.onclick = () => {
      openModal({ name: "Bundle Deal (5 Bags)", img: "Mystery.png" });
    };

    const cartBtn = document.createElement("button");
    cartBtn.className = "mini-cart-btn";
    cartBtn.innerText = "🛒";
    cartBtn.onclick = () => {
      flyToCart(image);
      addItemToCart({ title: "Bundle Deal (5 Bags)", price: 24.99 });
    };

    const label = document.createElement("div");
    label.className = "bundle-label";
    label.innerText = "Bundle Deal";

    const price = document.createElement("div");
    price.className = "bundle-price";
    price.innerText = "$24.99 – 5 Bags";

    // Add random glow to bundles for effect
    const glowClasses = ["glow-pink","glow-red","glow-yellow","glow-green","glow-blue","glow-orange","glow-purple"];
    card.classList.add(glowClasses[i % glowClasses.length]);

    card.append(image, cartBtn, label, price);
    bundleTrack.appendChild(card);
  }

  /* =========================
     FALLING CANDY
     ========================= */
  function createCandy() {
    const c = document.createElement("div");
    c.className = "candy";
    const size = Math.random() * 18 + 10;
    c.style.width = size + "px";
    c.style.height = size + "px";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = ["#ff7eb3","#79f2ff","#fff176","#9ff797"][Math.floor(Math.random() * 4)];
    c.style.animationDuration = (Math.random() * 8 + 6) + "s";
    document.body.appendChild(c);
  }
  setInterval(createCandy, 500);

  /* ====== GLOW EFFECTS ON SCROLL ====== */
  function glowCubesOnScroll() {
    const cubes = document.querySelectorAll(".bg-cube");
    cubes.forEach(cube => {
      if (cube.getBoundingClientRect().top < window.innerHeight) {
        cube.classList.add("glow");
      } else {
        cube.classList.remove("glow");
      }
    });
  }
  window.addEventListener("scroll", glowCubesOnScroll);
  window.addEventListener("load", glowCubesOnScroll);

});

/* =========================
   MODAL
   ========================= */
function openModal(product) {
  currentProduct = product;
  document.getElementById("modalTitle").innerText = product.name;
  document.getElementById("modalImg").src = "images/" + product.img;
  document.getElementById("modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

/* =========================
   CART RENDER
   ========================= */
function renderCart() {
  const c = document.getElementById("cartItems");
  c.innerHTML = "";

  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "cart-item";

    const text = document.createElement("span");
    text.innerText = `${item.title} - $${item.price.toFixed(2)}`;

    const removeBtn = document.createElement("button");
    removeBtn.className = "remove-btn";
    removeBtn.innerText = "✖";
    removeBtn.onclick = () => {
      cart.splice(index, 1);
      updateCartCount();
      renderCart();
    };

    div.append(text, removeBtn);
    c.appendChild(div);
  });

  const total = calculateTotal();
  document.getElementById("totalPrice").innerText = "Total: $" + total.toFixed(2);
}

