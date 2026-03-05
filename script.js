const inputBox = document.getElementById("input-box");
const listcontainer = document.getElementById("list-container");

function addTask() {
    if (inputBox.value.trim() === '') {
        alert("You must write something!");
        return;
    }

    let li = document.createElement("li");

  
    let leftDiv = document.createElement("div");
    leftDiv.className = "task-left";
    leftDiv.style.display = "flex";       
    leftDiv.style.alignItems = "center";
    leftDiv.style.gap = "8px";            

  
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.addEventListener("change", function () {
        li.classList.toggle("checked");
    });

   
    let text = document.createElement("span");
    text.textContent = inputBox.value;

   
    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(text);

   
    let span = document.createElement("span");
    span.innerHTML = "\u00d7"; 
    span.className = "delete";
    span.onclick = function () {
        li.remove();
    };

    
    li.appendChild(leftDiv);
    li.appendChild(span);

   
    listcontainer.appendChild(li);
    inputBox.value = "";
}