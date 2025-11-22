const buttonVariants = {
  default: "bg-brand-dark text-white",
  outline: "border border-brand-dark hover:bg-brand-dark/5",
};

export function Button({ children, variant = "default" }) {
  return (
    <button
      className={`text-xl px-[35px]  rounded-[14px] py-[20px] ${buttonVariants[variant]}`}
    >
      {children}
    </button>
  );
}
