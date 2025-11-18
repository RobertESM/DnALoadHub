import { FileUpload } from "../file-upload";

export default function FileUploadExample() {
  return (
    <div className="max-w-3xl p-8">
      <h3 className="text-xl font-light mb-8">File Upload Component</h3>
      <FileUpload
        onFilesSelected={(files) => console.log("Files selected:", files.map(f => f.name))}
        accept=".csv,.xlsx,.json"
      />
    </div>
  );
}
