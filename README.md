# Breast Cancer Detection Monorepo

This repository contains both the backend (Python/Flask) and frontend (Next.js/React) applications for a breast cancer detection project.

## Structure

```
BreastCancer/
├── Breast cancer Backend/   # Python backend (API, ML model)
│   ├── app.py
│   ├── ...
├── breast-cancer-ui/        # Next.js frontend
│   ├── src/
│   ├── ...
├── .gitignore
├── README.md
```

## Backend: Breast cancer Backend

- Python API for breast cancer prediction
- Uses pre-trained ResNet18 models (`.pth` files)
- Jupyter notebook for experiments

### Setup

1. Navigate to the backend folder:
   ```sh
   cd "Breast cancer Backend"
   ```
2. Create and activate a virtual environment (optional):
   ```sh
   python3 -m venv venv
   source venv/bin/activate
   ```
3. Install dependencies:
   ```sh
   pip install -r requirements.txt
   ```
4. Run the API:
   ```sh
   python app.py
   ```

## Frontend: breast-cancer-ui

- Next.js app for user interface
- Allows users to upload images and view predictions

### Setup

1. Navigate to the frontend folder:
   ```sh
   cd breast-cancer-ui
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Run the development server:
   ```sh
   npm run dev
   ```

## Usage

- Start the backend API and frontend app as described above.
- Access the frontend at `http://localhost:3000`.
- The frontend will communicate with the backend API for predictions.

## License

MIT

## Authors

- [@taranggg](https://github.com/taranggg)

---

For more details, see the individual `README.md` files in each subfolder.
