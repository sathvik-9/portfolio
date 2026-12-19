export default function Hero(){
    return (
        <section id="home" className="shell grid items-center gap-8 py-12 sm:py-16 lg:min-h-[78svh] lg:gap-12 lg:py-20 lg:grid-cols-[1.25fr_1fr]">
            <div className="enter">
                <h1 className="mt-7 font-black leading-[1.1] tracking-tight">Hi, I'm Sathvik.<br/><span className="text-slate-400">I build software that solves problems.</span></h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">Software developer focused on backend engineering, full-stack applications and intelligent systems.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <a className="primary" href="#projects">Explore my work</a>
                    <a className="secondary" href="#contact">Get in touch</a>
                    </div>
                </div>
            <div className="panel overflow-hidden shadow-2xl enter">
                <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
                <span className="dot bg-red-400"/>
                <span className="dot bg-amber-300"/>
                <span className="dot bg-mint"/>
                <span className="ml-3 text-xs text-slate-400">Developer.java</span>
            </div>
            <pre className="whitespace-pre-wrap p-4 text-xs leading-6 sm:p-6 sm:text-sm sm:leading-8 text-mint">
                <span className="text-slate-500">// Always learning, always building</span>
                {'\n'}
                <span className="text-violet-300">class</span>
                {' Developer {\n  String name = "Sathvik";\n  String[] focus = {\n    "Java & Spring Boot",\n    "Full Stack",\n    "AI & ML"\n  };\n  boolean curious = true;\n}'}
            </pre>
            </div>
        </section>
    )}