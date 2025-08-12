import React, { useState } from "react";
import "./App.css";

function App() {
  const imagem1 = "Tenis 1.png";
  const imagem2 = "Tenis 2.png";
  const imagem3 = "Tenis 3.png";
  const imagem4 = "Tenis 4.png";

  const [imagemPrincipal, setImagemPrincipal] = useState(imagem1);

  function mostrarImagem1() {
    setImagemPrincipal(imagem1);
  }

  function mostrarImagem2() {
    setImagemPrincipal(imagem2);
  }

  function mostrarImagem3() {
    setImagemPrincipal(imagem3);
  }

  function mostrarImagem4() {
    setImagemPrincipal(imagem4);
  }

  return (
    <div className="container">
      <h1>Calçados Avenida</h1>
      <h2>
        Veja detalhes do tênis:{" "}
        <span className="destaque">Puma Suede Unissex</span>
      </h2>
      <hr />

      <img
        src={imagemPrincipal}
        alt="Tênis principal"
        className="imagem-principal"
        />

      <div className="miniaturas">
        <img
          src={imagem1}
          alt="Miniatura 1"
          className="miniatura"
          onClick={mostrarImagem1}
        />
        <img
          src={imagem2}
          alt="Miniatura 2"
          className="miniatura"
          onClick={mostrarImagem2}
        />
        <img
          src={imagem3}
          alt="Miniatura 3"
          className="miniatura"
          onClick={mostrarImagem3}
        />
        <img
          src={imagem4}
          alt="Miniatura 4"
          className="miniatura"
          onClick={mostrarImagem4}
        />
      </div>
    </div>
  );
}

export default App;
