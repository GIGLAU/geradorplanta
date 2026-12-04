from flask import Flask
from flask import request
from flask import send_file

import os
import uuid

from algoritmo import criar_dxf_de_pontos

app = Flask(__name__)

UPLOAD_FOLDER = "uploads"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)

@app.route("/converter", methods=["POST"])
def converter():

    arquivo = request.files["arquivo"]

    uid = str(uuid.uuid4())

    txt_path = f"uploads/{uid}.txt"

    dxf_path = f"uploads/{uid}.dxf"

    arquivo.save(txt_path)

    criar_dxf_de_pontos(
        txt_path,
        dxf_path
    )

    return send_file(
        dxf_path,
        as_attachment=True,
        download_name="planta.dxf"
    )

if __name__ == "__main__":
    app.run()