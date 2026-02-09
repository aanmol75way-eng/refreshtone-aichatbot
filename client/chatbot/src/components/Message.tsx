import { motion } from "framer-motion";
import { User, Bot } from "lucide-react";
import ReactMarkdown from "react-markdown";
const Message = ({ text, isUser }: { text: string; isUser: boolean; }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={`flex items-end gap-2 ${isUser ? "flex-row-reverse" : "flex-row"}`}
        >
            <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border shadow-sm ${isUser ? "bg-brand-primary text-white border-brand-primary/20" : "bg-white text-gray-600 border-gray-100"
                }`}>
                {isUser ? <User size={16} /> : <Bot size={16} />}
            </div>

            <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm shadow-sm ${isUser
                ? "bg-brand-primary text-white rounded-br-none"
                : "bg-white text-gray-800 border border-gray-100 rounded-bl-none text-align-left"
                }`}>
                <div className="prose prose-sm prose-slate max-w-none break-words dark:prose-invert prose-p:leading-relaxed prose-pre:bg-gray-800 prose-pre:text-gray-100">
                    <ReactMarkdown>{text || ""}</ReactMarkdown>
                </div>
            </div>
        </motion.div>
    );
};

export default Message;
