import { useState } from "react";
import Button from "./Button";

const Modal = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button label="Open Modal" onClick={() => setOpen(true)} />

      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-80">
            <h3 className="text-lg font-semibold mb-2">Modal Title</h3>
            <p className="text-gray-600 mb-4">
              This is a reusable modal component.
            </p>
            <button
              className="text-red-500 font-semibold cursor-pointer"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Modal;
