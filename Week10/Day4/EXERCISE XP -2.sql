-- #1
SELECT * FROM customer;

-- #2
SELECT first_name || ' ' || last_name AS full_name FROM customer;

-- #3
SELECT DISTINCT 
	create_date
FROM customer;

-- #4
SELECT *
FROM customer
ORDER BY first_name ASC;

-- #5
SELECT 
	film_id,
	title,
	description,
	release_year,
	rental_rate
FROM film
ORDER BY rental_rate ASC

-- #6
SELECT 
	address,
	phone
FROM address
WHERE DISTRICT = 'Texas'

-- #7
SELECT 
	*
FROM film
WHERE film_id IN (15, 150)

-- #8
SELECT 
	film_id,
	title,
	description,
	length,
	rental_rate
FROM film
WHERE title = 'Mystery'

-- #9
SELECT 
	film_id,
	title,
	description,
	length,
	rental_rate
FROM film
WHERE title LIKE 'My%'

-- #10
SELECT 
	film_id,
	title,
	description,
	length,
	rental_rate
FROM film
ORDER BY rental_rate ASC, film_id ASC
LIMIT 10

-- #11
SELECT 
	film_id,
	title,
	description,
	length,
	rental_rate
FROM film
ORDER BY rental_rate ASC, film_id ASC
OFFSET 10 ROWS
FETCH NEXT 10 ROWS ONLY;

-- #12
SELECT 
	customer.first_name,
	customer.last_name,
	payment.amount,
	payment.payment_date
FROM customer
INNER JOIN payment ON customer.customer_id = payment.customer_id 
ORDER BY customer.customer_id ASC

-- #13
SELECT 
	film.film_id,
	film.title,
	inventory.inventory_id
FROM film
LEFT JOIN inventory ON film.film_id = inventory.film_id 
WHERE inventory.inventory_id IS NULL

-- #14
SELECT 
	country.country,
	city.city
FROM country
FULL JOIN city ON country.country_id = city.country_id 

-- BONUS
SELECT 
	customer.customer_id,
	customer.first_name || ' ' || customer.last_name AS full_name,
	payment.amount,
	payment.payment_date,
	payment.staff_id
FROM customer
INNER JOIN payment ON customer.customer_id = payment.customer_id
