const ul = document.querySelector("ul");
const input = document.querySelector("input");
const button = document.querySelector("button");

function addItem(event) {
    event.preventDefault();
    let content = input.value;
    input.value = "";
    const li = document.createElement("li");
    const liButton = document.createElement("button");
    const span = document.createElement("span");
    li.appendChild(span);
    li.appendChild(liButton)
    liButton.textContent = "Delete";
    span.textContent = content;
    ul.appendChild(li);
    liButton.addEventListener("click", () => {
        li.remove();
    })
    input.focus()
}

button.addEventListener("click", addItem)