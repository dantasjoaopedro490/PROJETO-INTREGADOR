const btn = document.getElementById("menu-btn");
        const menu = document.getElementById("menu");
 
        btn.onclick = () => {
            menu.classList.toggle("ativo");
        };