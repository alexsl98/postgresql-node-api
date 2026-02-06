CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
  //Comandos para añadir elementos a la tabla
INSERT INTO users (name, email)
    VALUES ('Alice Smith', 'alice@example.com'), 
            ('Bob Johnson', 'bob@example.com');

SELECT * FROM users;

INSERT INTO users (name, email) VALUES 
('Alejandro Sanchez', 'alex@example.com');