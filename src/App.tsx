//import { Routes } from "react-router"

import Home from './Page/Home.tsx'
import { Route, Routes } from 'react-router-dom'
import NewEntry from './Page/NewEntry.tsx'
const App = () => {
  return (
    <div>
    
        <Routes>
            <Route path='/' element={<Home />}/>
            
            
            <Route path='/new-entry' element={<NewEntry />} />
            
      </Routes>
    </div>
  )
}

export default App
