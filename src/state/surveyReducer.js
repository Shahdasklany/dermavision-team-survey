export function createInitialState() {
  return {
    respondent: { name: '', role: '' },
    answers: {},
    updatedAt: null,
  };
}

export function surveyReducer(state, action) {
  switch (action.type) {
    case 'respondent/field':
      return {
        ...state,
        respondent: { ...state.respondent, [action.field]: action.value },
        updatedAt: new Date().toISOString(),
      };

    case 'answers/set': {
      const answers = { ...state.answers };
      if (action.value === undefined) delete answers[action.id];
      else answers[action.id] = action.value;
      return { ...state, answers, updatedAt: new Date().toISOString() };
    }

    case 'draft/load':
      return {
        respondent: { ...action.draft.respondent },
        answers: { ...action.draft.answers },
        updatedAt: action.draft.updatedAt ?? null,
      };

    case 'reset':
      return createInitialState();

    default:
      return state;
  }
}
