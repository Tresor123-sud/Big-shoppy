// Checkout Functionality
function initializeCheckout() {
  renderCheckoutOrderItems();
  setupCheckoutForm();
}

function setupCheckoutForm() {
  const checkoutForm = document.getElementById("checkoutForm");

  if (!checkoutForm) return;

  checkoutForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Validate form
    if (!validateCheckoutForm()) {
      return;
    }

    // Create order
    const order = {
      id: Math.floor(Math.random() * 1000000),
      userId: currentUser?.id || null,
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      date: new Date().toISOString(),
      total: getCartTotal() + 10 + getCartTotal() * 0.1,
      status: "pending",
      shipping: {
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        city: document.getElementById("city").value,
        state: document.getElementById("state").value,
        zipcode: document.getElementById("zipcode").value,
        country: document.getElementById("country").value,
      },
    };

    // Save order
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    // Clear cart
    clearCart();

    // Show success message
    showToast("Order placed successfully!", "success");

    // Redirect to confirmation page
    setTimeout(() => {
      window.location.href = `order-confirmation.html?id=${order.id}`;
    }, 2000);
  });

  // Setup billing address toggle
  const billingSameCheckbox = document.getElementById("billingSame");
  const billingSection = document.getElementById("billingSection");

  if (billingSameCheckbox && billingSection) {
    billingSameCheckbox.addEventListener("change", function () {
      billingSection.style.display = this.checked ? "none" : "block";

      if (this.checked) {
        // Copy shipping to billing
        document.getElementById("billFirstName").value =
          document.getElementById("firstName").value;
        document.getElementById("billLastName").value =
          document.getElementById("lastName").value;
        document.getElementById("billAddress").value =
          document.getElementById("address").value;
        document.getElementById("billCity").value =
          document.getElementById("city").value;
        document.getElementById("billState").value =
          document.getElementById("state").value;
        document.getElementById("billZipcode").value =
          document.getElementById("zipcode").value;
        document.getElementById("billCountry").value =
          document.getElementById("country").value;
      }
    });

    // Sync shipping fields to billing when billing is same
    [
      "firstName",
      "lastName",
      "address",
      "city",
      "state",
      "zipcode",
      "country",
    ].forEach((field) => {
      document.getElementById(field)?.addEventListener("input", function () {
        if (billingSameCheckbox.checked) {
          document.getElementById(
            "bill" + field.charAt(0).toUpperCase() + field.slice(1)
          ).value = this.value;
        }
      });
    });
  }

  // Setup payment method toggle
  const paymentMethods = document.querySelectorAll(
    'input[name="paymentMethod"]'
  );
  const cardForm = document.getElementById("cardForm");

  paymentMethods.forEach((method) => {
    method.addEventListener("change", function () {
      if (cardForm) {
        cardForm.style.display = this.value === "card" ? "block" : "none";
      }
    });
  });
}

function validateCheckoutForm() {
  const requiredFields = [
    "firstName",
    "lastName",
    "email",
    "phone",
    "address",
    "city",
    "state",
    "zipcode",
    "country",
  ];

  for (const field of requiredFields) {
    const input = document.getElementById(field);
    if (!input?.value.trim()) {
      showToast(
        `${field.charAt(0).toUpperCase() + field.slice(1)} is required`,
        "error"
      );
      return false;
    }
  }

  // Validate email
  const email = document.getElementById("email").value;
  if (!email.includes("@")) {
    showToast("Please enter a valid email address", "error");
    return false;
  }

  // Validate billing address if not same as shipping
  if (!document.getElementById("billingSame").checked) {
    const billingFields = [
      "billFirstName",
      "billLastName",
      "billAddress",
      "billCity",
      "billState",
      "billZipcode",
      "billCountry",
    ];

    for (const field of billingFields) {
      const input = document.getElementById(field);
      if (!input?.value.trim()) {
        showToast(
          `${field.charAt(0).toUpperCase() + field.slice(1)} is required`,
          "error"
        );
        return false;
      }
    }
  }

  // Validate payment method
  const paymentMethod = document.querySelector(
    'input[name="paymentMethod"]:checked'
  );
  if (!paymentMethod) {
    showToast("Please select a payment method", "error");
    return false;
  }

  if (paymentMethod.value === "card") {
    const cardFields = ["cardName", "cardNumber", "cardExpiry", "cardCVV"];

    for (const field of cardFields) {
      const input = document.getElementById(field);
      if (!input?.value.trim()) {
        showToast("Please fill in all card details", "error");
        return false;
      }
    }

    // Validate card number (simple check)
    const cardNumber = document
      .getElementById("cardNumber")
      .value.replace(/\s/g, "");
    if (!/^\d{16}$/.test(cardNumber)) {
      showToast("Please enter a valid 16-digit card number", "error");
      return false;
    }

    // Validate expiry date
    const expiry = document.getElementById("cardExpiry").value;
    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      showToast("Please enter expiry date in MM/YY format", "error");
      return false;
    }

    // Validate CVV
    const cvv = document.getElementById("cardCVV").value;
    if (!/^\d{3}$/.test(cvv)) {
      showToast("Please enter a valid 3-digit CVV", "error");
      return false;
    }
  }

  // Validate terms agreement
  if (!document.getElementById("agreeTerms").checked) {
    showToast("Please agree to the terms and conditions", "error");
    return false;
  }

  return true;
}

// Format card number
function formatCardNumber(input) {
  let value = input.value.replace(/\s/g, "");
  let formattedValue = "";

  for (let i = 0; i < value.length; i++) {
    if (i > 0 && i % 4 === 0) {
      formattedValue += " ";
    }
    formattedValue += value[i];
  }

  input.value = formattedValue;
}

// Format expiry date
function formatExpiryDate(input) {
  let value = input.value.replace(/\D/g, "");

  if (value.length >= 2) {
    value = value.substring(0, 2) + "/" + value.substring(2, 4);
  }

  input.value = value;
}

// Format CVV
function formatCVV(input) {
  input.value = input.value.replace(/\D/g, "").substring(0, 4);
}

// Initialize checkout on page load
document.addEventListener("DOMContentLoaded", function () {
  if (window.location.pathname.includes("checkout.html")) {
    // Check if cart is empty
    if (cart.length === 0) {
      showToast("Your cart is empty. Redirecting to products...", "warning");
      setTimeout(() => (window.location.href = "products.html"), 2000);
      return;
    }

    initializeCheckout();

    // Setup input formatting
    const cardNumberInput = document.getElementById("cardNumber");
    const expiryInput = document.getElementById("cardExpiry");
    const cvvInput = document.getElementById("cardCVV");

    if (cardNumberInput) {
      cardNumberInput.addEventListener("input", function () {
        formatCardNumber(this);
      });
    }

    if (expiryInput) {
      expiryInput.addEventListener("input", function () {
        formatExpiryDate(this);
      });
    }

    if (cvvInput) {
      cvvInput.addEventListener("input", function () {
        formatCVV(this);
      });
    }
  }
});
