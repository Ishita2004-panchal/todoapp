import logo from './logo.svg';
import './App.css';
import Todo from './components/Todo'
import Cover from './components/Cover'
import Finish from './components/Finish'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <div className="App">

      {/* <Todo /> */}
      <Routes>
        <Route path='/todo' element={<Todo />} />
        <Route path='/' element={<Cover />} />
        <Route path='/finish' element={<Finish />} />
      </Routes>
      {/* <Cover /> */}
    </div>
  );
}

export default App;
