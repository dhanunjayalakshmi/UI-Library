const STYLES = {
  active: "bg-green-100 text-green-700",
  inactive: "bg-gray-200 text-gray-700",
  draft: "bg-yellow-100 text-yellow-700",
};

const Badge = ({ status = "active", label }) => {
  return (
    <span
      className={`inline-block px-3 py-1 text-sm rounded-full ${STYLES[status]}`}
    >
      {label}
    </span>
  );
};

export default Badge;
