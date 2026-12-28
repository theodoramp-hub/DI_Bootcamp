CREATE TABLE actors(
 actor_id SERIAL PRIMARY KEY,
 first_name VARCHAR (50) NOT NULL,
 last_name VARCHAR (100) NOT NULL,
 age DATE NOT NULL,
 number_oscars SMALLINT NOT NULL
)

INSERT INTO actors (first_name, last_name, age, number_oscars)
VALUES	
	('Matt', 'Damon', '1970-08-10', 5),
    ('George', 'Clooney', '1961-06-05', 2),
    ('Angelina', 'Jolie', '1975-06-04', 1),
    ('Jennifer', 'Aniston', '1969-02-11', 0);

SELECT * FROM actors

SELECT 	COUNT(*) FROM actors

INSERT INTO actors (first_name, last_name, age, number_oscars)
VALUES 
	()
-- the output is an error as we created values with NOT NULL
