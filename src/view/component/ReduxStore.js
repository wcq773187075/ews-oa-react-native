import { createStore } from 'redux';

const initialState = {
  customEventData: null,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_CUSTOM_EVENT_DATA':
      return { ...state, customEventData: action.payload };
    default:
      return state;
  }
};

const RequxStore = createStore(reducer);

export default RequxStore;