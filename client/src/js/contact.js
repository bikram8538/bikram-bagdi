import { showToast } from "./toast";

export function initContact() {
    const form = document.querySelector("#contact-form");

    if (!form) return;

    const submitBtn = form.querySelector("#contact-submit");
    const btnText = submitBtn.querySelector(".btn-text");

    const message = form.elements.message;
    message.addEventListener("input", () => message.setCustomValidity(""));

    form.addEventListener("submit", handleSubmit);
    form.hidden = false;

    function resetButton() {
        btnText.textContent = "Send Message";
        submitBtn.disabled = false;
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!message.value.trim()) {
            message.setCustomValidity("Please describe your project.");
            message.reportValidity();
            return;
        }

        const formData = {
            name: form.elements.name.value.trim(),
            email: form.elements.email.value.trim(),
            message: message.value.trim(),
        };

        try {
            // Loading State
            submitBtn.disabled = true;
            btnText.textContent = "Sending...";

            const { sendContact } = await import("./api");
            const data = await sendContact(formData);

            if (data.success) {
                btnText.textContent = "Sent ✓";

                form.reset();

                showToast(
                    "success",
                    "Message Sent",
                    "Thanks! I'll get back to you soon."
                );

                setTimeout(resetButton, 2000);

            } else {
                resetButton();

                showToast(
                    "error",
                    "Submission Failed",
                    data.message || "Something went wrong."
                );
            }

        } catch (error) {
            console.error("Contact Form Error:", error);

            resetButton();

            showToast(
                "error",
                "Server Error",
                "Delivery could not be confirmed. Please use the direct email link."
            );
        }
    }
}