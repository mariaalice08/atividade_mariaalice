import "./Button.css";

function Button({ titulo, acao, classe }) {

    function btnClicar(){
        acao();
    }

    return(
        <button 
            className={classe}
            onClick={btnClicar}
        >
            {titulo}
        </button>
    );
}

export default Button;