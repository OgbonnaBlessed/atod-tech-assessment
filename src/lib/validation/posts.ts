import * as Yup from "yup";

export const TITLE_MIN_LENGTH = 3;
export const TITLE_MAX_LENGTH = 100;
export const BODY_MIN_LENGTH = 10;
export const USER_ID_MIN = 1;
export const USER_ID_MAX = 10;

/**
 * What the form holds while the user is typing. `userId` is an empty string
 * until a number is entered, because a controlled <input> can't be `undefined`.
 */
export interface PostFormValues {
  title: string;
  body: string;
  userId: number | "";
}

export const postFormInitialValues: PostFormValues = {
  title: "",
  body: "",
  userId: "",
};

export const createPostSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required("Title is required")
    .min(
      TITLE_MIN_LENGTH,
      `Title must be at least ${TITLE_MIN_LENGTH} characters`,
    )
    .max(
      TITLE_MAX_LENGTH,
      `Title must be at most ${TITLE_MAX_LENGTH} characters`,
    ),

  body: Yup.string()
    .trim()
    .required("Body is required")
    .min(
      BODY_MIN_LENGTH,
      `Body must be at least ${BODY_MIN_LENGTH} characters`,
    ),

  userId: Yup.number()
    // An empty input is "" which Yup would otherwise cast to NaN and report as
    // a type error. Treat it as missing so the "required" message shows.
    .transform((value, originalValue) =>
      originalValue === "" || originalValue === null ? undefined : value,
    )
    .typeError("User ID must be a number")
    .required("User ID is required")
    .integer("User ID must be a whole number")
    .min(
      USER_ID_MIN,
      `User ID must be between ${USER_ID_MIN} and ${USER_ID_MAX}`,
    )
    .max(
      USER_ID_MAX,
      `User ID must be between ${USER_ID_MIN} and ${USER_ID_MAX}`,
    ),
});
