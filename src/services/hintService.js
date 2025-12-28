export const getHint = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        "Think about filtering rows using a WHERE clause and checking a status column."
      );
    }, 1000);
  });
};
