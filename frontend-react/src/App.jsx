import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import RetrievePage from './pages/RetrievePage';
import CreatePage from './pages/CreatePage';
import UpdatePage from './pages/UpdatePage';

function App() {
    const [exercises, setExercises] = useState([]);
    const [exerciseToUpdate, setExerciseToUpdate] = useState();

    return (
        <div className='app'>
            <header>
                <h1>Fitness Tracker</h1>
                <p>Get Those Gains!</p>
            </header>
            <Router>
                <nav className='app-nav'>
                    <Link to='/'>Home</Link>
                    <Link to='/create'>Create</Link>
                </nav>
                <main>
                    <Routes>
                        <Route path='/' element={<RetrievePage exercises={exercises} setExercises={setExercises} setExerciseToUpdate={setExerciseToUpdate} />}></Route>
                        <Route path='/create' element={<CreatePage />}></Route>
                        <Route path='/update' element={<UpdatePage exerciseToUpdate={exerciseToUpdate}/>}></Route>
                    </Routes>
                </main>
            </Router>
            <footer>
                <p>&copy; 2025 Kristin Christensen</p>
            </footer>
        </div>
    )
}

export default App;
