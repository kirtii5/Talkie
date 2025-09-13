"use client";
import { useState } from "react";

export function useChat() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [status, setStatus] = useState("idle");

    const handleInputChange = (e) => {
        setInput(e.target.value);
    };

    const append = (message) => {
        setMessages((prev) => [...prev, message]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = { role: "user", content: input };
        append(userMessage);

        setInput("");
        setStatus("submitting");

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: userMessage.content }),
            });

            const data = await res.json();
            append({ role: "assistant", content: data.reply });
        } catch (err) {
            append({ role: "assistant", content: "⚠️ Error: " + err.message });
        } finally {
            setStatus("idle");
        }
    };

    return {
        messages,
        input,
        handleInputChange,
        handleSubmit,
        append,
        status,
        stop: () => setStatus("idle"),
    };
}
