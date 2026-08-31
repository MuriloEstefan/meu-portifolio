import Tecnologias from "./Tecnologias"
import Contato from "./Contato"
import Sobre from "./Sobre"
import Projetos from "./Projetos"
import Footer from "./Footer"

export default function Inicio(){
    return(
        <div>
            <Sobre/>
            <Tecnologias/>
            <Projetos/>
            <Contato/>
            <Footer></Footer>
        </div>
    )
}