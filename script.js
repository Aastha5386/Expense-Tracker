const form = document.getElementById("expenseForm");
const title = document.getElementById("title");
const amount = document.getElementById("amount");
const category = document.getElementById("category");
const list = document.getElementById("list");
const total = document.getElementById("total");

let expenses =
JSON.parse(localStorage.getItem("expenses")) || [];

function updateUI(){

list.innerHTML="";

let totalExpense=0;

expenses.forEach((expense,index)=>{

totalExpense += expense.amount;

const li=document.createElement("li");

li.innerHTML=`
<div>
<b>${expense.title}</b><br>
${expense.category} • ₹${expense.amount}
</div>

<button
class="delete"
onclick="deleteExpense(${index})">
X
</button>
`;

list.appendChild(li);

});

total.textContent="₹"+totalExpense;

localStorage.setItem(
"expenses",
JSON.stringify(expenses)
);

}

form.addEventListener("submit",(e)=>{

e.preventDefault();

const expense={

title:title.value,

amount:Number(amount.value),

category:category.value

};

expenses.push(expense);

title.value="";
amount.value="";
category.selectedIndex=0;

updateUI();

});

function deleteExpense(index){

expenses.splice(index,1);

updateUI();

}

updateUI();