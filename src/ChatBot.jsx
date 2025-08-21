import React, { useState } from "react";
import "./ChatBot.css";

export default function ChatBot() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi! 👋 I'm here to help. What would you like to know?" }
  ]);

  const [options, setOptions] = useState([
    "What is this website about?",
    "How do I navigate the website?",
    "Would you like to contact us?"
  ]);

  const handleOptionClick = (option) => {
    let newMessages = [...messages, { sender: "user", text: option }];
    let botResponse = "";

    if (option === "What is this website about?") {
      botResponse =
        "SECOND Serve is a platform for leftover food reselling at affordable rates. If you're an NGO, you can get it for free! 🌱";
    } else if (option === "How do I navigate the website?") {
      botResponse =
        "Simple! Just log in with your credentials from the Login page, and you'll be guided to the dashboard. 📲";
    } else if (option === "Would you like to contact us?") {
      botResponse =
        "Sure! Click here to reach us: ";
    }

    newMessages.push({ sender: "bot", text: botResponse });
    setMessages(newMessages);

    // If it's contact, show mail link
    if (option === "Would you like to contact us?") {
      setOptions(["📧 Email Us"]);
    } else {
      setOptions([]);
    }
  };

  const handleEmailClick = () => {
    window.location.href = "mailto:secondserve@gmail.com";
  };

  return (
    <div className="chatbot">
      <div className="chat-window">
        {messages.map((msg, index) => (
          <div key={index} className={`chat-msg ${msg.sender}`}>
            {msg.text}
            {msg.text.includes("Click here") && (
              <button className="email-btn" onClick={handleEmailClick}>
                Email Us
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="options">
        {options.map((option, i) => (
          <button key={i} onClick={() => handleOptionClick(option)}>
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

