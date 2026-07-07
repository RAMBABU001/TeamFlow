import { useEffect, useState } from "react";

import {
  Box,
  Typography,
  CircularProgress,
} from "@mui/material";

import { toast } from "react-hot-toast";

import ActivityCard from "./ActivityCard";
import { getActivities } from "../../api/activityApi";

function ActivityTimeline({ taskId }) {

  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    if (taskId) {
      loadActivities();
    }

  }, [taskId]);

  const loadActivities = async () => {

    try {

      setLoading(true);

      const data = await getActivities(taskId);

      setActivities(data.activities || []);

    } catch (err) {

      console.log(err);

      toast.error("Failed to load activity");

    } finally {

      setLoading(false);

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
        📜 Activity Timeline
      </Typography>

      {activities.length > 0 ? (

        activities.map((activity) => (

          <ActivityCard
            key={activity._id}
            activity={activity}
          />

        ))

      ) : (

        <Typography color="text.secondary">
          No Activity Yet
        </Typography>

      )}

    </Box>

  );

}

export default ActivityTimeline;