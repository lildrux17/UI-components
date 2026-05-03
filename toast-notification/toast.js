const buttons = document.querySelector("#buttons");
const toastContainer = document.querySelector("#toast-container");



buttons.addEventListener("click", (event) => {
  let msg;
  let clickedButton = event.target.closest(".btn");
  if(!clickedButton) return;

  if(clickedButton.classList.contains("btn-success")) {
    console.log("Success button clicked");
    msg = clickedButton.getAttribute("title");
    showToast(msg);
  }

  if(clickedButton.classList.contains("btn-error")) {
    console.log("Error button clicked");
    msg = clickedButton.getAttribute("title");
    showToast(msg);
  }

  if(clickedButton.classList.contains("btn-invalid")) {
    console.log("Invalid button clicked");
    msg = clickedButton.getAttribute("title");
    showToast(msg);
  }



});


function showToast(message) {
  let p =document.createElement("p");
  p.innerText = message;
  p.classList.add("toast");
  p.classList.add("toastbtn-success");
  toastContainer.append(p);
  toastContainer.style.display="block";
}


