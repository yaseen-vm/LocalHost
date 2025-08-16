import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
       <svg
        className="h-8 w-auto text-primary"
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM8.66671 8.08333C8.16629 8.08333 7.75004 8.49959 7.75004 9V15.5C7.75004 16.0004 8.16629 16.4167 8.66671 16.4167H9.58337C10.0838 16.4167 10.5001 16.0004 10.5001 15.5V10.2083L11.5417 11.25L12.4584 10.2083L13.5001 11.25L14.4167 10.2083L15.3334 11.25V15.5C15.3334 16.0004 15.7496 16.4167 16.25 16.4167H16.2501C16.7505 16.4167 17.1667 16.0004 17.1667 15.5V9C17.1667 8.49959 16.7505 8.08333 16.2501 8.08333H15.3334C15.1436 8.08333 14.9621 8.15797 14.8272 8.29289L13.5001 9.62L12.4584 8.58333L11.5417 9.62L10.1929 8.27278C10.0573 8.13715 9.87481 8.0625 9.68337 8.0625L8.66671 8.08333Z"
        />
      </svg>
      <span className="text-xl font-semibold text-foreground">MiniRender</span>
    </div>
  );
}
