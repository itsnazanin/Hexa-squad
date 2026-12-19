
import { useEffect, useMemo, useState } from "react";

function AvatarUploadModal({
  isOpen,
  onClose,
  onUpload,
  loading
}) {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");


  const preview = useMemo(() => {
    if (!file) return "";

    return URL.createObjectURL(file);
  }, [file]);

  useEffect(() => {
    if (!preview) return;

    return () => {
      URL.revokeObjectURL(preview);
    };
  }, [preview]);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;


    if (!selectedFile.type.startsWith("image/")) {
      setError("لطفاً یک فایل تصویری انتخاب کنید.");
      return;
    }


    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("حجم عکس نباید بیشتر از ۵ مگابایت باشد.");
      return;
    }

    setError("");
    setFile(selectedFile);
  };

  const handleConfirm = async () => {
    if (!file) {
      setError("ابتدا یک عکس انتخاب کنید.");
      return;
    }

    
      await onUpload(file);

  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="bg-white w-full max-w-md rounded-2xl p-6">

        <h3 className="text-lg font-bold text-center mb-6">
          تغییر عکس پروفایل
        </h3>

        <div className="flex flex-col items-center gap-5">


          <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-100">
            {preview ? (
              <img
                src={preview}
                alt="پیش‌نمایش عکس"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                عکس انتخاب نشده
              </div>
            )}
          </div>


          <label className="cursor-pointer bg-blue-50 text-blue-600 px-5 py-3 rounded-xl">
            انتخاب عکس

            <input
              type="file"
              accept="image/*"
              hidden
              onChange={handleFileChange}
            />
          </label>


          {error && (
            <p className="text-sm text-red-500 text-center">
              {error}
            </p>
          )}

        </div>


        <div className="flex gap-3 mt-8">

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="flex-1 border rounded-xl py-3 disabled:opacity-50"
          >
            انصراف
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            disabled={!file || loading}
            className="flex-1 bg-[#2196F3] text-white rounded-xl py-3 disabled:opacity-50"
          >
            {loading ? "در حال آپلود..." : "تأیید"}
          </button>

        </div>

      </div>
    </div>
  );
}

export default AvatarUploadModal;
