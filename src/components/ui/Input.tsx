interface InputProps
  extends React.InputHTMLAttributes<
    HTMLInputElement
  > {}

export default function Input({
  className = "",
  ...props
}: InputProps) {

  return (

    <input
      {...props}
      className={`
        w-full
        h-[72px]
        bg-[#f7f7f7]
        rounded-2xl
        px-6
        text-lg
        border
        border-transparent
        focus:border-black
        transition
        ${className}
      `}
    />

  );
}