const BurgerStack = ({ ingredients, removeFromBurger }) => {
  return (
    <ul>
      {ingredients.length === 0 ? (
        <li style={{ opacity: 0.6 }}>Your burger is empty</li>
      ) : (
        ingredients.map((ingredient, idx) => (
          <li key={idx} style={{ backgroundColor: ingredient.color }}>
            <span>{ingredient.name}</span>
            <button onClick={() => removeFromBurger(idx)}>X</button>
          </li>
        ))
      )}
    </ul>
  );
};

export default BurgerStack;

