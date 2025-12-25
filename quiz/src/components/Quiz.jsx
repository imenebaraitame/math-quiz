import { useState } from 'react';

function Quiz () {
    const questions = [
        { question: "5 + 3", answer: 8},
        { question: "9 - 4", answer: 5},
        { question: "7 + 2", answer: 9}
    ];
    const [currentIndex, setCurrentIndex] = useState(0);
    const [userAnswer, setUserAnswer] = useState("");
    const [feedback, setFeedback] = useState("");
    

    const handleUserAnswer = (e) => {
        setUserAnswer(e.target.value);
    };
    const handleSubmit = () => {
        const correctAnswer = questions[currentIndex].answer;
        if (Number(userAnswer) === correctAnswer) {
            setFeedback("Correct!");

            // Move to next question 
            setTimeout(() => {
                setFeedback("");
                setUserAnswer("");
                setCurrentIndex(prev => prev + 1);
            }, 1000);
        } else {
            setFeedback("Try again!");
        }
    };

    if (currentIndex >= questions.length) {
        return <h2> Quiz finished! Well done!</h2>;
    }

    
    return (
        <>
            <h1>Math Quiz!</h1>
            <h2> Question 1 of 3</h2>
            
            <div>
               <p>{questions[currentIndex].question} = ?</p>
            </div>
            <div>
                <input type="number" value={userAnswer} onChange={handleUserAnswer} placeholder="Your answer"/>
            </div>
            <div>
                <button onClick={handleSubmit}>submit</button>
                <p>{feedback}</p>
            </div>
            
        </>
    )
    
}
export default Quiz;