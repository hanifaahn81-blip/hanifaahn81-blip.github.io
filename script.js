const button = document.getElementById("hellobutton");
const intro = document.getElementById("introduction");

const sayThanks = function() {
    intro.textContent = "hello, thanks for visiting my webpage!";
}

button.addEventListener("click", sayThanks);