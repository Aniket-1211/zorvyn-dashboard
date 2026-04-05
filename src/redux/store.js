import { configureStore } from '@reduxjs/toolkit'
import appReducer from './appSlice'
import { loadState, saveState } from './localStorage.js'

const preloadedState = loadState()

export const store = configureStore({
  reducer: {
    app: appReducer,
  },
  preloadedState,
})

store.subscribe(() => {
  saveState(store.getState())
})
