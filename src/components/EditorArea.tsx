import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { BulletList, OrderedList, ListItem } from "@tiptap/extension-list";

export default function EditorArea() {
  const editor = useEditor({
    extensions: [StarterKit, BulletList, OrderedList, ListItem],
    content: `<p>Hello World!</p>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam, sed vero? Quibusdam earum, voluptatum recusandae ut alias facere beatae dolorum sequi totam numquam obcaecati laudantium repellat eius accusantium officia ea.
              </p>`,
  });

  return <EditorContent className="text-xl" editor={editor} spellCheck={false} />;
}
