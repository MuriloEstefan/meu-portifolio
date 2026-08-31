export default function Sobre() {
    return (
        <div className="max-w-5xl mx-auto px-6 py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Coluna da esquerda — texto */}
                <div>
                    <span className="inline-flex items-center gap-2 text-sm font-mono text-purple-400 border border-purple-900 bg-purple-950/30 px-3 py-1 rounded-full mb-6">
                        <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                        Disponível para projetos
                    </span>

                    <p className="text-gray-400 mb-2">Olá, eu sou</p>

                    <h1 className="text-4xl font-bold mb-4">
                        Murilo Estefano
                    </h1>

                    <h2 className="text-xl text-gray-300 mb-4">
                        Desenvolvedor Full-Stack
                    </h2>

                   <p className="text-sm text-gray-500 font-mono mb-4">
                        Estudante de ADS · IFSP Capivari · 4º semestre
                    </p>

                    <p className="text-gray-400 mb-8">
                         Desenvolvedor Full Stack em formação, com experiência em
                         front-end e back-end, construindo aplicações completas do zero.
                    </p>

                    <div className="flex gap-4">
                        <a
                            href="/projetos"
                            className="bg-purple-600 hover:bg-purple-700 transition-colors text-white font-semibold px-6 py-2 rounded-lg"
                        >
                            Ver projetos
                        </a>
                        <a
                            href="/contato"
                            className="border border-gray-700 hover:border-gray-500 transition-colors px-6 py-2 rounded-lg"
                        >
                            Entrar em contato
                        </a>
                    </div>

                    <p className="text-sm text-gray-500 pt-1">
                        Capivari, São Paulo, Brasil
                    </p>
                </div>

                {/* Coluna da direita — "editor de código" + foto */}
                <div className="flex flex-col gap-6">

                    {/* Bloco estilo editor */}
                    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                        <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800">
                            <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                            <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                            <span className="ml-2 text-xs text-gray-500 font-mono">
                                portfolio.ts
                            </span>
                        </div>
                        <pre className="text-sm font-mono p-4 leading-relaxed overflow-x-auto">
                            <code>
                                <span className="text-purple-400">const</span> <span className="text-blue-300">developer</span> = {"{"}
                                {"\n"}  <span className="text-cyan-300">name</span>: <span className="text-purple-300">"Murilo Estefano"</span>,
                                {"\n"}  <span className="text-cyan-300">education</span>: <span className="text-purple-300">"ADS - IFSP Capivari"</span>,
                                {"\n"}  <span className="text-cyan-300">role</span>: <span className="text-purple-300">"Desenvolvedor Full Stack"</span>,
                                {"\n"}  <span className="text-cyan-300">passion</span>: <span className="text-purple-300">"code"</span>,
                                {"\n"}  <span className="text-cyan-300">available</span>: <span className="text-orange-400">true</span>
                                {"\n"}{"}"};
                            </code>
                        </pre>
                    </div>

                    {/* Foto */}
                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-3">
                        <img
                            src="/MuriloFoto.png"
                            alt="Murilo Estefano"
                            className="rounded-lg w-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}