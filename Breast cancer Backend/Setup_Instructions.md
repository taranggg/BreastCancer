# Breast Cancer Backend: Setup & Run Instructions

## 1. Open Terminal and Activate Conda Environment

```zsh
conda activate breast_cancer_env
```

## 2. Navigate to Project Directory

```zsh
cd "/Users/tarangkumar/Developer/Personal projects/llm/Breast-Cancer-Project/Breast cancer Backend"
```

## 3. Install Python Dependencies (if not already done)

```zsh
pip install -r requirements.txt
```

## 4. Ensure Model File Exists

- Make sure `resnet18_best.pth` is present in the project directory.
- If missing, train your model or obtain the file.

## 5. Run the Flask Backend

```zsh
python app.py
```

- If you get a "port 5000 in use" error, either kill the process using that port or run on a different port:
  ```zsh
  python app.py --port 5001
  ```
  Or edit `app.py`:
  ```python
  app.run(port=5001)
  ```

## 6. Access the Backend

- By default, the backend runs at:  
  [http://localhost:5000](http://localhost:5000)  
  (or the port you chose)

---
