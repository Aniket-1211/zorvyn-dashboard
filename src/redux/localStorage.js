import { defaultAppState } from './appSlice.js'

const STORAGE_KEY = 'zorvyn-app-state'

export const loadState = () => {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY)

    if (!serializedState) {
      return undefined
    }

    const parsedState = JSON.parse(serializedState)

    return {
      app: {
        ...defaultAppState,
        ...parsedState,
      },
    }
  } catch {
    return undefined
  }
}

export const saveState = (state) => {
  try {
    const stateToPersist = {
      role: state.app.role,
      theme: state.app.theme,
      transactions: state.app.transactions,
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToPersist))
  } catch {
    // Ignore localStorage write failures.
  }
}
