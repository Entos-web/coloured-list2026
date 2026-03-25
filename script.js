// DOM Elements
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const formTitle = document.getElementById("form-title");
const toggleText = document.getElementById("toggle-text");
const loginContainer = document.getElementById("login-container");
const dashboardContainer = document.getElementById("dashboard-container");
const loginThemeToggle = document.getElementById("login-theme-toggle");
const dashboardThemeToggle = document.getElementById("dashboard-theme-toggle");
const logoutBtn = document.getElementById("logout-btn");
const dashboardUsername = document.getElementById("dashboard-username");
const greetingOverlay = document.getElementById("greeting-overlay");
const mainContent = document.getElementById("main-content");
const enterAppBtn = document.getElementById("enter-app-btn");

// Input elements for validation
const loginUsername = document.getElementById("login-username");
const loginPassword = document.getElementById("login-password");
const signupName = document.getElementById("signup-name");
const signupEmail = document.getElementById("signup-email");
const signupPassword = document.getElementById("signup-password");

// Dashboard elements
const itemNameInput = document.getElementById("item-name");
const itemPriceInput = document.getElementById("item-price");
const addItemBtn = document.getElementById("add-item-btn");
const budgetList = document.getElementById("budget-list");
const totalItemsSpan = document.getElementById("total-items");
const totalBudgetSpan = document.getElementById("total-budget");
const boughtCountSpan = document.getElementById("bought-count");

// Toast message element
const toastMsgDiv = document.createElement("div");
toastMsgDiv.className = "toast-msg";
document.body.appendChild(toastMsgDiv);

// Greeting Animation Handler
if (enterAppBtn) {
    enterAppBtn.addEventListener("click", () => {
        if (greetingOverlay) {
            greetingOverlay.style.animation = "fadeOutOverlay 0.5s ease-out forwards";
            setTimeout(() => {
                if (greetingOverlay) greetingOverlay.style.display = "none";
                if (mainContent) mainContent.style.display = "block";
                if (mainContent) mainContent.style.animation = "fadeInMain 0.8s ease-out";
                showMessage("✨ Welcome to SmartBudget! Start managing your finances.", false);
            }, 500);
        }
    });
}

// Auto-hide greeting after delay
if (greetingOverlay) {
    setTimeout(() => {
        if (greetingOverlay && greetingOverlay.style.display !== "none") {
            greetingOverlay.style.animation = "fadeOutOverlay 0.5s ease-out forwards";
            setTimeout(() => {
                if (greetingOverlay) greetingOverlay.style.display = "none";
                if (mainContent) mainContent.style.display = "block";
                if (mainContent) mainContent.style.animation = "fadeInMain 0.8s ease-out";
            }, 500);
        }
    }, 2500);
}

// Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        updateThemeUI(true);
    } else {
        document.body.classList.remove("dark");
        updateThemeUI(false);
    }
}

function toggleTheme() {
    if (document.body.classList.contains("dark")) {
        document.body.classList.remove("dark");
        localStorage.setItem("theme", "light");
        updateThemeUI(false);
        showMessage("☀️ Light mode activated - Bright and fresh!", false);
    } else {
        document.body.classList.add("dark");
        localStorage.setItem("theme", "dark");
        updateThemeUI(true);
        showMessage("🌙 Dark mode activated - Easy on the eyes!", false);
    }
}

function updateThemeUI(isDark) {
    // Update login theme button
    if (loginThemeToggle) {
        if (isDark) {
            loginThemeToggle.innerHTML = '<i class="fas fa-sun"></i><span class="toggle-text">Light Mode</span>';
        } else {
            loginThemeToggle.innerHTML = '<i class="fas fa-moon"></i><span class="toggle-text">Dark Mode</span>';
        }
    }
    
    // Update dashboard theme button
    if (dashboardThemeToggle) {
        if (isDark) {
            dashboardThemeToggle.innerHTML = '<i class="fas fa-sun"></i><span>Dark Mode</span>';
        } else {
            dashboardThemeToggle.innerHTML = '<i class="fas fa-moon"></i><span>Dark Mode</span>';
        }
    }
}

// Helper: show toast message
let toastTimeout = null;
function showMessage(text, isError = false) {
    if (!toastMsgDiv) return;
    if (toastTimeout) clearTimeout(toastTimeout);
    toastMsgDiv.textContent = text;
    toastMsgDiv.style.background = isError ? "rgba(245, 101, 101, 0.95)" : "rgba(102, 126, 234, 0.95)";
    toastMsgDiv.classList.add("show");
    toastTimeout = setTimeout(() => {
        if (toastMsgDiv) toastMsgDiv.classList.remove("show");
    }, 2800);
}

// Helper: remove all error styles
function removeAllInputErrors() {
    const allInputs = document.querySelectorAll('.input-box input');
    allInputs.forEach(input => input.classList.remove('input-error'));
}

// Toggle between login and signup
function toggleForms() {
    if (!loginForm || !signupForm || !formTitle || !toggleText) return;
    
    if (loginForm.style.display === "none") {
        loginForm.style.display = "block";
        signupForm.style.display = "none";
        formTitle.textContent = "Welcome Back";
        toggleText.textContent = "Don't have an account? Sign up";
        if (signupName) signupName.value = '';
        if (signupEmail) signupEmail.value = '';
        if (signupPassword) signupPassword.value = '';
    } else {
        loginForm.style.display = "none";
        signupForm.style.display = "block";
        formTitle.textContent = "Join SmartBudget";
        toggleText.textContent = "Already have an account? Login";
        if (loginUsername) loginUsername.value = '';
        if (loginPassword) loginPassword.value = '';
    }
    removeAllInputErrors();
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    return emailRegex.test(email);
}

// Login handler
if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        removeAllInputErrors();

        const username = loginUsername ? loginUsername.value.trim() : "";
        const password = loginPassword ? loginPassword.value.trim() : "";

        let hasError = false;

        if (username === "") {
            if (loginUsername) loginUsername.classList.add("input-error");
            hasError = true;
        }
        if (password === "") {
            if (loginPassword) loginPassword.classList.add("input-error");
            hasError = true;
        }

        if (hasError) {
            showMessage("❌ Please fill in both username and password", true);
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || {};

        if (users[username] && users[username].password === password) {
            localStorage.setItem("currentUser", username);
            showMessage(`✅ Welcome back, ${username}! Loading your dashboard...`, false);
            
            if (loginContainer) {
                loginContainer.style.animation = "fadeOut 0.3s ease-out";
                setTimeout(() => {
                    if (loginContainer) loginContainer.style.display = "none";
                    if (dashboardContainer) dashboardContainer.style.display = "block";
                    if (dashboardContainer) dashboardContainer.style.animation = "slideUpMain 0.6s ease-out";
                    if (dashboardUsername) dashboardUsername.textContent = username;
                    loadBudgetItems();
                    showMessage(`🎉 Welcome to your dashboard, ${username}! Let's track your finances.`, false);
                }, 300);
            }
            
            if (loginUsername) loginUsername.value = '';
            if (loginPassword) loginPassword.value = '';
        } else {
            showMessage("❌ Invalid username or password. Please try again.", true);
            if (loginUsername) loginUsername.classList.add("input-error");
            if (loginPassword) loginPassword.classList.add("input-error");
        }
    });
}

// Signup handler
if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        removeAllInputErrors();

        const name = signupName ? signupName.value.trim() : "";
        const email = signupEmail ? signupEmail.value.trim() : "";
        const password = signupPassword ? signupPassword.value.trim() : "";

        let hasError = false;

        if (name === "") {
            if (signupName) signupName.classList.add("input-error");
            hasError = true;
        } else if (name.length < 2) {
            if (signupName) signupName.classList.add("input-error");
            showMessage("❌ Full name must be at least 2 characters", true);
            hasError = true;
        }

        if (email === "") {
            if (signupEmail) signupEmail.classList.add("input-error");
            hasError = true;
        } else if (!isValidEmail(email)) {
            if (signupEmail) signupEmail.classList.add("input-error");
            showMessage("📧 Please enter a valid email address", true);
            hasError = true;
        }

        if (password === "") {
            if (signupPassword) signupPassword.classList.add("input-error");
            hasError = true;
        } else if (password.length < 4) {
            if (signupPassword) signupPassword.classList.add("input-error");
            showMessage("🔒 Password must be at least 4 characters", true);
            hasError = true;
        }

        if (hasError) {
            if (!toastMsgDiv.classList.contains("show")) {
                showMessage("⚠️ Please fill all fields correctly", true);
            }
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || {};

        if (users[name]) {
            showMessage("❌ Username already exists! Please choose another.", true);
            if (signupName) signupName.classList.add("input-error");
            return;
        }

        users[name] = { email, password, createdAt: new Date().toISOString() };
        localStorage.setItem("users", JSON.stringify(users));

        showMessage(`🎉 Welcome to SmartBudget, ${name}! Account created successfully.`, false);

        if (signupName) signupName.value = '';
        if (signupEmail) signupEmail.value = '';
        if (signupPassword) signupPassword.value = '';

        setTimeout(() => {
            if (signupForm && signupForm.style.display !== "none") {
                toggleForms();
                showMessage("✨ Please log in with your new credentials", false);
            }
        }, 1500);
    });
}

// Budget Management Functions
let currentBudgetItems = [];

function loadBudgetItems() {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) return;
    
    const allBudgets = JSON.parse(localStorage.getItem("budgets")) || {};
    currentBudgetItems = allBudgets[currentUser] || [];
    renderBudgetList();
    updateSummary();
}

function saveBudgetItems() {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) return;
    
    const allBudgets = JSON.parse(localStorage.getItem("budgets")) || {};
    allBudgets[currentUser] = currentBudgetItems;
    localStorage.setItem("budgets", JSON.stringify(allBudgets));
    updateSummary();
}

function addBudgetItem(name, price) {
    const newItem = {
        id: Date.now(),
        name: name,
        price: parseFloat(price),
        bought: false,
        date: new Date().toISOString()
    };
    currentBudgetItems.push(newItem);
    saveBudgetItems();
    renderBudgetList();
    showMessage(`✅ "${name}" added - K${parseFloat(price).toFixed(2)}`, false);
}

function toggleBoughtItem(id) {
    const item = currentBudgetItems.find(i => i.id === id);
    if (item) {
        item.bought = !item.bought;
        saveBudgetItems();
        renderBudgetList();
        showMessage(item.bought ? `🎉 "${item.name}" purchased! Great job tracking!` : `🔄 "${item.name}" marked as not purchased`, false);
    }
}

function deleteBudgetItem(id) {
    const item = currentBudgetItems.find(i => i.id === id);
    currentBudgetItems = currentBudgetItems.filter(i => i.id !== id);
    saveBudgetItems();
    renderBudgetList();
    showMessage(`🗑️ "${item?.name}" removed from your list`, false);
}

function renderBudgetList() {
    if (!budgetList) return;
    
    if (currentBudgetItems.length === 0) {
        budgetList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-clipboard-list"></i>
                <p>Your shopping list is empty</p>
                <small>💡 Add your first expense to start tracking</small>
            </div>
        `;
        return;
    }
    
    budgetList.innerHTML = currentBudgetItems.map(item => `
        <div class="list-item" data-id="${item.id}">
            <div class="item-info">
                <i class="fas ${item.bought ? 'fa-check-circle' : 'fa-circle'}"></i>
                <span class="item-name ${item.bought ? 'bought' : ''}">${escapeHtml(item.name)}</span>
                <span class="item-price">K${item.price.toFixed(2)}</span>
            </div>
            <div class="list-item-actions">
                <button class="buy-btn" onclick="window.toggleBoughtItem(${item.id})">
                    <i class="fas ${item.bought ? 'fa-undo' : 'fa-shopping-cart'}"></i>
                    ${item.bought ? 'Undo' : 'Buy'}
                </button>
                <button class="delete-btn" onclick="window.deleteBudgetItem(${item.id})">
                    <i class="fas fa-trash"></i>
                    Delete
                </button>
            </div>
        </div>
    `).join('');
}

function updateSummary() {
    const totalItems = currentBudgetItems.length;
    const totalBudget = currentBudgetItems.reduce((sum, item) => sum + item.price, 0);
    const boughtCount = currentBudgetItems.filter(item => item.bought).length;
    
    if (totalItemsSpan) totalItemsSpan.textContent = totalItems;
    if (totalBudgetSpan) totalBudgetSpan.textContent = `K${totalBudget.toFixed(2)}`;
    if (boughtCountSpan) boughtCountSpan.textContent = boughtCount;
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// Add item handler
if (addItemBtn) {
    addItemBtn.addEventListener("click", () => {
        const name = itemNameInput ? itemNameInput.value.trim() : "";
        const price = itemPriceInput ? itemPriceInput.value.trim() : "";
        
        if (!name) {
            showMessage("❌ Please enter an item name", true);
            if (itemNameInput) itemNameInput.classList.add("input-error");
            if (itemNameInput) itemNameInput.focus();
            return;
        }
        
        if (!price || isNaN(price) || parseFloat(price) <= 0) {
            showMessage("❌ Please enter a valid amount (greater than 0)", true);
            if (itemPriceInput) itemPriceInput.classList.add("input-error");
            if (itemPriceInput) itemPriceInput.focus();
            return;
        }
        
        addBudgetItem(name, price);
        if (itemNameInput) itemNameInput.value = '';
        if (itemPriceInput) itemPriceInput.value = '';
        if (itemNameInput) itemNameInput.classList.remove("input-error");
        if (itemPriceInput) itemPriceInput.classList.remove("input-error");
    });
    
    if (itemNameInput) {
        itemNameInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter" && addItemBtn) addItemBtn.click();
        });
    }
    if (itemPriceInput) {
        itemPriceInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter" && addItemBtn) addItemBtn.click();
        });
    }
}

// Logout handler
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        const currentUser = localStorage.getItem("currentUser");
        localStorage.removeItem("currentUser");
        showMessage(`👋 Goodbye ${currentUser}! See you soon.`, false);
        
        if (dashboardContainer) {
            dashboardContainer.style.animation = "fadeOut 0.3s ease-out";
            setTimeout(() => {
                if (dashboardContainer) dashboardContainer.style.display = "none";
                if (loginContainer) loginContainer.style.display = "block";
                if (loginContainer) loginContainer.style.animation = "slideUpMain 0.6s ease-out";
                if (loginUsername) loginUsername.value = '';
                if (loginPassword) loginPassword.value = '';
            }, 300);
        }
    });
}

// Live error removal
function attachLiveErrorReset() {
    const allInputs = document.querySelectorAll('.input-box input, #item-name, #item-price');
    allInputs.forEach(input => {
        input.addEventListener('input', function() {
            this.classList.remove('input-error');
        });
    });
}
attachLiveErrorReset();

// Theme toggle event listeners (separate buttons for login and dashboard)
if (loginThemeToggle) loginThemeToggle.addEventListener("click", toggleTheme);
if (dashboardThemeToggle) dashboardThemeToggle.addEventListener("click", toggleTheme);

// Initialize
window.addEventListener('load', () => {
    initTheme();
    
    if (loginForm) loginForm.style.display = "block";
    if (signupForm) signupForm.style.display = "none";
    if (formTitle) formTitle.textContent = "Welcome Back";
    if (toggleText) toggleText.textContent = "Don't have an account? Sign up";
    removeAllInputErrors();
    
    if (loginUsername) loginUsername.value = '';
    if (loginPassword) loginPassword.value = '';
    if (signupName) signupName.value = '';
    if (signupEmail) signupEmail.value = '';
    if (signupPassword) signupPassword.value = '';
    
    // Check if user is already logged in
    const currentUser = localStorage.getItem("currentUser");
    if (currentUser && greetingOverlay && mainContent && loginContainer && dashboardContainer) {
        greetingOverlay.style.display = "none";
        mainContent.style.display = "block";
        loginContainer.style.display = "none";
        dashboardContainer.style.display = "block";
        if (dashboardUsername) dashboardUsername.textContent = currentUser;
        loadBudgetItems();
    }
});

// Add fadeOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0.95);
        }
    }
`;
document.head.appendChild(style);

// Expose functions globally
window.toggleBoughtItem = toggleBoughtItem;
window.deleteBudgetItem = deleteBudgetItem;
window.toggleForms = toggleForms;

// Toggle click event
if (toggleText) {
    toggleText.addEventListener("click", toggleForms);
}