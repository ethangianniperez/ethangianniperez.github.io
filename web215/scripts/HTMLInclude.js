document.addEventListener("DOMContentLoaded", async () => {
    // Load the shared header and footer components.
    const components = [
        {
            selector: "header",
            file: "components/header.html"
        },
        {
            selector: "footer",
            file: "components/footer.html"
        }
    ];

    for (const component of components) {
        try {
            const response = await fetch(component.file);

            if (!response.ok) {
                throw new Error(`Unable to load ${component.file}`);
            }

            document.querySelector(component.selector).innerHTML =
                await response.text();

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