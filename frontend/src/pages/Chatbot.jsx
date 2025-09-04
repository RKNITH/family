import React, { useState } from "react";
import axios from "axios";

function Chatbot() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");

    const handleSend = async () => {
        if (!input.trim()) return;
        setMessages((prev) => [...prev, { sender: "user", text: input }]);

        try {
            const { data } = await axios.get(`https://family-five-kohl.vercel.app/api/person/about/${input.split(" ")[0]}`);
            setMessages((prev) => [...prev, { sender: "bot", text: data.reply }]);

            // audio reply
            const utterance = new SpeechSynthesisUtterance(data.reply);
            speechSynthesis.speak(utterance);

        } catch (err) {
            console.error(err);
            setMessages((prev) => [...prev, { sender: "bot", text: "Error fetching response" }]);
        }

        setInput("");
    };

    const handleVoiceInput = () => {
        const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
        recognition.lang = "hi-IN";
        recognition.start();

        recognition.onresult = (event) => {
            const text = event.results[0][0].transcript;
            setInput(text);
            handleSend();
        };
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-100 p-4">
            <h1 className="text-3xl font-bold text-center mb-4">👨‍👩‍👧 Family Chatbot</h1>

            <div className="flex-1 bg-white rounded-lg p-4 overflow-y-auto shadow mb-4">
                {messages.map((msg, i) => (
                    <div
                        key={i}
                        className={`mb-2 p-2 rounded-md ${msg.sender === "user" ? "bg-blue-100 text-right" : "bg-gray-200 text-left"}`}
                    >
                        {msg.text}
                    </div>
                ))}
            </div>

            <div className="flex gap-2">
                <input
                    type="text"
                    className="flex-1 border rounded-l-md p-2"
                    placeholder="Type or speak..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button
                    onClick={handleVoiceInput}
                    className="bg-green-500 text-white px-4 rounded-r-md"
                >
                    🎤
                </button>
                <button
                    onClick={handleSend}
                    className="bg-blue-600 text-white px-4 rounded-md"
                >
                    Send
                </button>
            </div>
        </div>
    );
}

export default Chatbot;
