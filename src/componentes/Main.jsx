import Card from "./Card/Card";
import Button from "./Button/Button";
import { useState } from "react";

function Main(){

    const [destaque, setDestaque] = useState(false);
    function mostrarDestaque(){
        setDestaque(!destaque) ;
    }
    return(
        <main>
         <h1>Bem-vindo à TechConnect</h1>
            <p>Somos uma empresa especializada em soluções tecnológicas e inovação digital.
            </p>
            <div className="cards"      >

 <Card
titulo="Desenvolvimento Web"
descricao="Criamos sites modernos."
destaque={destaque}
                />
                <Card
                    titulo="Aplicativos Mobile"
                    descricao="Aplicativos Android e iOS."
                    destaque={destaque}
                />
                <Card
                    titulo="Banco de Dados"
                    descricao="Organização e segurança de dados."
                    destaque={destaque}
                />
            </div>
            <Button
                titulo="Mostrar Destaque"
                acao={mostrarDestaque}
                classe="botao"
            />
        </main>
    );
}
export default Main;