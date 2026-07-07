import { useEffect, useState } from "react";

import {
  Box,
  Typography,
  CircularProgress,
} from "@mui/material";

import { toast } from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

import RCAForm from "./RCAForm";
import RCACard from "./RCACard";
import {
  getTaskRCA,
  deleteRCA,
  updateRCA,
  reviewRCA,
} from "../../api/rcaApi";

function RCAList({ taskId }) {

  const [rcaList, setRcaList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    if (taskId) {
      loadRCA();
    }

  }, [taskId]);

  const { user } = useAuth();

const canCreateRCA =
  user?.role === "Admin" ||
  user?.role === "Project Manager" ||
  user?.role === "Developer" ||
  user?.role === "Tester";

  const loadRCA = async () => {

    try {

      setLoading(true);

      const data = await getTaskRCA(taskId);

      setRcaList(data.rca || []);

    } catch (err) {

      console.log(err);

      toast.error("Failed to load RCA");

    } finally {

      setLoading(false);

    }

  };

  const handleDelete = async (id) => {

    if (!window.confirm("Delete this RCA?"))
      return;

    try {

      await deleteRCA(id);

      toast.success("RCA Deleted");

      loadRCA();

    } catch (err) {

      console.log(err);

      toast.error(
        err.response?.data?.message ||
        "Delete Failed"
      );

    }

  };

  const handleEdit = async (rca) => {

    const rootCause = window.prompt(
      "Root Cause",
      rca.rootCause
    );

    if (!rootCause) return;

    try {

      await updateRCA(
        rca._id,
        {
          rootCause,
          impact: rca.impact,
          resolution: rca.resolution,
          preventiveAction:
            rca.preventiveAction,
        }
      );

      toast.success("RCA Updated");

      loadRCA();

    } catch (err) {

      console.log(err);

      toast.error(
        err.response?.data?.message ||
        "Update Failed"
      );

    }

  };

  const handleReview = async (
  id,
  status,
  reviewComment = ""
) => {

  try {

    await reviewRCA(
      id,
      {
        status,
        reviewComment,
      }
    );

    toast.success(
      `RCA ${status}`
    );

    loadRCA();

  } catch (err) {

    console.log(err);

    toast.error(
      err.response?.data?.message ||
      "Review Failed"
    );

  }

};

  if (loading) {

    return (

      <Box
        display="flex"
        justifyContent="center"
        py={4}
      >
        <CircularProgress />
      </Box>

    );

  }

  return (

    <Box>

      <Typography
        variant="h6"
        fontWeight="bold"
        mb={2}
      >
        🛠 Root Cause Analysis
      </Typography>

     {canCreateRCA && (

  <RCAForm
    taskId={taskId}
    loadRCA={loadRCA}
  />

)}

      <Box mt={4}>

        {rcaList.length > 0 ? (

          rcaList.map((rca) => (

            <RCACard
              key={rca._id}
              rca={rca}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onReview={handleReview}
            />

          ))

        ) : (
<Box
  py={6}
  textAlign="center"
>

  <Typography
    variant="h6"
    color="text.secondary"
  >
    No RCA Added Yet
  </Typography>

  <Typography
    variant="body2"
    color="text.secondary"
    mt={1}
  >
    Create a Root Cause Analysis to begin tracking issues.
  </Typography>

</Box>

        )}

      </Box>

    </Box>

  );

}

export default RCAList;