export function createDownload(projectName = "my-vuegg-project") {
  const project = {
    title: "My App",
    name: projectName,
    components: ["mdc-top-app-bar", "mdc-card", "mdc-switch", "mdc-linear-progress", "mdc-fab"],
  };

  return JSON.stringify(project, null, 2);
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("visible"), 1800);
}

if (typeof document !== "undefined") {
  document.querySelector("#demo-switch").addEventListener("change", (event) => {
    showToast(event.target.checked ? "Switch enabled" : "Switch disabled");
  });

  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => showToast(`${button.dataset.action} clicked`));
  });

  document.querySelector("#help-button").addEventListener("click", () => {
    showToast("This app is based on the original Vuegg design export.");
  });

  document.querySelector("#download-button").addEventListener("click", () => {
    const blob = new Blob([createDownload()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "my-vuegg-project.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  });

  document.querySelector("#fab").addEventListener("click", () => showToast("Add clicked"));
}
