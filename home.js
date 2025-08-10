const myModal = new bootstrap.Modal(document.getElementById("transaction-modal"));
const logged = sessionStorage.getItem("logged");
const session = localStorage.getItem("session");

if (!logged) {
    window.location.href = "index.html";
}

let data = {
    transactions: []
};

const dataUser = localStorage.getItem(logged);

if (dataUser) {
    const parsedData = JSON.parse(dataUser);
    if (!parsedData.transactions) {
        parsedData.transactions = [];
    }
    data = parsedData;
}

getCashIn();
getCashOut();
getTotal();

// LOGOUT
document.getElementById("button-logout").addEventListener("click", logout);

document.getElementById("transactions-button").addEventListener("click", function () {
    window.location.href = "transactions.html";
});

function logout() {
    sessionStorage.removeItem("logged");
    localStorage.removeItem("session");
    window.location.href = "index.html";
}

// ADICIONAR LANÇAMENTO
document.getElementById("transaction-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const rawValue = document.getElementById("value-input").value.replace(",", ".");
    const value = parseFloat(rawValue);
    const description = document.getElementById("description-input").value;
    const date = document.getElementById("date-input").value;
    const type = document.querySelector('input[name="type-input"]:checked').value;

    if (isNaN(value) || value <= 0) {
        alert("Digite um valor válido maior que zero.");
        return;
    }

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
    getCashIn();
    getCashOut();
    getTotal();
});


function getCashIn() {
    const transactions = data.transactions;
    const cashIn = transactions.filter((item) => String(item.type) === "1");

    if (cashIn.length) {
        let cashInHtml = ``;
        const limit = cashIn.length > 5 ? 5 : cashIn.length;

        for (let index = 0; index < limit; index++) {
            cashInHtml += `
                <div class="row mb-4">
                    <div class="col-12">
                        <h3 class="fs-2">R$ ${cashIn[index].value.toFixed(2)}</h3>
                        <div class="container p-0">
                            <div class="row">
                                <div class="col-12 col-md-8">
                                    <p>${cashIn[index].description}</p>  
                                </div>
                                <div class="col-12 col-md-3 d-flex justify-content-end">
                                    ${cashIn[index].date}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        document.getElementById("cash-in-list").innerHTML = cashInHtml;
    }
}

function getCashOut() {
    const transactions = data.transactions;
    const cashOut = transactions.filter((item) => String(item.type) === "2");

    if (cashOut.length) {
        let cashOutHtml = ``;
        const limit = cashOut.length > 5 ? 5 : cashOut.length;

        for (let index = 0; index < limit; index++) {
            cashOutHtml += `
                <div class="row mb-4">
                    <div class="col-12">
                        <h3 class="fs-2">R$ ${cashOut[index].value.toFixed(2)}</h3>
                        <div class="container p-0">
                            <div class="row">
                                <div class="col-12 col-md-8">
                                    <p>${cashOut[index].description}</p>  
                                </div>
                                <div class="col-12 col-md-3 d-flex justify-content-end">
                                    ${cashOut[index].date}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        document.getElementById("cash-out-list").innerHTML = cashOutHtml;
    }
}

function getTotal() {
    const transactions = data.transactions;
    let total = 0;

    transactions.forEach((item) => {
        if (String(item.type) === "1") {
            total += item.value;
        } else {
            total -= item.value;
        }
    });

    document.getElementById("total").innerHTML = `R$ ${total.toFixed(2)}`;
}

function saveData(data) {
    localStorage.setItem(logged, JSON.stringify(data));
}
