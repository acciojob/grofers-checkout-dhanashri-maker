const getSumBtn = document.createElement("button");
getSumBtn.innerText = "Get Total Price";
document.body.appendChild(getSumBtn);

const getSum = () => {

    let prices = document.querySelectorAll(".price"); 
    let total = 0;

    prices.forEach((price) => {
        total += Number(price.innerText);
    });

    let table = document.querySelector("table");

    let oldRow = document.getElementById("total-row");
    if (oldRow) oldRow.remove();

    let newRow = document.createElement("tr");
    newRow.id = "total-row";

    let newCell = document.createElement("td");
    newCell.colSpan = 2;
    newCell.innerText = "Total Price: " + total;

    newRow.appendChild(newCell);
    table.appendChild(newRow);
};

getSumBtn.addEventListener("click", getSum);