var inputs = JSON.parse(localStorage.getItem("TodoSaved")) || [];
var updateButton = document.getElementById("update-button");
var addButton = document.getElementById("add-button");
var inputElement = document.getElementById("todo");
var editIndex;


function addTodo() {
    if (inputElement.value.trim() === "") {
        alert("Enter your todo task!");
        return;
    }
    inputs.push(inputElement.value.trim());
    inputElement.value = "";
    localStorage.setItem("TodoSaved", JSON.stringify(inputs));
    showList();
}


function showList() {
    var listItem = document.getElementById("todo-list");
    listItem.innerHTML = "";
    for (var i = 0; i < inputs.length; i++) {
        listItem.innerHTML += `<li> ${inputs[i]} <button id="edit-button" onclick="editTodo(${i})">Edit </button> <button id="delete-button" onclick="deleteTodo(${i})">Delete </button></li>`
    }
}


function deleteTodo(index) {
    inputs.splice(index, 1);
    localStorage.setItem("TodoSaved", JSON.stringify(inputs)); // Save updated list
    showList();
}


function editTodo(index) {
    inputElement.value = inputs[index];
    editIndex = index;
    addButton.style.display = "none";
    updateButton.style.display = "inline-block";
}


function updateTodo() {
    if (inputElement.value.trim() === "") {
        alert("To edit a todo, write some text!");
        return;
    }
    inputs[editIndex] = inputElement.value.trim();
    inputElement.value = "";
    localStorage.setItem("TodoSaved", JSON.stringify(inputs));
    addButton.style.display = "inline-block";
    updateButton.style.display = "none";
    showList();
}


window.onload = function () {
    showList();
};