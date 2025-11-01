import http from '@/utils/http'
import { GET_LIST, SET_LIST } from './constants'

export const getList = () => {
  return async dispatch => {
    dispatch({
      type: GET_LIST,
    })

    const res = await http.get('/products')
    dispatch(setList(res.data.items))
  }
}

export const setList = payload => {
  return {
    type: SET_LIST,
    payload,
  }
}
