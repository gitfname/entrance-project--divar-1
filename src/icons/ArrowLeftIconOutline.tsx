import { SVGProps } from "react"

interface Props extends SVGProps<SVGSVGElement> { }

function ArrowLeftIconOutline(props: Props) {
    return (
        <svg
            {...props}
            viewBox="0 0 14 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M0.47 6.52765L4.76 10.8177C5.05 11.1077 5.53 11.1077 5.82 10.8177C6.11 10.5277 6.11 10.0477 5.82 9.75766L2.81 6.74765L13 6.74766C13.41 6.74766 13.75 6.40766 13.75 5.99766C13.75 5.58766 13.41 5.24766 13 5.24766L2.81 5.24765L5.82 2.23765C6.11 1.94766 6.11 1.46766 5.82 1.17766C5.67 1.02766 5.48 0.957654 5.29 0.957654C5.1 0.957654 4.91 1.02766 4.76 1.17766L0.47 5.46765C0.329999 5.60765 0.25 5.79765 0.25 5.99765C0.25 6.19765 0.329999 6.38765 0.47 6.52765Z"
                fill="#606060"
            />
        </svg>
    )
}

export default ArrowLeftIconOutline