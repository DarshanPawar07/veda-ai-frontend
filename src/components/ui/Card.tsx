interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({
  children,
  className = "",
}: CardProps) {

  return (

    <div
      className={`
        bg-white
        rounded-[32px]
        border
        border-[#ececec]
        shadow-sm
        ${className}
      `}
    >
      {children}
    </div>

  );
}