import CardList from "./components/CardList/CardList";
import {cardsData} from "./data";

function App(){
  return(
    <div>
      <h1>Мої картки</h1>
      <CardList cards={cardsData}/>
    </div>
  );
}

export default App;