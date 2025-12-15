// ===== SELLING-ONLY STORE (NO LOGIN REQUIRED) =====
// All pages are public - no authentication needed

// Guest checkout info (optional)
let currentUser = null;

// Check if user is logged in (always false in selling mode)
function isLoggedIn() {
  return false;
}

// Get current user (always null in selling mode)
function getCurrentUser() {
  return null;
}

// Update user profile
function updateUserProfile(firstName, lastName, phone) {
  showToast("Profile update not available in selling mode", "info");
  return false;
}

// Change password
function changePassword(currentPassword, newPassword) {
  showToast("Password change not available in selling mode", "info");
  return false;
}

// Setup shopping features (no authentication needed)
function setupAuthForms() {
  // Not needed in selling-only mode
  // All pages are public
}

// Setup user button to open cart or wishlist
function setupUserButton() {
  // Not needed - user button removed in selling mode
}

// Setup account page (not used in selling-only mode)
function setupAccountPage() {
  // Account pages not available in selling-only mode
  // Redirect to home if accessed
  if (window.location.pathname.includes("account.html")) {
    window.location.href = "index.html";
  }
}

// Load user orders (not used in selling-only mode)
function loadUserOrders() {
  // Orders not tracked without user accounts
}

// Load user addresses (not used in selling-only mode)
function loadUserAddresses() {
  // Addresses not saved without user accounts
}

// Google Sign-In (simulated fallback)
function signInWithGoogle() {
  try {
    if (
      globalThis.google &&
      globalThis.google.accounts &&
      globalThis.google.accounts.id
    ) {
      showToast("Google sign-in requires configuration (client ID).", "info");
      return;
    }

    // Fallback: simulate by prompting for an email and name
    const email = prompt("Enter your Google email to simulate sign-in:");
    if (!email) return;
    const fullName =
      prompt("Enter your full name (for profile):") || "Google User";
    const parts = fullName.split(" ");
    const firstName = parts.shift() || "Google";
    const lastName = parts.join(" ") || "User";

    // Check existing user
    let user = users.find((u) => u.email === email);
    if (!user) {
      const password = Math.random().toString(36).slice(-8);
      const created = registerUser(email, password, firstName, lastName);
      if (!created) {
        showToast("Could not create account for Google sign-in", "error");
        return;
      }
      user = users.find((u) => u.email === email);
    }

    currentUser = {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
    };
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    showToast("Signed in with Google (simulated)", "success");
    setTimeout(() => (window.location.href = "index.html"), 800);
  } catch (e) {
    console.error("Google sign-in error:", e);
    showToast("Google sign-in error", "error");
  }
}

// Initialize (no authentication needed)
document.addEventListener("DOMContentLoaded", function () {
  // Selling-only mode: all pages are public, no login required
  // Setup shopping features
  setupUserButton();
  setupAuthForms();

  if (document.getElementById("profileForm")) {
    setupAccountPage();
  }
});

// Helper functions for addresses (stub)
function editAddress(index) {
  showToast("Edit address functionality", "info");
}

function deleteAddress(index) {
  const addresses = JSON.parse(localStorage.getItem("userAddresses") || "[]");
  addresses.splice(index, 1);
  localStorage.setItem("userAddresses", JSON.stringify(addresses));
  loadUserAddresses();
  showToast("Address deleted", "info");
}
