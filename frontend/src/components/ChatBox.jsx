import React from "react";
import { Send } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { io } from "socket.io-client";
import api from "../api/client";
import { useAuth } from "../context/AuthContext.jsx";

export default function ChatBox() {
  const { user } = useAuth();
  const conversationId = `client-${user?.role === "client" ? user.id || user._id : "support"}`;
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const socket = useMemo(() => io(import.meta.env.VITE_SOCKET_URL || "http://localhost:5000", { autoConnect: false }), []);

  useEffect(() => {
    if (!user) return;
    api.get(`/chat/${conversationId}`).then(({ data }) => setMessages(data));
    socket.connect();
    socket.emit("conversation:join", conversationId);
    socket.on("message:new", (message) =>
      setMessages((current) => (current.some((item) => item._id === message._id) ? current : [...current, message]))
    );
    return () => {
      socket.emit("conversation:leave", conversationId);
      socket.disconnect();
    };
  }, [conversationId, socket, user]);

  const send = async (event) => {
    event.preventDefault();
    if (!text.trim()) return;
    const { data } = await api.post("/chat", { conversationId, text });
    setMessages((current) => (current.some((item) => item._id === data._id) ? current : [...current, data]));
    setText("");
  };

  return (
    <section className="panel chat-panel">
      <div className="section-title compact">
        <h2>Chat Support</h2>
        <span className="online-dot">Live</span>
      </div>
      <div className="messages">
        {messages.map((message) => (
          <div key={message._id} className={message.sender?._id === (user.id || user._id) ? "message mine" : "message"}>
            <strong>{message.sender?.name || user.name}</strong>
            <p>{message.text}</p>
          </div>
        ))}
      </div>
      <form className="chat-form" onSubmit={send}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Message your accountant" />
        <button className="icon-btn" aria-label="Send message"><Send size={18} /></button>
      </form>
    </section>
  );
}
