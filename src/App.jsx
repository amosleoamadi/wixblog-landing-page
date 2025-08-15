import './App.css'
import Header from './Header/Header'
import SubHeader from './SubHeader/SubHeader'
import Title from './Title/Title'
import Card from './Card/Card'

  const CardDisplay = [
    {
      id: 1,
      image: "https://static.wixstatic.com/media/df59d5_cac7f2fd3cf94bd49dfd23705fbd6162~mv2.jpg/v1/fill/w_920,h_518,fp_0.50_0.50,q_90,enc_avif,quality_auto/df59d5_cac7f2fd3cf94bd49dfd23705fbd6162~mv2.jpg",
      text: "Best website builders for small businesses in 2025"
    },
    {
      id: 2,
      image: "https://static.wixstatic.com/media/4b9d2b_0a949d3db2ba4ae5838e465da0ee9f97~mv2.png/v1/fill/w_920,h_518,fp_0.50_0.50,q_95,enc_avif,quality_auto/4b9d2b_0a949d3db2ba4ae5838e465da0ee9f97~mv2.png",
      text: "9 best plumbing website builders for businesses who want more leads"
    },
    {
      id: 3,
      image: "https://static.wixstatic.com/media/4b9d2b_792aeb226c7446bfbac05d225498cc48~mv2.jpg/v1/fill/w_920,h_519,fp_0.50_0.50,q_90,enc_avif,quality_auto/4b9d2b_792aeb226c7446bfbac05d225498cc48~mv2.jpg",
      text: "8 best construction website builders to lay the foundations for success"
    },
    {
      id: 4,
      image: "https://static.wixstatic.com/media/c7e19c_210be2f319ab40eb80fe7b1dafb64256~mv2.png/v1/fill/w_1064,h_599,fp_0.50_0.50,q_95,enc_avif,quality_auto/c7e19c_210be2f319ab40eb80fe7b1dafb64256~mv2.png",
      text: "How to sell art online: the complete guide"
    },
    {
      id: 5,
      image: "https://static.wixstatic.com/media/41e17b_e585bf15a97f4871804d370a419c59a0~mv2.png/v1/fill/w_920,h_518,fp_0.50_0.50,q_95,enc_avif,quality_auto/41e17b_e585bf15a97f4871804d370a419c59a0~mv2.png",
      text: "How to create a service website in 10 steps"
    },
    {
      id: 6,
      image: "https://static.wixstatic.com/media/84b06e_cc42e348006f4ee0957807b0fe5a56db~mv2.png/v1/fill/w_1752,h_988,fp_0.50_0.50,q_95,enc_avif,quality_auto/84b06e_cc42e348006f4ee0957807b0fe5a56db~mv2.png",
      text: "How to make a website to sell products: create your online store for any stuff"
    }
  ]

const DisplayCards = CardDisplay.map((card) => 
  <Card 
  key = {card.id}
  image = {card.image}
  text = {card.text}
  />
);

console.log(DisplayCards);

function App() {
  return (
    <div className='App_container'>
      <Header />
      <SubHeader />
      <Title />
      <article className='card_holder'>
       {
        DisplayCards
       }
      </article>
    </div>
  )
}

export default App
