
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

function AvatarUploadModal({ isOpen, onClose, onUpload, loading }) {
  const { t } = useTranslation();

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
      setError(t("profile.avatar.invalidImage"));
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError(t("profile.avatar.maxSize"));
      return;
    }

    setError("");
    setFile(selectedFile);
  };

  const handleConfirm = async () => {
    if (!file) {
      setError(t("profile.avatar.selectFirst"));
      return;
    }

    await onUpload(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="bg-white w-full max-w-md rounded-2xl p-6">

        <h3 className="text-lg font-bold text-center mb-6">
          {t("profile.avatar.title")}
        </h3>

        <div className="flex flex-col items-center gap-5">

          <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-100">
            {preview ? (
              <img
                src={preview}
                alt={t("profile.avatar.previewAlt")}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                {t("profile.avatar.noImage")}
              </div>
            )}
          </div>

          <label className="cursor-pointer bg-blue-50 text-blue-600 px-5 py-3 rounded-xl">
            {t("profile.avatar.chooseImage")}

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
            {t("profile.avatar.cancel")}
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            disabled={!file || loading}
            className="flex-1 bg-[#2196F3] text-white rounded-xl py-3 disabled:opacity-50"
          >
            {loading
              ? t("profile.avatar.uploading")
              : t("profile.avatar.confirm")}
          </button>

        </div>
      </div>
    </div>
  );
}

export default AvatarUploadModal