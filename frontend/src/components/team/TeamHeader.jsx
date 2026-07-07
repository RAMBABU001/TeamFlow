import {
  Box,
  Typography,
  Button,
  TextField,
} from "@mui/material";

import PersonAddIcon from "@mui/icons-material/PersonAdd";

import { useAuth } from "../../context/AuthContext";

function TeamHeader({
  search,
  setSearch,
  totalMembers,
  onCreate,
}) {

  const { user } = useAuth();

  return (
    <>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >

        <Box>

          <Typography
            variant="h4"
            fontWeight="bold"
          >
            Team Members
          </Typography>

          <Typography color="text.secondary">
            Total Members : {totalMembers}
          </Typography>

        </Box>

        {user?.role === "Admin" && (

          <Button
            variant="contained"
            startIcon={<PersonAddIcon />}
            onClick={onCreate}
          >
            Add Member
          </Button>

        )}

      </Box>

      <TextField
        fullWidth
        placeholder="Search Members..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        sx={{ mb:4 }}
      />

    </>
  );
}

export default TeamHeader;