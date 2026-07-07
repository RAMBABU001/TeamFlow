import {
  Card,
  CardContent,
  Typography,
  Stack,
  Divider,
  IconButton,
  Chip,
  Button,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PersonIcon from "@mui/icons-material/Person";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

import { useAuth } from "../../context/AuthContext";

function RCACard({
  rca,
  onEdit,
  onDelete,
  onReview,
}) {

  const { user } = useAuth();

  const canReview =
    user?.role === "Admin" ||
    user?.role === "Project Manager";

  return (

    <Card
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
        borderRadius: 3,
        mb: 3,
        border: "1px solid",
        borderColor: "divider",

        transition: ".25s",

        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow:
            "0 10px 25px rgba(0,191,255,.18)",
        },
      }}
    >

      <CardContent>

        {/* Header */}

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >

          <Stack
            direction="row"
            spacing={1}
          >

            <Chip
              label="Root Cause Analysis"
              color="error"
            />

            <Chip
              label={rca.status}
              color={
                rca.status === "Approved"
                  ? "success"
                  : rca.status === "Rejected"
                  ? "error"
                  : "warning"
              }
            />

          </Stack>

          <Stack direction="row">

            <IconButton
              color="primary"
              onClick={() => onEdit(rca)}
            >
              <EditIcon />
            </IconButton>

            <IconButton
              color="error"
              onClick={() => onDelete(rca._id)}
            >
              <DeleteIcon />
            </IconButton>

          </Stack>

        </Stack>

        <Divider sx={{ mb: 2 }} />

        {/* Root Cause */}

        <Typography
          fontWeight="bold"
          color="primary.main"
        >
          Root Cause
        </Typography>

        <Typography mb={2}>
          {rca.rootCause}
        </Typography>

        {/* Impact */}

        <Typography
          fontWeight="bold"
          color="primary.main"
        >
          Impact
        </Typography>

        <Typography mb={2}>
          {rca.impact}
        </Typography>

        {/* Resolution */}

        <Typography
          fontWeight="bold"
          color="primary.main"
        >
          Resolution
        </Typography>

        <Typography mb={2}>
          {rca.resolution}
        </Typography>

        {/* Preventive Action */}

        <Typography
          fontWeight="bold"
          color="primary.main"
        >
          Preventive Action
        </Typography>

        <Typography>
          {rca.preventiveAction}
        </Typography>

        <Divider sx={{ my: 3 }} />

        {/* Review Buttons */}

        {canReview &&
          rca.status === "Pending Review" && (

            <Stack
              direction="row"
              spacing={2}
              mb={3}
            >

              <Button
                variant="contained"
                color="success"
                onClick={() =>
                  onReview(
                    rca._id,
                    "Approved"
                  )
                }
              >
                Approve
              </Button>

              <Button
                variant="contained"
                color="error"
                onClick={() => {

                  const reason =
                    window.prompt(
                      "Reason for rejection"
                    );

                  if (reason?.trim()) {

                    onReview(
                      rca._id,
                      "Rejected",
                      reason
                    );

                  }

                }}
              >
                Reject
              </Button>

            </Stack>

          )}

        {/* Footer */}

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >

          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
          >

            <PersonIcon
              fontSize="small"
            />

            <Typography
              variant="body2"
            >
              {rca.createdBy?.name}
            </Typography>

          </Stack>

          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
          >

            <CalendarMonthIcon
              fontSize="small"
            />

            <Typography
              variant="body2"
            >
              {new Date(
                rca.createdAt
              ).toLocaleDateString()}
            </Typography>

          </Stack>

        </Stack>

        {/* Review Details */}

        {rca.reviewedBy && (

          <Typography
            mt={2}
            color="text.secondary"
          >
            Reviewed By : {rca.reviewedBy.name}
          </Typography>

        )}

        {rca.reviewedAt && (

          <Typography
            color="text.secondary"
          >
            Reviewed On :{" "}
            {new Date(
              rca.reviewedAt
            ).toLocaleString()}
          </Typography>

        )}

        {rca.reviewComment && (

          <Typography
            mt={1}
            color="warning.main"
          >
            Review Comment : {rca.reviewComment}
          </Typography>

        )}

      </CardContent>

    </Card>

  );

}

export default RCACard;