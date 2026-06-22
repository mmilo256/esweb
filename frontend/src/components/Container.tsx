import type { ReactNode } from "react"

interface ContainerProps {
    children: ReactNode,
    className?: string
}

const Container = ({ children, className }: ContainerProps) => {
    return (
        <div className={`max-w-350 mx-auto w-[95%] ${className}`}>{children}</div>
    )
}

export default Container