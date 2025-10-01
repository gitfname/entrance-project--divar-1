import { SVGProps } from "react"

interface Props extends SVGProps<SVGSVGElement> { }

function ChevronRightIconOutline(props: Props) {
    return (
        <svg
            {...props}
            viewBox="0 0 7 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M1.12891 10.5039L5.65128 6.00099L1.12891 1.49807"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

export default ChevronRightIconOutline