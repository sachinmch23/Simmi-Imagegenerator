const accessKey = "bOXLK2CJV1NXZKl28MLG8uurbd66CbjgqrF4wwWNDu8";

async function searchImages() {
    const query = document.getElementById("searchInput").value;
    if (!query) {
        alert("Please enter a keyword!");
        return;
    }

    const url = `https://api.unsplash.com/search/photos?query=${query}&per_page=6&client_id=${accessKey}`;
    const response = await fetch(url);
    const data = await response.json();

    const container = document.getElementById("imageContainer");
    container.innerHTML = "";

    if (data.results.length === 0) {
        container.innerHTML = "<p style='color:red; text-align:center; margin-left:40px ;font-size:40px; '>Please Enter Correcct Name</p>";
        return;
    }

    data.results.slice(0, 6).forEach(imgData => {
        const img = document.createElement("img");
        img.src = imgData.urls.small;
        img.alt = imgData.alt_description || "image";
        img.classList.add("image-item");
        container.appendChild(img);
    });
}
