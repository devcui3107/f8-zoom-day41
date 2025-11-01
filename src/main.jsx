import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// Redux Lib
import { Provider as ReduxProvider } from 'react-redux'
import store from './store/store.js'

createRoot(document.getElementById('root')).render(
  <ReduxProvider store={store}>
    <App />
  </ReduxProvider>
)
