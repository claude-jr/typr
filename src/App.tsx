import EditorArea from "./components/EditorArea";

export default function App() {
  return (
    <div className="w-screen h-screen flex items-center justify-center bg-amber-50/40">
      <div className="w-full h-full pt-16 pl-19 pr-10">
        <div className="w-full h-full flex flex-col gap-3.5">
          <p className="text-[37px] font-bold tracking-tight">The Value of Peace</p>
          <EditorArea />
        </div>
      </div>
    </div>
  );
}
