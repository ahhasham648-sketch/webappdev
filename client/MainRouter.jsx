import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import Layout from './components/Layout';
import AdminRoute from './src/auth/AdminRoute';

// Code splitting: each page is downloaded only when it is first opened,
// so the Home page loads less JavaScript.
const About = lazy(() => import('./src/about'));
const Contact = lazy(() => import('./src/contact'));
const Education = lazy(() => import('./src/education'));
const Project = lazy(() => import('./src/project'));
const Services = lazy(() => import('./src/services'));
const Signin = lazy(() => import('./src/signin'));
const Signup = lazy(() => import('./src/signup'));
const Messages = lazy(() => import('./src/messages'));

const MainRouter = () => {
  return (
    <div>
      <Layout />
      <Suspense fallback={<p className="status-text" role="status">Loading…</p>}>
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
      </Suspense>
    </div>
  );
};

export default MainRouter;
