// Sample items (later fetched from backend)
const items = [
  { id: 1, name: "ice cream", price: 50.5, quantity: 1 },
  { id: 2, name: "fried rice", price: 100, quantity: 1 },
  { id: 3, name: "pasta", price: 150, quantity: 1 },
  { id: 4, name: "french fries", price:80, quantity:1 }
];

const orderList = document.getElementById("orderList");
const totalAmount = document.getElementById("totalAmount");


function renderItems() {
  orderList.innerHTML = "";
  items.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("order-item");
    div.innerHTML = `
      <span class="item-name">${item.name}</span>
      <span class="item-price">₹${item.price}</span>
      <div class="quantity">
        <button class="minus" data-id="${item.id}">−</button>
        <span class="count">${item.quantity}</span>
        <button class="plus" data-id="${item.id}">+</button>
        <button class="delete" data-id="${item.id}">🗑️</button>
      </div>
    `;
    orderList.appendChild(div);
  });
  updateTotal();
}

function updateTotal() {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  totalAmount.textContent = total.toFixed(2);
}


orderList.addEventListener("click", e => {
  const id = parseInt(e.target.dataset.id);
  const item = items.find(i => i.id === id);

  if (e.target.classList.contains("plus")) item.quantity++;
  if (e.target.classList.contains("minus") && item.quantity > 1) item.quantity--;
  if (e.target.classList.contains("delete")) {
    const index = items.findIndex(i => i.id === id);
    items.splice(index, 1);
  }
  renderItems();
});


document.getElementById("orderForm").addEventListener("submit", e => {
  e.preventDefault();
  const data = {
    table_number: document.getElementById("tableNumber").value,
    customer_name: document.getElementById("customerName").value,
    phone: document.getElementById("phone").value,
    items: items
  };


  let summary = `Order Summary:\n\nCustomer: ${data.customer_name}\nPhone: ${data.phone}\nTable: ${data.table_number}\n\nItems:\n`;
  data.items.forEach(i => {
    summary += `${i.name} x ${i.quantity} = ₹${(i.price * i.quantity).toFixed(2)}\n`;
  });
  summary += `\nTotal: ₹${totalAmount.textContent}`;

  alert(summary);

  // later will connect to backend
  fetch("/api/orders/create/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  .then(res => res.json())
  .then(response => console.log("Order submitted successfully!", response))
  .catch(err => console.error(err));
});


renderItems();


const addItemBtn = document.getElementById("addItemBtn");

addItemBtn.addEventListener("click", () => {
  const name = document.getElementById("newItemName").value.trim();
  const price = parseFloat(document.getElementById("newItemPrice").value);

  if (name && price > 0) {
    const newItem = {
      id: Date.now(),
      name: name,
      price: price,
      quantity: 1
    };
    items.push(newItem);
    renderItems();

   
    document.getElementById("newItemName").value = "";
    document.getElementById("newItemPrice").value = "";
  } else {
    alert("Please enter valid item name and price.");
  }
});

const dineInTab = document.getElementById("dineInTab");
const parcelTab = document.getElementById("parcelTab");
const tableNumberField = document.getElementById("tableNumber");

dineInTab.addEventListener("click", () => {
  dineInTab.classList.add("active");
  parcelTab.classList.remove("active");
  tableNumberField.style.display = "block"; 
});

parcelTab.addEventListener("click", () => {
  parcelTab.classList.add("active");
  dineInTab.classList.remove("active");
  tableNumberField.style.display = "none"; 
});

