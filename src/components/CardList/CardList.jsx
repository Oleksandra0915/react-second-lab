import Card from "../Card/Card";

function CardList({cards}){
  return(
    <div className="flex flex-wrap gap-6 justify-center mt-6">
      {cards.map((card)=>(
        <Card
          key={card.id}
          title={card.title}
          description={card.description}
          image={card.image}
        />
      ))}
    </div>
  );
}

export default CardList;