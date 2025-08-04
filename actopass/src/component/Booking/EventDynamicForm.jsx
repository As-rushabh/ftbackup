import React, { useState, useEffect } from "react";
import {
  TextField,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  MenuItem,
  Select,
  Button,
  Typography,
  Box,
  Grid,
} from "@mui/material";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import PersonIcon from "@mui/icons-material/Person";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import SubjectIcon from "@mui/icons-material/Subject";
import { useDispatch } from "react-redux";
import axios from "axios";
import CropperDialog from "./CropperDialog";
import { updateFormImage } from "../../Redux/Slice/eventFormSlice";
import { useUploadBase64ImageMutation } from "../../Redux/Apislice/QuestionForm";

const EventDynamicForm = ({
  questions = [],
  onSubmit,
  formData,
  setFormData,
  onValidate,
}) => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const [showCropper, setShowCropper] = useState(false);
  const [cropImage, setCropImage] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState(null);
  const [currentImageQuestionId, setCurrentImageQuestionId] = useState(null);
  const [selectedFileNames, setSelectedFileNames] = useState({});
  const dispatch = useDispatch();

  const [uploadBase64Image, { isLoading, error }] =
    useUploadBase64ImageMutation();
  const handleImageSelect = (e, index, questionId) => {
    const file = e.target.files[0];
    if (!file) return;

    // Save the file name
    setSelectedFileNames((prev) => ({
      ...prev,
      [`${index}_${questionId}`]: file.name,
    }));

    const reader = new FileReader();
    reader.onload = () => {
      setCropImage(reader.result);
      setCurrentImageIndex(index);
      setCurrentImageQuestionId(questionId);
      setShowCropper(true);
    };
    reader.readAsDataURL(file);
  };

  const handleCropDone = async (croppedBase64) => {
    try {
      const pureBase64 = croppedBase64.split(",")[1];
      const response = await uploadBase64Image(pureBase64).unwrap();

      const imageUrl = response?.ImageUrl || response;

      dispatch(
        updateFormImage({
          index: currentImageIndex,
          questionId: currentImageQuestionId,
          imageUrl,
        })
      );
      setFormData((prev) => {
        const updated = [...prev];
        updated[currentImageIndex][currentImageQuestionId] = imageUrl;
        return updated;
      });

      setShowCropper(false);
    } catch (err) {
      console.error("Image upload failed ❌", err);
    }
  };
  useEffect(() => {
    if (onValidate) {
      onValidate.current = () => {
        return validateForm();
      };
    }
  }, [formData, questions, onValidate]);

  const handleChange = (index, id, value) => {
    setFormData((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [id]: value };
      return updated;
    });
  };

  const handleCheckboxChange = (index, id, option) => {
    const selected = formData[index][id] || [];
    const updated = selected.includes(option)
      ? selected.filter((o) => o !== option)
      : [...selected, option];
    handleChange(index, id, updated);
  };

  const handleFileChange = (index, id, file) => {
    handleChange(index, id, file);
  };
  const validateForm = () => {
    for (let i = 0; i < formData.length; i++) {
      for (let q of questions) {
        if (q.RequiredOrNot) {
          const value = formData[i][q.EventMaster_Questionid];

          // Check if required field is empty or invalid
          if (
            value === undefined ||
            value === null ||
            (typeof value === "string" && value.trim() === "") ||
            (Array.isArray(value) && value.length === 0)
          ) {
            setSnackbarMessage(
              `Please fill the required field: "${q.Question}" for User ${
                i + 1
              }`
            );
            setSnackbarOpen(true);
            return false; // Stop validation and block submit
          }
        }
      }
    }
    return true; // All required fields valid
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") return;
    setSnackbarOpen(false);
  };
  const hideIconQuestions = ["gender", "age", "state", "birthdate"];
  return (
    <>
      <Box>
        {formData.map((data, index) => (
          <Box
            key={index}
            sx={{
              border: "1px dashed #7bb5f0",
              borderRadius: "12px",
              p: 4,
              mb: 5,
              // boxShadow: "0 4px 10px rgba(25, 118, 210, 0.15)",
              // backgroundColor: "#f5f9ff",
            }}
          >
            <Typography
              variant="h5"
              sx={{
                mb: 3,
                display: "flex",
                alignItems: "center",
                color: "#0d47a1",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "1.2px",
                borderBottom: "1px double #1565c0",
                paddingBottom: "6px",
              }}
            >
              <PersonIcon sx={{ mr: 1, fontSize: "28px" }} />
              User {index + 1}
            </Typography>

            <Grid container spacing={3}>
              {questions.map((q) => (
                <Grid
                  item
                  size={{ xs: 12, md: 6 }}
                  key={q.EventMaster_Questionid}
                >
                  <FormControl
                    fullWidth
                    required={q.RequiredOrNot}
                    sx={{ mb: 1 }}
                  >
                    <FormLabel
                      sx={{
                        mb: 1,
                        display: "flex",
                        alignItems: "center",
                        fontWeight: "600",
                        color: "#1565c0",
                        fontSize: "1.1rem",
                      }}
                    >
                      {!hideIconQuestions.includes(
                        q.Question.toLowerCase().trim()
                      ) && (
                        <>
                          {q.InputType === "text" && (
                            <SubjectIcon
                              fontSize="small"
                              sx={{ mr: 1, color: "#1976d2" }}
                            />
                          )}
                          {q.InputType === "radio" && (
                            <Radio
                              fontSize="small"
                              sx={{ mr: 1, color: "#1976d2" }}
                            />
                          )}
                          {q.InputType === "checkbox" && (
                            <CheckBoxIcon
                              fontSize="small"
                              sx={{ mr: 1, color: "#1976d2" }}
                            />
                          )}
                          {q.InputType === "date" && (
                            <CalendarMonthIcon
                              fontSize="small"
                              sx={{ mr: 1, color: "#1976d2" }}
                            />
                          )}
                          {q.InputType === "file" && (
                            <UploadFileIcon
                              fontSize="small"
                              sx={{ mr: 1, color: "#1976d2" }}
                            />
                          )}
                          {q.InputType === "textarea" && (
                            <SubjectIcon
                              fontSize="small"
                              sx={{ mr: 1, color: "#1976d2" }}
                            />
                          )}
                        </>
                      )}
                      {q.Question}
                    </FormLabel>

                    {q.InputType === "Text" && (
                      <TextField
                        value={data[q.EventMaster_Questionid] || ""}
                        onChange={(e) =>
                          handleChange(
                            index,
                            q.EventMaster_Questionid,
                            e.target.value
                          )
                        }
                        placeholder="Enter text"
                        variant="outlined"
                        size="small"
                      />
                    )}

                    {q.InputType === "Textarea" && (
                      <TextField
                        multiline
                        minRows={3}
                        value={data[q.EventMaster_Questionid] || ""}
                        onChange={(e) =>
                          handleChange(
                            index,
                            q.EventMaster_Questionid,
                            e.target.value
                          )
                        }
                        placeholder="Type here..."
                        variant="outlined"
                        size="small"
                      />
                    )}

                    {q.InputType === "Radio" && (
                      <RadioGroup
                        value={data[q.EventMaster_Questionid] || ""}
                        onChange={(e) =>
                          handleChange(
                            index,
                            q.EventMaster_Questionid,
                            e.target.value
                          )
                        }
                      >
                        {q.SubDetails?.map((opt) => (
                          <FormControlLabel
                            key={opt.EventMaster_SubDeatils_QuestionId}
                            value={opt.SubDetails}
                            control={<Radio color="primary" />}
                            label={opt.SubDetails}
                          />
                        ))}
                      </RadioGroup>
                    )}

                    {q.InputType === "CheckBox" && (
                      <>
                        {q.SubDetails?.map((opt) => (
                          <FormControlLabel
                            key={opt.EventMaster_SubDeatils_QuestionId}
                            control={
                              <Checkbox
                                checked={
                                  data[q.EventMaster_Questionid]?.includes(
                                    opt.SubDetails
                                  ) || false
                                }
                                onChange={() =>
                                  handleCheckboxChange(
                                    index,
                                    q.EventMaster_Questionid,
                                    opt.SubDetails
                                  )
                                }
                                color="primary"
                              />
                            }
                            label={opt.SubDetails}
                          />
                        ))}
                      </>
                    )}

                    {q.InputType === "DropDown" && (
                      <Select
                        value={data[q.EventMaster_Questionid] || ""}
                        onChange={(e) =>
                          handleChange(
                            index,
                            q.EventMaster_Questionid,
                            e.target.value
                          )
                        }
                        displayEmpty
                        size="small"
                      >
                        <MenuItem value="" disabled>
                          Select an option
                        </MenuItem>
                        {q.SubDetails?.map((opt) => (
                          <MenuItem
                            key={opt.EventMaster_SubDeatils_QuestionId}
                            value={opt.SubDetails}
                          >
                            {opt.SubDetails}
                          </MenuItem>
                        ))}
                      </Select>
                    )}

                    {q.InputType === "Date" && (
                      <TextField
                        type="date"
                        value={data[q.EventMaster_Questionid] || ""}
                        onChange={(e) =>
                          handleChange(
                            index,
                            q.EventMaster_Questionid,
                            e.target.value
                          )
                        }
                        size="small"
                      />
                    )}

                    {q.InputType === "SingelImageUpload" && (
                      <>
                        <Button
                          variant="outlined"
                          component="label"
                          startIcon={<UploadFileIcon />}
                          sx={{ mt: 1 }}
                        >
                          Upload File
                          <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) =>
                              handleImageSelect(
                                e,
                                index,
                                q.EventMaster_Questionid
                              )
                            }
                          />
                        </Button>
                        {selectedFileNames[
                          `${index}_${q.EventMaster_Questionid}`
                        ] && (
                          <Box display="flex" alignItems="center" mt={1}>
                            <UploadFileIcon sx={{ color: "#1976d2", mr: 1 }} />
                            <Typography
                              noWrap
                              sx={{
                                fontStyle: "italic",
                                color: "#555",
                                maxWidth: 300,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {
                                selectedFileNames[
                                  `${index}_${q.EventMaster_Questionid}`
                                ]
                              }
                            </Typography>
                          </Box>
                        )}

                        {/* Show uploaded image */}
                        {/* {formData[index][q.EventMaster_Questionid] &&
                        typeof formData[index][q.EventMaster_Questionid] ===
                          "string" && (
                          <Box mt={2}>
                            <img
                              src={
                                formData[index][
                                  q.EventMaster_Questionid
                                ].startsWith("http")
                                  ? formData[index][q.EventMaster_Questionid]
                                  : `data:image/png;base64,${
                                      formData[index][q.EventMaster_Questionid]
                                    }`
                              }
                              alt="Uploaded preview"
                              style={{
                                maxWidth: "100%",
                                maxHeight: 200,
                                borderRadius: 8,
                              }}
                            />
                          </Box>
                        )} */}

                        {/* Cropper Dialog */}
                        <CropperDialog
                          image={cropImage}
                          open={showCropper}
                          onClose={() => setShowCropper(false)}
                          onCropComplete={handleCropDone}
                        />
                      </>
                    )}
                  </FormControl>
                </Grid>
              ))}
            </Grid>
          </Box>
        ))}

        {/* <Box textAlign="center" mt={4}>
        <Button
          variant="contained"
          size="large"
          onClick={handleSubmit}
          sx={{
            px: 5,
            py: 1.8,
            fontWeight: "bold",
            bgcolor: "#1565c0",
            "&:hover": { bgcolor: "#0d47a1" },
            borderRadius: "8px",
          }}
        >
          Submit All
        </Button>
      </Box> */}
      </Box>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        sx={{
          mt: 2,
          "& .MuiPaper-root": {
            backgroundColor: "#f44336",
            color: "#fff",
            boxShadow: "0px 4px 12px rgba(244, 67, 54, 0.5)",
            borderRadius: 2,
            minWidth: 300,
            fontWeight: 600,
            letterSpacing: "0.03em",
          },
        }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity="error"
          variant="filled"
          sx={{
            fontWeight: "bold",
            fontSize: "1rem",
            letterSpacing: "0.03em",
            "& .MuiAlert-icon": {
              fontSize: "1.3rem",
            },
          }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default EventDynamicForm;
