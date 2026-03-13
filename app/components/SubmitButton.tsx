import { Loader2 } from "lucide-react";

interface SubmitButtonProps {
  text: string;
  textLoading: string;
  isLoading: boolean;
}

export default function SubmitButton({ text, textLoading, isLoading }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={isLoading}
      className="w-full rounded-md bg-[#1E3A8A] px-4 py-3 font-semibold text-white transition-colors hover:bg-[#3B82F6] mt-6 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
    >
      {isLoading ? (
        <>
          <Loader2 size={18} className="animate-spin" />
          {textLoading}
        </>
      ) : (
        text
      )}
    </button>
  );
}