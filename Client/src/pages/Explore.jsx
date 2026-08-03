import Navbar from "../components/Navbar";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Explore.css";

function Explore() {
  const navigate = useNavigate();
const [search, setSearch] = useState("");
const skills = [
  {
    name: "React.js",
    rating: "⭐⭐⭐⭐⭐ (4.9)",
    learners: "120 Learners",
  },
  {
    name: "Java",
    rating: "⭐⭐⭐⭐☆ (4.8)",
    learners: "105 Learners",
  },
  {
    name: "Python",
    rating: "⭐⭐⭐⭐⭐ (4.9)",
    learners: "150 Learners",
  },
  {
    name: "UI / UX Design",
    rating: "⭐⭐⭐⭐☆ (4.8)",
    learners: "90 Learners",
  },
  {
    name: "Node.js",
    rating: "⭐⭐⭐⭐⭐ (4.9)",
    learners: "135 Learners",
  },
  {
    name: "Machine Learning",
    rating: "⭐⭐⭐⭐☆ (4.7)",
    learners: "85 Learners",
  },
];

const filteredSkills = skills.filter((skill) =>
  skill.name.toLowerCase().includes(search.toLowerCase())
);
  

  return (
    <>
      <Navbar />

      <section className="explore-section">

        <div className="container">

          {/* Heading */}

          <div className="explore-header">

            <h2>Explore Skills</h2>

            <p>
              Discover new skills, connect with experts, and start learning.
            </p>


          </div>

          {/* Search */}

          <div className="search-box">

           <input
  type="text"
  placeholder="🔍 Search skills..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

          </div>

          {/* Categories */}

          <div className="categories">

            <button>Programming</button>

            <button>Design</button>

            <button>AI / ML</button>

            <button>Marketing</button>

            <button>Business</button>

          </div>

             <div className="row g-4 mt-4">

  {filteredSkills.map((skill, index) => (

    <div className="col-lg-4 col-md-6" key={index}>

      <div className="skill-card">

        <h4>{skill.name}</h4>

        <p>{skill.rating}</p>

        <span>{skill.learners}</span>

        <button
  onClick={() =>
    navigate("/roadmap", {
      state: { skill: skill.name }
    })
  }
>
  Explore
</button>

      </div>

    </div>

  ))}

  {filteredSkills.length === 0 && (

    <div className="text-center mt-5">

      <h4 style={{ color: "white" }}>
        No skills found.
      </h4>

    </div>

  )}

</div>

        </div>

      </section>

    </>
  );
}

export default Explore;