import Navbar from "../components/Navbar";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import "../styles/SkillSession.css";

function SkillSession() {

  const navigate = useNavigate();
  const location = useLocation();

  const selectedSkill = location.state?.skill || "React.js";

  const mentor = location.state?.mentor || {
    name: "Priya Sharma",
    role: "React Developer",
    rating: "⭐ 4.9 Rating",
    avatar: "PS"
  };

  // ---------------- RESOURCE CONTROLS ----------------

  const [activeResource, setActiveResource] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("");

  // ---------------- ROADMAP DATA ----------------

  const roadmap = {

    "React.js": {
      learning: "Learning React.js",
      teaching: "Teaching Java",
      goals: [
        "Learn React Components",
        "Understand Props",
        "Learn Hooks",
        "Build Mini Project"
      ],
      challenge: "Create a Responsive Navbar using React",
      badge: "React Beginner Badge"
    },

    "Java": {
      learning: "Learning Java",
      teaching: "Teaching React.js",
      goals: [
        "Variables",
        "OOP Concepts",
        "Collections",
        "Mini Project"
      ],
      challenge: "Build a Student Management System",
      badge: "Java Beginner Badge"
    },

    "Python": {
      learning: "Learning Python",
      teaching: "Teaching Java",
      goals: [
        "Functions",
        "OOP",
        "File Handling",
        "Mini Project"
      ],
      challenge: "Build a Library Management System",
      badge: "Python Beginner Badge"
    },

    "Node.js": {
      learning: "Learning Node.js",
      teaching: "Teaching React",
      goals: [
        "Express",
        "REST API",
        "MongoDB",
        "Authentication"
      ],
      challenge: "Create REST API using Express",
      badge: "Node.js Badge"
    },

    "Machine Learning": {
      learning: "Learning Machine Learning",
      teaching: "Teaching Python",
      goals: [
        "NumPy",
        "Pandas",
        "Regression",
        "Classification"
      ],
      challenge: "Predict House Prices",
      badge: "ML Beginner Badge"
    },

    "UI / UX Design": {
      learning: "Learning UI/UX",
      teaching: "Teaching Figma",
      goals: [
        "Wireframe",
        "Prototype",
        "Components",
        "Portfolio"
      ],
      challenge: "Design a Mobile App",
      badge: "UI UX Badge"
    }

  };

  const data = roadmap[selectedSkill] || roadmap["React.js"];

  // ---------------- NOTES ----------------

  const notes = {
        "React.js": {

      "HTML": [
        "HTML stands for HyperText Markup Language.",
        "HTML is used to create web pages.",
        "Basic Structure",
        "Headings",
        "Paragraph",
        "Lists",
        "Tables",
        "Forms",
        "Images",
        "Links"
      ],

      "CSS": [
        "CSS stands for Cascading Style Sheets.",
        "Selectors",
        "Colors",
        "Background",
        "Box Model",
        "Flexbox",
        "Grid",
        "Animation"
      ],

      "JavaScript": [
        "Variables",
        "Data Types",
        "Operators",
        "Functions",
        "Arrays",
        "Objects",
        "Loops",
        "DOM"
      ],

      "React Basics": [
        "Introduction",
        "JSX",
        "Virtual DOM",
        "React Project Structure"
      ],

      "Components": [
        "Functional Components",
        "Props",
        "Reusable Components"
      ],

      "Hooks": [
        "useState",
        "useEffect",
        "Custom Hooks"
      ],

      "React Router": [
        "BrowserRouter",
        "Routes",
        "Route",
        "Navigate"
      ],

      "Redux": [
        "Store",
        "Reducer",
        "Dispatch",
        "Actions"
      ],

      "Project": [
        "Build Todo App",
        "Build Weather App",
        "Build SkillSwap AI"
      ]

    },

    "Java": {

      "C Basics": [
        "Variables",
        "Loops",
        "Functions"
      ],

      "Java": [
        "JDK",
        "JVM",
        "Data Types"
      ],

      "OOP": [
        "Class",
        "Object",
        "Inheritance",
        "Polymorphism"
      ],

      "Collections": [
        "ArrayList",
        "HashMap",
        "LinkedList"
      ],

      "JDBC": [
        "Database Connectivity"
      ],

      "Servlet": [
        "Servlet Lifecycle"
      ],

      "Spring Boot": [
        "REST API",
        "Dependency Injection"
      ],

      "SQL": [
        "CRUD",
        "Joins"
      ],

      "Project": [
        "Student Management System"
      ]

    },

    "Python": {

      "Python Basics": [
        "Variables",
        "Input",
        "Output",
        "Loops"
      ],

      "Functions": [
        "Function",
        "Arguments",
        "Return"
      ],

      "OOP": [
        "Class",
        "Object",
        "Inheritance"
      ],

      "Django": [
        "Models",
        "Views",
        "Templates"
      ],

      "REST API": [
        "Serializer",
        "APIView"
      ],

      "SQL": [
        "Queries",
        "Joins"
      ],

      "Git": [
        "Clone",
        "Commit",
        "Push"
      ],

      "Project": [
        "Library Management System"
      ]

    }

  };

  const skillNotes = notes[selectedSkill] || {};

  // ---------------- VIDEOS ----------------

  const videos = {
        "React.js": [
      {
        title: "React Full Course",
        link: "https://www.youtube.com/results?search_query=react+full+course"
      },
      {
        title: "React Hooks",
        link: "https://www.youtube.com/results?search_query=react+hooks"
      },
      {
        title: "React Router",
        link: "https://www.youtube.com/results?search_query=react+router"
      }
    ],

    "Java": [
      {
        title: "Java Full Course",
        link: "https://www.youtube.com/results?search_query=java+full+course"
      },
      {
        title: "Spring Boot Tutorial",
        link: "https://www.youtube.com/results?search_query=spring+boot+tutorial"
      }
    ],

    "Python": [
      {
        title: "Python Full Course",
        link: "https://www.youtube.com/results?search_query=python+full+course"
      },
      {
        title: "Django Tutorial",
        link: "https://www.youtube.com/results?search_query=django+tutorial"
      }
    ]

  };

  const skillVideos = videos[selectedSkill] || [];

  // ---------------- CODE ----------------

  const codes = {

    "React.js": `function App() {
  return (
    <h1>Hello React</h1>
  );
}

export default App;`,

    "Java": `public class Main {
  public static void main(String[] args) {
    System.out.println("Hello Java");
  }
}`,

    "Python": `print("Hello Python")`

  };

  const skillCode = codes[selectedSkill] || "No Code Available.";

  // ---------------- FILES ----------------

  const files = {

    "React.js": [
      {
        name: "React Notes PDF"
      },
      {
        name: "React Cheat Sheet"
      }
    ],

    "Java": [
      {
        name: "Java Notes PDF"
      }
    ],

    "Python": [
      {
        name: "Python Notes PDF"
      }
    ]

  };

  const skillFiles = files[selectedSkill] || [];

  return (
        <>
      <Navbar />

      <section className="session-section">

        <div className="container">

          {/* Header */}

          <div className="session-header">

            <div>

              <h2>📚 Skill Exchange Session</h2>

              <p>
                Learn together, complete today's challenge and improve your skills.
              </p>

            </div>

            <div className="live-badge">

              🟢 Live Session

            </div>

          </div>

          {/* Mentor & Learner */}

          <div className="users-section">

            {/* Mentor */}

            <div className="user-card">

              <div className="avatar-circle">
                {mentor.avatar}
              </div>

              <h3>{mentor.name}</h3>

              <span className="role">
                {mentor.role}
              </span>

              <p>
                {mentor.rating}
              </p>

              

            </div>

            {/* Exchange */}

            <div className="exchange-icon">

              ⇄

            </div>

            {/* Learner */}

            <div className="user-card">

              <div className="avatar-circle learner">
                M
              </div>
               
              

              <span className="role">
                {data.learning}
              </span>

              <p>
                {data.teaching}
              </p>

              

            </div>

          </div>

          {/* Today's Goal */}

          <div className="goal-card">

            <h3>🎯 Today's Goal</h3>

            <ul>

              {data.goals.map((goal, index) => (

                <li key={index}>
                  {index < 2 ? "✅" : "⬜"} {goal}
                </li>

              ))}

            </ul>

          </div>

          {/* Resources */}

          <div className="resources-card">

            <h3>📚 Learning Resources</h3>

            <div className="resource-grid">

              <button
                onClick={() => {
                  setActiveResource("notes");
                  setSelectedTopic("");
                }}
              >
                📄 Notes
              </button>

              <button
                onClick={() => setActiveResource("videos")}
              >
                🎥 Video
              </button>

              <button
                onClick={() => setActiveResource("code")}
              >
                💻 Code
              </button>

              <button
                onClick={() => setActiveResource("files")}
              >
                📂 Files
              </button>

            </div>
                        {/* Resource Content */}

            {activeResource === "notes" && (

              <div className="resource-content">

                <h3>📄 {selectedSkill} Notes</h3>

                {selectedTopic === "" ? (

                  <div className="topic-list">

                    {Object.keys(skillNotes).map((topic, index) => (

                      <button
                        key={index}
                        className="topic-btn"
                        onClick={() => setSelectedTopic(topic)}
                      >
                        {topic}
                      </button>

                    ))}

                  </div>

                ) : (

                  <div className="notes-view">

                    <button
                      className="back-btn"
                      onClick={() => setSelectedTopic("")}
                    >
                      ← Back
                    </button>

                    <h4>{selectedTopic}</h4>

                    <ul>

                      {skillNotes[selectedTopic].map((note, index) => (

                        <li key={index}>
                          {note}
                        </li>

                      ))}

                    </ul>

                  </div>

                )}

              </div>

            )}

            {activeResource === "videos" && (

              <div className="resource-content">

                <h3>🎥 Video Tutorials</h3>

                {skillVideos.map((video, index) => (

                  <div
                    key={index}
                    className="resource-item"
                  >

                    <a
                      href={video.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      ▶ {video.title}
                    </a>

                  </div>

                ))}

              </div>

            )}

            {activeResource === "code" && (

              <div className="resource-content">

                <h3>💻 Sample Code</h3>

                <pre>

                  <code>

                    {skillCode}

                  </code>

                </pre>

              </div>

            )}
                        {activeResource === "files" && (

              <div className="resource-content">

                <h3>📂 Files</h3>

                {skillFiles.map((file, index) => (

                  <div
                    key={index}
                    className="resource-item"
                  >

                    📄 {file.name}

                  </div>

                ))}

              </div>

            )}

          </div>

          {/* Shared Notes */}

          <div className="notes-card">

            <h3>📝 Shared Notes</h3>

            <textarea
              placeholder="Write your learning notes here..."
            ></textarea>

          </div>

          {/* Challenge */}

          <div className="challenge-card">

            <h3>🔥 Today's Challenge</h3>

            <h4>{data.challenge}</h4>

            <div className="challenge-info">

              <span>Difficulty : Medium</span>

              <span>⏱ 40 Minutes</span>

            </div>

          </div>

          {/* Progress */}

          <div className="progress-card">

            <div className="progress-top">

              <span>Session Progress</span>

              <span>3 / 5 Tasks Completed</span>

            </div>

            <div className="progress">

              <div
                className="progress-bar"
                style={{ width: "60%" }}
              ></div>

            </div>

          </div>
                    {/* Rewards */}

          <div className="reward-card">

            <h3>🏆 Rewards</h3>

            <div className="reward-box">

              <div>

                ⭐ +25 XP

              </div>

              <div>

                🥇 {data.badge}

              </div>

            </div>

          </div>

          {/* Continue */}

          <div className="continue-area">

            <button
              className="continue-btn"
              onClick={() =>
                navigate("/ai-chat", {
                  state: {
                    skill: selectedSkill,
                    mentor: mentor
                  }
                })
              }
            >

              Continue to AI Chat →

            </button>

          </div>

        </div>

      </section>

    </>

  );

}

export default SkillSession;