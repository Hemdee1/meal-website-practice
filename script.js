const meals = [
  {
    name: "Fried Rice",
    category: "Rice",
    price: 5000,
    image: "https://hemdeemealwebsite.netlify.app/Food/fried%20rice.jpg",
  },
  {
    name: "Amala",
    category: "Swallow",
    price: 4000,
    image: "https://hemdeemealwebsite.netlify.app/Food/amala.jpg",
  },
  {
    name: "Spaghetti",
    category: "Spaghetti",
    price: 3000,
    image: "https://hemdeemealwebsite.netlify.app/Food/sphaggeti.jpg",
  },
  {
    name: "Semovita",
    category: "Swallow",
    price: 4500,
    image: "https://hemdeemealwebsite.netlify.app/Food/semovita.jfif",
  },
  {
    name: "Eba",
    category: "Swallow",
    price: 4500,
    image: "https://hemdeemealwebsite.netlify.app/Food/eba.jpg",
  },
  {
    name: "Jollof Rice",
    category: "Rice",
    price: 5500,
    image: "https://hemdeemealwebsite.netlify.app/Food/jollof.jpg",
  },
  {
    name: "Potato Porridge",
    category: "Porridge",
    price: 5200,
    image: "https://hemdeemealwebsite.netlify.app/Food/potato%20porridge.jpg",
  },
  {
    name: "Tuwo Shinkafa",
    category: "Swallow",
    price: 4000,
    image: "https://hemdeemealwebsite.netlify.app/Food/tuwo%20shinkafa.jpg",
  },
  {
    name: "Yam Porridge",
    category: "Porridge",
    price: 5500,
    image: "https://hemdeemealwebsite.netlify.app/Food/Yam-Porridge-Asaro.jpg",
  },
];

const mealContainer = document.querySelector(".meals");
const buttonsContainer = document.querySelector(".buttons");

// dynamically create buttons based on the categories in the meals array
let uniqueCategories = [];
meals.map((meal) => {
  if (!uniqueCategories.includes(meal.category)) {
    uniqueCategories.push(meal.category);
  }
});
uniqueCategories.unshift("All");

uniqueCategories.forEach((category) => {
  buttonsContainer.innerHTML += `<button>${category}</button>`;
});

// forEach method is used to run a function for each specific items in the array
const mealsTemplate = meals.forEach((meal) => {
  mealContainer.innerHTML += `
      <div class="meal">
        <div class="rice">
          <img
            src=${meal.image}
            alt=""
          />
        </div>
        <div class="decription">
          <div class="top">
            <h1>${meal.name}</h1>
            <h2>#${meal.price}</h2>
          </div>
          <span></span>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi
            corrupti, quas molestiae eius et voluptatibus ab nobis recusandae
            quia quos?
          </p>
        </div>
      </div>
`;
});

// map is used to run a function and also to return another version of the array
// USING METHOD 2
// const mealsTemplate = meals
//   .map((meal) => {
//     return `
//         <div class="meal">
//           <div class="rice">
//             <img
//               src=${meal.image}
//               alt=""
//             />
//           </div>
//           <div class="decription">
//             <div class="top">
//               <h1>${meal.name}</h1>
//               <h2>#${meal.price}</h2>
//             </div>
//             <span></span>
//             <p>
//               Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi
//               corrupti, quas molestiae eius et voluptatibus ab nobis recusandae
//               quia quos?
//             </p>
//           </div>
//         </div>
// `;
//   })
//   .join("");

// mealContainer.innerHTML = mealsTemplate;

// USING METHOD 1
// const firstMeal = meals[1];

// create the container
// const div = document.createElement("div");
// div.classList.add("meal");

// // create the picture container
// const pictureContainer = document.createElement("div");
// pictureContainer.classList.add("rice");
// div.appendChild(pictureContainer);

// // create the picture and append to picture container
// const img = document.createElement("img");
// img.src = firstMeal.image;
// pictureContainer.appendChild(img);

// // create the description container
// const descriptionContainer = document.createElement("div");
// descriptionContainer.classList.add("description");

// const topDiv = document.createElement("div");
// topDiv.classList.add("top");
// descriptionContainer.appendChild(topDiv);

// const h1 = document.createElement("h1");
// h1.textContent = firstMeal.name;
// topDiv.appendChild(h1);

// const h2 = document.createElement("h2");
// h2.textContent = `₦${firstMeal.price}`;
// topDiv.appendChild(h2);
// descriptionContainer.appendChild(topDiv);

// const span = document.createElement("span");
// descriptionContainer.appendChild(span);

// const p = document.createElement("p");
// p.textContent =
//   " Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi corrupti, quas molestiae eius et voluptatibus ab nobis recusandae quia quos?";
// descriptionContainer.appendChild(p);

// div.appendChild(descriptionContainer);

// mealContainer.appendChild(div);
