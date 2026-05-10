import React, { useMemo } from 'react';

const Task4 = ({ strings = ['Cherry', 'Strawberry', 'Kiwi'] }) => {
  const sortedStrings = useMemo(() => {
    return [...strings].sort((a, b) => a.localeCompare(b));
  }, [strings]);

  return <div><h3>Сортировка:</h3> {sortedStrings.join(', ')}</div>;
};

export default Task4;