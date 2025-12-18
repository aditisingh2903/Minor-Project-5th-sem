import dotenv from "dotenv";

dotenv.config();

export const DB_NAME = "aditi"; //DB Name

//environment variabels
export const enviroment = {
  MONGODB_URL: process.env.MONGODB_URL,
  ORIGIN: process.env.ORIGIN,
  PORT: process.env.PORT,
  ACCESS_TOKEN_SECRET: `${process.env.ACCESS_TOKEN_SECRET}`,
  ACCESS_TOKEN_EXPIRY: `${process.env.ACCESS_TOKEN_EXPIRY}`,

  REFRESH_TOKEN_SECRET: `${process.env.REFRESH_TOKEN_SECRET}`,
  REFRESH_TOKEN_EXPIRY: `${process.env.REFRESH_TOKEN_EXPIRY}`,
};


export const accountUserRole = {
  ADMIN: "ADMIN",
  STUDENT: "STUDENT",
  CLUB_HEAD: "CLUB_HEAD",
};
export const accountUserEnumOptions = Object.values(accountUserRole);

export const registrationStatue = {
  PENDING: "PENDING",
  ACTIVE: "ACTIVE",
};
export const registrationStatueOptions = Object.values(registrationStatue);


