const button = document.getElementById("searchBtn");
const result = document.getElementById("result");
const input = document.getElementById("username");

button.addEventListener("click", () => {
  const username = input.value.trim();
  //edge cases

  if (!username) {
    result.innerHTML = "<p>Please enter a username</p>";
    return;
  }

  result.innerHTML = "<p>Loading...</p>";

  fetch(`https://api.github.com/users/${username}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("User not found");
      }
      return response.json();
    })
    .then(data => {
      result.innerHTML = `
        <div class="card">
          <img src="${data.avatar_url}" alt="avatar" width="100">
          <h2>${data.name || data.login}</h2>
          <p>${data.bio || "No bio available"}</p>
          <p>Followers: ${data.followers}</p>
          <p><a href="${data.html_url}" target="_blank">View Profile</a></p>
        </div>
      `;
    })
    .catch(error => {
      result.innerHTML = `<p>${error.message}</p>`;
    });
});

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    button.click();
  }
});

