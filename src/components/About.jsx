import Heading from './Heading'

export default function About(){
    return (
        <section id="about" className="shell section">
            <Heading number="01" title="About" sub="Engineering with curiosity."/>
            <div className="grid gap-8 lg:grid-cols-2">
                <p className="text-lg leading-loose text-slate-400">I'm a Computer Science graduate based in Hyderabad, India. I enjoy turning ideas into practical software, from REST APIs and database-backed applications to machine learning and real-time voice systems. I'm looking for opportunities to contribute to real-world engineering teams and grow as a developer.</p>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    {[['300+','CodeChef problems'],['80+','LeetCode problems'],['B.Tech','Computer Science'],['India','Open to remote roles']].map(([v,l])=><div className="panel p-3 sm:p-5" key={l}><p className="text-2xl sm:text-3xl font-bold text-mint">{v}</p><p className="mt-2 text-sm text-slate-400">{l}</p></div>)}
                </div>
            </div>
        </section>
    )}
