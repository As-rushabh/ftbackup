import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import {
  Box,
  Button,
  Slider,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";

import axios from "axios";
import getCroppedImg from "../../utils/Function";
import { useUploadBase64ImageMutation } from "../../Redux/Apislice/QuestionForm";

const ImageCropUploader = () => {
  const [imageSrc, setImageSrc] = useState(null);
  const [croppedImage, setCroppedImage] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [open, setOpen] = useState(false);
  const [finalImageUrl, setFinalImageUrl] = useState("");
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const onCropComplete = useCallback((_, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);
  const [uploadBase64Image, { isLoading, error: er }] =
    useUploadBase64ImageMutation();
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setCroppedImage(null);
      const reader = new FileReader();
      reader.onload = () => {
        setImageSrc(reader.result);
        setOpen(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCrop = async () => {
    setUploading(true);
    setError("");
    try {
      const base64 = await getCroppedImg(imageSrc, croppedAreaPixels);

      const response = await uploadBase64Image(base64).unwrap();

      setFinalImageUrl(response?.ImageUrl || response);
      setOpen(false);
    } catch (er) {
      console.error("Image upload failed", er);
      setError("Failed to upload image. Please try again.");
    } finally {
      setUploading(false);
    }
  };
  return (
    <>
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        key={finalImageUrl}
      />
      {finalImageUrl && (
        <Box mt={2}>
          <img
            src={finalImageUrl}
            alt="Uploaded"
            style={{ width: 200, borderRadius: "8px" }}
            loading="lazy"
          />
        </Box>
      )}

      <Dialog open={open} fullWidth maxWidth="sm">
        <DialogTitle>Crop Image</DialogTitle>
        <DialogContent>
          <Box sx={{ position: "relative", width: "100%", height: 300 }}>
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={1}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
            />
          </Box>
          <Slider
            value={zoom}
            min={1}
            max={3}
            step={0.1}
            onChange={(e, zoom) => setZoom(zoom)}
            sx={{ mt: 2 }}
          />
        </DialogContent>
        {error && (
          <Box mt={1} color="error.main">
            {error}
          </Box>
        )}

        <DialogActions>
          <Button onClick={() => setOpen(false)} disabled={uploading}>
            Cancel
          </Button>
          <Button onClick={handleCrop} variant="contained" disabled={uploading}>
            {uploading ? "Uploading..." : "Crop & Upload"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ImageCropUploader;
