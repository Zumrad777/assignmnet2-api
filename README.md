

#  Assignment 2: API Integration

##  Project Overview

This project demonstrates server-side API integration using Node.js and Express.
The application retrieves, processes, and displays data from multiple external APIs, following best practices for clean code, security, and project organization.

All API logic is implemented **on the server side**, and the frontend only consumes prepared, cleaned data via internal endpoints.

---

## Technologies Used

* **Node.js**
* **Express.js**
* **Axios**
* **dotenv**
* **CORS**
* **HTML / JavaScript (Frontend)**

---

##  APIs Used

### 1. Random User Generator API

**URL:** [https://randomuser.me/api/](https://randomuser.me/api/)
Used to generate a random user and extract:

* First name
* Last name
* Gender
* Age
* Date of birth
* Profile picture
* City
* Country
* Full address (street name and number)

---

### 2. REST Countries API

**URL:** [https://restcountries.com/](https://restcountries.com/)
Used to retrieve country information based on the user's country:

* Country name
* Capital city
* Official language(s)
* Currency code
* National flag

---

### 3. ExchangeRate API

**URL:** [https://www.exchangerate-api.com/](https://www.exchangerate-api.com/)
Used to convert the user’s local currency into:

* USD (United States Dollar)
* KZT (Kazakhstani Tenge)

API key is stored securely in environment variables and used **only on the server side**.

---

### 4. GNews API

**URL:** [https://gnews.io/](https://gnews.io/)
Used to fetch the latest news headlines related to the user’s country:

* Headline title
* Image (if available)
* Short description
* Link to full article

---

##  Project Structure

```
assignment2-api/
│
├── public/
│   ├── index.html
│   └── app.js
│
├── server.js
├── .env
├── package.json
├── package-lock.json
└── README.md
```

---

##  Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Create `.env` file

```env
GNEWS_API_KEY=your_gnews_api_key
EXCHANGE_API_KEY=your_exchange_api_key
```

### 3. Run the server

```bash
node server.js
```

### 4. Open in browser

```
http://localhost:3000
```

---

##  Application Workflow

1. User clicks **“Get Random User”** button on the frontend.
2. Frontend sends request to `/api/user`.
3. Server:

   * Fetches random user data
   * Fetches country details
   * Fetches exchange rates
   * Fetches related news
4. Server returns a single structured JSON response.
5. Frontend dynamically displays the data.

---

##  Security & Design Decisions

* All API keys are stored in `.env` and never exposed to the frontend.
* External API calls are executed **only on the server side**.
* Frontend contains no business logic, only rendering logic.
* Error handling is implemented to avoid application crashes.
* Data sent to frontend is filtered and cleaned.

---

## Assignment Requirements Checklist

✔ Random User API integrated
✔ REST Countries API integrated
✔ ExchangeRate API integrated
✔ News API integrated
✔ Server-side API logic
✔ Frontend data rendering
✔ Clean project structure
✔ Runs on port **3000**
✔ Includes `package.json`
✔ Includes documentation (`README.md`)

---

## Author

**Zumrad Sherbadalova**

---

##  Submission Notes

This project is submitted as:

*  GitHub repository and `.zip` archive
* Includes complete documentation
*  Ready for defense and evaluation

