import React, { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = {
    children: ReactNode;
    variant: "primary" | "secondary";
} & ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({ children, variant, ...rest}: ButtonProps) => {
    const base = "px-4 py-2 rounded font-medium";
    const variants = {
        primary: "btn btn-primary",
        secondary: "btn btn-secondary",
    };

    return (
        <>
        <style>{`
            :root {
                --color-primary: #2563eb;
                --color-primary-hover: #1d4ed8;
                --color-secondary: #6b7280;
                --color-secondary-hover: #4b5563;

                --text-white: #ffffff;
                --rounded: 0.375rem;
                --padding-y: 0.5rem;
                --padding-x: 1rem;
                --font-weight-medium: 500;
                }
            .btn {
                padding: var(--padding-y) var(--padding-x);
                border-radius: var(--rounded);
                font-weight: var(--font-weight-medium);
                color: var(--text-white);
                border: none;
                cursor: pointer;
                transition: background-color 0.2s;
            }
            .btn-primary {
                background-color: var(--color-primary);
            }
            .btn-primary:hover {
                background-color: var(--color-primary-hover);
                transform: translateX(10px);
            }
            .btn-secondary {
                background-color: var(--color-secondary);
                animation:bounce-left .8s both   
            }
            .btn-secondary:hover {
                background-color: var(--color-secondary-hover);
            }
            @keyframes bounce-left{0%{transform:translateX(-48px);animation-timing-function:ease-in;opacity:1}24%{opacity:1}40%{transform:translateX(-26px);animation-timing-function:ease-in}65%{transform:translateX(-13px);animation-timing-function:ease-in}82%{transform:translateX(-6.5px);animation-timing-function:ease-in}93%{transform:translateX(-4px);animation-timing-function:ease-in}25%,55%,75%,87%,98%{transform:translateX(0);animation-timing-function:ease-out}100%{transform:translateX(0);animation-timing-function:ease-out;opacity:1}}
        `}
        </style>
        <button className={`${base} ${variants[variant]}`} {...rest}>
            {children}
        </button>
        </>
    );
};

export default Button;
