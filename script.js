document.addEventListener("DOMContentLoaded", () => {
  const todoForm = document.getElementById("todo-form");
  const todoList = document.getElementById("todo-list");

  todoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("todo-title").value;
    const message = document.getElementById("todo-message").value;

    if (title && message) {
      const listItem = document.createElement("li");

      const content = document.createElement("div");
      content.innerHTML = `<strong>${title}</strong><p>${message}</p>`;

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "Delete";
      deleteButton.addEventListener("click", () => {
        todoList.removeChild(listItem);
      });

      listItem.appendChild(content);
      listItem.appendChild(deleteButton);

      todoList.appendChild(listItem);

      todoForm.reset();
    }
  });
});
