import { useState } from "react";
import { Send, Paperclip, Image, FileText } from "lucide-react";

const Input = ({ onSend }: { onSend: (text: string) => void }) => {
    const [text, setText] = useState("");
    const [showOption, setOption] = useState<boolean>(false);
    const [uploadImage, setUploadImage] = useState<string | null>(null);
    const handleSend = () => {
        if (text.trim() || uploadImage) {
            onSend(text);
            setText("");
            setUploadImage(null);
        }
    };

    return (
        <div className="p-4 pt-2">
            <div className="relative flex items-center gap-2 rounded-2xl border border-gray-100 bg-gray-50/50 p-2 shadow-sm focus-within:border-brand-primary/30 focus-within:ring-2 focus-within:ring-brand-primary/10 transition-all duration-200">
                <div className="relative">
                    <button
                        onClick={() => setOption(!showOption)}
                        className={`p-2 transition-colors rounded-xl ${showOption ? "bg-gray-100 text-brand-primary" : "text-gray-400 hover:text-gray-600"}`}
                    >
                        <Paperclip size={20} className="cursor-pointer" />
                    </button>
                    {
                        showOption && (
                            <div className="absolute bottom-full left-0 z-20 mb-2 w-40 rounded-2xl bg-white p-1 shadow-xl border border-gray-100 animate-slide-in">
                                <ul className="flex flex-col gap-1">
                                    <li>
                                        <label className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-gray-700 hover:bg-gray-50 transition-colors">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                                <Image size={18} />
                                            </div>
                                            <span className="text-xs font-medium">Image</span>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file) {
                                                        setUploadImage(URL.createObjectURL(file));
                                                    }
                                                    setOption(false);
                                                }}
                                            />
                                        </label>
                                    </li>
                                    <li>
                                        <label className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-gray-700 hover:bg-gray-50 transition-colors">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                                                <FileText size={18} />
                                            </div>
                                            <span className="text-xs font-medium">File</span>
                                            <input
                                                type="file"
                                                className="hidden"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file) {
                                                        // For now treating file as a generic upload
                                                        setUploadImage(URL.createObjectURL(file));
                                                    }
                                                    setOption(false);
                                                }}
                                            />
                                        </label>
                                    </li>
                                </ul>
                            </div>
                        )
                    }
                </div>

                <div className="flex flex-1 flex-col">
                    {uploadImage && (
                        <div className="relative mb-2 mt-1 inline-block">
                            <img src={uploadImage} alt="Preview" className="h-20 w-20 rounded-xl object-cover shadow-sm ring-1 ring-gray-100" />
                            <button
                                onClick={() => setUploadImage(null)}
                                className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-gray-400 shadow-md ring-1 ring-gray-100 hover:text-red-500"
                            >
                                <span className="text-lg leading-none">&times;</span>
                            </button>
                        </div>
                    )}
                    <input
                        className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-gray-400"
                        value={text}
                        placeholder="Type your message..."
                        onChange={(e) => setText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    />
                </div>
                <button
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 ${text.trim() || uploadImage
                        ? "bg-brand-primary text-white shadow-md shadow-brand-primary/20 hover:scale-105 active:scale-95"
                        : "bg-gray-200 text-gray-400"
                        }`}
                    onClick={handleSend}
                    disabled={!text.trim() && !uploadImage}
                >
                    <Send size={18} />
                </button>
            </div>
        </div>
    );
};

export default Input;

