import React, { useState } from "react";

function ChatInput({ onSend }) {
  const [text, setText] = useState("");

  const send = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  return (
    <div className="input-group mb-3">
      <input
        className="form-control"
        placeholder="Ask: Analyze Wakad"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="btn btn-primary" onClick={send}>
        Send
      </button>
    </div>
  );
}

export default ChatInput;
