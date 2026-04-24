import Button from '../button/Button.jsx'

const Card =({name,email,btnName})=>{
    
    return(
        <div className="card">
            <div className="card-container">
                <h2 className="card-name">{name}</h2>
                <p className="card-email">{email}</p>
                </div>
                <div className="card-button">
                    <Button name={btnName} />
                </div>
            </div>
    )
}
export default Card
