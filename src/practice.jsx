import React from "react";

function Practice({ categories, setSelectedCategory }) {

export const fruits = [
  { id: 1, name: "Apple", calories: 95, price: 1.2 },
  { id: 2, name: "Orange", calories: 62, price: 0.8 },
  { id: 3, name: "Banana", calories: 105, price: 0.5 },
  { id: 4, name: "Coconut", calories: 354, price: 2.5 },
  { id: 5, name: "Pineapple", calories: 452, price: 3 },
  { id: 6, name: "Strawberry", calories: 4, price: 0.2 },
  { id: 7, name: "Mango", calories: 201, price: 1.5 },
  { id: 8, name: "Grapes", calories: 62, price: 2 },
  { id: 9, name: "Blueberry", calories: 1, price: 3 },
  { id: 10, name: "Watermelon", calories: 85, price: 4 },
];

export const vegetables = [
  { id: 11, name: "Carrot", calories: 41, price: 0.6 },
  { id: 12, name: "Broccoli", calories: 55, price: 1.2 },
  { id: 13, name: "Spinach", calories: 23, price: 0.8 },
  { id: 14, name: "Cauliflower", calories: 25, price: 1.5 },
  { id: 15, name: "Potato", calories: 77, price: 0.4 },
  { id: 16, name: "Tomato", calories: 18, price: 0.5 },
  { id: 17, name: "Cucumber", calories: 16, price: 0.7 },
  { id: 18, name: "Bell Pepper", calories: 31, price: 1 },
  { id: 19, name: "Onion", calories: 40, price: 0.3 },
  { id: 20, name: "Garlic", calories: 4, price: 0.2 },
];

export const otherItems = [
  { id: 21, name: "Bread", calories: 265, price: 2 },
  { id: 22, name: "Rice", calories: 130, price: 1 },
  { id: 23, name: "Milk", calories: 42, price: 1.5 },
  { id: 24, name: "Cheese", calories: 402, price: 3 },
  { id: 25, name: "Egg", calories: 68, price: 0.2 },
  { id: 26, name: "Yogurt", calories: 59, price: 1 },
  { id: 27, name: "Butter", calories: 717, price: 2.5 },
  { id: 28, name: "Chocolate", calories: 546, price: 2 },
  { id: 29, name: "Nuts", calories: 607, price: 4 },
  { id: 30, name: "Honey", calories: 304, price: 5 },
];

// Array of categories
export const categories = [
  { title: "Fruits", items: fruits },
  { title: "Vegetables", items: vegetables },
  { title: "Other Items", items: otherItems },
];


  const items = itemsToRender.map(item ) => 
   <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.calories}</td>
                  <td className="d-flex justify-content-between align-items-center">
                    <span>${item.price}</span>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary me-2"
                      onClick={() => setCart([...cart, item])}
                    >
                      Add To Card
                    </button>
                  </td>
                </tr>
    return (
      <button>{cat.tile}</button>
    )
  
  return (
      <tbody>
              {itemsToRender.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.calories}</td>
                  <td className="d-flex justify-content-between align-items-center">
                    <span>${item.price}</span>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary me-2"
                      onClick={() => setCart([...cart, item])}
                    >
                      Add To Card
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
  );
}

export default Practice;
