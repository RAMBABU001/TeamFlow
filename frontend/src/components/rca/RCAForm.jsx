import { useState } from "react";

import {
  Box,
  Button,
  Stack,
  TextField,
  Typography,
  CircularProgress,
  Card,
  CardContent,
  Chip,
} from "@mui/material";

import { toast } from "react-hot-toast";

import { createRCA } from "../../api/rcaApi";

function RCAForm({
  taskId,
  loadRCA,
}) {

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    rootCause: "",
    impact: "",
    resolution: "",
    preventiveAction: "",
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async () => {

    if (
      !form.rootCause.trim() ||
      !form.impact.trim() ||
      !form.resolution.trim() ||
      !form.preventiveAction.trim()
    ) {

      return toast.error(
        "Please fill all fields"
      );

    }

    try {

      setLoading(true);

      await createRCA({
        task: taskId,
        ...form,
      });

      toast.success(
        "RCA Submitted for Review"
      );

      setForm({
        rootCause: "",
        impact: "",
        resolution: "",
        preventiveAction: "",
      });

      loadRCA();

    } catch (err) {

      console.log(err);

      toast.error(
        err.response?.data?.message ||
        "Failed to create RCA"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <Card
      sx={{
        bgcolor: "background.paper",
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        mb: 4,
      }}
    >

      <CardContent>

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
        >

          <Typography
            variant="h6"
            fontWeight="bold"
          >
            Create Root Cause Analysis
          </Typography>

          <Chip
            label="Pending Review"
            color="warning"
          />

        </Stack>

        <Stack spacing={3}>

          <TextField
            label="Root Cause"
            name="rootCause"
            value={form.rootCause}
            onChange={handleChange}
            fullWidth
            multiline
            minRows={3}
            inputProps={{
              maxLength: 500,
            }}
          />

          <TextField
            label="Impact"
            name="impact"
            value={form.impact}
            onChange={handleChange}
            fullWidth
            multiline
            minRows={3}
            inputProps={{
              maxLength: 500,
            }}
          />

          <TextField
            label="Resolution"
            name="resolution"
            value={form.resolution}
            onChange={handleChange}
            fullWidth
            multiline
            minRows={3}
            inputProps={{
              maxLength: 500,
            }}
          />

          <TextField
            label="Preventive Action"
            name="preventiveAction"
            value={form.preventiveAction}
            onChange={handleChange}
            fullWidth
            multiline
            minRows={3}
            inputProps={{
              maxLength: 500,
            }}
          />

          <Typography
            variant="body2"
            color="text.secondary"
          >
            After submission, this RCA will be marked as
            <strong> Pending Review </strong>
            until reviewed by an Admin or Project Manager.
          </Typography>

          <Box>

            <Button
              variant="contained"
              size="large"
              disabled={loading}
              onClick={handleSubmit}
            >

              {loading ? (

                <CircularProgress
                  size={22}
                  color="inherit"
                />

              ) : (

                "Submit RCA"

              )}

            </Button>

          </Box>

        </Stack>

      </CardContent>

    </Card>

  );

}

export default RCAForm;