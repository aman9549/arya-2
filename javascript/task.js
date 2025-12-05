let token = Math.floor(Math.random() * 10);

const treat = new Promise((res, rej) => {
  console.log(token);

  if (token == 3 || token == 5 || token == 8) {
    res("Here is ur treat");
  } else {
    rej("Sorryy.... You can't afford");
  }
});

treat
  .then((response) => {
    console.log(response);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("Always run");
  });
