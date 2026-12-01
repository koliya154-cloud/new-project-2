let cartItems = document.querySelector(".cart-items");
let emptyCart = document.querySelector(".empty-cart");
let cartFooter = document.querySelector(".cart-footer");

let totalPrice = document.querySelector(".total-price");
let taxPrice = document.querySelector(".tax-price");

let checkoutButton = document.querySelector(".checkout-button");
let basketButton = document.querySelector(".basket");

function showCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cartItems.innerHTML = "";

  if (cart.length > 0) {
    emptyCart.style.display = "none";
    cartFooter.style.display = "block";
  } else {
    emptyCart.style.display = "flex";
    cartFooter.style.display = "none";
  }

  let total = 0;

  cart.forEach((element) => {
    let card = document.createElement("div");
    card.className = "cart-item";

    let img = document.createElement("img");
    img.src = `./image/cros${element.id}.svg`;

    let info = document.createElement("div");
    info.className = "cart-item-info";

    let category = document.createElement("p");
    category.textContent = "Мужские кроссовки";

    let title = document.createElement("h4");
    title.textContent = element.title;

    let price = document.createElement("b");

    let discountPrice =
      element.price - (element.price * element.discount) / 100;

    let finalPrice = Math.round(discountPrice);

    price.textContent = finalPrice + " руб.";

    total += finalPrice;

    let removeButton = document.createElement("button");
    removeButton.className = "remove-item";
    removeButton.textContent = "×";

    removeButton.addEventListener("click", () => {
      let newCart = cart.filter((item) => item.id !== element.id);

      localStorage.setItem("cart", JSON.stringify(newCart));

      showCart();
    });

    info.append(category, title, price);
    card.append(img, info, removeButton);

    cartItems.append(card);
  });

  let tax = Math.round(total * 0.05);

  totalPrice.textContent = total + " руб.";
  taxPrice.textContent = tax + " руб.";
}

basketButton.addEventListener("click", () => {
  showCart();
});

checkoutButton.addEventListener("click", () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    return;
  }

  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  let total = 0;

  cart.forEach((item) => {
    let discountPrice = item.price - (item.price * item.discount) / 100;
    total += Math.round(discountPrice);
  });

  let tax = Math.round(total * 0.05);

  orders.push({
    items: cart,
    total: total + tax,
    tax: tax,
  });

  localStorage.setItem("orders", JSON.stringify(orders));

  localStorage.setItem("cart", JSON.stringify([]));

  alert("Заказ успешно оформлен!");

  showCart();
});
