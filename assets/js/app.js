var cl=console.log;

const todoForm = document.getElementById('todoForm')
const formInput = document.getElementById('formInput')
const formList = document.getElementById('formList')
const addTodoBtn = document.getElementById('addTodoBtn')
const updateTodoBtn = document.getElementById('updateTodoBtn')

let todoArr = [
    {
        todoItem: "Pratiksha Kanje",
        todoId: "12"
    }
]

//read
function createTodoList(arr){
    let result = ``

    arr.forEach(todo=>{
        result += ` <li id="${todo.todoId}" class="list-group-item d-flex justify-content-between text-center" >
        <strong>${todo.todoItem}</strong>
                        <div>
                            <i onClick="editTodo(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                            <i onClick="deleteTodo(this)" class="fa-solid fa-trash fa-2x text-danger"></i>
                        </div>
                        </li>`
    })
    formList.innerHTML = result;
}
createTodoList(todoArr)

//create
function onAddTodo(eve){
    eve.preventDefault()
    //create obj
    let arrObj = {
        todoItem: formInput.value,
        todoId: Date.now().toString()
    }
    //obj add in array
    todoArr.push(arrObj)

    //reset
    todoForm.reset()

    //
    createTodoList(todoArr)
    swal.fire({
    title: `Student name added successfully!!!`,
    timmer: 1000,
    icon: 'success'
})
}


//edit
function editTodo(ele){
    //edit id form closest li
    let EDIT_ID = ele.closest('li').id;
    //find obj from id
    let EDIT_OBJ = todoArr.find(s => s.todoId === EDIT_ID);
    //patch data in form
    formInput.value = EDIT_OBJ.todoItem
    //custom id
    updateTodoBtn.setAttribute("data-edit-id", EDIT_ID);
    //add button hide and update btn show
    addTodoBtn.classList.add("d-none")
    updateTodoBtn.classList.remove("d-none")
}

//update
function onUpdateStudent(){ 
    //getcustomattribute
    let updateId = this.getAttribute("data-edit-id")

    // get updated obj
    let updateObj ={
        todoItem: formInput.value,
        todoId: updateId
    };
    //find updated object in array
    let getIndex = todoArr.findIndex(s=> s.todoId === updateId)
    
    todoArr[getIndex] = updateObj

    //update data on UI
    let li = document.getElementById(updateId)

    li.querySelector("strong").innerHTML = updateObj.todoItem;

    //reset form
    todoForm.reset()
    //add btn show and update hide
    addTodoBtn.classList.remove("d-none")
    updateTodoBtn.classList.add("d-none")
    swal.fire({
    title: `Student name updated successfully!!!`,
    timmer: 1000,
    icon: 'success'
})
}

//delete
function deleteTodo(ele){
    //get Id
    let REMOVE_ID = ele.closest ('li').id;
    //confirmation
    let getConfirmation = confirm("Are you sure you want to delete this studnet?")
    
    if(getConfirmation){
        let getIndex = todoArr.findIndex(
            s=> s.todoId === REMOVE_ID
        )

        todoArr.splice(getIndex, 1)

        ele.closest('li').remove()
    }
swal.fire({
    title: `Student name deleted successfully!!!`,
    timmer: 1000,
    icon: 'success'
})
}


todoForm.addEventListener("submit", onAddTodo)
updateTodoBtn.addEventListener("click",onUpdateStudent)