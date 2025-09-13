"use client";

import { useChat } from "@/hooks/usechat";
import { useEffect, useRef } from "react";

import { ChatContainer, ChatForm, ChatMessages } from "@/components/ui/chat";
import { MessageInput } from "@/components/ui/message-input";
import { MessageList } from "@/components/ui/message-list";

export default function Chat() {
  const { messages, input, handleInputChange, handleSubmit, status, stop } =
    useChat();

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const isLoading = status === "submitted" || status === "streaming";
  const lastMessage = messages.at(-1);
  const isEmpty = messages.length === 0;
  const isTyping = lastMessage?.role === "user";

  return (
    <div
      id="chat"
      className="flex flex-col items-center w-full min-h-screen bg-gradient-to-b from-gray-50 via-gray-100 to-gray-200 px-4 pt-12 pb-8">
      {/* Logo & App Name */}
      <div className="flex items-center space-x-4 mb-6">
        <img
          className="w-16 h-16 rounded-full shadow-lg"
          src="/Talkie.jpg"
          alt="Talkie Logo"
        />
        <h1 className="text-4xl font-extrabold text-teal-900 drop-shadow-lg">
          Talkie
        </h1>
      </div>

      <ChatContainer className="flex flex-col w-full max-w-3xl h-[75vh] bg-white shadow-2xl rounded-3xl border border-gray-300 p-6">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-3">
          {isEmpty ? (
            <div className="flex h-full items-center justify-center text-gray-700">
              <h2 className="text-lg font-semibold">
                Start chatting with Talkie 🤖
              </h2>
            </div>
          ) : (
            <ChatMessages>
              <MessageList messages={messages} isTyping={isTyping} />
              <div ref={messagesEndRef} />
            </ChatMessages>
          )}
        </div>

        {/* Input Area */}
        <ChatForm
          className="mt-4"
          isPending={isLoading || isTyping}
          handleSubmit={handleSubmit}>
          <MessageInput
            value={input}
            onChange={handleInputChange}
            stop={stop}
            isGenerating={isLoading}
            placeholder="Type your message..."
            className="bg-gray-50 text-gray-900 placeholder-gray-500 rounded-xl border border-gray-300 p-3 focus:ring-2 focus:ring-teal-300"
          />
        </ChatForm>
      </ChatContainer>
    </div>
  );
}
