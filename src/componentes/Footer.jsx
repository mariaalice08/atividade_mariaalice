import Button from "./Button/Button";

function Footer(){
    function mensagem(){
        alert("Mensagem enviada com sucesso");
    }
    return(
        <footer className="footer">
            <p>Contato: techconnect@gmail.com</p>
            <p>Todos os direitos reservados</p>
            <Button
                titulo="Enviar Mensagem"
                acao={mensagem}
                classe="botao"
            />
        </footer>
    );
}
export default Footer;