interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
}

export default function Button({ children, ...props }: ButtonProps) {
    return (
        <button
            {...props}
            className={`rounded-xl bg-brand-primary px-4 py-2 text-sm font-medium text-white transition-all hover:opacity-90 active:scale-95 ${props.className || ""}`}
        >
            {children}
        </button>
    );
}