import Editor from "@monaco-editor/react";

export default function SQLEditor({ value, onChange }) {
  return (
    <Editor
      height="200px"
      language="sql"
      value={value}
      onChange={onChange}
      options={{ minimap: { enabled: false } }}
    />
  );
}
