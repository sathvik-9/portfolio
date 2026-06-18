export default function Home() {
    return(
        <div className="bg-black text-white min-h-screen flex flex-col items-center justify-center" id="home">
            <> 
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Welcome to My Portfolio</h1>
                    <p className="text-lg mb-8">Discover my projects, skills, and experience.</p>
                    <a href="#projects" className="button border border-white border-2 hover:bg-white hover:text-black text-white font-bold py-2 px-4 rounded">
                        View Projects
                    </a>
                </div>
            </>
        </div>
    )
}