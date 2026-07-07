import { useState } from "react";
import {
  Paper,
  Typography,
  TextField,
  Button,
  CircularProgress,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

import API from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

function RegisterForm() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const { data } = await API.post(
        "/auth/register",
        form
      );

      // Save User Details
      login(data);

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "name",
        data.user.name
      );

      localStorage.setItem(
        "email",
        data.user.email
      );

      localStorage.setItem(
        "role",
        data.user.role
      );

      toast.success(data.message);

      navigate("/dashboard");

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
          "Registration Failed"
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
        Create Account
      </Typography>

      <form onSubmit={handleSubmit}>

        <TextField
          fullWidth
          margin="normal"
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />

        <TextField
          fullWidth
          margin="normal"
          label="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />

        <TextField
          fullWidth
          margin="normal"
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />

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
            "Register"
          )}
        </Button>

      </form>

      <Typography
        mt={3}
        textAlign="center"
        color="white"
      >
        Already have an account?{" "}
        <Link to="/">Login</Link>
      </Typography>

    </Paper>
  );
}

export default RegisterForm;