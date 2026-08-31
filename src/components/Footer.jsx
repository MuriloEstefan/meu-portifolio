export default function Footer() {
    const anoAtual = new Date().getFullYear()

    return (
        <footer className="border-t border-gray-800 mt-24">
            <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="text-sm text-gray-500 font-mono">
                    © {anoAtual} Murilo Estefano
                </p>

                <p className="text-sm text-gray-500 font-mono">
                    Desenvolvido com <span className="text-purple-400">React</span> &{" "}
                    <span className="text-purple-400">Tailwind CSS</span>
                </p>
            </div>
        </footer>
    )
}