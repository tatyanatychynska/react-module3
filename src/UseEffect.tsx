// import axios from 'axios';
// import { useEffect, useState } from 'react';

// interface Character {
//   name: string;
//   height: number;
// }

// export default function UseEffectTry() {
//   const [count, setCount] = useState(1);
//   const [person, setPerson] = useState<Character | null>(null);

//   useEffect(() => {
//     console.log('Effect ran!');
//     axios
//       .get(`https://swapi.info/api/people/${count}`)
//       .then((response) => setPerson(response.data));
//   }, [count]);

//   console.log('App rendered!');

//   return (
//     <>
//       <h2>The count is {count}</h2>
//       <button onClick={() => setCount(count + 1)}>Get next character</button>
//       <pre>{JSON.stringify(person, null, 2)}</pre>
//     </>
//   );
// }
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function UseEffectTry() {
  const [count, setCount] = useState(1);
  const [person, setPerson] = useState(null);

  useEffect(() => {
	  // 1. Оголошуємо асинхронну функцію
    async function fetchCharacter() {
      const response = await axios.get(`https://swapi.info/api/people/${count}`);
      setPerson(response.data);
    }
		
		// 2. Викликаємо її одразу після оголошення
    fetchCharacter();
  }, [count]);

  return (
    <>
      <h2>The count is {count}</h2>
      <button onClick={() => setCount(count + 1)}>Get next character</button>
      <pre>{JSON.stringify(person, null, 2)}</pre>
    </>
  );
}
