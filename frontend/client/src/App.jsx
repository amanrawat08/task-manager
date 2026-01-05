 import './App.css' 
import TaskPage from './pages/TaskPage'
import { Provider } from 'react-redux';
import {store} from './store/store';
function App() { 

  return (
    <Provider store={store}> 
        <TaskPage/>
    </Provider>
  )
}

export default App
