document.addEventListener("DOMContentLoaded", async () => {
    // Find all shared component include placeholders.
    const includes = document.querySelectorAll("[data-include]");

    // Load and replace each placeholder with its shared component.
    for (const include of includes) {
        const file = include.getAttribute("data-include");

        try {
            const response = await fetch(file);

            if (!response.ok) {
                throw new Error(`Unable to load ${file}`);
            }

            include.outerHTML = await response.text();

        } catch (error) {
            console.error(error);
        }
    }

    // Configure the HTML validator for the current page.
    const htmlValidator = document.getElementById("html-validator");

    if (htmlValidator) {
        htmlValidator.href =
            "https://validator.w3.org/nu/?doc=" +
            encodeURIComponent(window.location.href);
    }

    // Configure the CSS validator for the shared stylesheet.
    const cssValidator = document.getElementById("css-validator");

    if (cssValidator) {
        cssValidator.href =
            "https://jigsaw.w3.org/css-validator/validator?uri=" +
            encodeURIComponent(
                new URL("styles/default.css", window.location.href).href
            );
    }
});