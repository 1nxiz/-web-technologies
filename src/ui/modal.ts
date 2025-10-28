import * as bootstrap from "bootstrap";


export function showModal(
  title: string,
  message: string,
  confirmText = "OK",
  onConfirm?: () => void
) {
  const modalContainer = document.querySelector("#modal-root") as HTMLElement | null;
  if (!modalContainer) {
    console.error("Modal root (#modal-root) not found in DOM.");
    return;
  }

  modalContainer.innerHTML = `
    <div class="modal fade" id="dynamicModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">${title}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            ${message}
          </div>
          <div class="modal-footer">
            ${onConfirm ? `<button id="confirmModalBtn" class="btn btn-primary">${confirmText}</button>` : ""}
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Закрити</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const modalEl = document.getElementById("dynamicModal");
  if (!modalEl) {
    console.error("dynamicModal element not found after injection.");
    return;
  }

  const ModalClass = (bootstrap as any).Modal ?? (window as any).bootstrap?.Modal;
  if (!ModalClass) {
    console.error("Bootstrap Modal class not found. Make sure bootstrap JS is bundled.");
    return;
  }

  const modalInstance = new ModalClass(modalEl);
  modalInstance.show();

  if (onConfirm) {
    const confirmBtn = document.getElementById("confirmModalBtn");
    if (confirmBtn) {
      confirmBtn.addEventListener("click", () => {
        modalInstance.hide();
        setTimeout(() => onConfirm(), 150);
      });
    }
  }
}
