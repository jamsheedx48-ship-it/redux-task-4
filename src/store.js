import {createStore} from "redux"
import { counterReducer } from "./Reducer/counterReducer"

export const store= createStore(counterReducer)