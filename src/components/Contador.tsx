import { useState } from "react";


const Contador = () => {
  //como crear un state
  //const [nombreEstado, Funcion para actualizar el Estate]
  const [numero, setNumero] = useState<number>(0);
  //let numero = 0;

const saludar = (persona: string) =>{
        console.log(`hola ${persona} 🌎`)
}

  const incrementar = () => {
    // numero = numero + 1 //numero++
    setNumero(numero + 1);
  };

  return (
    <section>
      <h2 className="text-center">Contador</h2>
      <div className="d-flex gap-3 align-items-center">
        <button className="btn btn-primary" onClick={incrementar}>
          +
        </button>
        <p className="fs-3">{numero}</p>
        <button
          className="btn btn-danger"
          onClick={() => setNumero(numero - 1)}
        >
          -
        </button>
        <button onClick={()=> saludar('mundo')}>saludar</button>
      </div>
    </section>
  );
};

export default Contador;
