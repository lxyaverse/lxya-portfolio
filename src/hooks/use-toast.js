import { useEffect, useState } from 'react';

let count = 0;
const listeners = [];
let memoryState = [];

function dispatch(toasts) {
  memoryState = toasts;
  listeners.forEach((listener) => listener(memoryState));
}

export function toast({ title, description, duration = 3000 }) {
  const id = String(count++);
  const next = [...memoryState, { id, title, description }];
  dispatch(next);

  setTimeout(() => {
    dispatch(memoryState.filter((item) => item.id !== id));
  }, duration);

  return {
    id,
    dismiss: () => dispatch(memoryState.filter((item) => item.id !== id)),
  };
}

export function useToast() {
  const [toasts, setToasts] = useState(memoryState);

  useEffect(() => {
    listeners.push(setToasts);
    return () => {
      const index = listeners.indexOf(setToasts);
      if (index > -1) listeners.splice(index, 1);
    };
  }, []);

  return {
    toasts,
    toast,
    dismiss: (id) => dispatch(memoryState.filter((item) => item.id !== id)),
  };
}
