
export default function Projetos() {
    const projetos = [
        {
            numero: "01",
            titulo: "Portifólio Desenvolvimento Web",
            descricao: "Portifólio de Desenvolvimento Web abordando e explicando cada tema tratado em sala de aula",
            stack: ["HTML", "CSS", "JavaScript"],
            github: "https://github.com/MuriloEstefan/Portif-lioDesenvolvimentoWeb",
            deploy: "https://muriloestefan.github.io/Portif-lioDesenvolvimentoWeb/",
            imagem: "/ImagemProjetoDesenvolvimentoWeb.png"
        },
        {
            numero: "02",
            titulo: "Livraria_apiRest",
            descricao: "Focado na criação de APIs REST com Node.js, Express e MongoDB, e como prática desenvolvi uma API de Livraria",
            stack: ["Node.js", "Express", "MongoDB", "Mongoose", "Postman"],
            github: "https://github.com/MuriloEstefan/Livraria_apiRest",
            deploy: "https://projeto-2.vercel.app",
            imagem: "/ImagemPostman.jfif"
        },
    ]

    return (
        <div className="max-w-5xl mx-auto px-6 py-16">
            <h1 className="text-3xl font-bold mb-2">Projetos</h1>
            <p className="text-gray-400 mb-16">
                Alguns projetos que eu construí pra praticar e aprender
            </p>

            <div className="flex flex-col gap-24">
                {projetos.map((projeto, index) => (
                    <div
                        key={projeto.numero}
                        className={`flex flex-col md:flex-row gap-8 items-center ${
                            index % 2 === 1 ? "md:flex-row-reverse" : ""
                        }`}
                    >
                        {/* Imagem */}
                        <div className="w-full md:w-1/2">
                            <img
                                src={projeto.imagem}
                                alt={projeto.titulo}
                                className="rounded-lg border border-gray-800 w-full"
                            />
                        </div>

                        {/* Informações */}
                        <div className="w-full md:w-1/2">
                            <span className="font-mono text-sm text-green-500">
                                {projeto.numero} //
                            </span>
                            <h2 className="text-2xl font-bold mt-1 mb-3">
                                {projeto.titulo}
                            </h2>
                            <p className="text-gray-400 mb-4">
                                {projeto.descricao}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-5">
                                {projeto.stack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="font-mono text-xs bg-gray-900 border border-gray-800 text-gray-300 px-2 py-1 rounded"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-4">
                                <a
                                    href={projeto.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm font-mono underline underline-offset-4 hover:text-green-500 transition-colors"
                                >
                                    código-fonte
                                </a>
                                <a
                                    href={projeto.deploy}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm font-mono underline underline-offset-4 hover:text-green-500 transition-colors"
                                >
                                    ver-online
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}