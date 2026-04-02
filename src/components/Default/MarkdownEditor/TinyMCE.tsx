import { Editor } from '@tinymce/tinymce-react';
import React, { useRef } from 'react';

interface EditorProps {
  value?: string;
  onChange?: (content: string) => void;
}

const TinyMCEEditor: React.FC<EditorProps> = ({ value, onChange }) => {
  const editorRef = useRef<any>(null);
  const log = () => {
    if (editorRef.current) {
      const content = editorRef.current.getContent() as any;
      if (onChange) onChange(content);
    }
  };

  return (
    <Editor
      onInit={(evt, editor) => (editorRef.current = editor)}
      apiKey="qsz4r9dkyrbpaswlc0ekoagfluqlre9aodrc11s887glqrw4"
      init={{
        plugins:
          'anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount checklist mediaembed casechange export formatpainter pageembed linkchecker a11ychecker tinymcespellchecker permanentpen powerpaste advtable advcode editimage advtemplate ai mentions tinycomments tableofcontents footnotes mergetags autocorrect typography inlinecss markdown',
        toolbar:
          'undo redo | blocks fontfamily fontsize forecolor hilitecolor | bold italic underline strikethrough | link image media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat',
        tinycomments_mode: 'embedded',
        browser_spellcheck: true,
        tinycomments_author: 'Author name',
        mergetags_list: [
          { value: 'First.Name', title: 'First Name' },
          { value: 'Email', title: 'Email' },
        ],
        ai_request: (request: any, respondWith: any) =>
          respondWith.string(() => Promise.reject('See docs to implement AI Assistant')),
      }}
      initialValue={value}
      // onEditorChange={log}
      onBlur={log}
    />
  );
};

export default TinyMCEEditor;
