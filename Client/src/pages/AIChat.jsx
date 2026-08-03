import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/AIChat.css";

function AIChat() {

  const navigate = useNavigate();
  const location = useLocation();

  const selectedSkill = location.state?.skill || "React.js";

  const mentor = location.state?.mentor || {
    name: "Priya Sharma",
    role: "React Developer"
  };

  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: `👋 Welcome! I'm your AI tutor for ${selectedSkill}. Ask me anything about ${selectedSkill}.`
    }
  ]);

  const aiReplies = {

    "React.js":
      "⚛️ Focus on Components, Props, State, Hooks and React Router. Build small projects every day.",

    "Java":
      "☕ Practice OOP, Collections, Exception Handling and Spring Boot. Solve coding problems daily.",

    "Python":
      "🐍 Learn Functions, OOP, Django and File Handling before starting projects.",

    "Node.js":
      "🟢 Master Express.js, MongoDB, REST APIs and JWT Authentication.",

    "Machine Learning":
      "🤖 Start with NumPy, Pandas, Data Visualization and ML Algorithms.",

    "UI / UX Design":
      "🎨 Practice Wireframes, Prototypes and Figma Design System."
  };

  const handleSend = () => {

    if (input.trim() === "") return;

    const userMessage = {

      sender: "user",

      text: input

    };

    const aiMessage = {

      sender: "ai",

      text:
        aiReplies[selectedSkill] ||
        "Keep practicing every day. Consistency is the key to success."

    };

    setMessages([...messages, userMessage, aiMessage]);

    setInput("");

  };

  return (

    <>

      <Navbar />

      <section className="chat-section">

        <div className="container">

          <div className="chat-header">

            <h2>
              🤖 {selectedSkill} AI Learning Assistant
            </h2>

            <p>

              Learn with your AI Tutor and improve your skills.

            </p>

          </div>

          <div className="learning-info">

            <div className="info-box">

              <h5>Selected Skill</h5>

              <span>{selectedSkill}</span>

            </div>

            <div className="info-box">

              <h5>Your Mentor</h5>

              <span>{mentor.name}</span>

            </div>

          </div>

    <div className="chat-box">

  {messages.map((msg, index) => (

    <div
      key={index}
      className={`message ${
        msg.sender === "user"
          ? "user-message"
          : "ai-message"
      }`}
    >

      <strong>

        {msg.sender === "user"
          ? "👤 You"
          : "🤖 AI Tutor"}

      </strong>

      <p>{msg.text}</p>

    </div>

  ))}

</div>

{/* Quick Questions */}

<div className="quick-actions">

  <button
    onClick={() =>
      setInput(`Explain ${selectedSkill} basics`)
    }
  >
    📘 Basics
  </button>

  <button
    onClick={() =>
      setInput(`Give me an interview question on ${selectedSkill}`)
    }
  >
    💼 Interview
  </button>

  <button
    onClick={() =>
      setInput(`Suggest a ${selectedSkill} project`)
    }
  >
    🚀 Project
  </button>

  <button
    onClick={() =>
      setInput(`Create a learning roadmap for ${selectedSkill}`)
    }
  >
    🗺 Roadmap
  </button>

</div>

{/* Chat Input */}

<div className="chat-input">

  <input
    type="text"
    placeholder={`Ask anything about ${selectedSkill}...`}
    value={input}
    onChange={(e) => setInput(e.target.value)}
  />

  <button onClick={handleSend}>
    Send
  </button>

</div>

{/* Continue */}

<div className="chat-footer">

  <button
    className="interview-btn"
    onClick={() =>
      navigate("/ai-interview", {
        state: {
          skill: selectedSkill,
          mentor: mentor
        }
      })
    }
  >

    Continue to AI Interview →

  </button>

</div>

</div>

</section>

</>

);

}

export default AIChat;

          