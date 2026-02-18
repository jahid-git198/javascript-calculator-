// clickime.forEach((button) => {
//   button.addEventListener("click", (e) => {

//     document.querySelector('.input').value = string;
//     let buttonText = e.target.innertext;
//     console.log("button text is ", buttonText);
//     if (buttonText == "x"){
//          buttonText = "*";
//          string += buttonText;
//          Maneadd.value = string;

//     }
//     let Maneadd = document.getElementById("mane");

//   });
// });

let string = "";

let buttons = document.querySelectorAll(".button");
Array.from(buttons).forEach((button) => {
  button.addEventListener("click", (e) => {
    if (e.target.innerHTML == "=") {
      string = eval(string);
      document.querySelector(".input").value = string;
    } else if (e.target.innerHTML == "AC") {
      string = "";
      document.querySelector(".input").value = string;
    } else {
      console.log(e.target);
      string = string + e.target.innerHTML;
      document.querySelector(".input").value = string;
    }

    // if(e.target.innerHTML == 'x'){
    //      string += '*';
    //      document.querySelector('.inpou').value = string;

    // }
  });
});
