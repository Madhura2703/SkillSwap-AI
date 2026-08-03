
import { Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Explore from "./pages/Explore";
import AIMatch from "./pages/AIMatch";
import ExchangeSkills from "./pages/ExchangeSkills";
import Roadmap from "./pages/Roadmap";
import AIChat from "./pages/AIChat";
import SkillSession from "./pages/SkillSession";
import AIInterview from "./pages/AIInterview";
import Profile from "./pages/Profile";
import Setting from "./pages/Setting";
import ForgotPassword from "./pages/ForgotPassword";
import ShareYourSkills from "./pages/ShareYourSkills";
import LearnerMatch from "./pages/LearnerMatch";
import SessionPlanner from "./pages/SessionPlanner";
import MentorSkillSession from "./pages/MentorSkillSession";
import MentorAIAssistant from "./pages/MentorAIAssistant";
import TeachingFeedback from "./pages/TeachingFeedback";
function App() {
  return (
    <Routes>

      <Route path="/" element={<Landing />} />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/aimatch" element={<AIMatch />} />
      <Route path="/exchange" element={<ExchangeSkills />} />
      <Route path="/roadmap" element={<Roadmap />} />
      <Route path="/ai-chat" element={<AIChat />} />
      <Route path="/skill-session" element={<SkillSession />} />
      <Route path="/ai-interview" element={<AIInterview />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Setting />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/share-skills" element={<ShareYourSkills />} />
      <Route path="/learnermatch" element={<LearnerMatch />} />
      <Route path="/sessionplanner" element={<SessionPlanner />} />
      <Route path="/mentor-skillsession" element={<MentorSkillSession />} />
      <Route path="/mentor-ai" element={<MentorAIAssistant />} />
      <Route path="/teaching-feedback" element={<TeachingFeedback />} />
      

    </Routes>
  );
}

export default App;