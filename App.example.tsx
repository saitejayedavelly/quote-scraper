import React from 'react';
import Results from './Results';
import './Results.css';

function App() {
    return (
        <div className="App">
            <Results apiUrl="http://localhost:8080/quotes" />
        </div>
    );
}

export default App;
