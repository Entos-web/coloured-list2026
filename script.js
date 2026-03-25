// script.js – Unified for login/signup and budget pages

document.addEventListener("DOMContentLoaded", function() {
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");
    const showLoginBtn = document.getElementById("showLoginBtn");
    const showSignupBtn = document.getElementById("showSignupBtn");

    if (loginForm && signupForm) {
        let users = JSON.parse(localStorage.getItem("users")) || {};

        function toggleForms(showLogin) {
            if (showLogin) {
                loginForm.classList.add("active");
                signupForm.classList.remove("active");
                showLoginBtn.classList.add("active");
                showSignupBtn.classList.remove("active");
            } else {
                loginForm.classList.remove("active");
                signupForm.classList.add("active");
                showLoginBtn.classList.remove("active");
                showSignupBtn.classList.add("active");
            }
        }

        if (showLoginBtn && showSignupBtn) {
            showLoginBtn.addEventListener("click", () => toggleForms(true));
            showSignupBtn.addEventListener("click", () => toggleForms(false));
        }

        if (loginForm) {
            loginForm.addEventListener("submit", function(e) {
                e.preventDefault();
                const username = document.getElementById("loginUsername").value.trim();
                const password = document.getElementById("loginPassword").value;

                if (!username || !password) {
                    alert("Please fill in both fields.");
                    return;
                }

                const user = users[username];
                if (user && user.password === password) {
                    localStorage.setItem("currentUser", username);
                    window.location.href = "budget.html";
                } else {
                    alert("Invalid username or password.");
                }
            });
        }

        if (signupForm) {
            signupForm.addEventListener("submit", function(e) {
                e.preventDefault();
                const username = document.getElementById("signupUsername").value.trim();
                const password = document.getElementById("signupPassword").value;
                const confirm = document.getElementById("signupConfirm").value;

                if (!username || !password) {
                    alert("Please fill in all fields.");
                    return;
                }
                if (password !== confirm) {
                    alert("Passwords do not match.");
                    return;
                }
                if (users[username]) {
                    alert("Username already exists. Please choose another.");
                    return;
                }

                users[username] = { password: password };
                localStorage.setItem("users", JSON.stringify(users));

                let budgets = JSON.parse(localStorage.getItem("budgets")) || {};
                budgets[username] = [];
                localStorage.setItem("budgets", JSON.stringify(budgets));

                localStorage.setItem("currentUser", username);
                window.location.href = "budget.html";
            });
        }

        return; 
    }

    const budgetForm = document.getElementById("budgetForm");
    const budgetList = document.getElementById("budgetList");
    const totalAmount = document.getElementById("totalAmount");
    const logoutBtn = document.getElementById("logoutBtn");
    const welcome = document.getElementById("welcome");
    const searchInput = document.getElementById("searchInput");

    if (!budgetForm || !budgetList) return; // not on budget page

    let currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
        window.location.href = "index.html";
        return;
    }
    welcome.textContent = `Welcome, ${currentUser}!`;

    let budgets = JSON.parse(localStorage.getItem("budgets")) || {};
    if (!budgets[currentUser]) {
        budgets[currentUser] = [];
    }

    // Helper: escape HTML to prevent XSS
    function escapeHtml(str) {
        if (!str) return '';
        return str.replace(/[&<>]/g, function(m) {
            if (m === '&') return '&amp;';
            if (m === '<') return '&lt;';
            if (m === '>') return '&gt;';
            return m;
        });
    }

    // Generate random color
    function getRandomColor() {
        const colors = ["#00aaff", "#ff6600", "#28a745", "#6de5eb", "#e83e8c", "#20c997"];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    // Format date as DD/MM/YYYY
    function formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
    }

    let currentFilter = "";
    function renderList() {
        budgetList.innerHTML = "";
        let total = 0;

        const filteredItems = budgets[currentUser].filter(item =>
            item.name.toLowerCase().includes(currentFilter.toLowerCase())
        );

        filteredItems.forEach((item, displayIndex) => {
            const originalIndex = budgets[currentUser].findIndex(orig => orig.id === item.id);
            const li = document.createElement("li");
            li.className = "list-item";
            li.style.backgroundColor = item.color || getRandomColor();

            const cost = item.qty * item.price;
            if (!item.bought) total += cost;

            const addedDateHtml = item.addedDate ? `<br><small>📅 Added: ${formatDate(item.addedDate)}</small>` : '';
            const dueDateHtml = item.dueDate ? `<br><small>⏰ Due: ${formatDate(item.dueDate)}</small>` : '';

            li.innerHTML = `
                <input type="checkbox" ${item.bought ? "checked" : ""} data-id="${item.id}">
                <span class="${item.bought ? "bought" : ""}">
                    ${escapeHtml(item.name)} - Qty: ${item.qty} x ZMW ${item.price.toFixed(2)} = 
                    <b>ZMW ${cost.toFixed(2)}</b>
                    ${addedDateHtml}
                    ${dueDateHtml}
                </span>
                <button data-id="${item.id}">Delete</button>
            `;
            budgetList.appendChild(li);
        });

        // Attach event listeners to dynamic elements
        document.querySelectorAll("#budgetList input[type='checkbox']").forEach(checkbox => {
            checkbox.addEventListener("change", function(e) {
                const id = parseInt(this.getAttribute("data-id"));
                toggleBought(id);
            });
        });

        document.querySelectorAll("#budgetList button").forEach(button => {
            button.addEventListener("click", function(e) {
                const id = parseInt(this.getAttribute("data-id"));
                deleteItem(id);
            });
        });

        totalAmount.textContent = `ZMW ${total.toFixed(2)}`;
    }

    function toggleBought(id) {
        const index = budgets[currentUser].findIndex(item => item.id === id);
        if (index !== -1) {
            budgets[currentUser][index].bought = !budgets[currentUser][index].bought;
            localStorage.setItem("budgets", JSON.stringify(budgets));
            renderList();
        }
    }

    function deleteItem(id) {
        budgets[currentUser] = budgets[currentUser].filter(item => item.id !== id);
        localStorage.setItem("budgets", JSON.stringify(budgets));
        renderList();
    }

    // Add item
    if (budgetForm) {
        budgetForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const name = document.getElementById("itemName").value;
            const qty = parseInt(document.getElementById("itemQty").value);
            const price = parseFloat(document.getElementById("itemPrice").value);
            const dueDate = document.getElementById("itemDueDate") ? document.getElementById("itemDueDate").value : null;

            if (!name.trim()) {
                alert("Please enter an item name.");
                return;
            }
            if (isNaN(qty) || qty <= 0) {
                alert("Quantity must be a positive number.");
                return;
            }
            if (isNaN(price) || price <= 0) {
                alert("Price must be greater than zero.");
                return;
            }

            const newItem = {
                id: Date.now(),
                name: name.trim(),
                qty: qty,
                price: price,
                addedDate: new Date().toISOString().split('T')[0], // store as YYYY-MM-DD
                dueDate: dueDate || null,
                color: getRandomColor(),
                bought: false
            };

            budgets[currentUser].push(newItem);
            localStorage.setItem("budgets", JSON.stringify(budgets));
            renderList();
            budgetForm.reset();
        });
    }

    // Search
    if (searchInput) {
        searchInput.addEventListener("input", function(e) {
            currentFilter = e.target.value;
            renderList();
        });
    }

    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("currentUser");
            window.location.href = "index.html";
        });
    }

    // Initial render
    renderList();
});