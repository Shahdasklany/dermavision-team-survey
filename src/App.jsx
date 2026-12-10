import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import WelcomePage from './pages/WelcomePage.jsx';
import RespondentPage from './pages/RespondentPage.jsx';
import SectionPage from './pages/SectionPage.jsx';
import ReviewPage from './pages/ReviewPage.jsx';
import QuestionPreviewPage from './dev/QuestionPreviewPage.jsx';
import { SurveyProvider } from './state/SurveyContext.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <SurveyProvider>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/respondent" element={<RespondentPage />} />
        <Route path="/section/:sectionId" element={<SectionPage />} />
        <Route path="/review" element={<ReviewPage />} />
        {import.meta.env.DEV ? <Route path="/dev/questions" element={<QuestionPreviewPage />} /> : null}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SurveyProvider>
  );
}
