import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from 'ckeditor5-custom-build/build/ckeditor';
import React, { useEffect } from 'react';

interface EditorProps {
  value?: string;
  onChange?: (content: string) => void;
}
const EditorClass = ClassicEditor.Editor as unknown as { create(...args: any[]): Promise<any> };
const Editor: React.FC<EditorProps> = ({ value, onChange }) => {
  useEffect(() => {
    // Optional: Initialize CKEditor with custom configuration
    // ClassicEditor.builtinPlugins.push(ImageUpload);
    // ClassicEditor.builtinPlugins.push(Table);
    // ClassicEditor.create(document.querySelector('#editor'), {
    //   // Your configuration options here
    // });
  }, []);

  return (
    <div>
      <CKEditor
        editor={EditorClass}
        data={value}
        config={{}}
        onChange={(event, editor) => {
          const content = editor.getData();
          if (onChange) {
            onChange(content);
          }
        }}
      />
      <style>
        {`.ck-editor__editable_inline {
            min-height: 400px;
        }`}
      </style>
    </div>
  );
};

export default Editor;
