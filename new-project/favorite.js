let body = document.querySelector("body");
let favoriteList = document.querySelector("#favorite-list");
let emptyCard = document.querySelector(".empty-card");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

if (favorites.length > 0) {
  emptyCard.style.display = "none";
} else {
  emptyCard.style.display = "flex";
}

favorites.forEach((element) => {
  let card = document.createElement("div");
  card.style.width = "210px";
  card.style.marginTop = "30px";

  let img = document.createElement("img");
  img.src = `./image/cros${element.id}.svg`;
  img.style.width = "100%";

  let title = document.createElement("h4");
  title.textContent = element.title;

  let price = document.createElement("p");
  price.textContent =
    Math.round(element.price - (element.price * element.discount) / 100) +
    " руб.";

  let favorite = document.createElement("img");
  favorite.src = "./icons/activeLove.svg";
  favorite.style.width = "25px";
  favorite.style.cursor = "pointer";

  favorite.addEventListener("click", () => {
    let newFavorites = favorites.filter((item) => item.id !== element.id);
    localStorage.setItem("favorites", JSON.stringify(newFavorites));
    card.remove();

    favorites = newFavorites;

    if (favorites.length === 0) {
      emptyCard.style.display = "flex";
    }
  });

  card.append(img, title, price, favorite);
  favoriteList.append(card);
});
