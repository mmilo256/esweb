import type { ReactNode } from "react"

interface ButtonProps {
    children: ReactNode
}

const Button = ({ children }: ButtonProps) => {
    return (
        <button type="button" className="bg-amber-400 hover:bg-amber-300 font-semibold cursor-pointer py-2 px-6 rounded">{children}</button>
    )
}

export default Button