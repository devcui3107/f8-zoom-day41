import {
  applyMiddleware,
  combineReducers,
  legacy_createStore as createStore,
} from 'redux'
import logger from 'redux-logger'
import { thunk } from 'redux-thunk'
// Reducers
import productReducer from './products/reducer'

const rootReducer = combineReducers({
  product: productReducer,
})

const middlewares = [thunk]

// Chỉ bật Redux Logger ở môi trường dev
if (import.meta.env.MODE === 'development') {
  middlewares.push(logger)
}

const store = createStore(rootReducer, applyMiddleware(...middlewares))

// TRICK
if (import.meta.env.MODE === 'development') {
  window.store = store
}

export default store
