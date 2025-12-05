// ------------- clouser -------------

// function outer() {
//   let count = 0;

//   function inner() {
//     count++;
//     console.log(count);
//   }

//   return inner;
// }

// const result = outer();

// result();
// result();

// ----------- Async / await ---------

async function fetchAPI() {
  const url = "https://fakestoreapi.com/products";

  const data = await fetch(url);

  const response = await data.json();

  console.log(response);
}

fetchAPI();
