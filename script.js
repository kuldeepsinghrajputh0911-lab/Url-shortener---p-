function generateCode(length = 6) {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = "";
    for (let i = 0; i < length; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }
  
  function shortenURL() {
    let longUrl = document.getElementById("longUrl").value;
  
    if (!longUrl) {
      alert("Enter a URL");
      return;
    }
  
    // Add https if missing
    if (!longUrl.startsWith("http")) {
      longUrl = "https://" + longUrl;
    }
  
    const code = generateCode();
  
    // Save mapping
    localStorage.setItem(code, longUrl);
  
    const shortUrl = window.location.origin + window.location.pathname + "#" + code;
  
    document.getElementById("result").innerHTML =
      `Short URL: <a href="${shortUrl}">${shortUrl}</a>`;
  }
  
  // Redirect if short URL is opened
  window.onload = function () {
    const code = window.location.hash.substring(1);
  
    if (code) {
      const longUrl = localStorage.getItem(code);
  
      if (longUrl) {
        window.location.href = longUrl;
      }
    }
  };