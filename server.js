import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.get("/api/user", async (req, res) => {
  try {
    // 1. Random User
    const randomRes = await axios.get("https://randomuser.me/api/");
    const user = randomRes.data.results[0];

    const userData = {
      firstName: user.name.first,
      lastName: user.name.last,
      gender: user.gender,
      age: user.dob.age,
      dob: user.dob.date,
      picture: user.picture.large,
      city: user.location.city,
      country: user.location.country,
      address: `${user.location.street.name} ${user.location.street.number}`
    };

    // 2. REST Countries
    const countryRes = await axios.get(
      `https://restcountries.com/v3.1/name/${userData.country}`
    );
    const country = countryRes.data[0];
    const currencyCode = Object.keys(country.currencies || {})[0];

    const countryData = {
      name: country.name.common,
      capital: country.capital?.[0] || "N/A",
      languages: country.languages
        ? Object.values(country.languages).join(", ")
        : "N/A",
      currency: currencyCode || "N/A",
      flag: country.flags.svg
    };

    let exchangeData = {
  usd: "N/A",
  kzt: "N/A"
};

if (currencyCode && process.env.EXCHANGE_API_KEY) {
  try {
    const exchangeRes = await axios.get(
      `https://v6.exchangerate-api.com/v6/${process.env.EXCHANGE_API_KEY}/latest/${currencyCode}`
    );

    exchangeData = {
      usd: exchangeRes.data.conversion_rates.USD,
      kzt: exchangeRes.data.conversion_rates.KZT
    };
  } catch (e) {
    console.log("Exchange API failed, continuing...");
  }
}

    

    // 4. News 
    let news = [];
    try {
      const newsRes = await axios.get(
        `https://gnews.io/api/v4/search?q=${userData.country}&lang=en&max=5&apikey=${process.env.GNEWS_API_KEY}`
      );

      news = newsRes.data.articles.map(n => ({
        title: n.title,
        description: n.description,
        image: n.image,
        url: n.url
      }));
    } catch (e) {
      console.log("News API failed, continuing...");
    }

    res.json({
      user: userData,
      country: countryData,
      exchange: exchangeData,
      news
    });

  } catch (error) {
    console.error("SERVER ERROR:", error.message);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
