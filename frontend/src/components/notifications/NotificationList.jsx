import { useEffect, useState } from "react";
import {
  Typography,
} from "@mui/material";

import NotificationCard from "./NotificationCard";
import EmptyNotifications from "./EmptyNotifications";

import {
  getNotifications,
} from "../../api/notificationApi";

function NotificationList() {

  const [
    notifications,
    setNotifications,
  ] = useState([]);

  useEffect(() => {

    loadNotifications();

  }, []);

  const loadNotifications = async () => {

    try {

      const data =
        await getNotifications();

      setNotifications(
        data.notifications || []
      );

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <>

      <Typography
        variant="h4"
        fontWeight="bold"
        mb={4}
      >
        Notifications
      </Typography>

      {notifications.length > 0 ? (

        notifications.map((notification) => (

          <NotificationCard
            key={notification._id}
            notification={notification}
            onRead={loadNotifications}
          />

        ))

      ) : (

        <EmptyNotifications />

      )}

    </>

  );

}

export default NotificationList;