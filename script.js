async function converter() {

    const arquivo =
        document.getElementById('arquivo').files[0];

    if (!arquivo) return;

    const status =
        document.getElementById('status');

    status.innerText = 'Lendo arquivo...';

    const texto =
        await arquivo.text();

    const linhas =
        texto.split(/\r?\n/);

    let entidades = '';

    for (let linha of linhas) {

        linha = linha.trim();

        if (!linha) continue;

        const cols =
            linha.split('\t');

        if (cols.length < 5) continue;

        const nome = cols[0];

        const y =
            parseFloat(cols[1]);

        const x =
            parseFloat(cols[2]);

        const codigo = cols[4];

        if (isNaN(x) || isNaN(y))
            continue;

        entidades += criarCirculo(
            x,
            y,
            0.05
        );

        entidades += criarTexto(
            `${nome} | ${codigo}`,
            x + 0.20,
            y,
            0.30
        );
    }

    const dxf =
        gerarDXF(entidades);

    const blob =
        new Blob(
            [dxf],
            {
                type: 'application/dxf'
            }
        );

    const url =
        URL.createObjectURL(blob);

    const a =
        document.createElement('a');

    a.href = url;
    a.download = 'planta.dxf';

    document.body.appendChild(a);

    a.click();

    a.remove();

    status.innerText =
        'Arquivo criado com sucesso.';
}

function criarCirculo(x, y, raio){

    return `
0
CIRCLE
8
PONTOS_GPS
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

function criarTexto(texto, x, y, altura){

    return `
0
TEXT
8
INFO_GPS
10
${x}
20
${y}
30
0
40
${altura}
1
${texto}
`;
}

function gerarDXF(entidades){

return `0
SECTION
2
HEADER
0
ENDSEC
0
SECTION
2
TABLES
0
ENDSEC
0
SECTION
2
ENTITIES
${entidades}
0
ENDSEC
0
EOF`;
}
