import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './pages/Home/Home'
import Daily from './pages/Daily/Daily'
import Tarot from './pages/Tarot/Tarot'
import Dream from './pages/Dream/Dream'
import Bazi from './pages/Bazi/Bazi'
import Ziwei from './pages/Ziwei/Ziwei'
import Astrology from './pages/Astrology/Astrology'
import Compatibility from './pages/Compatibility/Compatibility'
import LuckyDay from './pages/LuckyDay/LuckyDay'
import Divination from './pages/Divination/Divination'
import AIChat from './pages/AIChat/AIChat'
import FaceReading from './pages/FaceReading/FaceReading'
import PsychTest from './pages/PsychTest/PsychTest'
import Courses from './pages/Courses/Courses'
import Shop from './pages/Shop/Shop'
import Profile from './pages/Profile/Profile'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/daily" element={<Daily />} />
        <Route path="/tarot" element={<Tarot />} />
        <Route path="/dream" element={<Dream />} />
        <Route path="/bazi" element={<Bazi />} />
        <Route path="/ziwei" element={<Ziwei />} />
        <Route path="/astrology" element={<Astrology />} />
        <Route path="/compatibility" element={<Compatibility />} />
        <Route path="/lucky-day" element={<LuckyDay />} />
        <Route path="/divination" element={<Divination />} />
        <Route path="/ai-chat" element={<AIChat />} />
        <Route path="/face-reading" element={<FaceReading />} />
        <Route path="/psych-test" element={<PsychTest />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Layout>
  )
}
