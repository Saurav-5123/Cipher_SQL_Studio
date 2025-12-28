export default function ResultTable({ data }) {
  if (data.error) return <p className="error">{data.error}</p>;

  return (
    <table>
      <thead>
        <tr>
          {Object.keys(data[0]).map(col => (
            <th key={col}>{col}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i}>
            {Object.values(row).map((v, j) => (
              <td key={j}>{v.toString()}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
