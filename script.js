const products = [
  { name: "Travel pot 3.6 ltr", price: 2900, category: "flasks" },
  { name: "Travel pot 3.2 ltr Y-042", price: 2650, category: "flasks" },
  { name: "Travel pot 2.5 ltr", price: 2550, category: "flasks" },
  { name: "Always flask 55510", price: 1400, category: "flasks" },
  { name: "Always flask AL15810", price: 1400, category: "flasks" },
  { name: "Always flask 3760", price: 1000, category: "flasks" },
  { name: "Always flask AL31511AB", price: 1400, category: "flasks" },
  { name: "Fashion flask 1.3 ltr", price: 1000, category: "flasks" },
  { name: "Fashion flask 1 ltr", price: 900, category: "flasks" },
  { name: "Double walled YKS 1000 ml", price: 900, category: "flasks" },
  { name: "Double walled YKS 800 ml", price: 850, category: "flasks" },
  { name: "VF 1100", price: 850, category: "flasks" },
  { name: "VF 850 ml", price: 800, category: "flasks" },
  { name: "VF 650 ml", price: 750, category: "flasks" },
  { name: "TF 1000", price: 800, category: "flasks" },
  { name: "TF 800", price: 800, category: "flasks" },
  { name: "TF 600", price: 650, category: "flasks" },
  { name: "Thermos 1000 ml", price: 700, category: "flasks" },
  { name: "Double stainless vacuum pot 1000 ml", price: 900, category: "flasks" },
  { name: "Double stainless vacuum pot 800 ml", price: 850, category: "flasks" },
  { name: "Marble 1000 ml", price: 900, category: "flasks" },
  { name: "Marble 800 ml", price: 850, category: "flasks" },
  { name: "RSF-134 1000 ml", price: 800, category: "flasks" },
  { name: "Turkish hotpot set", price: 6500, category: "home" },
  { name: "Glass set pack", price: 800, category: "home" },
  { name: "Curtain set", price: 3100, category: "home" },
  { name: "Baby bed", price: 1000, category: "baby" },
  { name: "Baby wipes", price: 130, category: "baby" },
  { name: "Baby gift pack", price: 1130, category: "baby" },
  { name: "TV wall mount", price: 950, category: "electronics" },
  { name: "Electric clipper", price: null, category: "electronics" }
];

const categoryLabels = {
  flasks: "Flasks",
  home: "Home",
  baby: "Baby",
  electronics: "Electronics"
};

const productGrid = document.querySelector("#productGrid");
const searchInput = document.querySelector("#searchInput");
const filters = document.querySelectorAll(".filter");
const inquiryList = document.querySelector("#inquiryList");
const inquiryText = document.querySelector("#inquiryText");
const clearInquiry = document.querySelector("#clearInquiry");
const copyInquiry = document.querySelector("#copyInquiry");
const emailInquiry = document.querySelector("#emailInquiry");

let activeFilter = "all";
let inquiry = JSON.parse(localStorage.getItem("gongoniInquiry") || "[]");

function formatPrice(price) {
  return price ? `KSh ${price.toLocaleString("en-KE")}` : "Ask price";
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = products.filter((product) => {
    const matchesFilter = activeFilter === "all" || product.category === activeFilter;
    const matchesSearch = product.name.toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });

  productGrid.innerHTML = "";

  if (!filtered.length) {
    productGrid.innerHTML = '<p class="empty">No products match that search.</p>';
    return;
  }

  filtered.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <span class="tag">${categoryLabels[product.category]}</span>
      <strong>${product.name}</strong>
      <div class="product-meta">
        <span class="price">${formatPrice(product.price)}</span>
        <button class="button add" type="button" title="Add ${product.name}" aria-label="Add ${product.name}">+</button>
      </div>
    `;
    card.querySelector("button").addEventListener("click", () => addInquiry(product));
    productGrid.appendChild(card);
  });
}

function addInquiry(product) {
  const found = inquiry.find((item) => item.name === product.name);
  if (found) {
    found.qty += 1;
  } else {
    inquiry.push({ ...product, qty: 1 });
  }
  saveInquiry();
}

function saveInquiry() {
  localStorage.setItem("gongoniInquiry", JSON.stringify(inquiry));
  renderInquiry();
}

function renderInquiry() {
  inquiryList.innerHTML = "";

  if (!inquiry.length) {
    inquiryList.innerHTML = "<li>Add products from the catalog.</li>";
  } else {
    inquiry.forEach((item) => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${item.qty} × ${item.name}</span><strong>${formatPrice(item.price)}</strong>`;
      inquiryList.appendChild(li);
    });
  }

  const lines = inquiry.map((item) => `${item.qty} x ${item.name} - ${formatPrice(item.price)}`);
  inquiryText.value = inquiry.length
    ? ["Hello Gongoni Market, I would like to ask about:", ...lines].join("\n")
    : "Hello Gongoni Market, I would like to ask about these items:";
  emailInquiry.href = `mailto:?subject=${encodeURIComponent("Gongoni Market Inquiry")}&body=${encodeURIComponent(inquiryText.value)}`;
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    activeFilter = button.dataset.filter;
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);

clearInquiry.addEventListener("click", () => {
  inquiry = [];
  saveInquiry();
});

copyInquiry.addEventListener("click", async () => {
  await navigator.clipboard.writeText(inquiryText.value);
  copyInquiry.textContent = "Copied";
  window.setTimeout(() => {
    copyInquiry.textContent = "Copy list";
  }, 1400);
});

renderProducts();
renderInquiry();
