import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/AIInterview.css";

function AIInterview() {

  const navigate = useNavigate();
  const location = useLocation();

  const selectedSkill = location.state?.skill || "React.js";

  const mentor = location.state?.mentor || {
    name: "Priya Sharma",
    role: "React Developer"
  };

  const interviewData = {

    "React.js": [
      "What is React?",
      "What are Components?",
      "Difference between Props and State?",
      "What are Hooks?",
      "Explain React Router."
    ],

    "Java": [
      "What is OOP?",
      "Explain Inheritance.",
      "What is Polymorphism?",
      "Difference between JDK and JVM?",
      "Explain Exception Handling."
    ],

    "Python": [
      "What are Python Functions?",
      "Difference between List and Tuple?",
      "Explain OOP in Python.",
      "What is Django?",
      "What are Python Modules?"
    ],

    "Node.js": [
      "What is Node.js?",
      "Explain Express.js.",
      "What is Middleware?",
      "What is REST API?",
      "Explain JWT Authentication."
    ],

    "Machine Learning": [
      "What is Machine Learning?",
      "Difference between AI and ML?",
      "Explain Supervised Learning.",
      "What is Regression?",
      "What is Overfitting?"
    ],

    "UI / UX Design": [
      "What is UI Design?",
      "Difference between UI and UX?",
      "What is Wireframing?",
      "Explain Prototyping.",
      "What is Design Thinking?"
    ]

  };

  const questions =
    interviewData[selectedSkill] || interviewData["React.js"];

  const [answers, setAnswers] = useState(
    Array(questions.length).fill("")
  );

  const [submitted, setSubmitted] = useState(false);

  const [score, setScore] = useState(0);

  const handleChange = (index, value) => {

    const updated = [...answers];

    updated[index] = value;

    setAnswers(updated);

  };

  const submitInterview = () => {

    let total = 0;

    answers.forEach((answer) => {

      if (answer.trim().length > 5) {

        total += 2;

      }

    });

    setScore(total);

    setSubmitted(true);

  };

  return (

    <>

      <Navbar />

      <section className="interview-section">

        <div className="container">

          <div className="interview-header">

            <h2>

              🤖 {selectedSkill} AI Interview

            </h2>

            <p>

              Practice interview questions and improve your confidence.

            </p>

          </div>

          <div className="interview-info">

            <div className="info-card">

              <h5>Skill</h5>

              <span>{selectedSkill}</span>

            </div>

            <div className="info-card">

              <h5>Mentor</h5>

              <span>{mentor.name}</span>

            </div>

            <div className="info-card">

              <h5>Total Questions</h5>

              <span>{questions.length}</span>

            </div>

          </div>

          <div className="questions-section">

  {questions.map((question, index) => (

    <div className="question-card" key={index}>

      <h4>
        Q{index + 1}. {question}
      </h4>

      <textarea
        rows="4"
        placeholder="Type your answer here..."
        value={answers[index]}
        onChange={(e) =>
          handleChange(index, e.target.value)
        }
      />

    </div>

  ))}

</div>

{/* Submit Button */}

<div className="submit-area">

  {!submitted ? (

    <button
      className="submit-btn"
      onClick={submitInterview}
    >
      Submit Interview
    </button>

  ) : (

    <div className="result-card">

      <div className="score-circle">

        <h2>{score}/10</h2>

      </div>

      <h3>🎉 Interview Completed</h3>

      <p>

        Great job completing your <strong>{selectedSkill}</strong> interview!

      </p>
     <button
        className="continue-btn"
        onClick={() =>
          navigate("/profile", {
            state: {
              skill: selectedSkill,
              mentor: mentor,
              score: score
            }
          })
        }
      >
        Continue to Profile →
      </button>

    </div>

  )}

</div>

</div>

</section>

</>

);

}

export default AIInterview;