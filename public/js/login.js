function login() {

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    if(usuario === "Bruna" && senha === "BrunaBruna"){
        localStorage.setItem("perfil","educador");
        window.location.href = "dashboard.html";
        return;
    }

    if(usuario === "Bruna" && senha === "Brunabruna"){
        localStorage.setItem("perfil","gestor");
        window.location.href = "dashboard.html";
        return;
    }

    alert("Usuário ou senha inválidos");

}