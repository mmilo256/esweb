import type { ReactNode } from "react"

interface SectionLayoutProps {
    children: ReactNode,
    title: string,
    id: string
}

const SectionLayout = ({ title, id, children }: SectionLayoutProps) => {
    return (
        <section id={id}>
            <h2 className="font-bold text-4xl text-center">{title}</h2>
            {children}
        </section>
    )
}

export default SectionLayout