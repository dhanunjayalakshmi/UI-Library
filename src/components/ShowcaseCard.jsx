const ShowcaseCard = ({ title, children }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
};

export default ShowcaseCard;
