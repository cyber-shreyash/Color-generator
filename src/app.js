import react from "react"
import ReactDOM from "react-dom/client"
import "./index.css";
import {Heading} from "./components/heading"
import {Input} from "./components/input"
import { createRoot } from "react-dom/client";

const App=()=>{
    return(
        <div>
            <Heading/>
            <Input/>
        </div>
    )
}

const root=document.getElementById("root");
const reactroot=ReactDOM.createRoot(root);
reactroot.render(<App/>);