const popup = document.getElementById("popup");

document.querySelectorAll(".subscribe").forEach(btn => {

    btn.addEventListener("click", () => {

        popup.style.display = "flex";

    });

});

document.getElementById("closeBtn").addEventListener("click", () => {

    popup.style.display = "none";

});