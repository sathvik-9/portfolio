import { useState } from 'react'

const nav = ['About', 'Skills', 'Projects', 'Contact']

export default function Header(){
    const [open,setOpen]=useState(false);
    return(
    <>
        <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/90 backdrop-blur-xl">
            <nav className="shell flex h-16 md:h-20 items-center justify-between" aria-label="Main navigation">
                <a href="#home" className="text-3xl font-black text-mint">S<span className="text-white">.</span></a>
                <button className="min-h-11 md:hidden text-mint" aria-expanded={open} aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>
                    {open?'Close':'Menu'}
                </button>
                <div className={`${open?'flex':'hidden'} absolute left-0 right-0 top-full flex-col gap-1 bg-ink px-[5vw] py-3 md:gap-6 md:static md:flex md:flex-row md:bg-transparent md:p-0`}>
                    {nav.map(n=><a key={n} onClick={()=>setOpen(false)} href={'#'+n.toLowerCase()} className="py-3 text-sm text-slate-300 hover:text-mint">{n}</a>)}
                </div>
            </nav>
        </header>
    </>
    )}
