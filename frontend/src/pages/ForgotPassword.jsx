import { useState } from "react";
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

function ForgotPassword() {

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      const { data } = await API.post(
        "/auth/forgot-password",
        { email }
      );

      toast.success(data.message);

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        "Failed to send reset email"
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
          width: 420,
          borderRadius: 4,
          p: 2,
        }}
      >

        <CardContent>

          <Typography
            variant="h4"
            fontWeight="bold"
            mb={3}
            textAlign="center"
          >
            Forgot Password
          </Typography>

          <form onSubmit={handleSubmit}>

            <TextField
              fullWidth
              label="Email Address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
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
                "Send Reset Link"
              )}
            </Button>

          </form>

        </CardContent>

      </Card>

    </Box>

  );
}

export default ForgotPassword;