from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import subprocess

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # for dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/hello")
def read_root():
    return {"message": "Connected to FastAPI!"}


# Example: run small predefined Python programs
@app.post("/api/run")
def run_program(program: str):
    programs = {
        "hello": 'print("Hello from Python backend!")',
        "sum": 'print(sum(range(1, 11)))',  # 1+2+...+10 = 55
        "reverse": 'print("abcde"[::-1])',
    }

    if program not in programs:
        raise HTTPException(status_code=400, detail="Invalid program")

    try:
        # Safely run the code (isolated)
        result = subprocess.run(
            ["python", "-c", programs[program]],
            capture_output=True,
            text=True,
            check=True
        )
        return {"result": result.stdout.strip()}
    except subprocess.CalledProcessError as e:
        raise HTTPException(status_code=500, detail=e.stderr)

