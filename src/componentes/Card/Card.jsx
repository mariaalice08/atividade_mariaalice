// import Button from "../Button/Button";
// import "./Card.css";

// function Card({ titulo, descricao, destaque}) {
//     return(
//         <div className="card">
//             <h2 className="titulo">{titulo}</h2>
//             <p>{descricao}</p>
//             <Button 
//                 titulo="Clique aqui" 
//                 mensagem="Você clicou no botão!"
//             />
//         </div>
//     )
// }

// export default Card;

import Button from "../Button/Button";
import "./Card.css";

function Card({ titulo, descricao, destaque }) {
    function clicar(){
        alert("Você clicou no botão!");
    }
    return(
        <div className={destaque ? "card destaque" : "card"}>
            <h2 className="titulo">{titulo}</h2>
            <p>{descricao}</p>
         <Button 
                titulo="Clique aqui" 
                acao={clicar}
                classe="botao"
            />
        </div>
    )
}
export default Card;