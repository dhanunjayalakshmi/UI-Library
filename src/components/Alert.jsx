const VARIANTS = {
  success: "bg-green-100 text-green-700 border-green-300",
  error: "bg-red-100 text-red-700 border-red-300",
  warning: "bg-yellow-100 text-yellow-700 border-yellow-300",
};

const Alert = ({ type = "success", message }) => {
  return (
    <div className={`border-l-4 p-4 rounded-md ${VARIANTS[type]}`} role="alert">
      <p className="font-medium">{message}</p>
    </div>
  );
};

export default Alert;
