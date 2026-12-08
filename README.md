# Meal Picker

## Project Description

Meal Picker is a web application that helps friends, roommates, family, partners etc decide what to eat by adding, deleting and crossing out meal options together.

## Purpose

The purpose of Meal Picker is to make the process of choosing a meal easier and more enjoyable.

## Intended Users

The intended users are friends, roommates, family members, partners, or anyone who wants help deciding what to eat.

## Features

- Register and log in.
- Allow multiple people to login to share the same account.
- Update account
- Delete account
- Add meal ideas
- Delete meal ideas
- Cross out meal ideas

## Relations Diagram

The relations diagram shows the relationships, entities, attributes, and business rules. Additionally, this ERD shows the normalization concepts. (modified)

![Meal Picker Relations](public/images/ERD_Dec7.png)

## Business Rules

### USER and MEAL

- A USER may add any number of MEALS.
- Each MEAL must be added by exactly one USER. (USER is considered one user when logging in with same username and password, but multiple people can login and use the same account. In this case, even if multiple people use it, USER is considered one.)


## Database Implementation

### Database System

MySQL was used as the relational database management system for this project.

### Tables

Two related tables were implemented for this assignment

**1. User**

The `User` table stores user account information.

- `user_id`: Primary key; automatically generated unique identifier.
- `username`: Username; required and unique.
- `email`: Email address; required and unique.
- `password`: Password field; required.
- `first_name`: User's first name; required.
- `last_name`: User's last name; required.

**2. Meal**

The `Meal` table stores meal ideas added by users.

- `meal_id`: Primary key; automatically generated unique identifier.
- `meal_name`: Name of the meal; required.
- `user_id`: Foreign key referencing `User.user_id`; required.
- `crossed_out`: Indicates whether the meal has been crossed out. Defaults to `FALSE`.

### Relationship

The `User` and `Meal` tables have a one-to-many relationship. One user may add multiple meal ideas, while each meal must be associated with exactly one user.

The foreign key `Meal.user_id` references `User.user_id` to maintain referential integrity.

### SQL Schema

The SQL statements used to create the database and tables are in [`schema.sql`](schema.sql).

### Screenshots

- [Table Creation and Definitions](database/screenshots/table_creation.png)
- [Creation Statements](database/screenshots/creation_statements.png)
- [SHOW TABLES Output](database/screenshots/show_tables.png)

## Project Setup and Execution

Follow these steps to run the Meal Picker application.

### 1. Software

Install the following software:

- Node.js
- MySQL Community Server
- Visual Studio Code
- MySQL Workbench
- Postman

### 2. Clone the Repository

Clone the GitHub repository and open the project folder in Visual Studio Code.

### 3. Install Dependencies

Open the terminal in the project root directory and run:
npm install

This installs the dependencies listed in `package.json`.

### 4. Set Up the Database

1. Open MySQL Workbench.
2. Create a database named `meal_picker`.
3. Open `schema.sql` and execute the SQL statements to create the required tables.

The application uses MySQL to store user accounts and meal ideas.

### 5. Configure Environment Variables

Create a `.env` file in the project root directory.

Add the following variables and replace the placeholder values with your local MySQL credentials:

```env
PORT=3000
MYSQL_HOST=localhost
MYSQL_USERNAME=root
MYSQL_PSWD=your_mysql_password
MYSQL_DB=meal_picker
```

**Note:** The `.env` file contains local database credentials and should not be uploaded to GitHub.

### 6. Start the Backend Server

In the VS Code terminal, run:
npm run dev

The server should start on port 3000.

### 7. Open the Frontend

1. Open the `public` folder in Visual Studio Code.
2. Open `login.html`.
3. Right-click the file and select **Open with Live Server**.
4. The Meal Picker login page should open in your browser.

You can now register an account, log in, and start adding and managing meal ideas.


## Future Work and Enhancements

Originally, I planned to include a voting feature so users could vote for their favorite meal ideas. However, I decided to simplify the project and focus on learning the core CRUD functionality. This simplified version can still let users add, delete and cross out meal ideas.

In the future, I would like to add the following features:

- Allow users to create a separate room to share with people to select a meal.
- Allow users to vote for meal ideas.
- Allow users to choose two modes, exclude meal ideas that do not have votes from all of users or leave them if it has at least one vote.
- Allow users to sort from most votes to least
- Randomly select a meal from the available options.
- Allow users to leave comments such as "I don't want pasta today". 
- Allow users put stickers such as "vegan", "quick", "high protein"
- Add sound effect and moving animation and character to make it more interactive and enjoyable.