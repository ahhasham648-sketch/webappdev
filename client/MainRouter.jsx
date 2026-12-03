import { Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import About from './src/about';
import Contact from './src/contact';
import Education from './src/education';
import Project from './src/project';
import Services from './src/services';
import Signin from './src/signin';
import Signup from './src/signup';
import Messages from './src/messages';
import AdminRoute from './src/auth/AdminRoute';
import Layout from './components/Layout';

const MainRouter = () => {
  return (
    <div>
      <Layout />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/education" element={<Education />} />
        <Route path="/project" element={<Project />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/messages"
          element={
            <AdminRoute>
              <Messages />
            </AdminRoute>
          }
        />
        <Route
          path="*"
          element={
            <main className="auth-page">
              <section className="auth-card">
                <h2>Page not found.</h2>
              </section>
            </main>
          }
        />
      </Routes>
    </div>
  );
};

export default MainRouter;
