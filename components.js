async function loadComponent(elementId, file) {
    try {
        const response = await fetch(file);

        if (!response.ok) {
            throw new Error(`Could not load ${file}: ${response.status}`);
        }

        const html = await response.text();
        const container = document.getElementById(elementId);

        container.innerHTML = html;

        // Correct links and images inside the loaded component
        const base = window.location.pathname.includes("/programs/")
            ? "../"
            : "";

        container.querySelectorAll("[data-path]").forEach(element => {
            element.href = base + element.dataset.path;
        });

        container.querySelectorAll("[data-src]").forEach(element => {
            element.src = base + element.dataset.src;
        });

    } catch (error) {
        console.error(error);
    }
}

const base = window.location.pathname.includes("/programs/")
    ? "../"
    : "";

loadComponent("header", base + "header.html");
loadComponent("footer", base + "footer.html");