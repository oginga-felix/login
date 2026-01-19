
    function validateLogin(event) {
      event.preventDefault(); // Stop default button action

      const usernameInput = document.querySelector("input[name='username']");
      const passwordInput = document.querySelector("input[name='password']");

      const email = usernameInput.value.trim();
      const password = passwordInput.value;

      let errors = [];

      // Check if fields are empty
      if (email === "") {
        errors.push("Email cannot be empty");
      }
      if (password === "") {
        errors.push("Password cannot be empty");
      }

      // Email checks (only if email is not empty)
      if (email !== "") {
        if (!email.endsWith("@gmail.com")) {
          errors.push("Email must end with @gmail.com");
        }
        if (email !== email.toLowerCase()) {
          errors.push("Email must not contain uppercase letters");
        }
      }

      // Password checks (only if password is not empty)
      if (password !== "") {
        if (password.length < 8) {
          errors.push("Password must be at least 8 characters long");
        }
        if (!/[a-z]/.test(password)) {
          errors.push("Password must contain at least one lowercase letter");
        }
        if (!/[A-Z]/.test(password)) {
          errors.push("Password must contain at least one uppercase letter");
        }
        if (!/[0-9]/.test(password)) {
          errors.push("Password must contain at least one number");
        }
        if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
          errors.push("Password must contain at least one symbol");
        }
      }

      // Show errors or redirect
      if (errors.length > 0) {
        alert(errors.join("\n"));
        return false; // Prevent navigation
      } else {
        window.location.href = "index2.html"; // Only redirect if all valid
      }
    }
  