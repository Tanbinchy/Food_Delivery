import Card from "./Card";

const CardGrid = ({ foods }) => {
  if (!foods || foods.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500">No foods available</div>
    );
  }

  const pairKV = foods.map((f) => [f.category._id, f.category]);
  const onlyCategoriesObject = [...new Map(pairKV).values()];

  // console.log(pairKV);
  // console.log(onlyCategoriesObject);

  return (
    <main className="max-w-7xl mx-auto px-6 py-16 space-y-12">
      {onlyCategoriesObject.map((category) => {
        const sameCategoryFoods = foods.filter(
          (f) => f.category._id === category._id,
        );
        return (
          <section key={category._id}>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {category.name}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {sameCategoryFoods.map((food) => (
                <Card key={food._id} food={food} />
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
};

export default CardGrid;
