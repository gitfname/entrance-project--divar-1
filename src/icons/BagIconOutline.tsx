import { SVGProps } from "react"

interface Props extends SVGProps<SVGSVGElement> { }

function BagIconOutline(props: Props) {
    return (
        <svg
            {...props}
            viewBox="0 0 20 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M14.3641 5.87083C14.3641 3.48483 12.4301 1.55083 10.0441 1.55083C7.65808 1.53983 5.71608 3.46583 5.70508 5.85183V5.87083"
                stroke="#262626"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M12.9722 10.375H12.9262"
                stroke="#262626"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M7.14214 10.375H7.09614"
                stroke="#262626"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M10.0344 20.4887C3.52643 20.4887 2.77743 18.4387 1.31643 13.0217C-0.149569 7.58769 2.79143 5.55469 10.0344 5.55469C17.2774 5.55469 20.2184 7.58769 18.7524 13.0217C17.2914 18.4387 16.5424 20.4887 10.0344 20.4887Z"
                stroke="#262626"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

export default BagIconOutline