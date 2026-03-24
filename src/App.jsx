function Hello() {
  return <h3>안녕하세요 React</h3>;
}
function Product({ name, price }) {
  return (
    <div>
      <h3>상품: {name} / 가격: {price}</h3>
    </div>
  );
}
function Pro({ name, age, job }) {
  return (
    <div>
      <h3>이름: {name}</h3>
      <h3>나이: {age}</h3>
      <h3>직업: {job}</h3>
    </div>
  )
}

function Button({ text }) {
  return (
    <div>
      <button>{text}</button>
    </div>
  )
}
function List(props) {
  return (
    <ul>
      {props.items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}
function App() {
  const fruits = ["사과", "바나나", "포도", "딸기"];
  return (
    <div>
      <h1>4주차 과제</h1>
      <hr />
      <Hello />
      <hr />
      <Product name="노트북" price="100만원" />
      <Product name="키보드" price="5만원" />
      <hr />
      <Pro name="이경규" age="23" job="학생" />
      <hr />
      <Button text="로그인" />
      <Button text="회원가입" />
      <Button text="삭제" />
      <hr />
      <List items={fruits} />
    </div>
  )
}


export default App