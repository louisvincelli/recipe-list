import React, { useState } from 'react';

//interface or type here
interface AddFruitFormProps {
    addFruit: (fruitName: string) => void;
}

const AddFruitForm: React.FC<AddFruitFormProps> = ({ addFruit }: AddFruitFormProps) => {
  const [fruitName, setFruitName] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (fruitName) {
      addFruit(fruitName);
      setFruitName('');
    }
    // // if (fruitName.trim()) {
    //   addFruit(fruitName.trim());
    //   setFruitName('');
    // }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={fruitName}
        onChange={(e) => setFruitName(e.target.value)}
        placeholder="Enter Item name"
      />
      <button type="submit">Add Item</button>
    </form>
  );
};

export default AddFruitForm;