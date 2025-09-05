# Node Projects

Welcome to the Node Projects repository! This repo contains a handful of small Node.js applications. Each project lives in its own folder and includes the necessary JavaScript files, dependencies, and instructions for running locally.

These projects were built as part of the Back End Development and APIs course from freeCodeCamp.

## Projects Overview

### 1. url-shortener

A URL Shortener Microservice that allows users to submit a URL and receive a shortened version. Users can later visit the short URL to be redirected to the original URL. Includes URL validation and DNS lookup.

* Location: `url-shortener/`
* API endpoint examples:

  * `POST /api/shorturl` → submit a URL and get a shortened URL
  * `GET /api/shorturl/:id` → visit a short URL and be redirected

---

### 2. request-header-parser

A Request Header Parser Microservice that returns information about the client making the request, including IP address, language, and browser/software details.

* Location: `headerparser/`
* API endpoint example:

  * `GET /api/whoami` → returns a JSON object with `{ ipaddress, language, software }`

---

### 3. timestamp

A Timestamp Microservice that parses dates provided in either string or UNIX timestamp format, and returns both UNIX (ms) and UTC string formats.

* Location: `timestamp/`
* API endpoint examples:

  * `GET /api/2015-12-25` → `{ "unix": 1451001600000, "utc": "Fri, 25 Dec 2015 00:00:00 GMT" }`
  * `GET /api/1451001600000` → `{ "unix": 1451001600000, "utc": "Fri, 25 Dec 2015 00:00:00 GMT" }`
  * `GET /api/invalid-date` → `{ "error": "Invalid Date" }`
  * `GET /api/` (no param) → returns current date/time

---

### 4. file-metadata

A File Metadata Microservice that allows users to upload a file and returns information about the file, including original name, file type, and size.

* Location: `file-metadata/`
* API endpoint example:

  * `POST /api/fileanalyse` → returns a JSON object with `{ name, type, size }` for the uploaded file

---

### 5. exercise-tracker

An Exercise Tracker Microservice that allows users to create accounts, add exercises, and retrieve exercise logs with optional date range and limit filters.

* Location: `exercise-tracker/`
* API endpoint examples:

  * `POST /api/users` → create a new user
  * `GET /api/users` → retrieve all users
  * `POST /api/users/:_id/exercises` → add an exercise for a user
  * `GET /api/users/:_id/logs` → retrieve a user’s exercise log, supports optional query parameters: `from`, `to`, `limit`

---

## Getting Started

### Cloning the Repository

```sh
git clone https://github.com/leul-mulugeta/node-projects.git
cd node-projects
```

### Running Locally

1. Navigate to the project folder:

```sh
cd url-shortener
```

2. Install dependencies:

```sh
npm install
```

3. Start the server:

```sh
npm start
```

4. Open your browser or use a tool like Postman to test the API endpoints:

* Submit a URL (POST request): `http://localhost:3000/api/shorturl`
* Access a shortened URL (GET request): `http://localhost:3000/api/shorturl/1`

> Make sure to include a valid URL starting with `http://` or `https://`.

## Contributing

Feel free to fork the repository, make improvements, and open a pull request. Contributions of any size are welcome!

## Contact

* GitHub: [leul-mulugeta](https://github.com/leul-mulugeta)
* Email: [leulnebeyu22@gmail.com](mailto:leulnebeyu22@gmail.com)

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.