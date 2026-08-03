import Navbar from "../components/Navbar";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/AIMatch.css";

function AIMatch() {

  const navigate = useNavigate();
  const location = useLocation();

  const selectedSkill = location.state?.skill || "React.js";

  const mentors = {

    "React.js": [
      {
        name: "Priya Sharma",
        role: "React Developer",
        rating: "⭐ 4.9 • 5 Years Experience",
        avatar: "👩‍💻"
      },
      {
        name: "Arjun Mehta",
        role: "Frontend Engineer",
        rating: "⭐ 4.8 • 4 Years Experience",
        avatar: "👨‍💻"
      },
      {
        name: "Neha Singh",
        role: "React Mentor",
        rating: "⭐ 4.9 • 6 Years Experience",
        avatar: "👩‍💻"
      }
    ],

    "Java": [
      {
        name: "Rahul Patil",
        role: "Java Full Stack Developer",
        rating: "⭐ 4.9 • 6 Years Experience",
        avatar: "👨‍💻"
      },
      {
        name: "Sneha Kulkarni",
        role: "Spring Boot Expert",
        rating: "⭐ 4.8 • 5 Years Experience",
        avatar: "👩‍💻"
      },
      {
        name: "Amit Joshi",
        role: "Java Backend Mentor",
        rating: "⭐ 4.9 • 7 Years Experience",
        avatar: "👨‍💻"
      }
    ],

    "Python": [
      {
        name: "Aisha Khan",
        role: "Python Developer",
        rating: "⭐ 4.9 • 5 Years Experience",
        avatar: "👩‍💻"
      },
      {
        name: "Rohan Gupta",
        role: "Django Expert",
        rating: "⭐ 4.8 • 6 Years Experience",
        avatar: "👨‍💻"
      },
      {
        name: "Karan Shah",
        role: "Python Mentor",
        rating: "⭐ 4.9 • 7 Years Experience",
        avatar: "👨‍💻"
      }
    ],

    "Node.js": [
      {
        name: "Vikas Sharma",
        role: "Node.js Developer",
        rating: "⭐ 4.9 • 5 Years Experience",
        avatar: "👨‍💻"
      },
      {
        name: "Pooja Verma",
        role: "Backend Engineer",
        rating: "⭐ 4.8 • 4 Years Experience",
        avatar: "👩‍💻"
      },
      {
        name: "Aditya Rao",
        role: "Express.js Mentor",
        rating: "⭐ 4.9 • 6 Years Experience",
        avatar: "👨‍💻"
      }
    ],

    "Machine Learning": [
      {
        name: "Riya Kapoor",
        role: "AI Engineer",
        rating: "⭐ 4.9 • 7 Years Experience",
        avatar: "👩‍💻"
      },
      {
        name: "Mohit Jain",
        role: "ML Engineer",
        rating: "⭐ 4.8 • 6 Years Experience",
        avatar: "👨‍💻"
      },
      {
        name: "Nisha Patel",
        role: "Data Scientist",
        rating: "⭐ 4.9 • 8 Years Experience",
        avatar: "👩‍💻"
      }
    ],

    "UI / UX Design": [
      {
        name: "Anjali Verma",
        role: "UI/UX Designer",
        rating: "⭐ 4.9 • 6 Years Experience",
        avatar: "👩‍🎨"
      },
      {
        name: "Ritu Sharma",
        role: "Product Designer",
        rating: "⭐ 4.8 • 5 Years Experience",
        avatar: "👩‍🎨"
      },
      {
        name: "Akash Jain",
        role: "UX Researcher",
        rating: "⭐ 4.9 • 7 Years Experience",
        avatar: "👨‍🎨"
      }
    ]

  };

  const mentorList = mentors[selectedSkill] || mentors["React.js"];

  return (
    <>
      <Navbar />

      <section className="match-section">

        <div className="container">

          <div className="match-header">

            <h2>🤖 AI Match</h2>

            <p>
              AI found the best mentors for your selected skill.
            </p>

          </div>

          <div className="selected-skill">

            <h4>Selected Skill</h4>

            <span>{selectedSkill}</span>

          </div>

          <div className="row g-4 mt-4">

            {mentorList.map((mentor, index) => (

              <div className="col-lg-4 col-md-6" key={index}>

                <div className="mentor-card">

                  <div className="mentor-avatar">

                    {mentor.avatar}

                  </div>

                  <h4>{mentor.name}</h4>

                  <p>{mentor.role}</p>

                  <span>{mentor.rating}</span>

                  <div className="mentor-buttons">

                    <button className="view-btn">
                      View Profile
                    </button>

                    <button
  className="connect-btn"
  onClick={() =>
    navigate("/exchange", {
      state: {
        skill: selectedSkill,
        mentor: mentor
      }
    })
  }
>
  Connect
</button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

    </>
  );
}

export default AIMatch;