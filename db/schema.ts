import { integer, pgTable, serial, text, varchar } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: text('name'),
  url: text('url'),
  description: text('description'),
  userId:text('userId'),
});

export const projectRelactions = relations(users , ({many}) => ({
  feedback : many(feedback)
}))

export const feedback = pgTable('feedback' , {
  id : serial('id').primaryKey(),
  projectId : integer("project_id"),
  userName : text("user_name"),
  userEmail:text("user_email"),
  message : text("message"),
  rating : integer("rating")
})

export const feedbackRelaction = relations(feedback , ({one}) => ({
  users: one(users , {
    fields : [feedback.projectId],
    references : [users.id]
  })
}))