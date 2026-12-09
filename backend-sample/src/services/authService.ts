import { insert, queryOne, updateById } from "../db/sql";
import type { OtpRow, SqlValue, UserRow } from "../db/types";

const USER_INSERT_COLUMNS = [
  "name",
  "phone",
  "password",
  "role",
  "status",
  "lastLogin",
  "error",
  "profile",
  "randToken",
] as const;

const USER_UPDATE_COLUMNS = [
  "name",
  "phone",
  "password",
  "role",
  "status",
  "lastLogin",
  "error",
  "profile",
  "randToken",
  "updatedAt",
] as const;

const OTP_INSERT_COLUMNS = [
  "phone",
  "otp",
  "rememberToken",
  "verifyToken",
  "count",
  "error",
] as const;

const OTP_UPDATE_COLUMNS = [
  "phone",
  "otp",
  "rememberToken",
  "verifyToken",
  "count",
  "error",
  "updatedAt",
] as const;

export const getUserByPhone = async (
  phone: string
): Promise<UserRow | undefined> => {
  return queryOne<UserRow>(`SELECT * FROM "User" WHERE "phone" = ?`, [phone]);
};

export const getOtpByPhone = async (
  phone: string
): Promise<OtpRow | undefined> => {
  return queryOne<OtpRow>(`SELECT * FROM "Otp" WHERE "phone" = ?`, [phone]);
};

export const createOtp = async (
  otpData: Record<string, SqlValue>
): Promise<OtpRow> => {
  const id = insert("Otp", otpData, OTP_INSERT_COLUMNS);
  const row = await getOtpById(id);
  if (!row) {
    throw new Error("Failed to create OTP");
  }
  return row;
};

export const updateOtp = async (
  id: number,
  otpData: Record<string, SqlValue>
): Promise<OtpRow> => {
  updateById("Otp", id, otpData, OTP_UPDATE_COLUMNS);
  const row = await getOtpById(id);
  if (!row) {
    throw new Error("Failed to update OTP");
  }
  return row;
};

export const createUser = async (
  userData: Record<string, SqlValue>
): Promise<UserRow> => {
  const id = insert("User", userData, USER_INSERT_COLUMNS);
  const row = queryOne<UserRow>(`SELECT * FROM "User" WHERE "id" = ?`, [id]);
  if (!row) {
    throw new Error("Failed to create user");
  }
  return row;
};

export const updateUser = async (
  id: number,
  userData: Record<string, SqlValue>
): Promise<UserRow> => {
  updateById("User", id, userData, USER_UPDATE_COLUMNS);
  const row = queryOne<UserRow>(`SELECT * FROM "User" WHERE "id" = ?`, [id]);
  if (!row) {
    throw new Error("Failed to update user");
  }
  return row;
};

const getOtpById = async (id: number): Promise<OtpRow | undefined> => {
  return queryOne<OtpRow>(`SELECT * FROM "Otp" WHERE "id" = ?`, [id]);
};
