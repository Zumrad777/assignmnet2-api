document.addEventListener("DOMContentLoaded", () => {
  console.log("APP JS LOADED");

  const button = document.getElementById("loadUser");
  const content = document.getElementById("content");

  button.addEventListener("click", async () => {
    console.log("BUTTON CLICKED");

    const res = await fetch("/api/user");
    const data = await res.json();

    content.innerHTML = `
      <h2>${data.user.firstName} ${data.user.lastName}</h2>
      <img src="${data.user.picture}" width="150">
      <p>Gender: ${data.user.gender}</p>
      <p>Age: ${data.user.age}</p>
      <p>DOB: ${new Date(data.user.dob).toDateString()}</p>
      <p>Address: ${data.user.address}, ${data.user.city}</p>

      <h3>${data.country.name}</h3>
      <img src="${data.country.flag}" width="80">
      <p>Capital: ${data.country.capital}</p>
      <p>Languages: ${data.country.languages}</p>
      <p>Currency: ${data.country.currency}</p>
      <p>1 ${data.country.currency} = ${data.exchange.usd} USD</p>
      <p>1 ${data.country.currency} = ${data.exchange.kzt} KZT</p>

      <h3>News</h3>
      ${data.news.map(n => `
        <div>
          <h4>${n.title}</h4>
          <p>${n.description || ""}</p>
          <a href="${n.url}" target="_blank">Read</a>
        </div>
      `).join("")}
    `;
  });
});
