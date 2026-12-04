import ezdxf
import csv

def criar_dxf_de_pontos(txt_entrada, dxf_saida):

    doc = ezdxf.new(dxfversion="R2010")

    msp = doc.modelspace()

    if "pontos GPS" not in doc.layers:
        doc.layers.new(
            name="pontos GPS",
            dxfattribs={"color": 2}
        )

    if "info pontos GPS" not in doc.layers:
        doc.layers.new(
            name="info pontos GPS",
            dxfattribs={"color": 3}
        )

    with open(
        txt_entrada,
        "r",
        encoding="utf-8"
    ) as file:

        reader = csv.reader(
            file,
            delimiter="\t"
        )

        for linha in reader:

            if len(linha) < 5:
                continue

            try:

                nome = linha[0]

                x = float(linha[2])
                y = float(linha[1])

                codigo = linha[4]

                msp.add_circle(
                    center=(x, y),
                    radius=0.05,
                    dxfattribs={
                        "layer": "pontos GPS"
                    }
                )

                msp.add_text(
                    f"{nome} | {codigo}",
                    dxfattribs={
                        "layer":"info pontos GPS",
                        "height":0.30
                    }
                ).set_placement(
                    (x + 0.20, y)
                )

            except:
                continue

    doc.saveas(dxf_saida)