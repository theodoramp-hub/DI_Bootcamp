-- Exercide 1 - Table items
CREATE TABLE items (
	item_id SERIAL PRIMARY KEY,
	name VARCHAR(100) NOT NULL, 
	price DECIMAL(10,2) NOT NULL
)

Exercise 1
INSERT INTO items (item_id, name, price)
VALUES
	(1, 'Small Desk', 100),
	(2, 'Large Desk', 300),
	(3, 'Fan', 80);


CREATE TABLE customers (
	customers_id SERIAL PRIMARY KEY,
	first_name VARCHAR(100) NOT NULL,
	last_name VARCHAR(100) NOT NULL
)

-- Exercise 2
INSERT INTO customers (customers_id, first_name, last_name)
VALUES
	(1,'Greg','Jones'),
	(2, 'Sandra', 'Jones'),
	(3, 'Scott','Scott'),
	(4, 'Trevor', 'Green'),
	(5, 'Melanie', 'Johnson')

-- Exercise 3.1
SELECT * FROM items

-- Exercise 3 .2
SELECT * FROM items 
WHERE price > 80

-- Exercise 3.3
SELECT * FROM items 
WHERE price <= 300

-- Exercise 3.4
SELECT * FROM customers
WHERE last_name = 'Smith'
-- Outcome is a blank table

-- Exercise 3.5
SELECT * FROM customers
WHERE last_name = 'Jones'

-- Exercise 3.6
SELECT * FROM customers
WHERE last_name <> 'Scott'


