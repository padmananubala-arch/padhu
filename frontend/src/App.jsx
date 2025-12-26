import { Welcome, Greet, Vit  } from "./components/welcome";
import Workshop from "./components/example";
import {Prop, Web } from "./components/props";
import Count from"./components/counter";
import Form from "./pages/form";
function App(){
  return(
    <>
    <Welcome/>
    <Vit/>
    <Greet/>
    <Workshop/>
    <Prop/>
    <Web/>
    <Count/>
    <Form/>
    </>
  );
}
export default App;


