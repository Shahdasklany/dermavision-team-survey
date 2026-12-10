import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { questionId } from '../data/surveyData.js';
import { createInitialState, surveyReducer } from './surveyReducer.js';
import {
  deleteAllDrafts,
  deleteDraft,
  draftSlug,
  loadDraft,
  readDraftIndex,
  removeLegacyDraft,
  saveDraft,
} from './storage.js';

const SurveyContext = createContext(null);

export function SurveyProvider({ children }) {
  // بنبدأ دايمًا فاضيين. مفيش مسودة بتتحمّل لوحدها، عشان محدش يلاقي إجابات
  // مش بتاعته. التحميل بيحصل بس لما المستخدم يختار «كمّل المسودة».
  const [state, dispatch] = useReducer(surveyReducer, undefined, createInitialState);

  useEffect(() => {
    removeLegacyDraft();
  }, []);

  useEffect(() => {
    saveDraft(state);
  }, [state]);

  const drafts = useMemo(() => readDraftIndex(), [state.updatedAt]);

  const value = useMemo(
    () => ({
      state,
      drafts,
      setRespondentField: (field, fieldValue) =>
        dispatch({ type: 'respondent/field', field, value: fieldValue }),
      setAnswer: (question, answer) =>
        dispatch({ type: 'answers/set', id: questionId(question), value: answer }),

      /** تحميل مسودة محفوظة بالاسم اللي اختاره المستخدم */
      resumeDraft: (slug) => {
        const draft = loadDraft(slug);
        if (!draft) return false;
        dispatch({ type: 'draft/load', draft });
        return true;
      },

      /** استبيان جديد للمستجيب الحالي: بيمسح مسودته هو بس */
      startFresh: () => {
        const slug = draftSlug(state.respondent.name);
        if (slug) deleteDraft(slug);
        dispatch({ type: 'reset' });
      },

      /** تنضيف الجهاز بالكامل (لما الجهاز يكون مشترك) */
      startFreshAll: () => {
        deleteAllDrafts();
        dispatch({ type: 'reset' });
      },

      reset: () => dispatch({ type: 'reset' }),
    }),
    [state, drafts]
  );

  return <SurveyContext.Provider value={value}>{children}</SurveyContext.Provider>;
}

export function useSurvey() {
  const context = useContext(SurveyContext);
  if (!context) throw new Error('useSurvey لازم يُستخدم جوه SurveyProvider');
  return context;
}
