const inputBox = document.getElementById("input");
const addTask = document.getElementById("button");
const list = document.getElementById("list");
let Todos = [];
function addTodo(){
    const task = inputBox.value;

    if(task.trim()==""){
        alert("Please Enter some value")
        return
    }
    Todos.push(task);
    inputBox.value =""
    renderTodo()

}
function createTodo(item,index){
    const li = document.createElement("li");
    li.innerText = item;
    const delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    li.appendChild(delBtn);
    delBtn.addEventListener("click",() =>{dltBtn(index)})

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit"
    li.appendChild(editBtn)
    editBtn.addEventListener("click",()=>{
        editButton(index);
    });
    return li;
}
function editButton(index){
 const newtask = prompt("enter new task");
 if(newtask!==null&& newtask.trim()!==""){
 Todos[index] = newtask;
 console.log(Todos);
 renderTodo();
    }
}
function dltBtn(index){
 Todos.splice(index, 1)
 renderTodo();
}
function renderTodo(){
    list.innerText = "";

    Todos.forEach((task, index)=>{
        const li = createTodo(task,index);

        list.appendChild(li);
    })
}
addTask.addEventListener("click",addTodo)