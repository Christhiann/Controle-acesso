const token = localStorage.getItem("token");
const nivel = Number(localStorage.getItem("nivel"));

if (!token) {
  window.location.href = "login.html";
}

if (nivel === 1) {
  btnAdd.style.display = "none";
  nomeProduto.style.display = "none";
}

listar();

function listar() {
  fetch("http://localhost:3000/produtos", {
    headers: { Authorization: "Bearer " + token }
  })
  .then(r => r.json())
  .then(produtos => {
    lista.innerHTML = "";
    produtos.forEach(p => {
      lista.innerHTML += `
        <li>
          ${p.nome}
          ${nivel === 2 ? `<button onclick="remover(${p.id})">X</button>` : ""}
        </li>
      `;
    });
  });
}

function adicionar() {
  fetch("http://localhost:3000/produtos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token
    },
    body: JSON.stringify({ nome: nomeProduto.value })
  })
  .then(() => listar());
}

function remover(id) {
  fetch("http://localhost:3000/produtos/" + id, {
    method: "DELETE",
    headers: { Authorization: "Bearer " + token }
  })
  .then(() => listar());
}

function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
