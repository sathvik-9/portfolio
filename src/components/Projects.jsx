import { useState } from 'react'
import Heading from './Heading'
import { projects } from '../data'

export default function Projects(){
    const [filter,setFilter]=useState('All');
    const categories=['All',...new Set(projects.map(p=>p.category))];
    return (
        <section id="projects" className="shell section">
            <Heading number="03" title="Projects" sub="Selected work."/>
            <div className="mb-8 flex flex-wrap gap-2" aria-label="Filter projects">
                {categories.map(c => (
                    <button
                        key={c}
                        aria-pressed={filter === c}
                        onClick={() => setFilter(c)}
                        className={filter === c ? 'primary' : 'secondary'}
                    >
                        {c}
                    </button>
                ))}
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {projects.filter(p => filter === 'All' || p.category === filter).map(p => (
                    <article
                        key={p.title}
                        className="panel flex flex-col p-5 sm:p-6 transition hover:-translate-y-1 hover:border-mint/50"
                    >
                        <div className="mb-6 flex justify-between text-xs text-mint">
                            <span>PROJECT / {p.number}</span>
                            <span>{p.category}</span>
                        </div>
                        <h3 className="text-xl font-bold">{p.title}</h3>
                        <p className="my-4 flex-1 leading-relaxed text-slate-400">{p.description}</p>
                        <div className="flex flex-wrap gap-2">
                            {p.stack.map(s => (
                                <span className="tag" key={s}>
                                    {s}
                                </span>
                            ))}
                        </div>
                        {p.url && (
                            <a
                                className="mt-5 text-mint"
                                href={p.url}
                                target="_blank"
                                rel="noreferrer"
                            >
                                View project ↗
                            </a>
                        )}
                    </article>
                ))}
            </div>
        </section>
    )};
