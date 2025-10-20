import QuizBox from "./components/QUizbox";

function App() {
  return (
    <>
      <div className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-center py-8 shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">
            Quiz App
          </h1>
          <p className="text-indigo-100 text-lg">
            Test your knowledge
          </p>
        </div>
      </div>
      <QuizBox />
    </>
  );
}

export default App;
