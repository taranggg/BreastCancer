function uploadImage() {
    const input = document.getElementById("imageInput");
    const formData = new FormData();
    formData.append("image", input.files[0]);   // image key must match Flask code

    fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        console.log("Prediction:", data);
        document.getElementById("result").innerText =
            JSON.stringify(data, null, 2);
    })
    .catch(err => console.error(err));
}
