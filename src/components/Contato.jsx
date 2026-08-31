import { useState } from "react"

export default function Contato() {
    const contatos = [
        {
            label: "WhatsApp",
            valor: "(19) 996865599",
            link: "https://wa.me/5519996865599",
            corHover: "hover:border-green-600"
        },
        {
            label: "E-mail",
            valor: "muriloestefano19@email.com",
            link: "mailto:muriloestefano19@email.com",
            corHover: "hover:border-blue-600"
        },
        {
            label: "LinkedIn",
            valor: "/in/muriloestefano",
            link: "https://www.linkedin.com/in/muriloestefano/",
            corHover: "hover:border-sky-600"
        },
        {
            label: "GitHub",
            valor: "@MuriloEstefan",
            link: "https://github.com/MuriloEstefan",
            corHover: "hover:border-gray-400"
        },
    ]

    // Estados do formulário — um pra cada campo
    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [mensagem, setMensagem] = useState("")
    const [enviado, setEnviado] = useState(false)

    function handleSubmit(e) {
        e.preventDefault() // evita que a página recarregue (comportamento padrão de forms)

        console.log({ nome, email, mensagem })

        setEnviado(true)

        // Limpa os campos depois de "enviar"
        setNome("")
        setEmail("")
        setMensagem("")
    }

    return (
        <div className="max-w-5xl mx-auto px-6 py-16">
            <h1 className="text-3xl font-bold mb-2">Contato</h1>
            <p className="text-gray-400 mb-10">
                Bora conversar? Me chama por qualquer um dos canais abaixo, ou manda uma mensagem direto por aqui
            </p>

            {/* Cards de contato */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
                {contatos.map((contato) => (
                    <a
                        key={contato.label}
                        href={contato.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`bg-gray-900 border border-gray-800 rounded-xl p-6 transition-colors ${contato.corHover}`}
                    >
                        <h2 className="text-sm text-gray-400 mb-1">
                            {contato.label}
                        </h2>
                        <p className="text-lg font-semibold">
                            {contato.valor}
                        </p>
                    </a>
                ))}
            </div>

            {/* Formulário */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
                <h2 className="text-xl font-semibold mb-6">Ou envie uma mensagem</h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">
                            Nome
                        </label>
                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            required
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 outline-none focus:border-blue-600"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-1">
                            E-mail
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 outline-none focus:border-blue-600"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-1">
                            Mensagem
                        </label>
                        <textarea
                            value={mensagem}
                            onChange={(e) => setMensagem(e.target.value)}
                            required
                            rows={4}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 outline-none focus:border-blue-600 resize-none"
                        />
                    </div>

                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 transition-colors text-white font-semibold rounded-lg px-6 py-2 mt-2 self-start"
                    >
                        Enviar
                    </button>

                    {enviado && (
                        <p className="text-green-500 text-sm mt-2">
                            Mensagem enviada! Em breve entro em contato.
                        </p>
                    )}
                </form>
            </div>
        </div>
    )
}