"use client";

import React, { useMemo } from "react";
import { FilePond, registerPlugin } from "react-filepond";
import FilePondPluginImagePreview from "filepond-plugin-image-preview";
import FilePondPluginImageCrop from "filepond-plugin-image-crop";
import FilePondPluginImageResize from "filepond-plugin-image-resize";
import FilePondPluginImageTransform from "filepond-plugin-image-transform";
import FilePondPluginFileValidateType from "filepond-plugin-file-validate-type";
import FilePondPluginFileValidateSize from "filepond-plugin-file-validate-size";

import "filepond/dist/filepond.min.css";
import "filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css";

import { getCloudinarySignature } from "@/app/actions";
import { useAuth } from "@/contexts/AuthProvider";
import { toast } from "sonner";

// Register plugins
registerPlugin(
    FilePondPluginImagePreview,
    FilePondPluginImageCrop,
    FilePondPluginImageResize,
    FilePondPluginImageTransform,
    FilePondPluginFileValidateType,
    FilePondPluginFileValidateSize
);

export default function ImageUploader({
    value,
    onChange,
    allowMultiple,
    onRemove,
    aspectRatio = "16:9",
    resizeWidth = 800,
    resizeHeight = 600,
    maxSize = "5MB",
    acceptedTypes = ["image/jpeg", "image/png", "image/webp"],
    className,
    type = "default",
}) {
    const { getToken } = useAuth();

    const pondFiles = useMemo(() => {
        if (!value) return [];
        return [
            {
                source: value,
                options: { type: "local" },
            },
        ];
    }, [value]);
    console.log("Value : ", value);
    return (
        <div className={className}>
            <FilePond
                files={pondFiles}
                allowMultiple={allowMultiple}
                credits={false}

                // Validation
                allowFileSizeValidation={true}
                maxFileSize={maxSize}
                labelMaxFileSizeExceeded="Image is too large"
                labelMaxFileSize={`Maximum file size is ${maxSize}`}

                allowFileTypeValidation={true}
                acceptedFileTypes={acceptedTypes}
                fileValidateTypeLabelExpectedTypes="Only JPG, PNG, or WEBP images are allowed"

                // Image Processing
                imagePreviewHeight={170}
                imageCropAspectRatio={aspectRatio}
                imageResizeTargetWidth={resizeWidth}
                imageResizeTargetHeight={resizeHeight}
                imageResizeMode="cover"
                imageTransformOutputQuality={90}

                // Labels
                labelIdle={`Drag & Drop your image or <span class="filepond--label-action">Browse</span>`}
                labelFileProcessingError="Upload error"
                labelFileProcessingAborted="Upload cancelled"
                labelTapToRetry="Tap to retry"
                labelTapToUndo="Tap to remove"

                // Styles
                stylePanelLayout="compact"
                styleLoadIndicatorPosition="center bottom"
                styleProgressIndicatorPosition="right bottom"
                styleButtonRemoveItemPosition="left bottom"
                styleButtonProcessItemPosition="right bottom"

                // Server Config
                server={{
                    load: (source, load, error, progress, abort, headers) => {
                        fetch(source)
                            .then((res) => res.blob())
                            .then(load)
                            .catch(() => error("Could not load image"));
                    },
                    process: async (fieldName, file, _, load, error, progress) => {
                        try {
                            const sig = await getCloudinarySignature({
                                idToken: await getToken(),
                                type
                            });

                            if (sig.type === "error") {
                                throw new Error(sig.message);
                            }

                            const formData = new FormData();
                            formData.append("file", file);
                            formData.append("api_key", sig.apiKey);
                            formData.append("timestamp", sig.timestamp);
                            formData.append("signature", sig.signature);
                            formData.append("upload_preset", sig.upload_preset);

                            const xhr = new XMLHttpRequest();
                            xhr.open(
                                "POST",
                                `https://api.cloudinary.com/v1_1/${sig.cloudName}/auto/upload`
                            );

                            xhr.upload.onprogress = (e) => {
                                progress(e.lengthComputable, e.loaded, e.total);
                            };

                            xhr.onload = () => {
                                if (xhr.status >= 200 && xhr.status < 300) {
                                    const res = JSON.parse(xhr.responseText);
                                    // Call parent onChange with URL and Public ID
                                    console.log("Image uploaded:", res.secure_url, res.public_id);
                                    onChange(res.secure_url, res.public_id);
                                    load(res.secure_url);
                                } else {
                                    const res = JSON.parse(xhr.responseText);
                                    error(res?.error?.message || "Upload failed");
                                }
                            };

                            xhr.onerror = () => {
                                error("Network error");
                            };

                            xhr.send(formData);
                        } catch (err) {
                            if (process.env.NODE_ENV === "development") {
                                console.error("Upload error:", err);
                            }
                            toast.error(err?.message ?? "Upload faile");
                            error(err?.message ?? "Upload failed");
                        }
                    },
                    remove: (source, load, error) => {
                        // We rely on the parent component to handle logical removal (setting value to null)
                        // But we simulate success here to clear the filepond state
                        if (!allowMultiple) {
                            onRemove && onRemove();
                        } else {
                            onRemove && onRemove(source);
                        }
                        load();
                    }
                }}
                onremovefile={(error, file) => {
                    if (!error && onRemove && allowMultiple) {
                        onRemove();
                    }
                }}
            />
        </div>
    );
}
