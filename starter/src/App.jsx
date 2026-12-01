
import './App.css'
import Wel from './welcomepage/welcome.jsx'
import Info from './Info/info.jsx'
import Test from './test/test.jsx'
import Tehno from './Tehno/tehno.jsx'
import Scoala from './scoala/scoala.jsx'
import Resurse from './resurse/resurse.jsx'
import Lucruri3 from './lucruri3/lucruri3.jsx'
import { HashRouter as Router, Routes, Route } from 'react-router-dom'
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/welcomepage" element={<Wel/>}/>
        <Route path="/info" element={<Info/>}/>
        <Route path="/test" element={<Test/>}/>
        <Route path="/tehno" element={<Tehno/>}/>
        <Route path="/scoala" element={<Scoala/>}/>
        <Route path="/lucruri3" element={<Lucruri3/>}/>
        <Route path="/resurse" element={<Resurse/>}/>
      </Routes>
    </Router>
  );
}

export default App
