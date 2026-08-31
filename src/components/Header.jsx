import { Link } from "react-router-dom"

export default function Header() {
    const links = [
        { to: "/sobre", label: "Sobre mim" },
        { to: "/tecnologias", label: "Tecnologias" },
        { to: "/projetos", label: "Projetos" },
        { to: "/contato", label: "Contato" },
    ]

    return (
        <div className="flex justify-between items-center px-20 py-4 shadow-md pt-6">
            <header>
                <Link to="/" className="text-xl font-bold font-mono">
                    <span className="text-purple-500">&lt;</span>
                    Murilo
                    <span className="text-purple-500">/&gt;</span>
                </Link>
            </header>
            <nav className="flex gap-6">
                {links.map((link) => (
                    <Link
                        key={link.to}
                        to={link.to}
                        className="relative text-gray-300 hover:text-white transition-colors group"
                    >
                        {link.label}
                        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                ))}
            </nav>
        </div>
    )
}