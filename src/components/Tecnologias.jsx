export default function Tecnologias() {
    const categorias = [
        {
            titulo: "Linguagens",
            itens: ["HTML", "CSS", "JavaScript", "TypeScript"]
        },
        {
            titulo: "Backend",
            itens: ["Node.js", "Java", "C", "APIs REST"]
        },
        {
            titulo: "Banco de Dados",
            itens: ["PostgreSQL", "MySQL", "MongoDB"]
        },
        {
            titulo: "Frameworks & Ferramentas",
            itens: ["Tailwind CSS", "Next.js"]
        },
    ]

    return (
        <div className="max-w-5xl mx-auto px-6 py-16">
            <h1 className="text-3xl font-bold mb-2">Tecnologias</h1>
            <p className="text-gray-400 mb-10">
                Ferramentas e linguagens que eu uso no dia a dia
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {categorias.map((categoria) => (
                    <div
                        key={categoria.titulo}
                        className="bg-gray-900 border border-gray-800 rounded-xl p-6"
                    >
                        <h2 className="text-lg font-semibold mb-4">
                            {categoria.titulo}
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            {categoria.itens.map((item) => (
                                <span
                                    key={item}
                                    className="bg-gray-800 text-gray-200 text-sm px-3 py-1 rounded-full"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}