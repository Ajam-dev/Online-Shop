document.addEventListener("DOMContentLoaded", function () {
    const passwordInput = document.querySelector(
        ".password-field-wrapper input"
    );

    const toggleButton = document.querySelector(".password-toggle");

    if (!passwordInput || !toggleButton) {
        return;
    }

    toggleButton.addEventListener("click", function () {
        const isPassword = passwordInput.type === "password";

        passwordInput.type = isPassword ? "text" : "password";

        toggleButton.setAttribute("aria-pressed", isPassword);

        toggleButton.setAttribute(
            "aria-label",
            isPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"
        );

        toggleButton.textContent = isPassword ? "🙈" : "👁";
    });
});