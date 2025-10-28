export const el = (selector: string): HTMLElement => {
  const node = document.querySelector(selector);
  if (!node) throw new Error(`Element not found: ${selector}`);
  return node as HTMLElement;
};

export const html = (parent: HTMLElement, content: string) => {
  parent.innerHTML = content;
};

export const createAlert = (message: string, type = "success") => {
  const div = document.createElement("div");
  div.className = `alert alert-${type} alert-dismissible fade show`;
  div.role = "alert";
  div.innerHTML = `${message}<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>`;
  return div;
};
