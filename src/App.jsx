import Card from "./components/Card/Card"
import myPhoto from "./assets/photo_2026-04-07_21-22-43.jpg";

function App(){
  return(
    <Card
      name="Олександра Бєляєва"
      description="Початківець Frontend та UI/UX"
      image={myPhoto}
    />
  );
}

export default App;