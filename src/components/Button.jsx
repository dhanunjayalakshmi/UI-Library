const Button = ({ label, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition cursor-pointer"
    >
      {label}
    </button>
  );
};

export default Button;
