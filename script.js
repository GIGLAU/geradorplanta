async function converter() {

    const arquivo =
        document.getElementById("arquivo").files[0];

    if (!arquivo) return;

    const status =
        document.getElementById("status");

    status.innerText =
        "Gerando arquivo...";

    const formData =
        new FormData();

    formData.append(
        "arquivo",
        arquivo
    );

    const resposta =
        await fetch(
            "https://SUA-API.onrender.com/converter",
            {
                method: "POST",
                body: formData
            }
        );

    const blob =
        await resposta.blob();

    const link =
        document.createElement("a");

    link.href =
        URL.createObjectURL(blob);

    link.download =
        "planta.dxf";

    document.body.appendChild(link);

    link.click();

    link.remove();

    status.innerText =
        "Arquivo gerado.";
}