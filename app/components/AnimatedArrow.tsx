type AnimatedArrowProps = {
  className?: string;
};

export default function AnimatedArrow({ className = "" }: AnimatedArrowProps) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-block h-4 w-4 shrink-0 overflow-hidden ${className}`}
    >
      <svg
        className="absolute inset-0 h-full w-full rotate-45 transition-transform duration-300 ease-out group-hover:translate-x-full group-hover:-translate-y-full motion-reduce:transition-none"
        viewBox="0 0 16 16"
        fill="none"
      >
        <path
          d="M8 13V3m0 0L4 7m4-4 4 4"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        />
      </svg>
      <svg
        className="absolute inset-0 h-full w-full -translate-x-full translate-y-full rotate-45 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:transition-none"
        viewBox="0 0 16 16"
        fill="none"
      >
        <path
          d="M8 13V3m0 0L4 7m4-4 4 4"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        />
      </svg>
    </span>
  );
}
