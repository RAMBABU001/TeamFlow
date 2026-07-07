import { useState } from "react";
import {
  Paper,
  TextField,
  Typography,
  Button,
  CircularProgress,
} from "@mui/material";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-hot-toast";

import API from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

function LoginForm() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const { data } = await API.post("/auth/login", {
        email,
        password,
      });

      // Auth Context
      login(data);

      // Save User Details
      localStorage.setItem("token", data.token);
      localStorage.setItem("name", data.user.name);
      localStorage.setItem("email", data.user.email);
      localStorage.setItem("role", data.user.role);

      toast.success(data.message);

      navigate("/dashboard");

    } catch (err) {

      toast.error(
        err.response?.data?.message || "Login Failed"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <Paper
      elevation={8}
      sx={{
        p: 5,
        borderRadius: 4,
        bgcolor: "background.paper",
      }}
    >
      <Typography
        variant="h4"
        textAlign="center"
        mb={4}
        color="white"
        fontWeight="bold"
      >
        TeamFlow
      </Typography>

      <form onSubmit={handleSubmit}>

        <TextField
          fullWidth
          label="Email"
          margin="normal"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <TextField
          fullWidth
          type="password"
          label="Password"
          margin="normal"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

       

<Typography
  sx={{
    mt: 1,
    textAlign: "right",
  }}
>
  <Link
    to="/forgot-password"
    style={{
      textDecoration: "none",
      color: "#3b82f6",
      fontWeight: 600,
    }}
  >
    Forgot Password?
  </Link>
</Typography>

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 3 }}
          type="submit"
          disabled={loading}
        >
          {loading ? (
            <CircularProgress
              size={24}
              color="inherit"
            />
          ) : (
            "Login"
          )}
        </Button>

      </form>
    </Paper>
  );
}

export default LoginForm;