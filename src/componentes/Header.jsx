import Button from "./Button/Button";

function Header(){
    function entrar(){
        alert("Você entrou no sistema");
    }
    return(
        <header className="header">
            <h2>TechConnect</h2>
            <nav>
                <a href="#">Home</a>
                <a href="#">Serviços</a>
                <a href="#">Contato</a>
            </nav>
            <Button
                titulo="Entrar"
                acao={entrar}
                classe="botao"
            />
        </header>
    );
}
export default   Header;