



// Initial Account Information
let balance = 45000;
const correctPin = "1234";


// DOM Elements
const balanceElement = document.getElementById("balance");
const serviceButtons = document.querySelectorAll(".service-btn");
const servicePages = document.querySelectorAll(".service-page");

const transactionList = document.getElementById("transactionList");
const transactionCount = document.getElementById("transactionCount");


// Transaction History
let transactions = [];




function updateBalance() {

    balanceElement.innerText = "৳" + balance.toLocaleString("en-IN");

}



// 2. SERVICE NAVIGATION

function showPage(pageId, updateHistory = true) {

    // Hide all pages
    servicePages.forEach(function (page) {

        page.classList.add("hidden");

    });


    // Remove all active button styles
    serviceButtons.forEach(function (button) {

        button.classList.remove("active");

    });


    // Show selected page
    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) return;

    selectedPage.classList.remove("hidden");


    // Activate selected button
    const selectedButton = document.querySelector(
        `.service-btn[data-page="${pageId}"]`
    );

    if (selectedButton) {

        selectedButton.classList.add("active");

    }


    // Update Browser History
    if (updateHistory) {

        history.pushState(
            { page: pageId },
            "",
            "#" + pageId
        );

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// Service Button Click
serviceButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const pageId = button.dataset.page;

        showPage(pageId);

    });

});


// Browser Back / Forward Button
window.addEventListener("popstate", function (event) {

    const pageId = event.state?.page || "addMoney";

    showPage(pageId, false);

});


// Initial Page
const initialPage = location.hash.replace("#", "");

const validPages = [
    "addMoney",
    "cashout",
    "transfer",
    "bonus",
    "bill",
    "transactions"
];

if (validPages.includes(initialPage)) {

    showPage(initialPage, false);

} else {

    showPage("addMoney", false);

}



// 3. TRANSACTION HISTORY


function addTransaction(type, amount, details) {

    const transaction = {

        type: type,

        amount: amount,

        details: details,

        date: new Date().toLocaleString()

    };

    transactions.unshift(transaction);

    renderTransactions();

}


function renderTransactions() {

    transactionList.innerHTML = "";

    transactionCount.innerText =
        transactions.length + " Transactions";


    if (transactions.length === 0) {

        transactionList.innerHTML = `
            <div class="bg-white rounded-xl p-4 text-center text-sm text-gray-400">
                No transactions yet.
            </div>
        `;

        return;

    }


    transactions.forEach(function (transaction) {

        const isCredit = transaction.type === "Add Money" ||
                         transaction.type === "Get Bonus";

        const color = isCredit ? "text-green-600" : "text-red-500";

        const sign = isCredit ? "+" : "-";

        let icon = "💳";

        if (transaction.type === "Add Money") icon = "💸";
        if (transaction.type === "Cashout") icon = "🏧";
        if (transaction.type === "Transfer Money") icon = "💰";
        if (transaction.type === "Get Bonus") icon = "🎁";
        if (transaction.type === "Pay Bill") icon = "🧾";


        const card = document.createElement("div");

        card.className =
            "bg-white rounded-xl p-3 flex items-center justify-between border border-gray-100";

        card.innerHTML = `
            <div class="flex items-center gap-3">

                <div class="w-10 h-10 rounded-full bg-gray-100 flex justify-center items-center text-xl">
                    ${icon}
                </div>

                <div>
                    <h3 class="text-sm font-semibold text-gray-700">
                        ${transaction.type}
                    </h3>

                    <p class="text-[10px] text-gray-400">
                        ${transaction.details}
                    </p>

                    <p class="text-[9px] text-gray-400">
                        ${transaction.date}
                    </p>
                </div>

            </div>

            <div class="text-sm font-bold ${color}">
                ${sign}৳${transaction.amount.toLocaleString("en-IN")}
            </div>
        `;

        transactionList.appendChild(card);

    });

}



// 4. PIN VALIDATION

function checkPin(pin) {

    if (!/^[0-9]{4}$/.test(pin)) {

        alert("Please enter a valid 4 digit PIN.");

        return false;

    }

    if (pin !== correctPin) {

        alert("Invalid PIN Number!");

        return false;

    }

    return true;

}



// 5. AMOUNT VALIDATION


function validAmount(amount) {

    if (!Number.isFinite(amount) || amount <= 0) {

        alert("Please enter a valid amount.");

        return false;

    }

    return true;

}



// 6. ADD MONEY


document.getElementById("addMoneyForm")
.addEventListener("submit", function (e) {

    e.preventDefault();

    const bank = document.getElementById("addBank").value;

    const account = document.getElementById("addAccount").value.trim();

    const amount = Number(document.getElementById("addAmount").value);

    const pin = document.getElementById("addPin").value;


    if (!bank || !account) {

        alert("Please enter all bank information.");

        return;

    }

    if (!validAmount(amount)) return;

    if (!checkPin(pin)) return;


    balance += amount;

    updateBalance();

    addTransaction(
        "Add Money",
        amount,
        bank
    );


    alert("Add Money Successful!\nAmount: ৳" + amount);

    this.reset();

    showPage("transactions");

});



// 7. CASH OUT


document.getElementById("cashoutForm")
.addEventListener("submit", function (e) {

    e.preventDefault();

    const agent = document.getElementById("agentNumber").value.trim();

    const amount = Number(document.getElementById("cashoutAmount").value);

    const pin = document.getElementById("cashoutPin").value;


    if (!/^[0-9]{11}$/.test(agent)) {

        alert("Enter a valid 11 digit Agent Number.");

        return;

    }

    if (!validAmount(amount)) return;

    if (!checkPin(pin)) return;


    if (amount > balance) {

        alert("Insufficient Balance!");

        return;

    }


    balance -= amount;

    updateBalance();

    addTransaction(
        "Cashout",
        amount,
        "Agent: " + agent
    );


    alert("Cashout Successful!\nAmount: ৳" + amount);

    this.reset();

    showPage("transactions");

});



// 8. TRANSFER MONEY


document.getElementById("transferForm")
.addEventListener("submit", function (e) {

    e.preventDefault();

    const receiver = document.getElementById("receiverNumber").value.trim();

    const amount = Number(document.getElementById("transferAmount").value);

    const pin = document.getElementById("transferPin").value;


    if (!/^[0-9]{11}$/.test(receiver)) {

        alert("Enter a valid 11 digit Account Number.");

        return;

    }

    if (!validAmount(amount)) return;

    if (!checkPin(pin)) return;


    if (amount > balance) {

        alert("Insufficient Balance!");

        return;

    }


    balance -= amount;

    updateBalance();

    addTransaction(
        "Transfer Money",
        amount,
        "To: " + receiver
    );


    alert("Money Transfer Successful!\nAmount: ৳" + amount);

    this.reset();

    showPage("transactions");

});



// 9. GET BONUS

document.getElementById("bonusForm")
.addEventListener("submit", function (e) {

    e.preventDefault();

    const coupon = document.getElementById("coupon").value.trim().toUpperCase();


    // Demo Coupon
    if (coupon === "MOONS100") {

        const bonusAmount = 100;

        balance += bonusAmount;

        updateBalance();

        addTransaction(
            "Get Bonus",
            bonusAmount,
            "Coupon: " + coupon
        );


        alert("Congratulations!\nYou received ৳100 Bonus.");

        this.reset();

        showPage("transactions");

    } else {

        alert("Invalid Coupon Code!");

    }

});



// 10. PAY BILL


document.getElementById("billForm")
.addEventListener("submit", function (e) {

    e.preventDefault();

    const billType = document.getElementById("billType").value;

    const account = document.getElementById("billerAccount").value.trim();

    const amount = Number(document.getElementById("billAmount").value);

    const pin = document.getElementById("billPin").value;


    if (!billType || !account) {

        alert("Please enter all bill information.");

        return;

    }

    if (!validAmount(amount)) return;

    if (!checkPin(pin)) return;


    if (amount > balance) {

        alert("Insufficient Balance!");

        return;

    }


    balance -= amount;

    updateBalance();

    addTransaction(
        "Pay Bill",
        amount,
        billType + " | " + account
    );


    alert("Bill Payment Successful!\nAmount: ৳" + amount);

    this.reset();

    showPage("transactions");

});


//logOut

document.getElementById("logoutBtn")
.addEventListener("click", function () {

    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {

        window.location.href = "./index.html";

    }

});


// Initial Balance
updateBalance();

renderTransactions();


