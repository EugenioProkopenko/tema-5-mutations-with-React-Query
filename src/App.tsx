import axios from 'axios';
import './App.css';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

interface Todo {
  title: string;
  completed: boolean;
}

function App() {
  const [inputValue, setInputValue] = useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };
  // 2. Використовуємо хук
  const mutation = useMutation({
    mutationFn: async (newTodo: Todo) => {
      const res = await axios.post(
        'https://jsonplaceholder.typicode.com/todo',
        newTodo
      );
      return res.data;
    },
    onSuccess: () => {
      console.log('Todo added successfully');
    },
  });

  const handleCreateTodo = () => {
    // 3. Викликаємо mutate для того щоб виконати HTTP-запит
    mutation.mutate({
      title: 'My new todo',
      completed: false,
    });
  };

  return (
    <>
      <input type="text" value={inputValue} onChange={handleChange} />
      <p>{inputValue}</p>

      <button onClick={handleCreateTodo}>Create Todo</button>
      {mutation.isPending && <div>Adding todo...</div>}
      {mutation.isError && <div>An error occurred</div>}
      {mutation.isSuccess && <div>Todo added!</div>}
    </>
  );
}

export default App;
