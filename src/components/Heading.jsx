export default function Heading({number,title,sub}){
    return (
    <div className="mb-6 sm:mb-10">
        <p className="eyebrow">{number} / {title}</p>
        <h2 className="mt-3 text-3xl font-bold md:text-5xl">{sub}</h2>
    </div>
    )}