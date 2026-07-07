import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  CircularProgress,
} from "@mui/material";
import { toast } from "react-hot-toast";
import API from "../api/axios";

function ResetPassword() {

  const { token } = useParams();

  const navigate = useNavigate();

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!password || !confirmPassword) {

  toast.error("Please fill all fields");

  return;

}

if (password.length < 6) {

  toast.error(
    "Password must be at least 6 characters"
  );

  return;

}

if (password !== confirmPassword) {

  toast.error("Passwords do not match");

  return;

}

    try {

      setLoading(true);

      const { data } = await API.post(
        `/auth/reset-password/${token}`,
        {
          password,
        }
      );

      toast.success(data.message);

      navigate("/");

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        "Password Reset Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        bgcolor: "background.default",
      }}
    >

      <Card
        sx={{
          width: 450,
          borderRadius: 4,
        }}
      >

        <CardContent>

          <Typography
            variant="h4"
            fontWeight="bold"
            textAlign="center"
            mb={3}
          >
            Reset Password
          </Typography>

          <form onSubmit={handleSubmit}>

            <TextField
              fullWidth
              label="New Password"
              type="password"
              margin="normal"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <TextField
              fullWidth
              label="Confirm Password"
              type="password"
              margin="normal"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
            />

            <Button
              fullWidth
              variant="contained"
              type="submit"
              sx={{ mt: 3 }}
              disabled={loading}
            >
              {loading ? (
                <CircularProgress
                  size={22}
                  color="inherit"
                />
              ) : (
                "Reset Password"
              )}
            </Button>

          </form>

        </CardContent>

      </Card>

    </Box>

  );
}

export default ResetPassword;