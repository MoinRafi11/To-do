const inputBox = document.getElementById("input-box");
const inputList = document.getElementById("list-s");

function AddTask() {
    if (inputBox.value === "") {
        alert("Task Not Added!");
    }

    else {

        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        inputList.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7"
        li.appendChild(span);

    }
     
    inputBox.value = ("");
    saveData();
    
}

inputList.addEventListener("click", function(e){
   if(e.target.tagName === "LI"){
    e.target.classList.toggle("checked");
    saveData();
   }
   else if(e.target.tagName === "SPAN"){
    e.target.parentElement.remove();
    saveData();
   }
}, false);


function saveData(){
    localStorage.setItem("data", inputList.innerHTML);
}

function showList(){
    inputList.innerHTML = localStorage.getItem("data");
}

showList();