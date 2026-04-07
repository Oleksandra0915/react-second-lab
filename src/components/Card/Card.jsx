const Card = ({ name, description, image })=>{
  return(
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white rounded-2xl shadow-lg w-80 overflow-hidden">
        <div className="h-20 bg-blue-400"></div>
        <div className="-mt-10 flex justify-center">
          <img
            src={image}
            alt={name}
            className="w-24 h-24 rounded-full border-4 border-white shadow-md object-cover"
          />
        </div>
        <div className="text-center p-6">
          <h2 className="text-xl font-semibold text-gray-800">{name}</h2>
          <p className="text-gray-600 text-sm mt-2 mb-4">{description}</p>
          <button
            onClick={()=>alert(name)}
            className="bg-blue-500 text-white px-6 py-2 rounded-full font-medium shadow hover:bg-blue-600 transition"
          >
            Дізнатися більше
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;