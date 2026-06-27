let users = [];

fetch("https://jsonplaceholder.typicode.com/users")

.then(response => response.json())

.then(data => {

users = data;

document.getElementById("status").innerHTML = "";

showUsers(users);

})

.catch(() => {

document.getElementById("status").innerHTML = "Error loading data";

});


function showUsers(data){

let box = document.getElementById("users");

box.innerHTML = "";


data.forEach(user => {

box.innerHTML += `

<div class="card">

<h3>${user.name}</h3>

<p>${user.email}</p>

<p>${user.address.city}</p>

</div>

`;

});

}


document.getElementById("search").onkeyup = function(){

let value = this.value.toLowerCase();

let result = users.filter(user =>
user.name.toLowerCase().includes(value)
);

showUsers(result);

}