-- Migration: add post_likes and comments tables
CREATE TABLE IF NOT EXISTS post_likes (
  id serial PRIMARY KEY,
  post_id integer NOT NULL REFERENCES posts(id),
  user_id integer NOT NULL REFERENCES users(id),
  created_at timestamp DEFAULT now()
);

CREATE TABLE IF NOT EXISTS comments (
  id serial PRIMARY KEY,
  post_id integer NOT NULL REFERENCES posts(id),
  user_id integer NOT NULL REFERENCES users(id),
  content text NOT NULL,
  created_at timestamp DEFAULT now()
);

-- Optional indexes
CREATE INDEX IF NOT EXISTS idx_comments_post_id ON comments(post_id);
CREATE INDEX IF NOT EXISTS idx_post_likes_post_id ON post_likes(post_id);
