import type { IRole } from "../../utils/roles";

interface IUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "attendee" | IRole;
  created_at: Date;
  updated_at: Date;
}