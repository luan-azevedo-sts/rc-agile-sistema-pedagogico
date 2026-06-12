const perfil =
    localStorage.getItem("perfil");

if(perfil === "educador"){

    const menuEducadores =
        document.querySelector(
            'a[href="educadores.html"]'
        );

    const menuTurmas =
        document.querySelector(
            'a[href="turmas.html"]'
        );

    if(menuEducadores){

        menuEducadores.parentElement.style.display =
            "none";

    }

    if(menuTurmas){

        menuTurmas.parentElement.style.display =
            "none";

    }

}