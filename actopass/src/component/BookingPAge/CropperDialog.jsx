import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Slider,
  Button,
} from "@mui/material";
import getCroppedImg from "../../utils/Function";



const CropperDialog = ({
  image,
  open,
  onClose,
  onCropComplete,
  aspect = 1,
  }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [loading, setLoading] = useState(false);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const onCropCompleteHandler = useCallback((_, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);
  const handleCrop = async () => {
    setLoading(true);
    try {
      const base64 = await getCroppedImg(image, croppedAreaPixels);
      onCropComplete(base64);
      onClose();
      
    } catch (error) {
      console.error("Cropping failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Crop Image</DialogTitle>
      <DialogContent sx={{ position: "relative", height: 400 }}>
        <Cropper
          image={image}
          crop={crop}
          zoom={zoom}
          aspect={aspect}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={onCropCompleteHandler}
        />
        <Slider
          value={zoom}
          min={1}
          max={3}
          step={0.1}
          onChange={(e, val) => setZoom(val)}
          valueLabelDisplay="auto"
          sx={{ mt: 2 }}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} aria-label="Cancel image crop">
          Cancel
        </Button>
        <Button
          onClick={handleCrop}
          variant="contained"
          aria-label="Crop and upload image"
        >
          {loading ? "Processing..." : "Crop & Upload"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CropperDialog;
