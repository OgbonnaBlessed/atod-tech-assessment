/** A post as returned by JSONPlaceholder. */
export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

/** The payload sent to POST /posts (the server assigns the id). */
export type NewPostInput = Omit<Post, "id">;
