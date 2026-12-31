import './Handwriting.css'
import type { ReactNode } from 'react'

interface HandwritingProps {
    children: ReactNode
    color?: 'coral' | 'blue' | 'yellow' | 'white' // ? 추가 (및 오타 수정)
    size?: number
    rotate?: number
    className?: string
}

export default function Handwriting({
    children,
    color = 'coral',
    size = 28,
    rotate = -4,
    className = ''
}: HandwritingProps) {
    return (
        <span 
            className={`handwriting handwriting--${color} ${className}`}
            style={{ fontSize: size, transform: `rotate(${rotate}deg)` }}
        >
            {children}
        </span>
    )
}
