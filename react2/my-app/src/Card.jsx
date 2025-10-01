import { useState } from "react";

export default function Card({ title, text, img, modalContent }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white shadow-lg rounded-xl p-4 w-64">
      <img src={img} alt={title} className="w-full h-40 object-cover rounded-md" />
      <h2 className="text-lg font-bold mt-2">{title}</h2>
      <p className="text-sm text-gray-600">{text}</p>
      <button
        className="mt-3 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
        onClick={() => setOpen(true)}
      >
        Open
      </button>

      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded-lg w-96 relative">
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p>{modalContent}</p>
            <button
              className="mt-4 px-3 py-1 bg-red-500 text-white rounded-md"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
