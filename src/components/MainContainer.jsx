import { Routes, Route } from "react-router-dom";
import Inicio from "./Inicio";
import Sobre from "./Sobre";
import Tecnologias from "./Tecnologias";
import Projetos from "./Projetos";
import Contato from "./Contato";


export default function MainContainer() {
    return(
        <main>
            <Routes>
                <Route path="/" element={<Inicio/>}/>
                <Route path="/sobre" element={<Sobre/>}/>
                <Route path="/tecnologias" element={<Tecnologias/>}/>
                <Route path="/projetos" element={<Projetos/>}/>
                <Route path="/contato" element={<Contato/>}/>
            </Routes>
        </main>
    )
}