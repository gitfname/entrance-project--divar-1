import { SVGProps } from "react"

interface Props extends SVGProps<SVGSVGElement> { }

function UserIconOutline(props: Props) {
    return (
        <svg
            {...props}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <circle cx={12} cy={7} r={4} stroke="#262626" strokeWidth="1.5" />
            <ellipse cx={12} cy={18} rx={7} ry={4} stroke="#262626" strokeWidth="1.5" />
        </svg>
    )
}

export default UserIconOutline