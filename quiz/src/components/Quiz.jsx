import { useState } from 'react';

function Quiz () {
    const [userAnswer, setUserAnswer] = useState("");
    const [result, setResult] = useState("");

    const handleUserAnswer = (e) => {
        setUserAnswer(e.target.value);
    };
    const checkAnswer = (answer) => {
       setResult(Number(answer) !== 8  ? "try again!" : "Correct!");
    };
    
    return (
        <>
            <h1>Math Quiz!</h1>
            <h2> Question 1 of 3</h2>

            <div>
                <p>5 + 3 = ?</p>
            </div>
            <div>
                <input type="number" value={userAnswer} onChange={handleUserAnswer} placeholder="Your answer"/>
            </div>
            <div>
                <button onClick={() => checkAnswer(userAnswer)}>submit</button>
                <p>{result}</p>
            </div>
            
        </>
    )
    
}
export default Quiz;