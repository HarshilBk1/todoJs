function addTask(){
    let input = document.getElementById("input");
    let text = input.value;

    let taskList = document.getElementById("taskList");
    let allList = document.getElementById("all-list")
    let heading = document.querySelector(".all-list h1");


    if(text == ""){
        alert("Please Enter Todo !");
        taskList.style.display="none";
        heading.style.display="none";
    }

    if(taskList == ""){
        allList.style.display="none";
    }
    let li  = document.createElement("li");

    li.innerHTML = `
        ${text}
        
        <button class="canceledBtn" onclick="deleteTask(this)">  Delete  </button>
    
    
    `;
    taskList.appendChild(li);
    heading.style.display="block";
    allList.style.display="block";

    input.value="";


}

function deleteTask(btn){
    btn.parentElement.remove();
}