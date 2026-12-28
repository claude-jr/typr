import EditorArea from "./components/EditorArea";

export default function App() {
  return (
    <div className="w-full h-full">
      <EditorArea />
      <button type="button" className="bg-neutral-300 p-2 rounded">Save</button>
    </div>
  );
}
