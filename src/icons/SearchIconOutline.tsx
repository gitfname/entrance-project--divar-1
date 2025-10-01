import { SVGProps } from "react"

interface Props extends SVGProps<SVGSVGElement> { }

function SearchIconOutline(props: Props) {
    return (
        <svg
            {...props}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <circle
                cx="11.7659"
                cy="11.7659"
                r="8.98856"
                stroke="#606060"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M18.0176 18.4845L21.5416 21.9994"
                stroke="#606060"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

export default SearchIconOutline