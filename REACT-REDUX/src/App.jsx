import React from 'react'
import { Provider } from 'react-redux'
import { store } from './redux/store'
import ToDoContiner from './component/ToDoContiner'

function App() {
  return (
    <div>
      <Provider store={store}>
        <ToDoContiner />
      </Provider>
      
    </div>
  )
}

export default App
