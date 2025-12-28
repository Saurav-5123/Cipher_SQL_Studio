export const executeQuery = (query) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (!query.toLowerCase().startsWith("select")) {
        resolve({ error: "Only SELECT queries are allowed" });
      } else {
        resolve([
          { id: 1, name: "Alice", active: true },
          { id: 2, name: "Bob", active: true }
        ]);
      }
    }, 1200);
  });
};
