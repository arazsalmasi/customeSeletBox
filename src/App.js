import { useState } from "react";
import CustomSelect from "./components/customeSelect";

function App() {
  const [category, setCategory] = useState("");
  const [options, setOptions] = useState([
    "Education 🎓",
    "Art 🎭",
    "Sport ⚽",
    "Games 🎮",
  ]);

  const handleAddNew = (newItem) => {
    if (options.includes(newItem)) return;

    setOptions((prev) => [...prev, newItem]);
  };

  return (
    <div class="h-screen flex items-center justify-center bg-gray-100">
      <CustomSelect
        label="Category"
        options={options}
        value={category}
        onChange={setCategory}
        onAddNew={handleAddNew}
        placeholder="Choose category"
      />
    </div>
  );
}

export default App;
