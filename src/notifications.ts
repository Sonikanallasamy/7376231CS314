import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const TOKEN = process.env.TOKEN;

const API_URL =
  "http://4.224.186.213/evaluation-service/notifications";

interface Notification {
  ID: string;
  Type: string;
  Message: string;
  Timestamp: string;
}

const weights: Record<string, number> = {
  placement: 3,
  result: 2,
  event: 1,
};

function calculatePriority(
  notification: Notification
): number {

  const typeWeight =
    weights[
      notification.Type.toLowerCase()
    ] || 0;

  const currentTime = Date.now();

  const notificationTime = new Date(
    notification.Timestamp
  ).getTime();

  const ageInHours =
    (currentTime - notificationTime) /
    (1000 * 60 * 60);

  const recencyScore =
    Math.max(0, 100 - ageInHours);

  return typeWeight * 100 + recencyScore;
}

async function fetchNotifications() {

  try {

    const response = await axios.get(
      API_URL,
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }
    );

    const notifications: Notification[] =
      response.data.notifications;

    const prioritizedNotifications =
      notifications.sort(
        (a, b) =>
          calculatePriority(b) -
          calculatePriority(a)
      );

    const top10 =
      prioritizedNotifications.slice(0, 10);

    console.log(
      "\nTOP 10 PRIORITY NOTIFICATIONS\n"
    );

    top10.forEach(
      (notification, index) => {

        console.log(
          `Rank #${index + 1}`
        );

        console.log(
          `Type: ${notification.Type}`
        );

        console.log(
          `Message: ${notification.Message}`
        );

        console.log(
          `Timestamp: ${notification.Timestamp}`
        );

        console.log(
          `Priority Score: ${calculatePriority(
            notification
          )}`
        );

        console.log(
          "--------------------------"
        );
      }
    );

  } catch (error: any) {

    console.log(
      "Error fetching notifications"
    );

    if (error.response) {
      console.log(error.response.data);
    } else {
      console.log(error.message);
    }
  }
}

fetchNotifications();