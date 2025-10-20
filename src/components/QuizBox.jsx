import React, { useEffect, useState } from "react";
import quizData from "../data/quizData";
// TODO: implement an API to fetch variety of quiz questions. (use --> open trivia DB)
function QuizBox() {
  // setState for question indicator
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(null);
  const [randomQuestionIndexArray, setRandomQuestionIndexArray] = useState([]);
  const [currentQuestionNumberIndicator, setCurrentQuestionNumberIndicator] = useState(1);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState({})

  const setQuestionByIndex = () => {
    setCurrentQuestionIndex(
      randomQuestionIndexArray[currentQuestionNumberIndicator - 1]
    );
  };

  const generateRandomQuestionIndexArray = () => {
    console.log(`Intial Array --> ${randomQuestionIndexArray}`);

    const arrayCopy = [];

    while (arrayCopy.length < 5) {
      const randomQuestion = Math.floor(Math.random() * quizData.length);
      console.log(`Random Question index generated --> ${randomQuestion}`);
      if (!arrayCopy.includes(randomQuestion)) arrayCopy.push(randomQuestion);
    }
    setRandomQuestionIndexArray(arrayCopy);
    setCurrentQuestionIndex(arrayCopy[0]);
  };

  useEffect(() => {
    generateRandomQuestionIndexArray();
  }, []);

  console.log(`Random Array --> ${randomQuestionIndexArray}`);

  console.log(
    `Question details -> ${JSON.stringify(quizData[currentQuestionIndex])}`
  );

  const handleNextQuestion = () => {
    setCurrentQuestionNumberIndicator((prev) => (prev < 5 ? prev + 1 : prev));
  };

  const handlePreviousQuestion = () => {
    setCurrentQuestionNumberIndicator((prev) => (prev > 0 ? prev - 1 : prev));
  };

  useEffect(() => {
    if (randomQuestionIndexArray.length === 0) return;

    const idx = randomQuestionIndexArray[currentQuestionNumberIndicator - 1];

    if (idx !== undefined) setQuestionByIndex(idx);
  }, [randomQuestionIndexArray, currentQuestionNumberIndicator]);

  const handleSubmit = () => {
    let currentScore=0;
    for(let i=0; i<5; i++){
      let selectedAnswer = answers[i];
      let quizIdx = randomQuestionIndexArray[i-1]
      let correctAnswer = quizData[quizIdx]?.correctAnswer

      if(selectedAnswer === correctAnswer) {
        currentScore = currentScore+1
      };
    }
    
    console.log(`Score --> ${currentScore}`);
    setScore(currentScore);
  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Header Section */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 sm:p-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <span className="text-indigo-600 font-bold text-xl">
                  {currentQuestionNumberIndicator}
                </span>
              </div>
              <div className="text-white">
                <p className="text-sm opacity-90">Question</p>
                <p className="font-semibold text-lg">{currentQuestionNumberIndicator} of 5</p>
              </div>
            </div>
            <div className="bg-white bg-opacity-20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="text-gray-600 font-bold text-lg">Score: {score}</span>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-6">
            <div className="w-full h-3 bg-white bg-opacity-20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-br from-fuchsia-400 via-fuchsia-600 to-fuchsia-800 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${(currentQuestionNumberIndicator / 5) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Question Section */}
        <div className="p-6 sm:p-10">
          <div className="mb-8">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 leading-tight">
              {quizData[currentQuestionIndex]?.question}
            </h3>
          </div>

          {/* Options */}
          <div className="space-y-4 mb-10">
            {quizData[currentQuestionIndex]?.options.map((option, index) => (
              <label
                key={index}
                className={`flex items-center gap-4 p-5 border-2 border-gray-200 rounded-2xl cursor-pointer hover:border-indigo-300 hover:bg-gray-50 transition-all duration-200 group peer-checked:border-indigo-400 ${answers[currentQuestionNumberIndicator] === option ? "border-indigo-500 bg-indigo-100" : ""}`}
              >
                <input
                  type="radio"
                  name={`ques-${currentQuestionNumberIndicator}`}
                  value={option}
                  checked={answers[currentQuestionNumberIndicator] === option}
                  onChange={() => {
                    setAnswers((prev) => ({...prev, [currentQuestionNumberIndicator]: option}))
                    console.log(`answers --> ${JSON.stringify(answers)}`);
                    
                  }}
                  className="w-5 h-5 accent-blue-600 appearance-none peer"
                />

                <div className="w-7 h-7 border-2 border-gray-300 bg-white rounded-full flex items-center justify-center peer-checked:bg-indigo-600 peer-checked:border-indigo-600 transition-all">
                  {/* Tick mark appears when selected */}
                  <svg
                    className="hidden w-4 h-4 text-white peer-checked:block"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>

                <span className="text-lg sm:text-xl font-medium text-gray-700">
                  {option}
                </span>
              </label>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center pt-6 border-t border-gray-200">
            <div>
              {currentQuestionNumberIndicator > 1 ? (
                <button
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-all duration-200"
                  onClick={handlePreviousQuestion}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </button>
              ) : null}
            </div>

            <div>
              {currentQuestionNumberIndicator < 5 ? (
                <button
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium hover:from-indigo-700 hover:to-purple-700 transition-all duration-200"
                  onClick={handleNextQuestion}
                >
                  Next
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ) : null}
            </div>
          </div>
          
          <div className="flex justify-center mt-4">
            {currentQuestionNumberIndicator === 5 ? (
              <button
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold hover:from-green-600 hover:to-emerald-700 transition-all duration-200"
                onClick={handleSubmit}
              >
                Submit Quiz
              </button>
            ): null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuizBox;
