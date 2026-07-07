import {
  Box,
  Typography,
} from "@mui/material";

import GroupsIcon from "@mui/icons-material/Groups";

function EmptyMembers() {

  return (

    <Box
      sx={{
        py:8,
        textAlign:"center",
      }}
    >

      <GroupsIcon
        sx={{
          fontSize:90,
          color:"#00bfff",
        }}
      />

      <Typography
        variant="h5"
        fontWeight="bold"
        mt={2}
      >
        No Members Found
      </Typography>

      <Typography
        color="text.secondary"
        mt={1}
      >
        Invite your first team member.
      </Typography>

    </Box>

  );
}

export default EmptyMembers;