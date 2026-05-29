interface ButtonProps
  extends React.ButtonHTMLAttributes<
    HTMLButtonElement
  > {
  children: React.ReactNode;
}

export default function Button({
  children,
  className = "",
  ...props
}: ButtonProps) {

  return (

    <button
      {...props}
      className={`
        h-[72px]
        px-8
        rounded-2xl
        bg-black
        text-white
        text-lg
        font-semibold
        transition
        hover:opacity-90
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${className}
      `}
    >
      {children}
    </button>

  );
}