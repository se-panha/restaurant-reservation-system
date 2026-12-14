const foods = [
  { id: 1, name: "Fried Rice", price: 3.5, category: "Main" },
  { id: 2, name: "Beef Lok Lak", price: 5.0, category: "Main" },
  { id: 3, name: "Spring Rolls", price: 2.5, category: "Appetizer" },
  { id: 4, name: "Iced Coffee", price: 1.75, category: "Drink" },
  { id: 5, name: "Mango Sticky Rice", price: 3.0, category: "Dessert" },
];

export default function FoodsPage() {
  return (
    <main className="p-8">
      <h1 className="mb-4 text-2xl font-bold">Foods</h1>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="py-2">Name</th>
            <th className="py-2">Price</th>
            <th className="py-2">Category</th>
          </tr>
        </thead>
        <tbody>
          {foods.map((food) => (
            <tr key={food.id} className="border-b">
              <td className="py-2">{food.name}</td>
              <td className="py-2">${food.price.toFixed(2)}</td>
              <td className="py-2">{food.category}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
