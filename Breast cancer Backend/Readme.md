# Breast Cancer Classification API

## Overview

This project provides a RESTful API for breast cancer image classification using a deep learning model (ResNet18) built with PyTorch and served via Flask. The API accepts medical images and returns a prediction: Benign, Malignant, or Normal. It is designed for integration with web or mobile frontends for clinical or research use.

---

## Features

- **Image Classification**: Predicts breast cancer type from uploaded images.
- **Pre-trained Model**: Uses a ResNet18 model trained for 3-class classification.
- **Easy Integration**: Simple API endpoint for frontend apps.
- **Cross-platform Setup**: Instructions for both Windows and Mac/Linux, using either `venv` or `conda` environments.

---

## Project Structure

```
├── app.py                # Main Flask API server
├── requirements.txt      # Python dependencies
├── resnet18_3class.pth   # Pre-trained model (add to /model/)
├── index.html            # Example frontend (if provided)
├── script.js             # Example JS for frontend
├── test.py               # Test script
├── codefile.ipynb        # Jupyter notebook (optional)
├── Readme.md             # This file
├── Setup_Instructions.md # Additional setup info
```

---

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/taranggg/cnnbreastcancer-backend.git
cd cnnbreastcancer-backend
```

### 2. Prepare Python Environment

#### Option A: Using `venv`

**Mac/Linux:**

```bash
python3 -m venv venv
source venv/bin/activate
```

**Windows:**

```cmd
python -m venv venv
venv\Scripts\activate
```

#### Option B: Using `conda`

**Mac/Linux & Windows:**

```bash
conda create -n breastcancer python=3.11
conda activate breastcancer
```

---

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

---

### 4. Add Model File

Download or copy your trained model file `resnet18_3class.pth` into the `/model/` directory. (Create the folder if it does not exist.)

```bash
mkdir -p model
mv resnet18_3class.pth model/
```

---

### 5. Run the API Server

**Mac/Linux:**

```bash
python app.py
```

**Windows:**

```cmd
python app.py
```

The server will start at `http://127.0.0.1:5001/`

---

## API Usage

### Endpoint

`POST http://127.0.0.1:5001/predict`

### Request (Frontend Example)

Send a form-data POST request with an image file:

```javascript
formData.append("image", selectedFile);
```

### Response Format

```json
{
  "prediction": "Benign"
}
```

---

## Troubleshooting

- Ensure the model file is present in `/model/`.
- Check Python version compatibility (recommended: Python 3.8+).
- If you encounter missing packages, run `pip install -r requirements.txt` again.
- For port issues, change the port in `app.py` as needed.

---

## License & Credits

See repository for license details. Model and API code by [@taranggg](https://github.com/taranggg).
