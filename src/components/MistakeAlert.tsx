interface MistakeAlertProps {
  show: boolean;
  incorrectNewlinePosition: number;
}

export default function MistakeAlert({ show, incorrectNewlinePosition }: MistakeAlertProps) {
  if (!show) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-in pointer-events-none">
      <div className="flex items-center gap-2 px-4 py-2.5 bg-base-100/95 backdrop-blur-sm border border-base-300/50 rounded-xl shadow-lg text-base-content text-sm min-w-[280px] max-w-[90vw]">
        <div className="flex-shrink-0 p-1.5 bg-error/10 rounded-full">
          <svg className="w-4 h-4 text-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <span className="font-medium">
          {incorrectNewlinePosition !== -1 
            ? "Press Backspace to remove the incorrect newline" 
            : "Fix the mistake before continuing"}
        </span>
        <kbd className="kbd kbd-xs bg-base-200 border-base-300 ml-2 flex-shrink-0">Backspace</kbd>
      </div>
    </div>
  );
} 