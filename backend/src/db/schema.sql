DROP TABLE IF EXISTS reviews;
DROP TABLE IF EXISTS steps;
DROP TABLE IF EXISTS courses;

CREATE TABLE courses(
    id              SERIAL PRIMARY KEY,
    title           TEXT NOT NULL CHECK (length(trim(title)) > 0),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE steps(
    id              SERIAL PRIMARY KEY,
    course_id       INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    title           TEXT NOT NULL CHECK (length(trim(title)) > 0),
    note            TEXT,
    resource_url    TEXT,
    completed_at    TIMESTAMPTZ,
    position        INTEGER NOT NULL DEFAULT 0,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE reviews(
    id              SERIAL PRIMARY KEY,
    step_id         INTEGER NOT NULL REFERENCES steps(id) ON DELETE CASCADE,
    interval_days   INTEGER NOT NULL,
    due_date        DATE NOT NULL,
    done            BOOLEAN NOT NULL DEFAULT false,
    UNIQUE (step_id, interval_days)
);

CREATE INDEX idx_steps_course_id ON steps(course_id);
CREATE INDEX idx_reviews_due ON reviews(due_date) WHERE done = false;