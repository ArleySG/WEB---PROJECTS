function share() {
    // Share to Comment
}
function Id_User() {
    // Comment in ending line
}

const campoName = document.getElementById("Id_Name");
campoName.addEventListener("input", () => {
    console.log("Digitando:", campoNome.value);
});

const form = document.getElementById("meu-form");

form.addEventListener("submit", (evento) => {
    evento.preventDefault(); // impede o recarregamento

    const nome = document.getElementById("nome").value;
    console.log("Senting:", nome);
});

form.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const nome = document.getElementById("nome").value;

    const resposta = await fetch("/api/endpoint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome: nome })
    });

    const dados = await resposta.json();
    console.log("Resposta do servidor:", dados);
});