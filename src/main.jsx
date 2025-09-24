
import { createRoot } from 'react-dom/client'
import Recipe from './Recipe'
import Data from './components/data.js'
import {useState} from 'react'
import './App.css'
const root=createRoot(document.getElementById('root'))
function Cards(){
    return(
        <>
        <header className="mainhead">Recipe Menu Card</header>
       <div className="mainparent">
       {Data.map((item, index)=>{
        return(
            <Recipe key={index} item={item}/>
        )
       })}
        </div>
        </>
    );
}
function LikeMessage(){
    const [like,likeCount]=useState(0);
    return(
        <div>
            <h2>Like Counter</h2>
            <button onClick={()=>likeCount(like+1)}>{like}</button>
        </div>
    )
}

root.render(<Cards/>);