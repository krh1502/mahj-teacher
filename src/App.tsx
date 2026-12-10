import { Route, Routes } from 'react-router-dom'
import Layout from '@/components/Layout'
import LessonGate from '@/components/LessonGate'
import ProtectedRoute from '@/components/ProtectedRoute'
import Home from '@/pages/Home'
import Login from '@/pages/Login'
import Signup from '@/pages/Signup'
import ForgotPassword from '@/pages/ForgotPassword'
import Lessons from '@/pages/Lessons'
import Assessment from '@/pages/Assessment'
import LessonOne from '@/pages/lessons/Lesson_1'
import LessonTwo from '@/pages/lessons/Lesson_2'
import LessonThree from '@/pages/lessons/Lesson_3'
import LessonFour from '@/pages/lessons/Lesson_4'
import LessonFive from '@/pages/lessons/Lesson_5'
import NotFound from '@/pages/NotFound'
import Admin from './pages/Admin'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route element={<ProtectedRoute />}>
          <Route path="admin" element={<Admin />} />
          <Route path="lessons" element={<Lessons />} />
          <Route path="assessment" element={<Assessment />} />
          <Route path="lessons/1" element={<LessonGate lesson={1}><LessonOne /></LessonGate>} />
          <Route path="lessons/2" element={<LessonGate lesson={2}><LessonTwo /></LessonGate>} />
          <Route path="lessons/3" element={<LessonGate lesson={3}><LessonThree /></LessonGate>} />
          <Route path="lessons/4" element={<LessonGate lesson={4}><LessonFour /></LessonGate>} />
          <Route path="lessons/5" element={<LessonGate lesson={5}><LessonFive /></LessonGate>} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
