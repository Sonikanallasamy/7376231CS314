import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const LOG_API = "http://4.224.186.213/evaluation-service/logs";

const TOKEN = process.env.TOKEN;


type Stack = "backend" | "frontend";

type Level =
  | "debug"
  | "info"
  | "warn"
  | "error"
  | "fatal";

type BackendPackage =
  | "cache"
  | "controller"
  | "cron_job"
  | "db"
  | "domain"
  | "handler"
  | "repository"
  | "route"
  | "service"
  | "auth"
  | "config"
  | "middleware"
  | "utils";

export const Log = async (
  stack: Stack,
  level: Level,
  packageName: BackendPackage,
  message: string
) => {
  try {
    const payload = {
      stack,
      level,
      package: packageName,
      message,
    };

    const response = await axios.post(
      LOG_API,
      payload,
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }
    );

    console.log("Log Sent Successfully");
    console.log(response.data);

  } catch (error: any) {

    console.log("Logging Error");

    if (error.response) {
      console.log(error.response.data);
    } else {
      console.log(error.message);
    }
  }
};