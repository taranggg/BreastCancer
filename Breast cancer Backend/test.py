import requests

url = "http://127.0.0.1:5000/predict"
files = {"image": open(r"C:\Users\Sona\Desktop\Breast cancer\Dataset_BUSI_with_GT\malignant\malignant (10)_mask.png", "rb")}

response = requests.post(url, files=files)
print(response.json())
