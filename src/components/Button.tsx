interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "neutral" | "piles";
  disabled?: boolean;
  loading?: boolean;
}

export const Button = ({
  children,
  onClick,
  className = "",
  variant = "primary",
  disabled = false,
  loading = false,
}: ButtonProps) => {
  let baseClasses = "";
  if (variant === "neutral") {
    baseClasses =
      "bg-neutral text-white hover:bg-transparent hover:text-white cursor-pointer border border-neutral hover:border-white font-outfit";
  } else if (variant === "piles") {
    baseClasses =
      "text-white bg-[#23222E] py-2.5 px-5 border border-[#2d2c38] rounded-full gap-2 flex justify-center items-center font-outfit ";
  } else {
    baseClasses =
      "bg-transparent text-white cursor-pointer hover:bg-white hover:text-black border border-white font-outfit";
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`px-6 py-3 cursor-pointer rounded-full font-normal text-[15px] transition-all duration-300 ${baseClasses} ${className} ${
        disabled || loading ? "opacity-50 cursor-not-allowed" : ""
      } font-outfit`}
    >
      {children}
      {loading && <div className="spinner"></div>}
    </button>
  );
};
