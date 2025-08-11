const List = (props) => {
  const category = props.category;
  const itemList = props.items;

  /*const fruits = [
    {id:1, name:"apple", calories: 95}, 
    {id:2, name:"orange", calories: 45}, 
    {id:3, name:"banana", calories: 105}, 
    {id:4, name:"coconut", calories: 159}, 
    {id:5, name:"pineapple", calories: 37}, 
  ];

    const vegetables = [
    {id:6, name:"potatoes", calories: 110}, 
    {id:7, name:"celery", calories: 15}, 
    {id:8, name:"carrots", calories: 25}, 
    {id:9, name:"corn", calories: 63}, 
    {id:10, name:"broccoli", calories: 50}, 
  ];
  */

  //fruits.sort((a, b) => a.name.localeCompare(b.name)); ALPHABETICAL
  //fruits.sort((a, b) => b.name.localeCompare(a.name));  REVERSE ALPHABETICAL
  //fruits.sort((a, b) => a.calories - b.calories); NUMERICAL
  //fruits.sort((a, b) => b.calories - a.calories); REVERSE NUMERICAL

  //const lowCalFruits = fruits.filter(fruit => fruit.calories < 100);
  //const highCalFruits = fruits.filter(fruit => fruit.calories > 100);

  //const listItems = fruits.map(fruit => <li key={fruit.id}>{fruit.name} : &nbsp; {fruit.calories}</li>  );


  //const listItems = lowCalFruits.map(lowCalFruits => <li key={lowCalFruits.id}>{lowCalFruits.name} : &nbsp; {lowCalFruits.calories}</li>  );

  //const listItems = highCalFruits.map(highCalFruits => <li key={highCalFruits.id}>{highCalFruits.name} : &nbsp; {highCalFruits.calories}</li>  );

  const listItems = itemList.map(item => 
  <li key={item.id}>{item.name} :
  &nbsp; {item.calories}</li>)
  
  return (
    <>
      <h3 className="list-category">
        {category}
      </h3>

      <ul className="list-items">
        {listItems}
      </ul>
    </>

  )
}

List.defaultProps = {
  category: "Category",
  items:[]
}

/*
  {fruits.length > 0 && <List items={fruits} category="Fruit"/>}
  {vegetables.length > 0 && <List items={vegetables} category="Vegetables"/>}
*/

export default List