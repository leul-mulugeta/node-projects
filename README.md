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