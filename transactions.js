const myModal = new bootstrap.Modal(document.getElementById("transaction-modal"));
const logged = sessionStorage.getItem("logged");
const session = localStorage.getItem("session");

if (!logged) {
    window.location.href = "index.html"; // redireciona para a página de login
    
};


let data = {
  transactions: []
};


const dataUser = localStorage.getItem(logged);

if (dataUser) {
    data = JSON.parse(dataUser);
    if (!data.transactions) {
        data.transactions = [];
    }
}

getTransactions();


// LOGOUT
document.getElementById("button-logout").addEventListener("click", logout);


function logout() {
    sessionStorage.removeItem("logged");
    localStorage.removeItem("session");
    window.location.href = "index.html";

}

// ADICIONAR LANÇAMENTO
document.getElementById("transaction-form").addEventListener("submit", function(e){
    e.preventDefault();

    const value = parseFloat(document.getElementById("value-input").value);
    const description = document.getElementById("description-input").value;
    const date = document.getElementById("date-input").value;
    const type = document.querySelector('input[name="type-input"]:checked').value;

    data.transactions.unshift({
        value,
        type,
        description,
        date
    });

    saveData(data);
    e.target.reset();
    myModal.hide();

    alert("Lançamento adicionado com sucesso!");

    getTransactions();
    
});

function getTransactions() {
    const transactions = data.transactions;
    let transactionsHtml = ``;

    if(transactions.length) {
        transactions.forEach((item) => {
            let type = item.type === "2" ? "Saída" : "Entrada";
            let formattedValue = parseFloat(item.value).toFixed(2).replace(".", ",");

            transactionsHtml += `
            <tr>
                <th scope="row">${item.date}</th>
                <td>R$ ${formattedValue}</td>
                <td>${type}</td>
                <td>${item.description}</td>
            </tr>
            `;
        });
    }
    document.getElementById("transactions-list").innerHTML = transactionsHtml;
    
}

    

function saveData(data) {
    localStorage.setItem(logged, JSON.stringify(data));
}
