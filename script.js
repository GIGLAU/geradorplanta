async function converter() {

    const arquivo =
        document.getElementById('arquivo').files[0];

    if (!arquivo) return;

    const status =
        document.getElementById('status');

    status.innerHTML = "Processando arquivo...";

    const formData = new FormData();

    formData.append("arquivo", arquivo);

    try {

        const resposta = await fetch(
            "https://sua-api.onrender.com/converter",
            {
                method: "POST",
                body: formData
            }
        );

        if (!resposta.ok) {
            throw new Error();
        }

        const blob = await resposta.blob();

        const url =
            window.URL.createObjectURL(blob);

        const link =
            document.createElement("a");

        link.href = url;
        link.download = "resultado.dwg";

        document.body.appendChild(link);

        link.click();

        link.remove();

        status.innerHTML =
            "Conversão concluída.";

    }
    catch {

        status.innerHTML =
            "Erro ao processar o arquivo.";

    }
}