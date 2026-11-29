export const EMAIL_MESSAGE =
  "Make sure email is more than 3 characters and has @ and a .";
export const PASSWORD_MESSAGE = "Make sure password is more than 8 characters.";

export const isEmailValid = (value) =>
  value.length > 3 && value.includes("@") && value.includes(".");

export const isPasswordValid = (value) => value.length > 8;
