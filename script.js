(function() {
    // DOM elements
    const loginSection = document.getElementById('loginSection');
    const dashboardSection = document.getElementById('dashboardSection');
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const cognosIframe = document.getElementById('cognosIframe');

    // Helper: Simple validation (non-empty check for demo)
    function validateCredentials(username, password) {
        if (username && username.trim().length > 0 && password && password.trim().length > 0) {
            return true;
        }
        return false;
    }

    // Show dashboard after successful login
    function showDashboard() {
        loginSection.style.display = 'none';
        dashboardSection.style.display = 'flex';
        
        // Refresh iframe to ensure fresh embed
        const currentSrc = cognosIframe.src;
        if (currentSrc) {
            cognosIframe.src = currentSrc;
        }
    }

    function hideDashboardAndShowLogin() {
        dashboardSection.style.display = 'none';
        loginSection.style.display = 'flex';
    }

    // login handler
    function handleLogin(e) {
        e.preventDefault();
        const username = usernameInput.value;
        const password = passwordInput.value;

        if (validateCredentials(username, password)) {
            // Successful login - store simple session flag
            sessionStorage.setItem('dashboard_auth', 'true');
            sessionStorage.setItem('dashboard_user', username.trim());
            showDashboard();
        } else {
            alert('⚠️ Please enter both username and password to access the dashboard.\n(Any non-empty values work for demo)');
        }
    }

    // logout handler
    function handleLogout() {
        // Clear session storage
        sessionStorage.removeItem('dashboard_auth');
        sessionStorage.removeItem('dashboard_user');
        hideDashboardAndShowLogin();
        // Reset iframe src to initial embedded state
        const originalSrc = "https://ap2.ca.analytics.ibm.com/bi/?perspective=dashboard&amp;pathRef=.my_folders%2FSales%2BDashboard&amp;closeWindowOnLastView=true&amp;ui_appbar=false&amp;ui_navbar=false&amp;shareMode=embedded&amp;action=view&amp;mode=dashboard&amp;subView=model0000019d539b8411_00000002&amp;nav_filter=true";
        cognosIframe.src = originalSrc;
    }

    // check existing session on page load
    function checkExistingSession() {
        const isAuth = sessionStorage.getItem('dashboard_auth');
        if (isAuth === 'true') {
            showDashboard();
        } else {
            loginSection.style.display = 'flex';
            dashboardSection.style.display = 'none';
        }
    }

    // attach event listeners
    loginBtn.addEventListener('click', handleLogin);
    logoutBtn.addEventListener('click', handleLogout);
    
    // Pressing 'Enter' in any input field triggers login
    const inputs = [usernameInput, passwordInput];
    inputs.forEach(input => {
        if (input) {
            input.addEventListener('keypress', function(event) {
                if (event.key === 'Enter') {
                    event.preventDefault();
                    handleLogin(event);
                }
            });
        }
    });

    // Initialize: check for previously stored session
    checkExistingSession();
})();