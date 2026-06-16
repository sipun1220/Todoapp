console.log("Hello, World!");
let btn = document.querySelector("#add-btn");
let ul = document.querySelector("#todo-list");
btn.addEventListener("click", function() {  
   let input = document.querySelector("#todo-input");
   let newTask = input.value;
   let li = document.createElement("li");
   li.innerText = newTask;
   let delbtn = document.createElement("button");
   delbtn.innerText = "Delete";
   delbtn.classList.add("delete-btn");
   li.appendChild(delbtn);
   ul.appendChild(li);
   input.value = "";
});
// let delbts = document.querySelectorAll(".delete-btn");
// for(btn of delbts){
//     btn.addEventListener("click", function() { 
//         let par = this.parentElement;
//         par.remove();
//     });
// }
ul.addEventListener("click", function(e) {
    if(e.target.nodeName == "BUTTON") {
        let par = e.target.parentElement;
        par.remove();
    }
});