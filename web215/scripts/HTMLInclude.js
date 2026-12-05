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
});