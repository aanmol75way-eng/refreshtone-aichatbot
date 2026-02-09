import { Bot } from "lucide-react";

const TypingDots = () => {
    return (
        <div className="flex items-end gap-2 animate-slide-in">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-100 bg-white text-gray-600 shadow-sm">
                <Bot size={16} />
            </div>
            <div className="max-w-[80%] rounded-2xl rounded-bl-none border border-gray-100 bg-white px-4 py-3 shadow-sm">
                <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-gray-300 animate-bounce [animation-delay:0s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-gray-300 animate-bounce [animation-delay:0.2s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-gray-300 animate-bounce [animation-delay:0.4s]" />
                </div>
            </div>
        </div>
    );
};

export default TypingDots;

