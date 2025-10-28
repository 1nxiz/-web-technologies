import { Book } from "../models/book";
import { User } from "../models/user";
import { createAlert, html } from "./dom";

type Handlers = {
  onAddBook: (title: string, author: string, year: number) => void;
  onAddUser: (name: string, id: string, email?: string) => void;
  onBorrow: (bookId: string, userId: string) => void;
  onReturn: (bookId: string) => void;
  onDeleteBook: (bookId: string) => void;
  onDeleteUser: (userId: string) => void;
};

export class AppUI {
  private searchTerm = "";
  constructor(private root: HTMLElement, private handlers: Handlers) {}

  render(books: Book[], users: User[], currentPage = 1) {
    const perPage = 5;
    const filtered = books.filter(b =>
      `${b.title} ${b.author}`.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (currentPage > totalPages) currentPage = totalPages;
    const visible = filtered.slice((currentPage - 1) * perPage, (currentPage - 1) * perPage + perPage);

    const usersOptions = users.map(u => `<option value="${u.id}">${u.name} (${u.id})</option>`).join("");

    const markup = `
      <h2 class="text-center fw-bold mb-4">Система Управління Бібліотекою</h2>

      <div class="card mb-4 shadow-sm">
        <div class="card-body">
          <h5 class="card-title">Додати Книгу</h5>
          <div class="mb-2"><input id="book-title" class="form-control" placeholder="Назва книги" /></div>
          <div class="mb-2"><input id="book-author" class="form-control" placeholder="Автор" /></div>
          <div class="mb-3"><input id="book-year" class="form-control" type="number" placeholder="Рік видання" /></div>
          <button id="add-book" class="btn btn-success">Додати Книгу</button>
        </div>
      </div>

      <div class="card mb-4 shadow-sm">
        <div class="card-body">
          <h5 class="card-title">Додати Користувача</h5>
          <div class="mb-2"><input id="user-name" class="form-control" placeholder="Ім’я" /></div>
          <div class="mb-2"><input id="user-id" class="form-control" placeholder="ID (тільки цифри)" /></div>
          <div class="mb-3"><input id="user-email" class="form-control" placeholder="Email (опціонально)" /></div>
          <button id="add-user" class="btn btn-success">Додати Користувача</button>
        </div>
      </div>

      <div id="alert-container"></div>

      <div class="card mb-4 shadow-sm">
        <div class="card-body">
          <h5 class="card-title">Список Книг</h5>
          <div class="mb-2 d-flex">
            <input id="search" class="form-control me-2" placeholder="Пошук по назві або автору" />
            <button id="clear-search" class="btn btn-outline-secondary">Скинути</button>
          </div>
          <table class="table table-striped">
            <thead><tr><th>Назва</th><th>Автор</th><th>Рік</th><th>Статус</th><th>Дія</th></tr></thead>
            <tbody>
              ${visible.map(b => `
                <tr>
                  <td>${b.title}</td>
                  <td>${b.author}</td>
                  <td>${b.year}</td>
                  <td>${b.isBorrowed ? `<span class="badge bg-danger">Позичено</span>` : `<span class="badge bg-success">Доступна</span>`}</td>
                  <td>
                    ${b.isBorrowed ? `<button class="btn btn-warning btn-sm return" data-id="${b.id}">Повернути</button>` :
                    `<select class="form-select form-select-sm d-inline-block user-select" style="width:200px" data-id="${b.id}">
                        <option value="">Оберіть користувача</option>
                        ${usersOptions}
                     </select>
                     <button class="btn btn-primary btn-sm borrow" data-id="${b.id}">Позичити</button>`}
                    <button class="btn btn-danger btn-sm ms-1 delete-book" data-id="${b.id}">Видалити</button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>

          <nav>
            <ul class="pagination justify-content-center">
              ${Array.from({length: totalPages}).map((_, i) => `
                <li class="page-item ${i+1 === currentPage ? 'active' : ''}">
                  <button class="page-link" data-page="${i+1}">${i+1}</button>
                </li>
              `).join("")}
            </ul>
          </nav>
        </div>
      </div>

      <div class="card mb-4 shadow-sm">
        <div class="card-body">
          <h5 class="card-title">Список Користувачів</h5>
          <ul class="list-group">
            ${users.map(u => `
              <li class="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <strong>${u.name}</strong> <small class="text-muted">(${u.id})</small>
                  ${u.email ? `<div class="small text-muted">${u.email}</div>` : ""}
                </div>
                <div class="text-end">
                  <span class="badge bg-secondary me-2">${u.borrowedBookIds.length}</span>
                  <button class="btn btn-sm btn-danger delete-user" data-id="${u.id}">Видалити</button>
                </div>
              </li>
            `).join("")}
          </ul>
        </div>
      </div>

      <!-- modal placeholder -->
      <div id="modal-root"></div>
    `;

    html(this.root, markup);
    this.bind(books, users, currentPage);
  }

  showAlert(message: string, type = "success") {
    const container = document.querySelector("#alert-container") as HTMLElement;
    container.innerHTML = "";
    container.appendChild(createAlert(message, type));
  }

  private bind(books: Book[], users: User[], currentPage: number) {
    const addBook = document.querySelector("#add-book") as HTMLButtonElement | null;
    const addUser = document.querySelector("#add-user") as HTMLButtonElement | null;
    const search = document.querySelector("#search") as HTMLInputElement | null;
    const clearSearch = document.querySelector("#clear-search") as HTMLButtonElement | null;

    addBook?.addEventListener("click", () => {
      const title = (document.querySelector("#book-title") as HTMLInputElement).value.trim();
      const author = (document.querySelector("#book-author") as HTMLInputElement).value.trim();
      const year = Number((document.querySelector("#book-year") as HTMLInputElement).value.trim());
      this.handlers.onAddBook(title, author, year);
    });

    addUser?.addEventListener("click", () => {
      const name = (document.querySelector("#user-name") as HTMLInputElement).value.trim();
      const id = (document.querySelector("#user-id") as HTMLInputElement).value.trim();
      const email = (document.querySelector("#user-email") as HTMLInputElement).value.trim();
      this.handlers.onAddUser(name, id, email || undefined);
    });

    document.querySelectorAll(".borrow").forEach(btn => {
      btn.addEventListener("click", () => {
        const bookId = btn.getAttribute("data-id")!;
        const select = document.querySelector(`.user-select[data-id="${bookId}"]`) as HTMLSelectElement;
        const userId = select.value;
        this.handlers.onBorrow(bookId, userId);
      });
    });

    document.querySelectorAll(".return").forEach(btn => {
      btn.addEventListener("click", () => {
        const bookId = btn.getAttribute("data-id")!;
        if (confirm("Повернути книгу?")) this.handlers.onReturn(bookId);
      });
    });

    document.querySelectorAll(".delete-book").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id")!;
        if (confirm("Видалити книгу?")) this.handlers.onDeleteBook(id);
      });
    });

    document.querySelectorAll(".delete-user").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id")!;
        if (confirm("Видалити користувача? Це поверне його книги.")) this.handlers.onDeleteUser(id);
      });
    });

    document.querySelectorAll(".page-link").forEach(btn =>
      btn.addEventListener("click", () => {
        const p = Number(btn.getAttribute("data-page"));
        document.dispatchEvent(new CustomEvent("changePage", { detail: p }));
      })
    );

  search?.addEventListener("input", (e) => {
  const term = (e.target as HTMLInputElement).value.trim().toLowerCase();
  document.dispatchEvent(new CustomEvent("searchBooks", { detail: term }));
});


clearSearch?.addEventListener("click", () => {
  (document.querySelector("#search") as HTMLInputElement).value = "";
  document.dispatchEvent(new CustomEvent("searchBooks", { detail: "" }));
});

  }
}
