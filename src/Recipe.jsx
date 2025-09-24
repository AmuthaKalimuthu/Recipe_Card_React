
import Header from "./components/Header"
import Info from "./components/Info"
import Footer from "./components/Footer"
import {useState} from 'react'
export default function Recipe({item}){
    const [likes, setLikes] = useState(0);
    const [dislikes, setDislikes] = useState(0);
    
    return(
        <div className="recipe-card">
        <div className="like-dislike-buttons">
            <button className="like-btn" onClick={() => setLikes(likes + 1)}>
                ❤️ Like ({likes})
            </button>
            <button className="dislike-btn" onClick={() => setDislikes(dislikes + 1)}>
                👎 Dislike ({dislikes})
            </button>
        </div>
        <header className="recipe-header">
                <h2>{item.RecipeName}</h2>
                <p>{item.prepTime}</p>
        </header>
       <section className="recipe-details">
                <div className="recipe-info">
                <p>{item.serving}</p>
                <p>{item.difficulty}</p>
                <p>{item.type}</p>
                </div>
                <img
                className="recipe-image"
                src={item.image}
                alt={item.RecipeName}
                />
                
        </section>
        <footer className="recipe-footer">
                <small>{item.chef}</small>
        </footer>
        </div>
    )
}
