const ShowcaseCard = ({ title, children }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition h-full">
      <h3 className="text-base font-semibold mb-4 text-gray-800">{title}</h3>

      <div className="space-y-2">{children}</div>
    </div>
  );
};

export default ShowcaseCard;
