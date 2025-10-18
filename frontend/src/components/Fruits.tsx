import React, { useEffect, useState } from 'react';
import api from "../api.ts";
import AddFruitForm from './AddFruitForm';

type Fruit = {
    name: string;
}

const FruitList = () => {
  const [fruits, setFruits] = React.useState<Fruit[]>([]);

  const fetchFruits = async (): Promise<void> => {
    try {
      const response = await api.get('/fruits');
      //Since API returns { fruits: [{ name: string }] }
      setFruits(response.data.fruits);
    } catch (error) {
      console.error("Error fetching fruits", error);
    }
  };

  const addFruit = async (fruitName: string): Promise<void>=> {
    try {
      await api.post('/fruits', { name: fruitName });
      fetchFruits();  // Refresh the list after adding a fruit
    } catch (error) {
      console.error("Error adding fruit", error);
    }
  };

  useEffect(() => {
    fetchFruits();
  }, []);

  return (
    <div>
      <h2>Recipe Item List</h2>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit.name}</li>
        ))}
      </ul>
      <AddFruitForm addFruit={addFruit} />
    </div>
  );
};

export default FruitList;