async function converter() {

    const arquivo = document.getElementById('arquivo').files[0];

    if (!arquivo) {
        return;
    }

    const status = document.getElementById('status');

    status.innerText = 'Lendo arquivo...';

    try {

        const texto = await arquivo.text();

        const linhas = texto.split(/\r?\n/);

        let entidades = '';

        // Ignora o cabeçalho
        for (let i = 1; i < linhas.length; i++) {

            let linha = linhas[i].trim();

            if (!linha) continue;

            const cols = linha.split('\t');

            if (cols.length < 5) continue;

            const nome = cols[0].trim();

            const y = parseFloat(cols[1]);
            const x = parseFloat(cols[2]);

            const codigo = cols[4].trim();

            if (isNaN(x) || isNaN(y)) continue;

            const camada = obterCamada(codigo);

            entidades += criarCirculo(
                x,
                y,
                0.20,
                camada
            );

            entidades += criarTexto(
                `${nome} | ${codigo}`,
                x + 0.50,
                y,
                1.0,
                camada
            );
        }

        const dxf = gerarDXF(entidades);

        const blob = new Blob(
            [dxf],
            {
                type: 'application/dxf'
            }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');

        link.href = url;
        link.download = 'planta.dxf';

        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);

        URL.revokeObjectURL(url);

        status.innerText = 'DXF gerado com sucesso.';

    }
    catch (erro) {

        console.error(erro);

        status.innerText =
            'Erro ao processar o arquivo.';
    }
}

function obterCamada(codigo) {

    codigo = codigo.toLowerCase();

    if (codigo.includes('guia'))
        return 'GUIA';

    if (codigo.includes('pv'))
        return 'PV';

    if (codigo.includes('pluv'))
        return 'PLUVIAL';

    if (codigo.includes('bl'))
        return 'BL';

    if (codigo.includes('gas'))
        return 'GAS';

    if (codigo.includes('hidrante'))
        return 'HIDRANTE';

    if (codigo.includes('telecom'))
        return 'TELECOM';

    if (codigo.includes('galeria'))
        return 'GALERIA';

    if (codigo.includes('agua'))
        return 'AGUA';

    if (codigo.includes('esg'))
        return 'ESGOTO';

    if (codigo.includes('elet'))
        return 'ELETRICA';

    return 'OUTROS';
}

function criarCirculo(
    x,
    y,
    raio,
    camada
) {

    return `
0
CIRCLE
8
${camada}
10
${x}
20
${y}
30
0
40
${raio}
`;
}

function criarTexto(
    texto,
    x,
    y,
    altura,
    camada
) {

    return `
0
TEXT
8
${camada}