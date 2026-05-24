import './App.css';
import W from './nevbar/abc';
import G from './nevbar/tmc';
import P from './nevbar/props';


function App() {
  let name = "mallikarjun alyal";

  return (
    <>
      <div className="container">
        <h1>hello {name} how are you ?</h1>
        <p>I am learning React</p>

        <W />
        <G />
      </div>
      <div>
        <P user="alyal" />
      </div>
    </>
  );
}

export default App;