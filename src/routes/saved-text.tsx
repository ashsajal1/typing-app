import { createFileRoute, Link } from "@tanstack/react-router";
import { Pencil, Trash2, BookOpen, Download, Upload, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { SEO } from '../components/SEO'

type TextType = "all" | "paragraph" | "composition" | "formal-letter" | "informal-letter" | "others";

export const Route = createFileRoute("/saved-text")({
  component: () => (
    <>
      <SEO 
        title="Saved Text"
        description="Access your saved typing practice texts. Review and practice with your previously created or imported content."
        keywords={['saved typing text', 'practice history', 'saved content', 'typing practice library']}
      />
      <RouteComponent />
    </>
  ),
});

function RouteComponent() {
  const [existingData, setExistingData] = useState<
    { id: string; label: string; text: string; type: TextType }[]
  >([]);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [itemToEdit, setItemToEdit] = useState<string | null>(null);
  const [editText, setEditText] = useState<string>("");
  const [editType, setEditType] = useState<TextType>("paragraph");
  const [editLabel, setEditLabel] = useState<string>("");
  const [selectedType, setSelectedType] = useState<TextType>("all");
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    // Retrieve existing data from localStorage
    const existingData = localStorage.getItem("customTextData");
    if (existingData) {
      const data: {
        id: string;
        label: string;
        text: string;
        time: typeof Date;
        type: TextType;
      }[] = JSON.parse(existingData);
      setExistingData(data);
    }
  }, []);

  const deleteData = () => {
    if (itemToDelete) {
      console.log("Deleting data with id:", itemToDelete);
      const dataAfterDeletion = existingData.filter(
        (data) => data.id !== itemToDelete
      );
      console.log(dataAfterDeletion);

      localStorage.setItem("customTextData", JSON.stringify(dataAfterDeletion));
      setExistingData(dataAfterDeletion);
      setItemToDelete(null);
    }
  };

  const editData = () => {
    if (itemToEdit) {
      console.log("Editing data with id:", itemToEdit);
      const dataAfterEdit = existingData.map((data) =>
        data.id === itemToEdit ? { ...data, text: editText, type: editType, label: editLabel } : data
      );
      console.log(dataAfterEdit);

      localStorage.setItem("customTextData", JSON.stringify(dataAfterEdit));
      setExistingData(dataAfterEdit);
      setItemToEdit(null);
      setEditText("");
      setEditLabel("");
      setEditType("paragraph");
    }
  };

  // Export data as JSON file
  const exportToJSON = () => {
    const jsonContent = JSON.stringify(existingData, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `typing-practice-texts-${new Date().toISOString().split('T')[0]}.json`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Import data from JSON file
  const importFromJSON = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const jsonData = JSON.parse(text);

        if (!Array.isArray(jsonData)) {
          alert('Invalid JSON format. Expected an array of objects.');
          return;
        }

        const newData = jsonData
          .filter((item: Record<string, unknown>): item is {id:string; label:string; text:string; type?: TextType} =>
            typeof item.id === 'string' && typeof item.label === 'string' && typeof item.text === 'string')
          .map(item => ({
            id: item.id,
            label: item.label,
            type: (item.type as TextType) || 'paragraph',
            text: item.text,
          }));

        // Merge with existing data, avoiding duplicates
        const mergedData = [...existingData];
        newData.forEach(newItem => {
          if (!mergedData.some(existing => existing.id === newItem.id)) {
            mergedData.push(newItem);
          }
        });

        localStorage.setItem("customTextData", JSON.stringify(mergedData));
        setExistingData(mergedData);
      } catch (err) {
        alert('Failed to parse JSON file.');
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    localStorage.removeItem("customTextData");
    setExistingData([]);
    setShowResetConfirm(false);
  };

  const filteredData = existingData.filter(
    (data) => selectedType === "all" || data.type === selectedType
  );

  return (
    <div className="min-h-screen w-screen overflow-hidden hm-surface pt-12 px-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold hm-text">Custom Text</h1>
          <Link to="/custom-text">
            <button className="hm-btn-outline gap-3">
              Create
            </button>
          </Link>
          <div className="flex gap-2">
            <button 
              onClick={exportToJSON}
              className="hm-btn-outline gap-3"
              disabled={existingData.length === 0}
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export JSON</span>
            </button>
            <label className="hm-btn-outline gap-3 cursor-pointer">
              <Upload className="w-4 h-4" />
              <span className="hidden sm:inline">Import JSON</span>
              <input
                type="file"
                accept=".json"
                className="hidden"
                onChange={importFromJSON}
              />
            </label>
            <button 
              onClick={() => setShowResetConfirm(true)}
              className="hm-btn-outline gap-3"
              disabled={existingData.length === 0}
              style={{ borderColor: '#ef4444', color: '#ef4444' }}
            >
              <RefreshCw className="w-4 h-4" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
          <select 
            className="select select-bordered w-full sm:w-48 hm-surface-2 hm-border hm-text"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value as TextType)}
          >
            <option value="all">All Types</option>
            <option value="paragraph">Paragraph</option>
            <option value="composition">Composition</option>
            <option value="formal-letter">Formal Letter</option>
            <option value="informal-letter">Informal Letter</option>
            <option value="others">Others</option>
          </select>
          <Link to="/guide" className="w-full sm:w-auto">
            <button className="hm-btn-outline gap-3 w-full">
              <BookOpen className="w-4 h-4" />
              View Guide
            </button>
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
        {filteredData.map((data) => (
          <div
            className="hm-card p-4 gap-2 border hm-border rounded-xl"
            key={data.id}
          >
            <div className="w-full">
              <div className="flex items-center justify-between py-3">
                <div className="flex flex-col gap-1">
                  <p className="font-bold hm-text truncate">{data.label.slice(0, 50)}...</p>
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border hm-border ${
                    !data.type || data.type === 'paragraph' ? 'bg-primary/10 text-primary border-primary/20' :
                    data.type === 'composition' ? 'bg-emerald/10 text-emerald-400 border-emerald/20' :
                    data.type === 'formal-letter' ? 'bg-orange/10 text-orange-400 border-orange/20' :
                    data.type === 'informal-letter' ? 'bg-blue/10 text-blue-400 border-blue/20' :
                    'hm-surface-2 hm-text-muted hm-border'
                  }`}>
                    {!data.type ? 'Others' :
                     data.type === 'formal-letter' ? 'Formal Letter' :
                     data.type === 'informal-letter' ? 'Informal Letter' :
                     data.type.charAt(0).toUpperCase() + data.type.slice(1)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <label
                    htmlFor="my_modal_6"
                    className="hm-btn-outline text-xs px-3 py-1.5"
                    style={{ borderColor: '#ef4444', color: '#ef4444' }}
                    onClick={() => setItemToDelete(data.id)}
                  >
                    <Trash2 className="w-3 h-3" />
                  </label>

                  {/* Show dialog here */}
                  <input
                    type="checkbox"
                    id="my_modal_6"
                    className="modal-toggle"
                  />
                  <div className="modal" role="dialog">
                    <div className="modal-box hm-surface-2 border hm-border rounded-xl">
                      <h3 className="text-lg font-bold hm-text mb-2">Confirm Delete!</h3>
                      <p className="py-4 hm-text">
                        Are you sure you want to delete this text?
                      </p>
                      <div className="modal-action">
                        <label htmlFor="my_modal_6" className="hm-btn-outline text-xs">
                          Cancel
                        </label>
                        <label
                          onClick={deleteData}
                          htmlFor="my_modal_6"
                          className="hm-btn-outline text-xs"
                          style={{ borderColor: '#ef4444', color: '#ef4444' }}
                        >
                          Yes, delete
                        </label>
                      </div>
                    </div>

                    <label className="modal-backdrop" htmlFor="my_modal_6">
                      Close
                    </label>
                  </div>
                  <label
                    htmlFor="my_modal_7"
                    className="hm-btn-outline text-xs p-1.5"
                    onClick={() => {
                      setItemToEdit(data.id);
                      setEditText(data.text);
                      setEditType(data.type);
                      setEditLabel(data.label);
                    }}
                  >
                    <Pencil className="w-3 h-3" />
                  </label>
                </div>
              </div>
              <p className="font-light text-sm hm-text-muted">{data.text.slice(0, 150)}...</p>
            </div>
            <div className="flex w-full items-center justify-between gap-2">
              <Link
                to="/practice"
                className="hm-btn-primary w-full gap-2 text-center"
                search={{ 
                  savedTextId: parseInt(data.id),
                  eclipsedTime: 0,
                  topic: data.type || 'paragraph'
                }}
              >
                Practice
              </Link>
            </div>
          </div>
        ))}
      </div>

      <input type="checkbox" id="my_modal_7" className="modal-toggle" />

      {itemToEdit && (
        <div className="modal" role="dialog">
          <div className="modal-box hm-surface-2 border hm-border rounded-xl p-6">
            <h3 className="text-lg font-bold hm-text mb-4">Edit Text</h3>
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium hm-text mb-2">Title</label>
                <input
                  type="text"
                  className="input input-bordered w-full hm-surface-2 hm-border hm-text"
                  value={editLabel}
                  onChange={(e) => setEditLabel(e.target.value)}
                  placeholder="Enter title for your text"
                />
              </div>
              <div>
                <label className="block text-sm font-medium hm-text mb-2">Text Type</label>
                <select 
                  className="select select-bordered w-full hm-surface-2 hm-border hm-text"
                  value={editType}
                  onChange={(e) => setEditType(e.target.value as TextType)}
                >
                  <option value="paragraph">Paragraph</option>
                  <option value="composition">Composition</option>
                  <option value="formal-letter">Formal Letter</option>
                  <option value="informal-letter">Informal Letter</option>
                  <option value="others">Others</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium hm-text mb-2">Text Content</label>
                <textarea
                  className="textarea h-96 textarea-bordered w-full hm-surface-2 hm-border hm-text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
              </div>
            </div>
            <div className="modal-action flex justify-end gap-2 pt-4">
              <button className="hm-btn-outline gap-2" onClick={() => setItemToEdit(null)}>
                Cancel
              </button>
              <button className="hm-btn-primary gap-2" onClick={editData}>
                Save
              </button>
            </div>
          </div>
          <label className="modal-backdrop" onClick={() => setItemToEdit(null)}>
            Close
          </label>
        </div>
      )}

      {/* Reset Confirmation Modal */}
      <input
        type="checkbox"
        id="reset_modal"
        className="modal-toggle"
        checked={showResetConfirm}
        onChange={(e) => setShowResetConfirm(e.target.checked)}
      />
      <div className="modal" role="dialog">
        <div className="modal-box hm-surface-2 border hm-border rounded-xl p-6">
          <h3 className="text-lg font-bold hm-text mb-2">Reset All Texts</h3>
          <p className="py-4 hm-text">
            Are you sure you want to delete all saved texts? This action cannot be undone.
          </p>
          <div className="modal-action flex justify-end gap-2 pt-4">
            <button 
              className="hm-btn-outline gap-2"
              onClick={() => setShowResetConfirm(false)}
            >
              Cancel
            </button>
            <button
              onClick={handleReset}
              className="hm-btn-outline gap-2"
              style={{ borderColor: '#ef4444', color: '#ef4444' }}
            >
              Yes, Reset All
            </button>
          </div>
        </div>
        <label className="modal-backdrop" onClick={() => setShowResetConfirm(false)}>
          Close
        </label>
      </div>
    </div>
  );
}
