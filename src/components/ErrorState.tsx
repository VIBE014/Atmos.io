import { AlertCircle } from 'lucide-react';

interface Props {
  message: string | null;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: Props) {
  return (
    <div
      role="alert"
      className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center"
    >
      <AlertCircle className="h-7 w-7 text-silver/30" strokeWidth={1.25} aria-hidden="true" />
      <h2 className="mt-5 text-lg font-light tracking-tight">Weather unavailable</h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-silver/55">
        {message ?? 'We could not retrieve the weather for this location.'}
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-7 rounded-full border border-white/12 px-5 py-2.5 text-sm text-snow transition-colors duration-200 hover:bg-white/5"
      >
        Try again
      </button>
    </div>
  );
}