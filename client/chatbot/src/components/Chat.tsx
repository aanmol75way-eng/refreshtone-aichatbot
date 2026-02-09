import { useState, useRef, useEffect } from "react";
import Message from "./Message";
import Input from "./Input";
import { Sparkles, MoreHorizontal } from "lucide-react";
import axios from "axios";
import TypingDots from "./TypingDots";
const Chat = () => {
    const [messages, setMessages] = useState<{ text: string; isUser: boolean }[]>([
        { text: "Hello! How can I help you today? ✨", isUser: false }
    ]);
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    const sendMessage = async (text: string) => {
        // Add user message to UI immediately
        setMessages((prev) => [...prev, { text, isUser: true }]);
        setLoading(true);
        try {
            const response = await axios.post("http://localhost:9006/admin/chatbot/ask", { message: text });
            const botReply = response.data?.reply || response.data?.message || "I didn't get a clear response. ";
            setMessages((prev) => [...prev, { text: botReply, isUser: false }]);
        } catch (error) {
            console.error("Error sending message:", error);
            setMessages((prev) => [...prev, { text: "Sorry, I'm having trouble connecting to the server. ", isUser: false }]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, loading]);

    return (
        <div className="flex h-[600px] w-[400px] flex-col rounded-3xl bg-white/80 glass shadow-2xl overflow-hidden animate-slide-in">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-100/50 bg-white/50 px-5 py-4 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary">
                            <Sparkles size={22} />
                        </div>
                        <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-green-500"></div>
                    </div>
                    <div>
                        <h2 className="text-sm font-bold text-gray-800">AI Assistant</h2>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">Online</span>
                        </div>
                    </div>
                </div>
                <button className="rounded-full p-2 text-gray-400 hover:bg-gray-100 transition-colors">
                    <MoreHorizontal size={20} />
                </button>
            </div>

            {/* Messages Area */}
            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-5 custom-scrollbar scroll-smooth">
                {messages.map((msg, i) => (
                    <Message key={i} text={msg.text} isUser={msg.isUser} />
                ))}
                {loading && <TypingDots />}
            </div>

            {/* Input Area */}
            <Input onSend={sendMessage} />
        </div>
    );
};

export default Chat;

