import './Card.css'

const Card = (props) => {
  return (
    <div className='card_wrapper'>
      <div className='card_container'> 
        <img src={props.image} alt="" />
      </div> 
      <div className='card_text'>
        <h3>{props.text}</h3>
      </div>  
    </div>
  )
}

export default Card