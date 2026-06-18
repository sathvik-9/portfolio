export default function Projects(){
    return (
        <div className="bg-black text-white min-h-screen flex flex-col items-center bg-gradient-to-br from-gray-900 to-black" id="projects">
            <h1 className="text-4xl font-bold mb-4 mt-25">Projects</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-8 items-center justify-center">
                <div className="bg-gray-800 p-6 rounded-lg shadow-lg transition-transform duration-400 hover:shadow-xl hover:-translate-y-1 transition-shadow duration-300">
                    <img src="https://via.placeholder.com/400x200" alt="Project 1" className="w-full h-58 object-cover mb-4 rounded" />
                    <h2 className="text-2xl font-semibold mb-4">Real-time AI voice agent</h2>
                    <p className="text-gray-300 mb-4">A brief description of Project 1.</p>
                    <a href="#" className="button border border-white border-2 hover:bg-white hover:text-black text-white font-bold py-2 px-4 rounded">
                        View Project
                    </a>
                </div>
                <div className="bg-gray-800 p-6 rounded-lg shadow-lg transition-transform duration-400 hover:shadow-xl hover:-translate-y-1 transition-shadow duration-300">
                    <img src="https://via.placeholder.com/400x200" alt="Project 2" className="w-full h-58 object-cover mb-4 rounded" />
                    <h2 className="text-2xl font-semibold mb-4">Leaderboard Generator</h2>
                    <p className="text-gray-300 mb-4">A brief description of Project 2.</p>
                    <a href="#" className="button border border-white border-2 hover:bg-white hover:text-black text-white font-bold py-2 px-4 rounded">
                        View Project
                    </a>
                </div>
                <div className="bg-gray-800 p-6 rounded-lg shadow-lg transition-transform duration-400 hover:shadow-xl hover:-translate-y-1 transition-shadow duration-300">
                    <img src="https://via.placeholder.com/400x200" alt="Project 3" className="w-full h-58 object-cover mb-4 rounded" />
                    <h2 className="text-2xl font-semibold mb-4">Restaurant</h2>
                    <p className="text-gray-300 mb-4">A brief description of Project 3.</p>
                    <a href="#" className="button border border-white border-2 hover:bg-white hover:text-black text-white font-bold py-2 px-4 rounded">
                        View Project
                    </a>
                </div>
            </div>
        </div>
    )
}