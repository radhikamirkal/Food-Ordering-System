// ---------------- GET MENU ----------------
async function getMenu() {
  try {
    const response = await fetch("./menu.json");
    const data = await response.json();
    displayMenu(data);
    return data;
  } catch (error) {
    console.error("Error fetching menu:", error);
  }
}

function displayMenu(items) {
  const container = document.getElementById("menu-container");
  container.innerHTML = "";

  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${item.imgSrc}" />
      <h3>${item.name}</h3>
      <p>$${item.price}/-</p>
      <button class="add-btn">+</button>
    `;

    container.appendChild(card);
  });
}

// ---------------- TAKE ORDER ----------------
function TakeOrder(menu) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const burgers = menu.filter(item =>
          item.name.toLowerCase().includes("burger")
        );

        let order = [];

        for (let i = 0; i < 3; i++) {
          const random = burgers[Math.floor(Math.random() * burgers.length)];
          order.push(random);
        }

        resolve({ order });
      } catch (error) {
        reject("Error taking order");
      }
    }, 2500);
  });
}

// ---------------- ORDER PREP ----------------
function orderPrep() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ order_status: true, paid: false });
    }, 1500);
  });
}

// ---------------- PAY ORDER ----------------
function payOrder() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ order_status: true, paid: true });
    }, 1000);
  });
}

// ---------------- THANK YOU ----------------
function thankyouFnc() {
  alert("Thank you for eating with us today!");
}

// ---------------- PROMISE CHAIN ----------------
document.addEventListener("DOMContentLoaded", async () => {
  const menu = await getMenu();

  TakeOrder(menu)
    .then((order) => {
      console.log("Order Taken:", order);
      return orderPrep();
    })
    .then((status) => {
      console.log("Order Preparing:", status);
      return payOrder();
    })
    .then((paymentStatus) => {
      console.log("Payment Status:", paymentStatus);
      if (paymentStatus.paid) {
        thankyouFnc();
      }
    })
    .catch((error) => {
      console.error("Something went wrong:", error);
    });
});