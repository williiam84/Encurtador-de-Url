function encurtarUrl() {
    let url = document.getElementById("input-url").value;

    if (!url) { // alertar se estiver vazio
        alert("É preciso inserir algo válido!");
        return;
    }

    // api key: 50c93263d9404307989ccc1f47f3b4e7
    let headers = {
        "Content-Type": "application/json",
        "apiKey": "50c93263d9404307989ccc1f47f3b4e7"
    };

    let linkRequest = {
        destination: url,
        domain: { fullName: "rebrand.ly" }
    };

    fetch("https://api.rebrandly.com/v1/links", {
        method: "POST",
        headers: headers,
        body: JSON.stringify(linkRequest)
    })
    .then(response => response.json()) // <--- corrigido
    .then(json => {
        console.log(json);
        let inputUrl = document.getElementById("input-url");
        inputUrl.value = json.shortUrl;
    })
    .catch(error => {
        console.error("Erro ao encurtar a URL:", error);
        alert("Ocorreu um erro ao encurtar a URL.");
    });
}
