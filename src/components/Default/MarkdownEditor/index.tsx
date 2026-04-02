'use client';
import JoditEditor from 'jodit-react';
import React, { useMemo, useState } from 'react';

import { KEYPAIR } from '@/types/interfaces';

import CKeditor from './CKEditor';
import TinyMCE from './TinyMCE';

interface MarkdownEditorProps {
  config?: KEYPAIR;
  content: string;
  onChange?: (newContent: string) => void;
}

const MarkdownEditor: React.FC<MarkdownEditorProps> = ({
  config,
  content,
  onChange = () => {
    return;
  },
}) => {
  const [currentEditor, setcurrentEditor] = useState('joedit');

  const editorConfig = useMemo(() => {
    return {
      ...config,
    };
  }, [config]);

  const handleBlur = (newContent: string) => {
    onChange(newContent);
  };

  const handleOptionChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setcurrentEditor(event.target.value);
  };

  return (
    <div>
      <div className="editor-selection" style={{ padding: '1rem 0' }}>
        <label style={{ marginRight: '1rem' }}>
          <input
            type="radio"
            name="editor"
            value="ckedit"
            checked={currentEditor === 'ckedit'}
            onChange={handleOptionChange}
          />{' '}
          Ckeditor
        </label>
        <label style={{ marginRight: '1rem' }}>
          <input
            type="radio"
            name="editor"
            value="tinymce"
            checked={currentEditor === 'tinymce'}
            onChange={handleOptionChange}
          />{' '}
          TinyMCE
        </label>
        <label>
          <input
            type="radio"
            name="editor"
            value="joedit"
            checked={currentEditor === 'joedit'}
            onChange={handleOptionChange}
          />{' '}
          JoEdit
        </label>
      </div>

      {currentEditor === 'joedit' && <JoditEditor value={content} config={editorConfig} onBlur={handleBlur} />}
      {currentEditor === 'ckedit' && <CKeditor value={content} onChange={handleBlur} />}
      {currentEditor === 'tinymce' && <TinyMCE value={content} onChange={handleBlur} />}
    </div>
  );
};

export default MarkdownEditor;
