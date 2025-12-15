const Card = ({ title, description }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md max-w-sm">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default Card;
