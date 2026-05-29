interface TextareaProps
  extends React.TextareaHTMLAttributes<
    HTMLTextAreaElement
  > {}

export default function Textarea({
  className = "",
  ...props
}: TextareaProps) {

  return (

    <textarea
      {...props}
      className={`
        w-full
        bg-[#f7f7f7]
        rounded-2xl
        px-6
        py-5
        text-lg
        resize-none
        border
        border-transparent
        focus:border-black
        transition
        ${className}
      `}
    />

  );
}