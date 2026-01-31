function login() {
  fetch("http://localhost:3000/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: email.value,
      senha: senha.value
    })
  })
  .then(r => {
    if (!r.ok) throw new Error("Login inválido");
    return r.json();
  })
  .then(d => {
    localStorage.setItem("token", d.token);
    localStorage.setItem("nivel", d.nivel);

    window.location.href = "produtos.html";
  })
  .catch(() => {
    erro.innerText = "Email ou senha inválidos";
  });
}
