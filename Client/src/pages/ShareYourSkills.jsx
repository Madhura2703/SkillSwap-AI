import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/ShareYourSkills.css";

function ShareYourSkills() {

  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Office Tools",
    "Career",
    "Communication",
    "Business"
  ];

  const skills = [

    {
      id: 1,
      icon: "📊",
      name: "Microsoft Excel",
      category: "Office Tools",
      rating: "4.9",
      students: "180 Students Mentored"
    },

    {
      id: 2,
      icon: "📈",
      name: "Power BI",
      category: "Office Tools",
      rating: "4.8",
      students: "120 Students Mentored"
    },

    {
      id: 3,
      icon: "🎯",
      name: "Aptitude Training",
      category: "Career",
      rating: "4.9",
      students: "210 Students Mentored"
    },

    {
      id: 4,
      icon: "📝",
      name: "Resume Building",
      category: "Career",
      rating: "4.8",
      students: "165 Students Mentored"
    },

    {
      id: 5,
      icon: "🎤",
      name: "Public Speaking",
      category: "Communication",
      rating: "4.7",
      students: "95 Students Mentored"
    },

    {
      id: 6,
      icon: "💡",
      name: "Entrepreneurship",
      category: "Business",
      rating: "4.8",
      students: "110 Students Mentored"
    }

  ];

  const filteredSkills = skills.filter((skill) => {

    const matchCategory =
      activeCategory === "All" ||
      skill.category === activeCategory;

    const matchSearch =
      skill.name.toLowerCase().includes(search.toLowerCase());

    return matchCategory && matchSearch;

  });

  return (

    <>
      <Navbar />

      <div className="share-page">

        <div className="share-header">

          <h1>Share Your Skills</h1>

          <p>
            Share your knowledge, inspire learners,
            and become a trusted mentor.
          </p>

        </div>
                        
                        <div className="search-box">

          <input
            type="text"
            placeholder="🔍 Search skills to teach..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        <div className="categories">

          {categories.map((category, index) => (

            <button
              key={index}
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>

          ))}

        </div>

        <div className="row g-4 mt-4">

          {filteredSkills.map((skill) => (

            <div className="col-lg-4 col-md-6" key={skill.id}>

              <div className="skill-card">

                <div className="skill-icon">
                  {skill.icon}
                </div>

                <h4>{skill.name}</h4>

                <p>{`⭐⭐⭐⭐⭐ (${skill.rating})`}</p>

                <span>{skill.students}</span>

                <button
                  className="teach-btn"
                  onClick={() =>
                    navigate("/learnermatch", {
  state: {
    skill: skill.name
  }
})
                    
                
                  }
                >
                  Teach Now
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
            </>
  )
}
             export default ShareYourSkills;