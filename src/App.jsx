import Counter from './Components/Counter';
import Greeting from './Components/Greeting';
import './App.css'

function App() {
  return (
      <div>
        <h1>My App</h1>

        <Greeting name={'123'} />
        <Greeting /> {/*  for default */}

        <Counter initial={0} />
    </div>
  );
}

export default App
