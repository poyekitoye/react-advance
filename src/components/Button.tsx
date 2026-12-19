import { ReactNode } from "react"

interface ButtonProps {
    variant?: "primary" | "secondary"
    children: ReactNode
}

export function Button({ children, variant = "primary" }:ButtonProps) {
    return (
        <button className={`p-4 py-2  text-white rounded-md ${variant == "primary" ? "bg-blue-600" : "bg-black"}`} >
            {children}
        </button>
    )
}