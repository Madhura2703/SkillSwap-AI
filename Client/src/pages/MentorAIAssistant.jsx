import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/MentorAIAssistant.css";

function MentorAIAssistant() {

    const navigate = useNavigate();

    const [prompt, setPrompt] = useState("");

    const [response, setResponse] = useState("");

    const generateResponse = (text) => {

        setPrompt(text);

        setResponse(
`📚 AI Teaching Assistant

${text}

• Introduction (5 Minutes)

• Explain Concepts with Examples

• Live Demonstration

• Hands-on Practice

• Quick Quiz

• Assignment

• Doubt Solving

Good luck with your teaching session! 🎉`
        );

    };

    return (

        <>

            <Navbar />

            <section className="mentor-ai">

                <div className="container">

                    <div className="mentor-ai-header">

                        <h2>🤖 AI Teaching Assistant</h2>

                        <p>

                            Generate lesson plans, quizzes and teaching material instantly.

                        </p>

                    </div>

                    <div className="tool-grid">

                        <button onClick={() => generateResponse("Generate Lesson Plan")}>

                            📚 Lesson Plan

                        </button>

                        <button onClick={() => generateResponse("Create Quiz")}>

                            📝 Create Quiz

                        </button>

                        <button onClick={() => generateResponse("Generate Practice Questions")}>

                            ❓ Practice Questions

                        </button>

                        <button onClick={() => generateResponse("Summarize Notes")}>

                            📄 Summarize Notes

                        </button>

                        <button onClick={() => generateResponse("Create Assignment")}>

                            📋 Assignment

                        </button>

                        <button onClick={() => generateResponse("Teaching Tips")}>

                            💡 Teaching Tips

                        </button>

                    </div>
                                        <div className="ai-chat-box">

                        <h3>💬 Ask AI</h3>

                        <textarea
                            rows="5"
                            className="form-control"
                            placeholder="Example: Create a 45-minute lesson plan for Microsoft Excel..."
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                        />

                        <button
                            className="generate-btn"
                            onClick={() => generateResponse(prompt)}
                        >
                            🚀 Generate Response
                        </button>

                    </div>

                    <div className="response-box">

                        <h3>🤖 AI Response</h3>

                        <pre>{response}</pre>

                        <div className="response-buttons">

                            <button
                                className="copy-btn"
                                onClick={() => navigator.clipboard.writeText(response)}
                            >
                                📄 Copy Response
                            </button>

                            <button className="download-btn">
                                ⬇ Download Notes
                            </button>

                            <button
                                className="continue-btn"
                                onClick={() => navigate("/teaching-feedback")}
                            >
                                ➜ Continue
                            </button>

                        </div>

                    </div>
                                    </div>

            </section>

        </>

    );

}

export default MentorAIAssistant;