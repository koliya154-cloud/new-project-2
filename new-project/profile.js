let ordersList = document.querySelector("#orders-list");
let emptyCard = document.querySelector(".empty-card");

let orders = JSON.parse(localStorage.getItem("orders")) || [];

if (orders.length > 0) {
  emptyCard.style.display = "none";
} else {
  emptyCard.style.display = "flex";
}

orders.forEach((order) => {
  order.items.forEach((element) => {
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

    price.textContent = Math.round(discountPrice) + " руб.";

    info.append(category, title, price);
    card.append(img, info);

    ordersList.append(card);
  });
});
