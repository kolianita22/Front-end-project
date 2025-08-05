document.addEventListener('DOMContentLoaded', function () {
    const menuItems = document.querySelectorAll('.menu-item');
    const displayBox = document.getElementById('itemDisplay');
    const itemImg = document.getElementById('itemImg');
    const itemName = document.getElementById('itemName');
    const itemPrice = document.getElementById('itemPrice');
    const itemIngredients = document.getElementById('itemIngredients');

    menuItems.forEach(item => {
      item.addEventListener('click', () => {
        const name = item.dataset.name;
        const price = item.dataset.price;
        const img = item.dataset.img;
        const ingredients = item.dataset.ingredients;

        itemImg.src = img;
        itemImg.alt = name;
        itemName.textContent = name;
        itemPrice.textContent = `Price: ${price}`;
        itemIngredients.textContent = `Ingredients: ${ingredients}`;

        displayBox.style.display = 'block';
       // displayBox.scrollIntoView({ behavior: 'smooth' });
      });
    });
  });