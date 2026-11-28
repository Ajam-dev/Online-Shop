document.addEventListener("DOMContentLoaded", function () {
    const toggleButtons = document.querySelectorAll(".password-toggle");

    toggleButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const wrapper = button.closest(".password-field-wrapper");
            const passwordInput = wrapper.querySelector("input");

            const isPassword = passwordInput.type === "password";

            passwordInput.type = isPassword ? "text" : "password";

            button.setAttribute("aria-pressed", isPassword);

            button.setAttribute(
                "aria-label",
                isPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"
            );

            button.textContent = isPassword ? "🙈" : "👁";
        });
    });
});