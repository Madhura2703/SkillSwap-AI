import Navbar from "../components/Navbar";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/LearnerMatch.css";

function LearnerMatch() {

  const navigate = useNavigate();
  const location = useLocation();

 const selectedSkill = location.state?.skill || "Selected Skill";
  const loggedUser = JSON.parse(localStorage.getItem("user"));

useEffect(() => {

  if (!loggedUser) return;
    console.log("Selected Skill:", selectedSkill);
  axios
    .put(
      `http://localhost:5000/api/profile/${loggedUser._id}/teaching-skill`,
      {
        skill: selectedSkill,
      }
    )
    .then((res) => {
      console.log(res.data.message);
    })
    .catch((err) => {
      console.log(err);
    });

}, [selectedSkill]);

  const [search, setSearch] = useState("");

  const learners = {

    "Microsoft Excel": [

      {
        id: 1,
        name: "Aditi Sharma",
        level: "Beginner",
        rating: "⭐ 4.9",
        sessions: "12 Sessions",
        avatar: "👩"
      },

      {
        id: 2,
        name: "Arjun Mehta",
        level: "Advanced",
        rating: "⭐ 5.0",
        sessions: "25 Sessions",
        avatar: "👨"
      },

      {
        id: 3,
        name: "Sneha Joshi",
        level: "Intermediate",
        rating: "⭐ 4.8",
        sessions: "18 Sessions",
        avatar: "👩"
      }

    ],

    "Power BI": [

      {
        id: 4,
        name: "Rahul Patil",
        level: "Intermediate",
        rating: "⭐ 4.8",
        sessions: "18 Sessions",
        avatar: "👨"
      },

      {
        id: 5,
        name: "Priya Kulkarni",
        level: "Beginner",
        rating: "⭐ 4.9",
        sessions: "15 Sessions",
        avatar: "👩"
      },

      {
        id: 6,
        name: "Karan Deshmukh",
        level: "Advanced",
        rating: "⭐ 4.9",
        sessions: "20 Sessions",
        avatar: "👨"
      }

    ],

    "Aptitude Training": [

      {
        id: 7,
        name: "Aman Verma",
        level: "Beginner",
        rating: "⭐ 4.7",
        sessions: "10 Sessions",
        avatar: "👨"
      },

      {
        id: 8,
        name: "Riya Sharma",
        level: "Intermediate",
        rating: "⭐ 4.9",
        sessions: "16 Sessions",
        avatar: "👩"
      },

      {
        id: 9,
        name: "Vikas Patil",
        level: "Advanced",
        rating: "⭐ 5.0",
        sessions: "30 Sessions",
        avatar: "👨"
      }

    ],
        "Resume Building": [

      {
        id: 10,
        name: "Pooja Desai",
        level: "Beginner",
        rating: "⭐ 4.8",
        sessions: "14 Sessions",
        avatar: "👩"
      },

      {
        id: 11,
        name: "Mohit Shah",
        level: "Intermediate",
        rating: "⭐ 4.9",
        sessions: "19 Sessions",
        avatar: "👨"
      },

      {
        id: 12,
        name: "Neha Kapoor",
        level: "Advanced",
        rating: "⭐ 5.0",
        sessions: "27 Sessions",
        avatar: "👩"
      }

    ],

    "Public Speaking": [

      {
        id: 13,
        name: "Rohan Gupta",
        level: "Beginner",
        rating: "⭐ 4.8",
        sessions: "11 Sessions",
        avatar: "👨"
      },

      {
        id: 14,
        name: "Anjali Patil",
        level: "Intermediate",
        rating: "⭐ 4.9",
        sessions: "17 Sessions",
        avatar: "👩"
      },

      {
        id: 15,
        name: "Sahil Jain",
        level: "Advanced",
        rating: "⭐ 5.0",
        sessions: "28 Sessions",
        avatar: "👨"
      }

    ],

    "Entrepreneurship": [

      {
        id: 16,
        name: "Komal Sharma",
        level: "Intermediate",
        rating: "⭐ 4.9",
        sessions: "16 Sessions",
        avatar: "👩"
      },

      {
        id: 17,
        name: "Yash Kulkarni",
        level: "Advanced",
        rating: "⭐ 4.8",
        sessions: "20 Sessions",
        avatar: "👨"
      },

      {
        id: 18,
        name: "Aman Joshi",
        level: "Beginner",
        rating: "⭐ 4.7",
        sessions: "9 Sessions",
        avatar: "👨"
      }

    ],
         };

  const learnerList = learners[selectedSkill] || learners["Microsoft Excel"];

  const filteredLearners = learnerList.filter((learner) =>
    learner.name.toLowerCase().includes(search.toLowerCase())
  );
    return (

    <>
      <Navbar />

      <section className="match-section">

        <div className="container">

          <div className="match-header">

            <h2>👥 Learner Match</h2>

            <p>
              AI found the best learners interested in{" "}
              <strong>{selectedSkill}</strong>.
            </p>

          </div>

          <div className="selected-skill">

            <h4>Selected Skill</h4>

            <span>{selectedSkill}</span>

          </div>

          <div className="search-box">

            <input
              type="text"
              placeholder="🔍 Search learners..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          <div className="row g-4 mt-4">

            {filteredLearners.map((learner) => (

              <div className="col-lg-4 col-md-6" key={learner.id}>

                <div className="learner-card">

                  <div className="learner-avatar">
                    {learner.avatar}
                  </div>

                  <h4>{learner.name}</h4>

                  <p className="interest">
                    📚 {selectedSkill}
                  </p>

                  <p className="level">
                    🎯 {learner.level}
                  </p>

                  <p className="rating">
                    {learner.rating}
                  </p>

                  <span>{learner.sessions}</span>

                  <button
                    className="select-btn"
                    onClick={() =>
                      navigate("/sessionplanner", {
                        state: {
                          skill: selectedSkill,
                          learner: learner.name
                        }
                      })
                    }
                  >
                    Select Learner
                  </button>

                </div>

              </div>

            ))}

            {filteredLearners.length === 0 && (

              <div className="text-center mt-5">

                <h4 style={{ color: "white" }}>
                  No learners found for {selectedSkill}.
                </h4>

              </div>

            )}

          </div>

        </div>

      </section>

    </>

  );

}

export default LearnerMatch;