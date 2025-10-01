import { useState } from "react";
import Card from "./components/Card";

function App() {
  const [items, setItems] = useState([]);
  const [value, setValue] = useState("");

  const handleAdd = () => {
    if (value.trim() !== "") {
      setItems([...items, value]);
      setValue("");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-2xl font-bold mb-6">My Mini Project</h1>


      <div className="flex gap-6">
        <Card
          title="Card One"
          text="Это первая карточка"
          img="https://via.placeholder.com/300x200"
          modalContent="Контент модального окна для первой карточки"
        />
        <Card
          title="Card Two"
          text="Это вторая карточка"
          img="https://via.placeholder.com/300x200"
          modalContent="Контент модального окна для второй карточки"
        />
      </div>

  
      <div className="mt-8 w-full max-w-md">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="Напишите "
          className="w-full p-2 border rounded-md"
        />
        <ul className="mt-4 space-y-2">
          {items.map((item, i) => (
            <li key={i} className="p-2 bg-white shadow rounded-md">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;

