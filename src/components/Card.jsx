// src/components/Card.jsx
const Card = ({ title, value }) => {
    return (
      <div className="bg-white p-4 shadow-lg rounded-lg">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-2xl">{value}</p>
      </div>
    );
  };
  
  export default Card;
  